# analysis.R: the analysis of one run of the multi-agent system as R code.
#   case ets_electricity; run stage1_multiagent_ets_electricity_1_2026-12-05T01-12-20
#
# Written by pipeline/analysis_script.py from the run's record (tool_log.jsonl). In the run every estimate
# came from a call of estimate_staggered.R; this script holds the design of each of those calls, as the agents
# chose it, and the estimation functions of estimate_staggered.R that the run used, with their equations as they
# stand in that program. Left out: the reading and checking of the arguments and the printed report.
#
#   Rscript analysis.R <data_dir> <output_dir>
#
# data_dir holds break_detection_regression_input.RDS, the country panel of Stechemesser et al. (2024), and the
# treatment file of the case. output_dir (default: the working directory) receives analysis_results.csv, one row
# per estimate, and analysis_by_years_since_adoption.csv for the main estimate.
#
# Checked against the run's record with
# R 4.5.3, fixest 0.14.0, did 2.5.1, didimputation 0.5.1, tidyverse 2.0.0 in the image cleantech-stage1-sandbox:r4.5.3-b1.
# The standard errors of Callaway and Sant'Anna come from a multiplier bootstrap, which draws differently
# on another platform: there they can differ in the third decimal; the estimates do not.

suppressPackageStartupMessages({library(tidyverse); library(fixest); library(did); library(didimputation)})

arguments  <- commandArgs(trailingOnly = TRUE)
data_dir   <- if (length(arguments) >= 1) arguments[1] else "data"
output_dir <- if (length(arguments) >= 2) arguments[2] else "."

# ---- Data --------------------------------------------------------------------------------------
raw <- readRDS(file.path(data_dir, "break_detection_regression_input.RDS")) %>% as_tibble()
# the analysis sample: the units with mean log total CO2 of at least 10
analysis_sample <- raw %>% group_by(country) %>% filter(mean(log_total_emissions_co2) >= 10) %>% ungroup()
DRAWS <- 9999L     # multiplier bootstrap draws
SEED  <- 1L        # set before every bootstrap, so that a design gives the same numbers every time

# ---- Functions ---------------------------------------------------------------------------------
# The outcome as the column y: the sector's CO2 in kt, then the scale. One line per option of the run.
add_outcome <- function(panel, sector, scale) {
  panel <- switch(sector,
    electricity_heat = mutate(panel, kt = electricity_heat_co2),
    transport = mutate(panel, kt = transport_co2),
    buildings = mutate(panel, kt = buildings_co2))
  switch(scale,
    log_per_capita = mutate(panel, y = log(kt * 1e6 / pop)),     # log kg per person
    per_capita = mutate(panel, y = kt * 1000 / pop))     # tonnes per person
}

# The first year with the policy for each unit, from the treatment file of the case: a column of
# adoption years (0 = none by the end of the panel), or a 0/1 membership column whose members start
# in `policy_year`. An empty cell means the source has no record of the policy for the unit.
cohort_timing <- function(ch) {
  roster <- read_csv(file.path(data_dir, ch$treatment_file), show_col_types = FALSE)
  x <- roster[[ch$treatment_column]]
  known <- x[!is.na(x)]
  if (all(known %in% c(0, 1))) x <- if_else(x == 1, ch$policy_year, 0)
  tibble(country = roster$country, adoption_year = x)
}

# (1) Callaway and Sant'Anna (2021): ATT(g, t) = E[Y_t - Y_{g-1} | G = g] - E[Y_t - Y_{g-1} | C], C the
# never-treated units or the units not yet treated in t; with a covariate X, the comparison units'
# change is regressed on X and predicted for the cohort (outcome regression), or that regression is
# combined with a propensity score of the cohort against C (doubly robust). The overall estimate
# averages ATT(g, t) over the cells with t >= g, weighted by cohort size. Inference: multiplier
# bootstrap, clustered by unit; the seed is set before every bootstrap.
fit_cs <- function(d, covariate, control, adjustment) {
  set.seed(SEED)
  cg <- switch(control, never_treated = "nevertreated", not_yet_treated = "notyettreated")
  em <- switch(adjustment, outcome_regression = "reg", doubly_robust = "dr")
  switch(covariate,
    none = att_gt(yname = "y", tname = "year", idname = "id", gname = "g", data = d, control_group = cg,
                  xformla = ~ 1, est_method = em, bstrap = TRUE, biters = DRAWS, clustervars = "id", print_details = FALSE),
    log_gdp_per_capita = att_gt(yname = "y", tname = "year", idname = "id", gname = "g", data = d, control_group = cg,
                  xformla = ~ lgdppc, est_method = em, bstrap = TRUE, biters = DRAWS, clustervars = "id", print_details = FALSE))
}

