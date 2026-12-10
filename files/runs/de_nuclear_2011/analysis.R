# analysis.R: the analysis of one run of the multi-agent system as R code.
#   case de_nuclear_2011; run stage1_multiagent_de_nuclear_2011_2_2026-12-05T00-49-46
#
# Written by pipeline/analysis_script.py from the run's record (tool_log.jsonl). In the run every estimate
# came from a call of estimate.R; this script holds the design of each of those calls, as the agents
# chose it, and the estimation functions of estimate.R that the run used, with their equations as they
# stand in that program. Left out: the reading and checking of the arguments and the printed report.
#
#   Rscript analysis.R <data_dir> <output_dir>
#
# data_dir holds break_detection_regression_input.RDS, the country panel of Stechemesser et al. (2024).
# output_dir (default: the working directory) receives analysis_results.csv, one row per estimate, and
# analysis_event_study.csv for the main estimate.
#
# Checked against the run's record with
# R 4.5.3, fixest 0.14.0, did 2.5.1, didimputation 0.5.1, tidyverse 2.0.0 in the image cleantech-stage1-sandbox:r4.5.3-b1.

suppressPackageStartupMessages({library(tidyverse); library(fixest)})

arguments  <- commandArgs(trailingOnly = TRUE)
data_dir   <- if (length(arguments) >= 1) arguments[1] else "data"
output_dir <- if (length(arguments) >= 2) arguments[2] else "."

# ---- Data --------------------------------------------------------------------------------------
raw <- readRDS(file.path(data_dir, "break_detection_regression_input.RDS")) %>% as_tibble()

# ---- Functions ---------------------------------------------------------------------------------
# The outcome as the column `outcome_value`, and the emissions in levels (kt) of the same sector as
# `emissions_kt`, which the weights use. One line per outcome of the run.
add_outcome <- function(panel, outcome) {
  switch(outcome,
    log_electricity_heat_co2 = mutate(panel, outcome_value = log_electricity_heat_co2,
                                           emissions_kt = electricity_heat_co2),
    log_transport_co2 = mutate(panel, outcome_value = log_transport_co2,
                                           emissions_kt = transport_co2),
    log_co2_per_capita = mutate(panel, outcome_value = log(electricity_heat_co2 / pop),
                                           emissions_kt = electricity_heat_co2),
    log_co2_per_capita_four_sectors = mutate(panel, outcome_value = log((buildings_co2 + electricity_heat_co2 + industry_co2 + transport_co2) / pop),
                                             emissions_kt = buildings_co2 + electricity_heat_co2 + industry_co2 + transport_co2),
    co2_per_capita_four_sectors = mutate(panel, outcome_value = 1000 * (buildings_co2 + electricity_heat_co2 + industry_co2 + transport_co2) / pop,
                                             emissions_kt = buildings_co2 + electricity_heat_co2 + industry_co2 + transport_co2))
}

# The units of a design with its outcome, the weights and, where the design asks for it, the
# outcome net of each unit's own linear trend fitted on the pre-period.
build_panel <- function(ch) {
  panel <- add_outcome(raw, ch$outcome) %>%
    filter(country %in% c(ch$treated, ch$comparison)) %>%
    group_by(country) %>%
    mutate(
      # mean emissions over the pre-period (kt), the weights of weights = pre_period_emissions
      pre_emissions = mean(emissions_kt[year %in% ch$pre]),
      # the unit's own linear trend, fitted on the pre-period
      pre_slope = {
        x <- year[year %in% ch$pre]
        y <- outcome_value[year %in% ch$pre]
        coef(lm(y ~ x))[["x"]]
      }) %>%
    ungroup()
  if (ch$trends == "fitted_on_pre_period") panel <- panel %>% mutate(outcome_value = outcome_value - pre_slope * year)
  panel %>% mutate(w = if (ch$weights == "pre_period_emissions") pre_emissions else 1)
}