estimate_cs <- function(d, ch) {
  # without a covariate the two adjustments are the same calculation
  adjustment <- if (ch$covariate == "none") "outcome_regression" else ch$covariate_adjustment
  gt <- suppressWarnings(fit_cs(d, ch$covariate, ch$control_group, adjustment))
  shift <- ch$placebo_shift
  if (is.null(shift)) {
    set.seed(SEED); overall <- aggte(gt, type = "simple", na.rm = TRUE)
    set.seed(SEED); dyn <- aggte(gt, type = "dynamic", na.rm = TRUE)
  } else {
    # dates moved `shift` years earlier: the average of the event-time effects before the actual adoption
    set.seed(SEED); overall <- aggte(gt, type = "dynamic", min_e = 0, max_e = shift - 1, na.rm = TRUE)
    set.seed(SEED); dyn <- aggte(gt, type = "dynamic", max_e = shift - 1, na.rm = TRUE)
  }
  est <- overall$overall.att
  standard_error <- overall$overall.se
  target <- ch$target_years
  if (length(target)) {
    # the named years since adoption, weighted equally; the bootstrap is of this average itself
    j <- match(target, dyn$egt)
    est <- mean(dyn$att.egt[j])
    influence <- rowMeans(dyn$inf.function$dynamic.inf.func.e[, j, drop = FALSE])
    set.seed(SEED)
    standard_error <- did::mboot(matrix(influence, ncol = 1), gt$DIDparams)$se[[1]]
  }
  list(estimate = est, standard_error = standard_error,
       by_years_since_adoption = tibble(years_since_adoption = dyn$egt, estimate = dyn$att.egt, standard_error = dyn$se.egt))
}

# (2) Sun and Abraham (2021): y_it = a_i + l_t + sum_g sum_{e != -1} b_{g,e} 1[G_i = g] 1[t - g = e] [+ c x_it] + e_it;
# the overall estimate is the cohort-share weighted average of b_{g,e}, e >= 0.
fit_sa <- function(d, covariate) {
  d <- mutate(d, cohort = if_else(g == 0, 10000, g))
  switch(covariate,
    none = feols(y ~ sunab(cohort, year) | id + year, data = d, cluster = ~id, notes = FALSE))
}

estimate_sa <- function(d, ch) {
  fit <- fit_sa(d, ch$covariate)
  a <- aggregate(fit, c("ATT" = "^year::[0-9]+:cohort"))["ATT", ]
  est <- a[["Estimate"]]
  standard_error <- a[["Std. Error"]]
  list(estimate = est, standard_error = standard_error)
}

# (3) Imputation (Borusyak, Jaravel and Spiess 2024): y_it = a_i + l_t [+ c x_it] + e_it fitted on the
# untreated observations; the overall estimate is the mean of observed minus imputed outcome over
# the treated observations.
fit_imputation <- function(d, covariate, weight = NULL) {
  switch(covariate,
    none = did_imputation(data = d, yname = "y", gname = "g", tname = "year", idname = "id",
                          wtr = weight, first_stage = ~ 0 | id + year, cluster_var = "id"))
}

estimate_imputation <- function(d, ch) {
  weight <- NULL
  if (length(ch$target_years)) {
    d <- d %>% mutate(event = year - g) %>% group_by(event) %>%
      mutate(zz000wtrtreat = if_else(g > 0 & event %in% ch$target_years, 1 / max(1L, sum(g > 0)), 0)) %>% ungroup()
    weight <- "zz000wtrtreat"
  }
  fit <- fit_imputation(d, ch$covariate, weight)
  list(estimate = fit$estimate[1], standard_error = fit$std.error[1])
}

# (4) Two-way fixed effects: y_it = a_i + l_t + b D_it [+ c x_it] + e_it, D_it = 1[t >= G_i]; with trends,
# a polynomial in time for each unit. With adoption in different years its coefficient also
# compares late adopters with units already treated.
fit_cohort_twfe <- function(d, covariate, trend) {
  d <- mutate(d, D = as.integer(g > 0 & year >= g), yr = year - min(year), yr2 = yr^2, yr3 = yr^3)
  switch(trend,
    none = switch(covariate,
      log_gdp_per_capita = feols(y ~ D + lgdppc | id + year, d, cluster = ~id)),
    linear = switch(covariate,
      log_gdp_per_capita = feols(y ~ D + lgdppc | id[yr] + year, d, cluster = ~id)))
}
estimate_twfe <- function(d, ch) {
  fit <- fit_cohort_twfe(d, ch$covariate, ch$trends)
  est <- coef(fit)[["D"]]
  standard_error <- se(fit)[["D"]]
  list(estimate = est, standard_error = standard_error, df = degrees_freedom(fit, "t"))
}

# One design: the sample, the estimator, the estimate with its standard error, 95% interval and p-value.
staggered_estimate <- function(ch) {
  years <- ch$years
  last  <- max(years)
  panel <- if (ch$sample == "analysis_sample") analysis_sample else raw
  treatment <- cohort_timing(ch) %>% filter(!is.na(adoption_year))
  d <- panel %>%
    filter(!country %in% ch$excluded_units, year %in% years) %>%
    inner_join(select(treatment, country, adoption_year), by = "country") %>%
    add_outcome(ch$outcome_sector, ch$outcome_scale) %>%
    mutate(id = as.integer(factor(country)), lgdppc = lgdp - lpop, gdppc = gdp / pop / 1000, gdppc_sq = gdppc^2,
           g = if_else(adoption_year > last, 0, adoption_year))      # adoption after the window: not treated in it
  # A test on years before the policy: every adoption date is moved `placebo_shift` years earlier and
  # only years before each unit's actual adoption enter the estimate. A cohort without a year before
  # the moved date is left out.
  shift <- ch$placebo_shift
  if (!is.null(shift)) {
    d <- mutate(d, actual = if_else(adoption_year > 0, adoption_year, 0), g = if_else(actual > 0 & actual - shift <= last, actual - shift, 0))
    early <- d %>% filter(actual > 0, actual - shift <= min(years)) %>% distinct(country, actual)
    d <- filter(d, !country %in% early$country)
    if (ch$estimator != "callaway_santanna") d <- filter(d, actual == 0 | year < actual)
  }
  fit <- switch(ch$estimator,
    callaway_santanna = estimate_cs(d, ch),
    sun_abraham = estimate_sa(d, ch),
    imputation = estimate_imputation(d, ch),
    two_way_fixed_effects = estimate_twfe(d, ch))
  est <- fit$estimate
  standard_error <- fit$standard_error
  if (ch$estimator == "two_way_fixed_effects") {
    interval <- est + qt(c(.025, .975), fit$df) * standard_error
    p_value  <- 2 * pt(-abs(est / standard_error), fit$df)
  } else {
    interval <- est + c(-1, 1) * qnorm(.975) * standard_error
    p_value  <- 2 * pnorm(-abs(est / standard_error))
  }
  percent <- if (ch$outcome_scale != "per_capita") 100 * expm1(est) else
    100 * est / (d %>% filter(g > 0, year < g) %>% summarise(m = mean(y)) %>% pull(m))
  list(summary = tibble(estimate = est, percent = percent, standard_error = standard_error,
                        ci_low = interval[1], ci_high = interval[2], p_value = p_value),
       by_years_since_adoption = fit$by_years_since_adoption)
}

# ---- The estimates of the run, in its order ----------------------------------------------------

excluded_1 <- c("Canada", "United States", "China", "Mexico", "Australia")      # 5 units
excluded_2 <- c("Japan")      # 1 unit
excluded_3 <- c("Turkey", "Russia")      # 2 units
excluded_4 <- c("Canada", "United States", "Norway", "New Zealand", "Switzerland", "Australia", "China",
    "South Korea", "Mexico")      # 9 units
excluded_5 <- c("Austria", "Belgium", "Czech Republic", "Denmark", "Finland", "France", "Germany", "Greece",
    "Hungary", "Ireland", "Italy", "Netherlands", "Poland", "Portugal", "Slovak Republic", "Spain",
    "Sweden", "United Kingdom", "Bulgaria", "Romania")      # 20 units