# Equation (1): y_it = a_i + l_t + beta * D_it [+ covariates] + e_it,  D_it = 1[i = treated] * 1[t in post-period].
# With trends = in_regression, a_i + g_i * t in place of a_i (country[year]).
# Standard errors are clustered by unit, for reference only: with one treated unit the inference is the placebo test.
fit_did <- function(s, covariates, unit_trends) {
  if (!unit_trends) {
    switch(covariates,
      none = feols(outcome_value ~ D | country + year,
                   data = s, weights = ~w, cluster = ~country, notes = FALSE),
      degree_days = feols(outcome_value ~ D + hdd + cdd | country + year,
                   data = s, weights = ~w, cluster = ~country, notes = FALSE),
      gdp_population = feols(outcome_value ~ D + lgdp + lgdp_sq + lpop | country + year,
                   data = s, weights = ~w, cluster = ~country, notes = FALSE),
      gdp_population_degree_days = feols(outcome_value ~ D + lgdp + lgdp_sq + lpop + hdd + cdd | country + year,
                   data = s, weights = ~w, cluster = ~country, notes = FALSE))
  } else {
    switch(covariates,
      degree_days = feols(outcome_value ~ D + hdd + cdd | country[year] + year,
                   data = s, weights = ~w, cluster = ~country, notes = FALSE))
  }
}

# The same model without D, fitted on the pre-period only; its residuals for the treated unit give
# the pre-treatment RMSPE.
fit_pre <- function(s_pre, covariates, unit_trends) {
  if (!unit_trends) {
    switch(covariates,
      none = feols(outcome_value ~ 1 | country + year, data = s_pre, weights = ~w, notes = FALSE),
      degree_days = feols(outcome_value ~ hdd + cdd | country + year, data = s_pre, weights = ~w, notes = FALSE),
      gdp_population = feols(outcome_value ~ lgdp + lgdp_sq + lpop | country + year, data = s_pre, weights = ~w, notes = FALSE),
      gdp_population_degree_days = feols(outcome_value ~ lgdp + lgdp_sq + lpop + hdd + cdd | country + year, data = s_pre, weights = ~w, notes = FALSE))
  } else {
    switch(covariates,
      degree_days = feols(outcome_value ~ hdd + cdd | country[year] + year, data = s_pre, weights = ~w, notes = FALSE))
  }
}

# One estimate: beta of equation (1), its clustered standard error and the pre-treatment RMSPE of the
# unit treated in this fit. The estimation sample is the comparison years (the whole pre-period, or
# the reference years) and the post-period; the RMSPE always comes from the whole pre-period.
# `shift`, a hypothesized effect, is subtracted from the outcome of the actual treated unit in its
# post-period years; the test inversion uses it. The last factor of the RMSPE converts the treated
# unit's deviations from the mean of all units to deviations from the comparison units.
did_fit <- function(panel, ch, treated, comparison, shift = 0) {
  s_all <- panel %>%
    filter(country %in% c(treated, comparison), year %in% c(ch$pre, ch$post)) %>%
    mutate(D = as.integer(country == treated & year %in% ch$post))
  stopifnot(nrow(s_all) == (length(comparison) + 1) * length(c(ch$pre, ch$post)))      # a balanced sample
  at <- s_all$country == ch$treated & s_all$year %in% ch$post
  s_all$outcome_value[at] <- s_all$outcome_value[at] - shift
  s <- filter(s_all, year %in% c(ch$baseline, ch$post))
  m <- fit_did(s, ch$covariates, ch$trends == "in_regression")
  stopifnot(nobs(m) == nrow(s))
  s_pre <- filter(s_all, year %in% ch$pre)
  m_pre <- fit_pre(s_pre, ch$covariates, ch$trends == "in_regression")
  e         <- resid(m_pre)[s_pre$country == treated]
  w_all     <- sum(s_pre$w[s_pre$year == ch$pre[1]])
  w_treated <- s_pre$w[s_pre$country == treated][1]
  tibble(estimate   = coef(m)[["D"]],
         se_cluster = se(m)[["D"]],
         pre_rmspe  = sqrt(mean(e^2)) * w_all / (w_all - w_treated))
}

# The placebo test, a permutation test over the units: each comparison unit in turn is treated as if
# it had the policy; its comparison group is the other comparison units and the treated unit. Row 1
# is the treated unit. `standardized` is the estimate divided by the pre-treatment RMSPE.
# `slope_tau` is the change in a unit's estimate when the treated unit's post-period outcomes are
# lowered by one unit of the outcome, from a second fit; the estimates are linear in this shift.
placebo_in_pool <- function(panel, ch) {
  runs <- vector("list", length(ch$comparison))
  for (k in seq_along(ch$comparison)) {
    j   <- ch$comparison[k]
    cmp <- c(setdiff(ch$comparison, j), ch$treated)
    at0 <- did_fit(panel, ch, j, cmp)
    at1 <- did_fit(panel, ch, j, cmp, shift = 1)
    stopifnot(abs(at1$pre_rmspe - at0$pre_rmspe) < 1e-10)
    runs[[k]] <- at0 %>% mutate(country = j, slope_tau = at1$estimate - at0$estimate)
  }
  t0 <- did_fit(panel, ch, ch$treated, ch$comparison)
  t1 <- did_fit(panel, ch, ch$treated, ch$comparison, shift = 1)
  stopifnot(abs(t1$estimate - t0$estimate + 1) < 1e-8)
  bind_rows(t0 %>% mutate(country = ch$treated, slope_tau = -1), bind_rows(runs)) %>%
    relocate(country) %>%
    mutate(standardized = estimate / pre_rmspe)
}

# Summary of the test, in two versions: with the estimate itself as the statistic and with the
# standardized estimate (names ending in _std). The p-value is the share of the n + 1 units with a
# statistic at least as large in absolute value as the treated unit's. The interval comes from test
# inversion: for a hypothesized average effect tau, tau is subtracted from the treated unit's
# post-period outcomes, so its statistic becomes b - tau and placebo j's becomes e_j + d_j * tau
# (d_j = slope_tau). tau is kept if the treated unit is then not the only most extreme of the n + 1
# units. When |d_j| < 1 the kept set runs from the smallest lower root to the largest upper root of
# |e_j + d_j tau| = |b - tau|; if that condition fails, no interval is given.
summarize_in_pool <- function(tab, is_log) {
  b <- tab$estimate[1]
  e <- tab$estimate[-1]
  d <- tab$slope_tau[-1]
  c <- tab$pre_rmspe[1] / tab$pre_rmspe[-1]
  closed     <- all(abs(d) < 1)
  closed_std <- all(abs(c * d) < 1)
  root1     <- (b + e) / (1 - d)
  root2     <- (b - e) / (1 + d)
  root1_std <- (b + c * e) / (1 - c * d)
  root2_std <- (b - c * e) / (1 + c * d)
  tibble(
    estimate     = b,
    percent      = if (is_log) 100 * (exp(b) - 1) else NA_real_,
    p            = mean(abs(tab$estimate) >= abs(tab$estimate[1])),
    ci_low       = if (closed) min(pmin(root1, root2)) else NA_real_,
    ci_high      = if (closed) max(pmax(root1, root2)) else NA_real_,
    p_std        = mean(abs(tab$standardized) >= abs(tab$standardized[1])),
    ci_std_low   = if (closed_std) min(pmin(root1_std, root2_std)) else NA_real_,
    ci_std_high  = if (closed_std) max(pmax(root1_std, root2_std)) else NA_real_,
    ci_level     = 1 - 1 / nrow(tab),
    n_comparison = nrow(tab) - 1,
    se_cluster   = tab$se_cluster[1],
    pre_rmspe    = tab$pre_rmspe[1]
  )
}

# One design: the estimate with the inference the design asks for.
did_estimate <- function(ch) {
  is_log <- !ch$outcome %in% c("co2_per_capita", "co2_per_capita_four_sectors")
  panel  <- build_panel(ch)
  if (ch$inference == "placebo_treated_in_pool") {
    result <- summarize_in_pool(placebo_in_pool(panel, ch), is_log)
  } else if (ch$inference == "none") {
    fit <- did_fit(panel, ch, ch$treated, ch$comparison)
    result <- tibble(estimate = fit$estimate, percent = if (is_log) 100 * (exp(fit$estimate) - 1) else NA_real_,
                     p = NA_real_, ci_low = NA_real_, ci_high = NA_real_, p_std = NA_real_,
                     ci_std_low = NA_real_, ci_std_high = NA_real_, ci_level = NA_real_,
                     n_comparison = length(ch$comparison), se_cluster = fit$se_cluster, pre_rmspe = fit$pre_rmspe)
  }
  # leave one comparison unit out at a time: the range of the estimate
  if (isTRUE(ch$leave_one_out)) {
    loo <- map_dbl(ch$comparison, function(j) {
      ch_j <- ch
      ch_j$comparison <- setdiff(ch$comparison, j)
      did_fit(filter(panel, country != j), ch_j, ch$treated, ch_j$comparison)$estimate
    })
    result <- result %>% mutate(loo_min = min(loo), loo_max = max(loo))
  }
  result
}