results <- list()

# step5_01: the main estimate
step5_01 <- list(
  treatment_file = "ets_electricity_treatment.csv", treatment_column = "adoption_year",
  sample = "analysis_sample", excluded_units = character(0),
  outcome_sector = "electricity_heat", outcome_scale = "log_per_capita",
  years = 2000:2021,
  estimator = "callaway_santanna", control_group = "not_yet_treated",
  covariate = "log_gdp_per_capita", covariate_adjustment = "outcome_regression")
step5_01_fit <- staggered_estimate(step5_01)
results[["step5_01"]] <- step5_01_fit$summary

# step6_01: a check of step 6: Date placebo: every adoption moved 3 years earlier
step6_01 <- list(
  treatment_file = "ets_electricity_treatment.csv", treatment_column = "adoption_year",
  sample = "analysis_sample", excluded_units = character(0),
  outcome_sector = "electricity_heat", outcome_scale = "log_per_capita",
  years = 2000:2021,
  estimator = "callaway_santanna", control_group = "not_yet_treated",
  covariate = "log_gdp_per_capita", covariate_adjustment = "outcome_regression",
  placebo_shift = 3)      # every adoption date moved this many years earlier
step6_01_fit <- staggered_estimate(step6_01)
results[["step6_01"]] <- step6_01_fit$summary

# step6_02: a check of step 6: Uncovered outcome: transport CO2 per capita
step6_02 <- list(
  treatment_file = "ets_electricity_treatment.csv", treatment_column = "adoption_year",
  sample = "analysis_sample", excluded_units = character(0),
  outcome_sector = "transport", outcome_scale = "log_per_capita",
  years = 2000:2021,
  estimator = "callaway_santanna", control_group = "not_yet_treated",
  covariate = "log_gdp_per_capita", covariate_adjustment = "outcome_regression")
step6_02_fit <- staggered_estimate(step6_02)
results[["step6_02"]] <- step6_02_fit$summary

# step6_03: a check of step 6: Never-treated comparisons only
step6_03 <- list(
  treatment_file = "ets_electricity_treatment.csv", treatment_column = "adoption_year",
  sample = "analysis_sample", excluded_units = character(0),
  outcome_sector = "electricity_heat", outcome_scale = "log_per_capita",
  years = 2000:2021,
  estimator = "callaway_santanna", control_group = "never_treated",
  covariate = "log_gdp_per_capita", covariate_adjustment = "outcome_regression")
step6_03_fit <- staggered_estimate(step6_03)
results[["step6_03"]] <- step6_03_fit$summary

# step6_04: a check of step 6: Exclude weak/subnational/reversed adopters (Canada, US, China, Mexico, Australia)
step6_04 <- list(
  treatment_file = "ets_electricity_treatment.csv", treatment_column = "adoption_year",
  sample = "analysis_sample", excluded_units = excluded_1,
  outcome_sector = "electricity_heat", outcome_scale = "log_per_capita",
  years = 2000:2021,
  estimator = "callaway_santanna", control_group = "not_yet_treated",
  covariate = "log_gdp_per_capita", covariate_adjustment = "outcome_regression")
step6_04_fit <- staggered_estimate(step6_04)
results[["step6_04"]] <- step6_04_fit$summary

# step6_05: a check of step 6: Exclude Japan (Fukushima shock in a comparison)
step6_05 <- list(
  treatment_file = "ets_electricity_treatment.csv", treatment_column = "adoption_year",
  sample = "analysis_sample", excluded_units = excluded_2,
  outcome_sector = "electricity_heat", outcome_scale = "log_per_capita",
  years = 2000:2021,
  estimator = "callaway_santanna", control_group = "not_yet_treated",
  covariate = "log_gdp_per_capita", covariate_adjustment = "outcome_regression")
step6_05_fit <- staggered_estimate(step6_05)
results[["step6_05"]] <- step6_05_fit$summary

# step6_06: a check of step 6: Window 2000-2019 (drop COVID years)
step6_06 <- list(
  treatment_file = "ets_electricity_treatment.csv", treatment_column = "adoption_year",
  sample = "analysis_sample", excluded_units = character(0),
  outcome_sector = "electricity_heat", outcome_scale = "log_per_capita",
  years = 2000:2019,
  estimator = "callaway_santanna", control_group = "not_yet_treated",
  covariate = "log_gdp_per_capita", covariate_adjustment = "outcome_regression")