# Equation (2): y_it = a_i + l_t + sum_tau beta_tau * 1[i = treated] * 1[t = tau] [+ covariates] + e_it,
# one coefficient for the treated unit in each year, `ref_year` omitted as the reference year.
fit_event <- function(s, covariates, ref_year) {
  switch(covariates,
    degree_days = feols(outcome_value ~ i(year, treated_unit, ref = ref_year) + hdd + cdd | country + year,
                 data = s, weights = ~w, cluster = ~country, notes = FALSE))
}

# Equation (2) on every panel year from the first pre-period year on, the excluded years included
# (each year has its own coefficient). The last pre-period year is the omitted year in the
# regression; `coef` is re-centred so that the comparison years average zero.
event_study <- function(ch) {
  panel    <- build_panel(ch)
  ref_year <- max(ch$pre)
  es_years <- sort(unique(raw$year))
  es_years <- es_years[es_years >= min(ch$pre)]
  es_data  <- panel %>% filter(year %in% es_years) %>% mutate(treated_unit = as.integer(country == ch$treated))
  es       <- fit_event(es_data, ch$covariates, ref_year)
  tibble(year = c(as.integer(str_extract(names(coef(es))[str_detect(names(coef(es)), "treated_unit")], "\\d{4}")), ref_year),
         coef_ref_last_pre_year = c(unname(coef(es)[str_detect(names(coef(es)), "treated_unit")]), 0)) %>%
    arrange(year) %>%
    mutate(coef = coef_ref_last_pre_year - mean(coef_ref_last_pre_year[year %in% ch$baseline]),
           period = case_when(year %in% ch$pre ~ "pre", year %in% ch$post ~ "post", TRUE ~ "not used"))
}

# ---- The estimates of the run, in its order ----------------------------------------------------

comparison_1 <- c("Australia", "Austria", "Bulgaria", "Canada", "Czech Republic", "Denmark", "Finland", "France",
    "Greece", "Hungary", "Ireland", "Italy", "Netherlands", "New Zealand", "Norway", "Poland",
    "Portugal", "Romania", "Slovak Republic", "Spain", "Sweden", "United States")      # 22 units
comparison_2 <- c("Australia", "Canada", "New Zealand", "Norway", "United States", "Italy", "Portugal", "Greece",
    "Ireland", "Spain", "Finland", "Hungary", "Bulgaria", "Romania", "Slovak Republic")      # 15 units
comparison_3 <- c("Australia", "Canada", "New Zealand", "Norway", "United States")      # 5 units

results <- list()

# step5_01: the main estimate
step5_01 <- list(
  treated    = "Germany",
  comparison = comparison_1,
  outcome    = "log_co2_per_capita_four_sectors",
  pre        = 2000:2010,
  post       = 2011:2019,
  baseline   = 2000:2010,      # the post-period is compared with the pre-period mean
  covariates = "degree_days", weights = "none", trends = "none",
  inference  = "placebo_treated_in_pool")
results[["step5_01"]] <- did_estimate(step5_01)

# step6_01: a check of step 6: date_placebo_2006
# a date placebo: the policy start is moved to 2006
step6_01 <- list(
  treated    = "Germany",
  comparison = comparison_1,
  outcome    = "log_co2_per_capita_four_sectors",
  pre        = 2000:2005,
  post       = 2006:2010,
  baseline   = 2000:2005,      # the post-period is compared with the pre-period mean
  covariates = "degree_days", weights = "none", trends = "none",
  inference  = "placebo_treated_in_pool")
results[["step6_01"]] <- did_estimate(step6_01)

# step6_02: a check of step 6: uncovered_outcome_transport
step6_02 <- list(
  treated    = "Germany",
  comparison = comparison_1,
  outcome    = "log_transport_co2",
  pre        = 2000:2010,
  post       = 2011:2019,
  baseline   = 2000:2010,      # the post-period is compared with the pre-period mean
  covariates = "degree_days", weights = "none", trends = "none",
  inference  = "placebo_treated_in_pool")
results[["step6_02"]] <- did_estimate(step6_02)

# step6_03: a check of step 6: reference_2010
step6_03 <- list(
  treated    = "Germany",
  comparison = comparison_1,
  outcome    = "log_co2_per_capita_four_sectors",
  pre        = 2000:2010,
  post       = 2011:2019,
  baseline   = 2010,      # the post-period is compared with these reference years
  covariates = "degree_days", weights = "none", trends = "none",
  inference  = "placebo_treated_in_pool")
results[["step6_03"]] <- did_estimate(step6_03)

# step6_04: a check of step 6: reference_2006_2008
step6_04 <- list(
  treated    = "Germany",
  comparison = comparison_1,
  outcome    = "log_co2_per_capita_four_sectors",
  pre        = 2000:2010,
  post       = 2011:2019,
  baseline   = 2006:2008,      # the post-period is compared with these reference years
  covariates = "degree_days", weights = "none", trends = "none",
  inference  = "placebo_treated_in_pool")
results[["step6_04"]] <- did_estimate(step6_04)

# step6_05: a check of step 6: no_covariates
step6_05 <- list(
  treated    = "Germany",
  comparison = comparison_1,
  outcome    = "log_co2_per_capita_four_sectors",
  pre        = 2000:2010,
  post       = 2011:2019,
  baseline   = 2000:2010,      # the post-period is compared with the pre-period mean
  covariates = "none", weights = "none", trends = "none",
  inference  = "placebo_treated_in_pool")
results[["step6_05"]] <- did_estimate(step6_05)

# step6_06: a check of step 6: no_grid_neighbours
step6_06 <- list(
  treated    = "Germany",
  comparison = comparison_2,
  outcome    = "log_co2_per_capita_four_sectors",
  pre        = 2000:2010,
  post       = 2011:2019,
  baseline   = 2000:2010,      # the post-period is compared with the pre-period mean
  covariates = "degree_days", weights = "none", trends = "none",
  inference  = "placebo_treated_in_pool")
results[["step6_06"]] <- did_estimate(step6_06)

# step6_07: a check of step 6: non_EU_developed_only
step6_07 <- list(
  treated    = "Germany",
  comparison = comparison_3,
  outcome    = "log_co2_per_capita_four_sectors",
  pre        = 2000:2010,
  post       = 2011:2019,
  baseline   = 2000:2010,      # the post-period is compared with the pre-period mean
  covariates = "degree_days", weights = "none", trends = "none",
  inference  = "placebo_treated_in_pool")
results[["step6_07"]] <- did_estimate(step6_07)

# step6_08: a check of step 6: gdp_population_covariates
step6_08 <- list(
  treated    = "Germany",
  comparison = comparison_1,
  outcome    = "log_co2_per_capita_four_sectors",
  pre        = 2000:2010,
  post       = 2011:2019,
  baseline   = 2000:2010,      # the post-period is compared with the pre-period mean
  covariates = "gdp_population", weights = "none", trends = "none",
  inference  = "placebo_treated_in_pool")
results[["step6_08"]] <- did_estimate(step6_08)

# step6_09: a check of step 6: level_outcome
step6_09 <- list(
  treated    = "Germany",
  comparison = comparison_1,
  outcome    = "co2_per_capita_four_sectors",
  pre        = 2000:2010,
  post       = 2011:2019,
  baseline   = 2000:2010,      # the post-period is compared with the pre-period mean
  covariates = "degree_days", weights = "none", trends = "none",
  inference  = "placebo_treated_in_pool")
results[["step6_09"]] <- did_estimate(step6_09)

# step6_10: a check of step 6: electricity_heat_total_not_per_capita
step6_10 <- list(
  treated    = "Germany",
  comparison = comparison_1,
  outcome    = "log_electricity_heat_co2",
  pre        = 2000:2010,
  post       = 2011:2019,
  baseline   = 2000:2010,      # the post-period is compared with the pre-period mean
  covariates = "degree_days", weights = "none", trends = "none",
  inference  = "placebo_treated_in_pool")
results[["step6_10"]] <- did_estimate(step6_10)