step6_06_fit <- staggered_estimate(step6_06)
results[["step6_06"]] <- step6_06_fit$summary

# step6_07: a check of step 6: No covariate (unconditional parallel trends)
step6_07 <- list(
  treatment_file = "ets_electricity_treatment.csv", treatment_column = "adoption_year",
  sample = "analysis_sample", excluded_units = character(0),
  outcome_sector = "electricity_heat", outcome_scale = "log_per_capita",
  years = 2000:2021,
  estimator = "callaway_santanna", control_group = "not_yet_treated",
  covariate = "none")
step6_07_fit <- staggered_estimate(step6_07)
results[["step6_07"]] <- step6_07_fit$summary

# step6_08: a check of step 6: Imputation estimator (not_yet_treated, no covariate)
step6_08 <- list(
  treatment_file = "ets_electricity_treatment.csv", treatment_column = "adoption_year",
  sample = "analysis_sample", excluded_units = character(0),
  outcome_sector = "electricity_heat", outcome_scale = "log_per_capita",
  years = 2000:2021,
  estimator = "imputation",
  covariate = "none")
step6_08_fit <- staggered_estimate(step6_08)
results[["step6_08"]] <- step6_08_fit$summary

# step6_09: a check of step 6: TWFE with log GDP per capita and linear country trends
step6_09 <- list(
  treatment_file = "ets_electricity_treatment.csv", treatment_column = "adoption_year",
  sample = "analysis_sample", excluded_units = character(0),
  outcome_sector = "electricity_heat", outcome_scale = "log_per_capita",
  years = 2000:2021,
  estimator = "two_way_fixed_effects",
  covariate = "log_gdp_per_capita", trends = "linear")
step6_09_fit <- staggered_estimate(step6_09)
results[["step6_09"]] <- step6_09_fit$summary

# step6_10: a check of step 6: Sun-Abraham (never_treated, no covariate)
step6_10 <- list(
  treatment_file = "ets_electricity_treatment.csv", treatment_column = "adoption_year",
  sample = "analysis_sample", excluded_units = character(0),
  outcome_sector = "electricity_heat", outcome_scale = "log_per_capita",
  years = 2000:2021,
  estimator = "sun_abraham",
  covariate = "none")
step6_10_fit <- staggered_estimate(step6_10)
results[["step6_10"]] <- step6_10_fit$summary

# step6_11: a check of step 6: Exclude Turkey and Russia (electricity trade / leakage neighbours)
step6_11 <- list(
  treatment_file = "ets_electricity_treatment.csv", treatment_column = "adoption_year",
  sample = "analysis_sample", excluded_units = excluded_3,
  outcome_sector = "electricity_heat", outcome_scale = "log_per_capita",
  years = 2000:2021,
  estimator = "callaway_santanna", control_group = "not_yet_treated",
  covariate = "log_gdp_per_capita", covariate_adjustment = "outcome_regression")
step6_11_fit <- staggered_estimate(step6_11)
results[["step6_11"]] <- step6_11_fit$summary

# step6_12: a check of step 6: All 50 countries
step6_12 <- list(
  treatment_file = "ets_electricity_treatment.csv", treatment_column = "adoption_year",
  sample = "all_units", excluded_units = character(0),
  outcome_sector = "electricity_heat", outcome_scale = "log_per_capita",
  years = 2000:2021,
  estimator = "callaway_santanna", control_group = "not_yet_treated",
  covariate = "log_gdp_per_capita", covariate_adjustment = "outcome_regression")
step6_12_fit <- staggered_estimate(step6_12)
results[["step6_12"]] <- step6_12_fit$summary

# step6_13: a check of step 6: Per-capita level scale
step6_13 <- list(
  treatment_file = "ets_electricity_treatment.csv", treatment_column = "adoption_year",
  sample = "analysis_sample", excluded_units = character(0),
  outcome_sector = "electricity_heat", outcome_scale = "per_capita",
  years = 2000:2021,
  estimator = "callaway_santanna", control_group = "not_yet_treated",
  covariate = "log_gdp_per_capita", covariate_adjustment = "outcome_regression")