# step6_11: a check of step 6: trend_fitted_on_pre_period
step6_11 <- list(
  treated    = "Germany",
  comparison = comparison_1,
  outcome    = "log_co2_per_capita_four_sectors",
  pre        = 2000:2010,
  post       = 2011:2019,
  baseline   = 2000:2010,      # the post-period is compared with the pre-period mean
  covariates = "degree_days", weights = "none", trends = "fitted_on_pre_period",
  inference  = "placebo_treated_in_pool")
results[["step6_11"]] <- did_estimate(step6_11)

# step6_12: a check of step 6: trend_in_regression
step6_12 <- list(
  treated    = "Germany",
  comparison = comparison_1,
  outcome    = "log_co2_per_capita_four_sectors",
  pre        = 2000:2010,
  post       = 2011:2019,
  baseline   = 2000:2010,      # the post-period is compared with the pre-period mean
  covariates = "degree_days", weights = "none", trends = "in_regression",
  inference  = "placebo_treated_in_pool")
results[["step6_12"]] <- did_estimate(step6_12)

# step6_13: a check of step 6: gdp_population_degree_days
step6_13 <- list(
  treated    = "Germany",
  comparison = comparison_1,
  outcome    = "log_co2_per_capita_four_sectors",
  pre        = 2000:2010,
  post       = 2011:2019,
  baseline   = 2000:2010,      # the post-period is compared with the pre-period mean
  covariates = "gdp_population_degree_days", weights = "none", trends = "none",
  inference  = "placebo_treated_in_pool")
results[["step6_13"]] <- did_estimate(step6_13)

# step6_14: a check of step 6: leave_one_out
step6_14 <- list(
  treated    = "Germany",
  comparison = comparison_1,
  outcome    = "log_co2_per_capita_four_sectors",
  pre        = 2000:2010,
  post       = 2011:2019,
  baseline   = 2000:2010,      # the post-period is compared with the pre-period mean
  covariates = "degree_days", weights = "none", trends = "none",
  inference  = "none",
  leave_one_out = TRUE)
results[["step6_14"]] <- did_estimate(step6_14)

# step6_15: a check of step 6: electricity_heat_per_capita
step6_15 <- list(
  treated    = "Germany",
  comparison = comparison_1,
  outcome    = "log_co2_per_capita",
  pre        = 2000:2010,
  post       = 2011:2019,
  baseline   = 2000:2010,      # the post-period is compared with the pre-period mean
  covariates = "degree_days", weights = "none", trends = "none",
  inference  = "placebo_treated_in_pool")
results[["step6_15"]] <- did_estimate(step6_15)

# step6_16: a check of step 6: emission_weights
step6_16 <- list(
  treated    = "Germany",
  comparison = comparison_1,
  outcome    = "log_co2_per_capita_four_sectors",
  pre        = 2000:2010,
  post       = 2011:2019,
  baseline   = 2000:2010,      # the post-period is compared with the pre-period mean
  covariates = "degree_days", weights = "pre_period_emissions", trends = "none",
  inference  = "placebo_treated_in_pool")
results[["step6_16"]] <- did_estimate(step6_16)

# step7_01: an estimate of step 7
step7_01 <- list(
  treated    = "Germany",
  comparison = comparison_1,
  outcome    = "log_co2_per_capita_four_sectors",
  pre        = 2000:2010,
  post       = 2011:2014,
  baseline   = 2000:2010,      # the post-period is compared with the pre-period mean
  covariates = "degree_days", weights = "none", trends = "none",
  inference  = "placebo_treated_in_pool")
results[["step7_01"]] <- did_estimate(step7_01)

# step7_02: an estimate of step 7
step7_02 <- list(
  treated    = "Germany",
  comparison = comparison_1,
  outcome    = "log_co2_per_capita_four_sectors",
  pre        = 2000:2010,
  post       = 2015:2019,
  baseline   = 2000:2010,      # the post-period is compared with the pre-period mean
  covariates = "degree_days", weights = "none", trends = "none",
  inference  = "placebo_treated_in_pool")
results[["step7_02"]] <- did_estimate(step7_02)

# ---- Tables ------------------------------------------------------------------------------------
dir.create(output_dir, showWarnings = FALSE, recursive = TRUE)
results <- bind_rows(results, .id = "call")
write_csv(results, file.path(output_dir, "analysis_results.csv"))
write_csv(event_study(step5_01), file.path(output_dir, "analysis_event_study.csv"))
print(as.data.frame(results), digits = 4)