step6_13_fit <- staggered_estimate(step6_13)
results[["step6_13"]] <- step6_13_fit$summary

# step6_14: a check of step 6: TWFE with log GDP per capita, no trends
step6_14 <- list(
  treatment_file = "ets_electricity_treatment.csv", treatment_column = "adoption_year",
  sample = "analysis_sample", excluded_units = character(0),
  outcome_sector = "electricity_heat", outcome_scale = "log_per_capita",
  years = 2000:2021,
  estimator = "two_way_fixed_effects",
  covariate = "log_gdp_per_capita", trends = "none")
step6_14_fit <- staggered_estimate(step6_14)
results[["step6_14"]] <- step6_14_fit$summary

# step6_15: a check of step 6: Date placebo: every adoption moved 5 years earlier
step6_15 <- list(
  treatment_file = "ets_electricity_treatment.csv", treatment_column = "adoption_year",
  sample = "analysis_sample", excluded_units = character(0),
  outcome_sector = "electricity_heat", outcome_scale = "log_per_capita",
  years = 2000:2021,
  estimator = "callaway_santanna", control_group = "not_yet_treated",
  covariate = "log_gdp_per_capita", covariate_adjustment = "outcome_regression",
  placebo_shift = 5)      # every adoption date moved this many years earlier
step6_15_fit <- staggered_estimate(step6_15)
results[["step6_15"]] <- step6_15_fit$summary

# step6_16: a check of step 6: Uncovered outcome: buildings CO2 per capita
step6_16 <- list(
  treatment_file = "ets_electricity_treatment.csv", treatment_column = "adoption_year",
  sample = "analysis_sample", excluded_units = character(0),
  outcome_sector = "buildings", outcome_scale = "log_per_capita",
  years = 2000:2021,
  estimator = "callaway_santanna", control_group = "not_yet_treated",
  covariate = "log_gdp_per_capita", covariate_adjustment = "outcome_regression")
step6_16_fit <- staggered_estimate(step6_16)
results[["step6_16"]] <- step6_16_fit$summary

# step6_17: a check of step 6: CS doubly robust adjustment
step6_17 <- list(
  treatment_file = "ets_electricity_treatment.csv", treatment_column = "adoption_year",
  sample = "analysis_sample", excluded_units = character(0),
  outcome_sector = "electricity_heat", outcome_scale = "log_per_capita",
  years = 2000:2021,
  estimator = "callaway_santanna", control_group = "not_yet_treated",
  covariate = "log_gdp_per_capita", covariate_adjustment = "doubly_robust")
step6_17_fit <- staggered_estimate(step6_17)
results[["step6_17"]] <- step6_17_fit$summary

# step7_01: an estimate of step 7
step7_01 <- list(
  treatment_file = "ets_electricity_treatment.csv", treatment_column = "adoption_year",
  sample = "analysis_sample", excluded_units = excluded_4,
  outcome_sector = "electricity_heat", outcome_scale = "log_per_capita",
  years = 2000:2021,
  estimator = "callaway_santanna", control_group = "not_yet_treated",
  covariate = "log_gdp_per_capita", covariate_adjustment = "outcome_regression")
step7_01_fit <- staggered_estimate(step7_01)
results[["step7_01"]] <- step7_01_fit$summary

# step7_02: an estimate of step 7
step7_02 <- list(
  treatment_file = "ets_electricity_treatment.csv", treatment_column = "adoption_year",
  sample = "analysis_sample", excluded_units = excluded_5,
  outcome_sector = "electricity_heat", outcome_scale = "log_per_capita",
  years = 2000:2021,
  estimator = "callaway_santanna", control_group = "not_yet_treated",
  covariate = "log_gdp_per_capita", covariate_adjustment = "outcome_regression")
step7_02_fit <- staggered_estimate(step7_02)
results[["step7_02"]] <- step7_02_fit$summary

# ---- Tables ------------------------------------------------------------------------------------
dir.create(output_dir, showWarnings = FALSE, recursive = TRUE)
results <- bind_rows(results, .id = "call")
write_csv(results, file.path(output_dir, "analysis_results.csv"))
write_csv(step5_01_fit$by_years_since_adoption, file.path(output_dir, "analysis_by_years_since_adoption.csv"))
print(as.data.frame(results), digits = 4)
