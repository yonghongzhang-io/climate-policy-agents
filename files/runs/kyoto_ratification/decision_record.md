# Decision record

Rendered by the pipeline from the eight step files of `/workspace/state/`; each field is shown with the step that decided it.

**Identification unresolved in step 2.** Step 2 recorded a concern that its evidence leaves open; without step 8's judgement after the checks, the estimate below is a comparison and not an identified effect of the policy. Reason: True. The comparison pool consists of much poorer, faster-growing economies (GDP per capita about 10k vs 31k for the main cohort). The only long pre-series (Australia, 2007 cohort) declines by about 2-3.5 log points a year relative to the controls from 2002 to 2006, and the main 2002 cohort has a single pre-difference (-0.03) with no test power. Anticipation from 1997 cannot be checked, and EU policies coincide with the treatment. Whether covariates or trends in step 3 can answer T1 remains to be seen. Step 8 should revisit this.

**Identification after the checks (step 8): unresolved.** Reason: Step 2 judged identification unresolved, and the checks do not change that. The placebo step6_01 finds no pre-ratification decline, but it rests on one year with low power. The pre-period leads are sparse. Step6_04 shows that the sign depends on the trend assumption. Step6_05 places most of the effect in the crisis and ETS years. The confounding from the EU ETS and transition restructuring (step7_03, step7_04) remains.

Return from step 2 to step 1: not used.

## 1. Data and treatment (treated unit, comparison group, outcome, periods, target parameter)

- **sample**: analysis_sample
  - Reason: This is the authors' analysis sample of 41 countries with mean log total CO2 of at least 10. It drops micro-states such as Malta, Luxembourg, Iceland and Costa Rica, whose emissions are tiny and noisy. It still keeps 27 countries with a target and 14 without one (Argentina, Brazil, Chile, China, Colombia, India, Indonesia, Mexico, Peru, Saudi Arabia, South Africa, South Korea, Turkey, United States).
- **treatment_column**: adoption_year
  - Reason: This is the only column available. It codes the year of ratification for Annex B countries and 0 for countries without a target, so it measures the binding commitment, not just being a party to the Protocol. Non-Annex-B countries that ratified (China, India, Brazil, Mexico and others) are therefore controls: they are members without a binding obligation.
- **policy_year**: null
  - Reason: The roster is dated (staggered adoption years from 2001 to 2007), so the instruction sets this to null.
- **years**: [2000, 2012]
  - Reason: 2000 is the first year in the panel. The window ends in 2012 because that is when the first commitment period (2008-2012) ends, which is what the fixed annex_b_target classification describes. Canada's withdrawal took effect on 15 Dec 2012. Japan, New Zealand and Russia took no target for the second period, and the Doha amendment only entered into force at the end of 2020. Treating the roster as absorbing up to 2021 would mislabel post-2012 country-years as bound by a commitment. Canada's withdrawal falls in the last two weeks of 2012, so I count it as treated through 2012.
- **outcome_sector**: four_sectors
  - Reason: The case defines the outcome as CO2 from all four sectors.
- **outcome_scale**: log
  - Reason: Log total emissions answer 'by how much' as an approximate percent change in a country's own emissions. This matches the case, since Kyoto targets were set on national totals relative to 1990, not per capita. Log per capita is a natural robustness check because it removes differences in population growth.
- **estimand**: ATT(g,t) = E[Y_it(g) - Y_it(0) | G_i = g], where Y_it is log(1 + total CO2 in kt) from buildings, electricity and heat, industry and transport for country i in year t; G_i is the year country i ratified the Kyoto Protocol while holding an Annex B target (from the adoption_year column of kyoto_ratification_roster.csv); and Y_it(0) is the outcome with no Kyoto commitment. The target is the overall ATT = sum over (g,t) with t >= g, t <= 2012, of w_{g,t} ATT(g,t). Each country with a target gets equal weight, and within its cohort each of its post-ratification years from 2000-2012 also gets equal weight. In words: the average gap, over the treated countries and their post-ratification years up to 2012, between log total four-sector CO2 and what it would have been without the commitment. Times 100, this is about a percent change. Countries with no target (no Annex B target, or never ratified, such as the United States) are the comparison and contribute only their untreated outcomes.
- **target_horizon**: {"kind": "all_post"}
  - Reason: The full retained post-period (from ratification to 2012) covers the whole interval in which the commitment was binding. Choosing single event years would add little and would cost power, given the short window.
- **Sample that entered the estimation** (printed by the estimate tool for the main estimate): Sample: 41 units (27 treated within the window in 5 cohorts; 14 not treated within the window), years 2000 to 2012, 533 rows
- Further reasoning, partial_year: Ratification usually happened partway through the year (the EU, Japan and others in mid-2002). Following the roster, the ratification year counts as year 0 and is treated. This tends to weaken the effect in year 0.
- Further reasoning, early_responses: The Protocol was signed in 1997, so countries may have adjusted before ratifying. With the panel starting in 2000, the 2002 cohort has only two pre-years and the 2001 cohort (Czech Republic, Romania) only one, so anticipation cannot be tested well. The binding obligation also began later: entry into force in 2005 and the commitment period in 2008. That means ratification-dated effects may build up over time rather than appear at once. Step 2 should decide on an anticipation allowance.
- **Evidence from the tool:**
  - 
  > {
  >   "roster_timing": "From inspect_data, the analysis-sample cohorts are: 2001 (Czech Republic, Romania), 2002 (Austria, Belgium, Bulgaria, Canada, Denmark, Finland, France, Germany, Greece, Hungary, Ireland, Italy, Japan, Netherlands, New Zealand, Norway, Poland, Portugal, Slovak Republic, Spain, Sweden, United Kingdom), 2003 (Switzerland), 2004 (Russia), 2007 (Australia). 14 countries have adoption_year 0. Outside the analysis sample, the panel also has Croatia 2007, Lithuania 2003, Estonia/Iceland/Latvia/Luxembourg/Slovenia 2002, and Malta and Costa Rica at 0.",
  >   "panel": "From inspect_data: a balanced panel of 50 countries, 2000-2021, 1,100 rows, no missing emissions; log_* = log(1 + x).",
  >   "canada": "From inspect_data: Canada's series covers 2000-2021, and its roster adoption is 2002. Its withdrawal (15 Dec 2012) comes from the codebook."
  > }
- **Open points and checks the tools do not offer:**
  - The binding commitment was in force from 2005 and binding over 2008-2012, but treatment is dated from ratification as the case specifies. The tools cannot recode the treatment to start in 2005 or 2008.
  - With a 2000 start there are only two pre-treatment years for most countries with a target, so parallel trends can barely be checked.
  - Within-year timing of ratification (partial year 0) cannot be modelled with annual data.
- **Issues recorded by this step:**
  - step 2, field anticipation: Assess anticipation in light of the 1997 signing, and the short pre-period (1-2 pre-years for the 2001/2002 cohorts). Reason: Ratification-dated treatment may miss earlier adjustments, and pre-trend tests have very little power.
  - step 2, field threats: Account for the EU ETS (2005) and other EU instruments that coincide with Kyoto for EU members, and for the non-random composition of the control group (large emerging economies plus the US). Reason: Confounding policies and diverging growth paths could bias the ATT.
  - step 6, field robustness_checks: Re-estimate on log_per_capita, and over 2000-2021 to check sensitivity to the cutoff. Reason: Both the end year and the scale are judgment calls.

## 2. Identification assumptions

- **excluded_units**: []
  - Reason: No exclusions. The analysis sample already removes micro-emitters. Dropping controls would shrink an already small 14-country pool, and dropping transition economies or the EU is a substantive restriction better tested as robustness (T3, T4) than imposed in the main design.
- **comparison_rule**: never_treated
  - Reason: never_treated: within 2000-2012 every target country ratified by 2007, so not-yet-treated controls are only Annex B countries before ratification. Their pre-ratification years follow the 1997 signing and may already reflect anticipation (T2). The never-treated pool contributes only untreated outcomes and is the same for every cohort. The two pretrend runs were almost identical (2002 cohort: -0.0296 vs -0.0256), so the choice matters little for the descriptive contrasts.
- **parallel_trends**: For every cohort g in {2001,2002,2003,2004,2007} and every year t >= g with t <= 2012: E[Y_it(0) - Y_i,g-1(0) | G_i = g] = E[Y_it(0) - Y_i,g-1(0) | G_i = 0]. Here Y_it(0) is log(1 + four-sector CO2 kt) with no Annex B commitment, and G_i = 0 marks the 14 countries without a target. Applied to this policy: without their Kyoto commitments, Annex B ratifiers such as the EU members, Japan, Canada, Norway, Switzerland, Russia and Australia would have seen their log emissions change from their last pre-ratification year by the same average amount as the US and the non-Annex-B emerging economies (China, India, Brazil, Indonesia, Mexico, Saudi Arabia, South Korea, Turkey, South Africa, Argentina, Chile, Colombia, Peru).
  - Reason: This is the key identifying assumption. It is plausible only if, without Kyoto, rich Annex B countries' emissions would have moved like those of the emerging economies plus the US. The balance and the Australia pre-series argue against it without adjustment.
- **anticipation**: No anticipation: Y_it(g) = Y_it(0) for all t < g and every cohort g. In words, before the ratification year a country's emissions were not yet affected by its commitment. This is doubtful for Kyoto. Annex B targets were negotiated and signed in 1997, and EU burden-sharing (1998), the UK Climate Change Levy (2001) and the German eco-tax (1999) were set in motion before 2002. Every year of the panel (from 2000) therefore follows the signing. No anticipation allowance can be set: the 2001 cohort has one pre-year and the 2002 cohort two, so shifting the reference period earlier would leave no pre-period. Any pre-2002 response would be absorbed into the baseline and bias the ATT toward zero.
  - Reason: The 1997 signing predates the panel, so the assumption cannot be checked here. Any violation most likely biases toward zero.
- **spillovers**: SUTVA / no spillovers: the untreated outcome of a country without a target does not depend on the treatment of other countries. Formally Y_jt(0; D_-j) = Y_jt(0) for every j with G_j = 0, and a treated country's outcome depends only on its own G_i. For Kyoto this is threatened in two ways. (1) Carbon leakage: the commitments could move emissions-intensive production and trade to non-Annex-B controls (China, India, South Korea, etc.), raising Y_jt(0) of the controls and making the ATT too negative. (2) The Clean Development Mechanism: Annex B countries funded abatement projects in the controls (China, India, Brazil, Mexico), lowering control emissions and biasing the ATT toward zero. Spillovers between treated countries through the EU ETS market are part of the treated bundle, not a violation for the controls.
  - Reason: Leakage and the CDM work in opposite directions on control outcomes, so the net bias is unknown.
- **pretrend_evidence**: From pretrend_check (never_treated, no exclusions, 2000-2012, analysis sample), treated-minus-comparison differences in mean log emissions relative to the last pre-year were as follows. Cohort 2001 (Czech Republic, Romania): only 2000, normalised to 0, so there is no testable pre-period. Cohort 2002 (22 countries): 2000 = -0.0296, so the treated-control gap widened by about 3% from 2000 to 2001. Cohort 2003 (Switzerland): 2000 = 0.018, 2001 = 0.049. Cohort 2004 (Russia): 2000 = 0.046, 2001 = 0.056, 2002 = 0.028. Cohort 2007 (Australia): 2000 = 0.091, 2001 = 0.120, 2002 = 0.139, 2003 = 0.074, 2004 = 0.050, 2005 = 0.030, 2006 = 0. That is a steady decline of about 2-3.5 log points a year after 2002, consistent with the controls' faster emissions growth (the China/emerging-economy boom). The not_yet_treated run gave almost the same contrasts (2002 cohort: -0.0256), because all treated countries had ratified by 2007. The contrasts are unadjusted and come without standard errors. The longest pre-series, Australia's, shows a trend that diverges from the controls, and the main cohort has only one pre-difference. Flat or small differences could not establish parallel trends anyway.
- **balance**: From pretrend_check, last pre-year means (treated vs never-treated comparison): cohort 2001 log outcome 11.55 vs 12.55, GDP per capita 8,431 vs 10,137. Cohort 2002: 11.74 vs 12.54, GDP pc 31,365 vs 10,084. Cohort 2003: 10.66 vs 12.56, GDP pc 74,138 vs 10,122. Cohort 2004: 14.17 vs 12.60, GDP pc 6,370 vs 10,454. Cohort 2007: 12.78 vs 12.74, GDP pc 50,948 vs 11,704. Outside the transition-economy cohorts (2001, 2004), treated countries are 3-7 times richer than the comparison mean. The comparison group is mostly fast-growing middle-income emitters plus the US. Level differences are absorbed by unit fixed effects, but differences in income and growth stage suggest different emission trajectories (an EKC-type divergence).
- **threats**: 
  > [
  >   {
  >     "id": "T1",
  >     "threat": "Divergent growth paths: comparison countries (China, India, Indonesia, Saudi Arabia, Turkey and others) were on fast emission growth paths in the 2000s, unlike rich Annex B economies, so control trends overstate the counterfactual growth of treated countries and make the ATT too negative.",
  >     "check": "Step 3: GDP per capita covariates (log_gdp_per_capita / doubly robust) and unit linear trends in TWFE. Step 6: drop China/India or restrict to the US plus upper-middle-income controls, and compare estimates. Event-study leads for Australia/Russia/Switzerland."
  >   },
  >   {
  >     "id": "T2",
  >     "threat": "Anticipation from the 1997 signing and pre-2002 national climate policies, so the baseline years are already treated.",
  >     "check": "Cannot be tested with a 2000 panel start. Step 6: placebo_shift tests on later cohorts, and a comparison of year-0 and later event-time effects. Record in open."
  >   },
  >   {
  >     "id": "T3",
  >     "threat": "Confounding EU policies: the EU ETS (2005), appliance labels and MEPS, and the EU energy/climate package affect 18 of the 27 treated countries and coincide with the Kyoto treatment period. Not separable from Kyoto for EU members.",
  >     "check": "Step 7: heterogeneity for EU vs non-EU treated countries. Step 8: interpret the effect as a Kyoto-plus-EU-policy bundle for EU members."
  >   },
  >   {
  >     "id": "T4",
  >     "threat": "Transition-economy dynamics: Czech Republic, Romania, Bulgaria, Hungary, Poland, Slovak Republic and Russia were recovering from or restructuring after 1990s collapses. Their targets were slack ('hot air'), and their trends are driven by restructuring, not Kyoto.",
  >     "check": "Step 6/7: estimate excluding the transition economies, or by group (the developed list in country_groupings.csv)."
  >   },
  >   {
  >     "id": "T5",
  >     "threat": "Spillovers: carbon leakage raises control emissions (biasing the ATT away from zero), while CDM projects lower control emissions (biasing it toward zero).",
  >     "check": "Not directly testable with the tools. Step 6: drop large CDM hosts or trade-exposed controls (China, India, Brazil) as a sensitivity check. Recorded in open."
  >   },
  >   {
  >     "id": "T6",
  >     "threat": "Common shocks with unequal exposure: the 2008-2009 financial crisis hit Annex B economies harder than China/India, lowering treated emissions near the end of the window in a way unrelated to Kyoto.",
  >     "check": "Step 6: covariate adjustment for GDP, end the window in 2007, and look at the event-study profile around 2008-2009."
  >   },
  >   {
  >     "id": "T7",
  >     "threat": "Few comparison units (14) and singleton cohorts (2003, 2004, 2007) make the cohort-specific contrasts noisy, and inference depends on few clusters.",
  >     "check": "Step 4: cluster-robust/bootstrap inference with a small-cluster caveat."
  >   }
  > ]
- **identification_unresolved**: true
  - Reason: True. The comparison pool consists of much poorer, faster-growing economies (GDP per capita about 10k vs 31k for the main cohort). The only long pre-series (Australia, 2007 cohort) declines by about 2-3.5 log points a year relative to the controls from 2002 to 2006, and the main 2002 cohort has a single pre-difference (-0.03) with no test power. Anticipation from 1997 cannot be checked, and EU policies coincide with the treatment. Whether covariates or trends in step 3 can answer T1 remains to be seen. Step 8 should revisit this.
- **Evidence from the tool:**
  - 
  > {
  >   "source": "pretrend_check(excluded_units=[], comparison_rule=never_treated)",
  >   "result": "41 units, 27 treated in 5 cohorts (2001:2, 2002:22, 2003:1, 2004:1, 2007:1), 14 never treated, 533 rows. Pre-differences: 2002 cohort 2000=-0.0296; 2003 cohort 0.018, 0.049; 2004 cohort 0.046, 0.056, 0.028; 2007 cohort 0.091, 0.120, 0.139, 0.074, 0.050, 0.030. GDP per capita in the last pre-year: 2002 cohort 31,365 vs 10,084; 2007 cohort 50,948 vs 11,704."
  > }
  - 
  > {
  >   "source": "pretrend_check(excluded_units=[], comparison_rule=not_yet_treated)",
  >   "result": "2002 cohort 2000=-0.0256. 2001 cohort comparison GDP per capita 24,244 (includes later Annex B ratifiers). 2007 cohort identical to never_treated."
  > }
- **Open points and checks the tools do not offer:**
  - Anticipation from the 1997 signing cannot be tested: the panel starts in 2000, and the 2001/2002 cohorts have 1-2 pre-years.
  - The pretrend diagnostic has no standard errors or covariate adjustment, so I could not assess whether the pre-differences are significant.
  - The direction and size of spillovers (leakage vs CDM) on control-country emissions cannot be measured with the available tools.
  - The Kyoto effect cannot be separated from the EU ETS and other EU instruments for EU members within this design.
- **Issues recorded by this step:**
  - step 3, field covariate: Consider GDP per capita adjustment (doubly robust with log_gdp_per_capita) and/or unit-specific linear trends to address the divergent growth paths of comparison countries (T1, T6). Reason: Treated and comparison countries differ 3-7 fold in GDP per capita, and Australia's pre-series diverges from the controls.
  - step 6, field robustness_checks: Run sensitivity checks that exclude transition economies (T4), exclude China/India/Brazil (T1, T5), end the window in 2007 (T6), and use placebo_shift where pre-periods allow. Reason: These answer the threats that the main comparison leaves open.
  - step 7, field heterogeneity: Compare EU and non-EU treated countries, and developed and transition economies. Reason: The EU ETS and other EU instruments are bundled with Kyoto for EU members (T3).

## 3. Methodology (model specification, estimation)

- **estimator**: callaway_santanna
  - Reason: Adoption is staggered (2001-2007), and step 2 chose never_treated. With staggered timing and dynamic effects (effects are expected to build up toward entry into force in 2005 and the 2008-2012 commitment period), TWFE uses already-treated countries as controls and can give negative weights. Imputation requires not_yet_treated, which step 2 rejected because pre-ratification Annex B years may be anticipation-contaminated. Sun-Abraham and Callaway-Sant'Anna both allow never_treated. Only the group-time estimator accepts a covariate adjustment, which is needed against threat T1. It also gives clean cohort-time cells and an aggregation that matches the step 1 estimand.
- **covariate**: log_gdp_per_capita
  - Reason: Threat T1 from step 2: treated countries are 3-7 times richer in GDP per capita (2002 cohort 31,365 vs 10,084), and emission trajectories differ by development stage (EKC). Requiring parallel trends only among countries with similar baseline income makes the assumption more plausible. The policy cannot affect the covariate as used: the group-time estimator conditions on its value in the base year g-1, before ratification. Degree days were not chosen. Weather is exogenous, but a baseline weather value does not plausibly predict differences in emission trends, and adding it would only use up degrees of freedom with 14 controls. The quadratic GDP term is not available for this estimator.
- **trends**: none
  - Reason: Unit-specific trends are available only with two-way fixed effects, which is not chosen. Also, with 1-2 pre-years for 23 of 27 treated countries, a unit trend could not be estimated separately from the treatment effect. The covariate is the chosen way to address divergent trends. Linear trends in TWFE are left to step 6 as a sensitivity check.
- **covariate_adjustment**: outcome_regression
  - Reason: Outcome regression instead of doubly robust. Three cohorts are singletons (Switzerland, Russia, Australia) and one has two countries. A propensity score fitted cohort by cohort with 1-2 treated units against 14 controls is near-separable and unstable: Switzerland at 74k GDP per capita lies outside the control range. Outcome regression only needs the 14-country control regression of outcome changes on one covariate. Its cost is linear extrapolation where overlap is poor, which is recorded in open.
- **model**: Callaway-Sant'Anna group-time ATT with never-treated comparisons and outcome-regression covariate adjustment. For each cohort g in {2001,2002,2003,2004,2007} and each year t from 2000 to 2012: ATT(g,t) = E[Y_it - Y_i,g-1 | G_i=g] - E[m_gt(X_i,g-1) | G_i=g]. Y is log(1 + four-sector CO2 kt). The base (omitted) period is g-1. m_gt(x) is a linear regression of Y_jt - Y_j,g-1 on baseline log GDP per capita, fitted on the 14 never-treated countries only (G_j=0), and then averaged over the treated cohort's own baseline log GDP per capita. Comparison observations: only the never-treated countries (US plus 13 non-Annex-B economies), for every year 2000-2012. Already-treated countries are never used as controls, and not-yet-treated Annex B countries are not either, so no forbidden comparisons and no negative weights arise. Unit fixed effects are differenced out by the long difference from g-1. Aggregation follows the step 1 estimand: ATT(g,t) cells with t >= g and t <= 2012 are averaged with equal weight over each cohort's post-years, and the cohort averages are combined with weights proportional to cohort size (2001:2, 2002:22, 2003:1, 2004:1, 2007:1). Each treated country therefore counts equally, and the overall ATT is dominated by the 2002 cohort (22 of 27). Pre-period cells (t < g) are placebo ATTs that serve as the event-study leads. Event-time aggregates change composition across horizons: e=0..5 includes all cohorts, Australia drops out after e=5, Russia after e=8, Switzerland after e=9, the 2002 cohort after e=10, and e=11 is the 2001 cohort (Czech Republic, Romania) alone. Long-horizon event-study coefficients are therefore not comparable with short ones and should not be read as dynamics of a fixed group.
- **Equation as estimated by the tool**: ATT(g,t) = E[change in y | G=g] minus comparison change, covariate-adjusted when selected; simple post-adoption ATT weighted by cohort size
- **Event-study baseline as the tool computes it** (derived by the pipeline): varying pre-adoption base for pseudo-ATTs; last untreated year for post-adoption ATTs
- **Evidence from the tool:**
  - 
  > {
  >   "source": "step_2 pretrend_check(never_treated)",
  >   "result": "Last pre-year GDP per capita, treated vs comparison: 2001: 8,431 vs 10,137; 2002: 31,365 vs 10,084; 2003: 74,138 vs 10,122; 2004: 6,370 vs 10,454; 2007: 50,948 vs 11,704. The Australia (2007) pre-differences fall from 0.139 (2002) to 0 (2006), so the unadjusted trends diverge."
  > }
  - {"source": "step_1 inspect_data", "result": "Cohort sizes in the analysis sample: 2001:2, 2002:22, 2003:1, 2004:1, 2007:1; 14 never treated; window 2000-2012."}
- **Open points and checks the tools do not offer:**
  - Overlap in baseline GDP per capita is poor (Switzerland, Australia and Norway are far above every control except the US), so the outcome-regression adjustment relies on linear extrapolation.
  - GDP could respond to anticipation of the commitment after the 1997 signing. If so, even the baseline (g-1) covariate is not strictly free of policy effects.
  - Whether the tool aggregates the overall ATT as cohort-then-year averages (group aggregation) or as size-weighted (g,t) cells (simple aggregation) has to be confirmed in step 5. The two differ because cohorts have different numbers of post-years.
  - The 2001 cohort has base year 2000 and no pre-period leads, so its cells cannot be checked for pre-trends.
- **Issues recorded by this step:**
  - step 4, field inference: Use the country-level multiplier bootstrap with a caveat about 41 clusters, of which only 14 are controls, and about singleton cohorts. Reason: Inference rests on few comparison clusters, and the cohort-level cells are noisy.
  - step 6, field robustness_checks: Re-estimate (a) Callaway-Sant'Anna without a covariate, (b) doubly robust where it runs, (c) Sun-Abraham with never_treated, (d) TWFE with linear unit trends and with gdp_per_capita_quadratic, and (e) restrict controls to the richer ones or drop China/India. Reason: This checks whether the result depends on the outcome-regression extrapolation and the covariate choice, given poor income overlap.

## 4. Inference

- **inference**: country_multiplier_bootstrap
  - Reason: Step 3 chose the Callaway-Sant'Anna group-time estimator, which the tool pairs with a country-level multiplier bootstrap and a normal interval. The bootstrap reweights each country's estimated influence function with independent random multipliers. It keeps all of a country's years (2000-2012) together, so any serial correlation and heteroskedasticity within a country are allowed. Countries are assumed independent of each other.
- Further reasoning, clustering: There is one cluster per country: 41 in total, 27 with a target and 14 never-treated. Every ATT(g,t) cell and the overall aggregate are built from country-level long differences (Y_t minus Y_g-1). The outcome-regression step is fitted on the never-treated countries, and both pieces enter the influence function at the country level. So the reported SE reflects sampling variation in which countries were observed, not variation across years within a country.
- Further reasoning, p_value: The p-value is two-sided, for H0: overall ATT = 0. Here the overall ATT is the step 1 target: the average across treated countries of their post-ratification gaps through 2012, on the log(1+kt) scale of four-sector CO2. It equals 2*(1-Phi(|ATT_hat|/SE_boot)), and the interval is ATT_hat ± 1.96*SE_boot. The p-value tests only sampling noise under the identifying assumptions. It does not test parallel trends, no anticipation or no spillovers, and it cannot separate Kyoto from the EU ETS. If the step 5 tool also reports event-study coefficients, those intervals are pointwise unless it says they are simultaneous bands.
- Further reasoning, when_unreliable: (1) There are few clusters: 41 countries, of which only 14 are controls. The counterfactual trend and the outcome-regression coefficients rest on these 14 countries, and the US and China have large leverage. Normal intervals built from a bootstrap SE may then under-cover, so p-values near 0.05 should not be read as decisive. (2) The 2003, 2004 and 2007 cohorts each have one country (Switzerland, Russia, Australia), and the 2001 cohort has two. Each of their cells has an influence function driven by one or two units, so the cohort-level and long-horizon event-time SEs are unreliable, especially e=11, which is the 2001 cohort alone. Cohort-size weights limit how much these cells affect the overall ATT, which mostly reflects the 22-country 2002 cohort. (3) Poor overlap in baseline GDP per capita means the outcome regression extrapolates linearly. That model uncertainty is not in the SE. (4) Countries may be dependent through common shocks with unequal exposure (2008-09), EU-wide policies shared by 18 treated countries, and leakage or the CDM linking treated and control countries. Such dependence breaks the independent-countries assumption, and the true uncertainty is then larger. (5) The normal approximation needs the estimator to be roughly normal; with skewed influence from a few large emitters, that may not hold. (6) Bias from failures of identification (step 2 left identification_unresolved = true) is not part of the SE at all.
- **Evidence from the tool:**
  - {"source": "step_3 decisions", "result": "estimator = callaway_santanna, comparison never_treated, covariate log_gdp_per_capita, outcome_regression"}
  - 
  > {
  >   "source": "step_1 / step_2 pretrend_check",
  >   "result": "41 countries: 27 treated in cohorts 2001:2, 2002:22, 2003:1, 2004:1, 2007:1, plus 14 never-treated; window 2000-2012"
  > }
  - {"source": "codebook tool description", "result": "Group-time estimator: country-level multiplier bootstrap SE with a normal interval"}
- **Open points and checks the tools do not offer:**
  - No small-sample cluster correction (wild cluster bootstrap with few treated, randomization inference) is available in the tools. How well the normal interval covers with 14 control clusters cannot be checked.
  - Whether the tool's bootstrap also accounts for estimating the outcome-regression coefficients is not documented. This has to be confirmed from the step 5 output.
  - Dependence between countries through EU-wide policies, common shocks, leakage and the CDM cannot be modelled. The SE assumes independent countries.
- **Issues recorded by this step:**
  - step 5, field interval: Report the bootstrap SE, the two-sided p-value for overall ATT = 0 and the 95% normal interval. State whether the event-study bands are pointwise or uniform, and how many bootstrap draws were used. Reason: These are needed to interpret the inference correctly when there are few clusters.
  - step 6, field robustness_checks: Compare the bootstrap result with the country-clustered t interval from TWFE and the clustered normal interval from Sun-Abraham, and check that the estimate does not depend on leaving out any single control (for example China or the US). Reason: Inference rests on 14 control clusters with high-leverage countries.
  - step 8, field interpretation: Treat p-values near conventional thresholds as fragile, and do not interpret cohort-specific or e=11 estimates as precise. Reason: There are singleton cohorts and few clusters.

## 5. Estimates

- **estimate**: -0.1299106194657
  - Reason: This is the overall post-adoption ATT for the recorded design with no overrides: Callaway-Sant'Anna, never_treated comparisons, log_gdp_per_capita through outcome_regression, analysis sample, 2000-2012, log of four-sector CO2, target_horizon all_post. It is in log points (log of kt). The bootstrap SE is 0.0586007675243.
- **estimate_percent**: -12.182608093304
  - Reason: The tool reports 100*(exp(-0.1299)-1) = -12.18%. Under the identifying assumptions, emissions in countries with a target were about 12% lower after ratification, through 2012, than they would otherwise have been.
- **p_value**: 0.02663158445688
  - Reason: Two-sided test of ATT = 0 from the country-level multiplier bootstrap (9999 draws, clustered by country). Step 4 warned that a p-value near 0.05 is fragile with only 14 control clusters.
- **interval**: [-0.2447660132797, -0.01505522565166]
  - Reason: 95% normal interval: estimate ± 1.96 × bootstrap SE.
- **event_study**: 
  > step5_01/estimate/main (policy effect estimate): -0.1299 log points; standard_error 0.0586; p_value 0.0266; interval [-0.2448, -0.0151]
  > step5_01/by_years_since_adoption/-6 (event-time estimate): 0.0404 log points; years_since_adoption -6; standard_error 0.0230; cohorts 1; units 1
  > step5_01/by_years_since_adoption/-5 (event-time estimate): 0.0542 log points; years_since_adoption -5; standard_error 0.0206; cohorts 1; units 1
  > step5_01/by_years_since_adoption/-4 (event-time estimate): -0.0459 log points; years_since_adoption -4; standard_error 0.0173; cohorts 1; units 1
  > step5_01/by_years_since_adoption/-3 (event-time estimate): 0.0079 log points; years_since_adoption -3; standard_error 0.0102; cohorts 2; units 2
  > step5_01/by_years_since_adoption/-2 (event-time estimate): 0.0050 log points; years_since_adoption -2; standard_error 0.0220; cohorts 3; units 3
  > step5_01/by_years_since_adoption/-1 (event-time estimate): 0.0322 log points; years_since_adoption -1; standard_error 0.0183; cohorts 4; units 25
  > step5_01/by_years_since_adoption/0 (event-time estimate): 0.0116 log points; years_since_adoption 0; standard_error 0.0156; cohorts 5; units 27
  > step5_01/by_years_since_adoption/1 (event-time estimate): 0.0095 log points; years_since_adoption 1; standard_error 0.0222; cohorts 5; units 27
  > step5_01/by_years_since_adoption/2 (event-time estimate): -0.0261 log points; years_since_adoption 2; standard_error 0.0294; cohorts 5; units 27
  > step5_01/by_years_since_adoption/3 (event-time estimate): -0.0620 log points; years_since_adoption 3; standard_error 0.0371; cohorts 5; units 27
  > step5_01/by_years_since_adoption/4 (event-time estimate): -0.0792 log points; years_since_adoption 4; standard_error 0.0458; cohorts 5; units 27
  > step5_01/by_years_since_adoption/5 (event-time estimate): -0.1154 log points; years_since_adoption 5; standard_error 0.0545; cohorts 5; units 27
  > step5_01/by_years_since_adoption/6 (event-time estimate): -0.1591 log points; years_since_adoption 6; standard_error 0.0677; cohorts 4; units 26
  > step5_01/by_years_since_adoption/7 (event-time estimate): -0.1899 log points; years_since_adoption 7; standard_error 0.0882; cohorts 4; units 26
  > step5_01/by_years_since_adoption/8 (event-time estimate): -0.2307 log points; years_since_adoption 8; standard_error 0.0940; cohorts 4; units 26
  > step5_01/by_years_since_adoption/9 (event-time estimate): -0.2784 log points; years_since_adoption 9; standard_error 0.1051; cohorts 3; units 25
  > step5_01/by_years_since_adoption/10 (event-time estimate): -0.3205 log points; years_since_adoption 10; standard_error 0.1147; cohorts 2; units 24
  > step5_01/by_years_since_adoption/11 (event-time estimate): -0.5072 log points; years_since_adoption 11; standard_error 0.0749; cohorts 1; units 2
  > step5_01/by_cohort/2001 (cohort estimate): -0.1985 log points; cohort 2001; standard_error 0.0375; units 2
  > step5_01/by_cohort/2002 (cohort estimate): -0.1284 log points; cohort 2002; standard_error 0.0612; units 22
  > step5_01/by_cohort/2003 (cohort estimate): -0.0242 log points; cohort 2003; standard_error 0.0794; units 1
  > step5_01/by_cohort/2004 (cohort estimate): -0.1871 log points; cohort 2004; standard_error 0.0300; units 1
  > step5_01/by_cohort/2007 (cohort estimate): -0.0068 log points; cohort 2007; standard_error 0.0536; units 1
- Further reasoning, sample_match: The sample matches the question: 41 units and 533 rows, i.e. 27 treated countries in 5 cohorts (2001:2, 2002:22, 2003:1, 2004:1, 2007:1) and 14 never-treated controls (the US plus 13 non-Annex-B countries). All 27 treated units enter the estimate and 0 of 48 cells are missing. This is the same as steps 1-2.
- Further reasoning, aggregation: The tool describes the overall estimate as the 'average of the cohort-by-year effects after adoption, weighted by cohort size' (simple aggregation). The step 1 estimand instead gives every country equal weight with its years averaged inside the cohort (group aggregation). Under simple aggregation, cohorts with more post-years count for more. My own calculation, a size-weighted average of the printed cohort estimates, gives about -0.127 for group aggregation against the -0.130 reported. The difference is small, but the reported number is a slightly different weighting from the one step 1 stated.
- **Evidence from the tool:**
  - 
  > {
  >   "source": "step5_01 RESULT_JSON",
  >   "result": "estimate -0.1299106194657 log points, SE 0.0586007675243, p 0.02663158445688, 95% CI [-0.2447660132797, -0.01505522565166], estimate_percent -12.182608093304, target_horizon all_post, treated_entering 27"
  > }
  - 
  > {
  >   "source": "step5_01 by_years_since_adoption",
  >   "result": "The effects build up over time: e=0: 0.0116 (0.0156); e=2: -0.0261 (0.0294); e=5: -0.1154 (0.0545); e=8: -0.2307 (0.0940); e=10: -0.3205 (0.1147); e=11: -0.5072 (0.0749), from the 2001 cohort alone (2 units). The units behind each horizon change after e=5."
  > }
  - 
  > {
  >   "source": "step5_01 pre-adoption pseudo-ATTs (consecutive-year base)",
  >   "result": "e=-1: 0.0322 (0.0183), 25 units; e=-2: 0.0050 (0.0220), 3 units; e=-3: 0.0079 (0.0102), 2 units; e=-4: -0.0459 (0.0173), 1 unit; e=-5: 0.0542 (0.0206), 1 unit; e=-6: 0.0404 (0.0230), 1 unit. Leads -4 to -6 come only from Australia."
  > }
  - 
  > {
  >   "source": "step5_01 by_cohort",
  >   "result": "2001: -0.1985 (0.0375), 2 units; 2002: -0.1284 (0.0612), 22 units; 2003: -0.0242 (0.0794), Switzerland; 2004: -0.1871 (0.0300), Russia; 2007: -0.0068 (0.0536), Australia"
  > }
- **Open points and checks the tools do not offer:**
  - No joint test of the pre-period leads is reported, and the tool does not say whether the event-study SEs are pointwise or simultaneous bands. They are taken as pointwise.
  - The output does not say whether the bootstrap accounts for estimating the outcome-regression coefficients.
  - Group aggregation (equal country weight) is not available as a separate output. The -0.127 figure is my own calculation from the cohort estimates, without an SE.
  - The 2001 cohort has no testable pre-period, and the leads at e=-2 and earlier rest on 1-3 singleton-cohort countries. So the 2002 cohort's parallel trends rests on one pre-difference (e=-1: 0.0322, SE 0.0183).
- **Issues recorded by this step:**
  - step 6, field robustness_checks: Check whether the result depends on the timing of the build-up and on the 2008-09 crisis: end the window in 2007, drop transition economies, and run leave-one-out on major controls (China, US). Reason: The effect only appears from e=3-5 onward, the end of the window falls in the crisis years, and the cohorts with the largest effects are transition economies (2001: -0.199, Russia: -0.187).
  - step 8, field interpretation: Report that the overall estimate uses simple cohort-size-weighted (g,t) aggregation rather than the equal-country group aggregation in step 1 (about -0.127 by my calculation). Do not read e=11 (-0.507, 2 units) or the singleton-cohort leads as precise. Reason: Both the aggregation weights and the composition of each horizon affect how the numbers should be read.
- **Refused before the accepted submission (1):**
  - submit: omit event_study; the program copies verified rows from the main fit

## 6. Sensitivity analysis (robustness checks, sensitivity to violations of parallel trends)

- **robustness_checks**: 
  > [
  >   {
  >     "name": "date_placebo_shift1",
  >     "falsification": "date_placebo",
  >     "threat": "T2",
  >     "source_call": "step6_01",
  >     "overrides": {
  >       "placebo_shift": 1
  >     },
  >     "estimate": 0.03216355756406,
  >     "standard_error": 0.01799447105785,
  >     "p_value": 0.07387070757931,
  >     "interval": [
  >       -0.003104957630165,
  >       0.06743207275829
  >     ],
  >     "unit": "log points",
  >     "policy_years_in_fit": false,
  >     "hypothetical_dates": "2002 cohort moved to 2001 (22 units), Switzerland 2003 to 2002, Russia 2004 to 2003, Australia 2007 to 2006. Czech Republic and Romania are left out (no year before the moved date). Each cohort contributes one placebo year (2001, 2002, 2003, 2006); the last year used is 2006.",
  >     "reason": "Tests T2 and the pre-ratification part of T1. This is the only shift that keeps the 2002 cohort. The result is +3.3%, the opposite sign to the main effect and not significant at 5% (p=0.074). It equals the e=-1 lead in step5_01. It finds no pre-ratification decline that would mimic the effect, but it uses one year and has little power. It does not change the target and does not establish parallel trends."
  >   },
  >   {
  >     "name": "date_placebo_shift2",
  >     "falsification": "date_placebo",
  >     "threat": "T1",
  >     "source_call": "step6_10",
  >     "overrides": {
  >       "placebo_shift": 2
  >     },
  >     "estimate": -0.0009197143558222,
  >     "standard_error": 0.02567561300511,
  >     "p_value": 0.9714254539948,
  >     "interval": [
  >       -0.05124299112682,
  >       0.04940356241517
  >     ],
  >     "unit": "log points",
  >     "policy_years_in_fit": false,
  >     "hypothetical_dates": "Switzerland 2001 (actual 2003), Russia 2002 (actual 2004), Australia 2005 (actual 2007). Each contributes 2 placebo years. All 24 countries of the 2001 and 2002 cohorts are left out.",
  >     "reason": "The placebo is about 0, but it rests on 3 singleton countries and says nothing about the 2002 cohort that drives the ATT."
  >   },
  >   {
  >     "name": "cs_no_covariate",
  >     "threat": "T1",
  >     "source_call": "step6_02",
  >     "overrides": {
  >       "covariate": "none",
  >       "covariate_adjustment": null
  >     },
  >     "estimate": -0.2473338697876,
  >     "standard_error": 0.04481794791726,
  >     "p_value": 3.416440998935e-08,
  >     "interval": [
  >       -0.3351754335664,
  >       -0.1594923060087
  >     ],
  >     "unit": "log points",
  >     "reason": "Without GDP adjustment the estimate is -21.9% vs -12.2%. The income adjustment absorbs about half of the raw gap, so the result is very sensitive to how divergent growth paths are handled. The target is the same."
  >   },
  >   {
  >     "name": "sun_abraham_no_covariate",
  >     "threat": "T7",
  >     "source_call": "step6_03",
  >     "overrides": {
  >       "estimator": "sun_abraham",
  >       "covariate": "none",
  >       "covariate_adjustment": null
  >     },
  >     "estimate": -0.2473338697876,
  >     "standard_error": 0.04658066122964,
  >     "p_value": 1.097472171837e-07,
  >     "interval": [
  >       -0.3386302881737,
  >       -0.1560374514014
  >     ],
  >     "unit": "log points",
  >     "reason": "Sun-Abraham gives the same point estimate as step6_02, and its clustered SE (0.0466) is close to the multiplier-bootstrap SE (0.0448). Inference does not depend on the method among those available, though both rely on 14 control clusters (T7). Compare with step6_02, not with the covariate-adjusted main estimate."
  >   },
  >   {
  >     "name": "twfe_gdp_linear_unit_trends",
  >     "threat": "T1",
  >     "source_call": "step6_04",
  >     "overrides": {
  >       "estimator": "two_way_fixed_effects",
  >       "comparison_rule": "all_panel_comparisons",
  >       "covariate": "log_gdp_per_capita",
  >       "trends": "linear"
  >     },
  >     "estimate": 0.05817583053945,
  >     "standard_error": 0.01676109491005,
  >     "p_value": 0.001258228068383,
  >     "interval": [
  >       0.02430039410216,
  >       0.09205126697674
  >     ],
  >     "unit": "log points",
  >     "reason": "With unit linear trends the sign flips to +6.0%. For the 2002 cohort the trends are identified from 2 pre-years, and they absorb a gradually growing effect. Static TWFE with staggered adoption also uses already-treated comparisons, so this is not a clean ATT. Still, the result depends heavily on the counterfactual trend assumed."
  >   },
  >   {
  >     "name": "twfe_gdp_no_trends",
  >     "threat": "T1",
  >     "source_call": "step6_12",
  >     "overrides": {
  >       "estimator": "two_way_fixed_effects",
  >       "comparison_rule": "all_panel_comparisons",
  >       "covariate": "log_gdp_per_capita",
  >       "trends": "none"
  >     },
  >     "estimate": -0.1194656764053,
  >     "standard_error": 0.03997498817414,
  >     "p_value": 0.004774353205773,
  >     "interval": [
  >       -0.2002581412318,
  >       -0.03867321157874
  >     ],
  >     "unit": "log points",
  >     "reason": "This benchmark for step6_04 gives -11.3%, close to the main estimate. The sign flip in step6_04 therefore comes from the unit trends, not from switching estimator."
  >   },
  >   {
  >     "name": "cs_doubly_robust",
  >     "threat": "T1",
  >     "source_call": "step6_09",
  >     "overrides": {
  >       "covariate_adjustment": "doubly_robust"
  >     },
  >     "estimate": -0.08952702105932,
  >     "standard_error": 0.04240854368293,
  >     "p_value": 0.03476707224701,
  >     "interval": [
  >       -0.1726462393147,
  >       -0.00640780280399
  >     ],
  >     "unit": "log points",
  >     "reason": "Doubly robust gives -8.6%. The Switzerland cells are missing because of lack of overlap (26 of 27 treated enter). Same sign and significant, but smaller, so the outcome-regression extrapolation may overstate the effect."
  >   },
  >   {
  >     "name": "window_2000_2007",
  >     "threat": "T6",
  >     "source_call": "step6_05",
  >     "overrides": {
  >       "years": [
  >         2000,
  >         2007
  >       ]
  >     },
  >     "estimate": -0.04410597800585,
  >     "standard_error": 0.03224966426292,
  >     "p_value": 0.1714243312598,
  >     "interval": [
  >       -0.1073141584747,
  >       0.01910220246298
  >     ],
  >     "unit": "log points",
  >     "reason": "Ending before the crisis gives -4.3%, not significant. This changes the target: it drops the 2008-2012 commitment period and late event years. Most of the main effect comes from 2008-2012, when Kyoto binding and the crisis cannot be separated."
  >   },
  >   {
  >     "name": "window_2000_2021",
  >     "threat": "T6",
  >     "source_call": "step6_14",
  >     "overrides": {
  >       "years": [
  >         2000,
  >         2021
  >       ]
  >     },
  >     "estimate": -0.2417648409648,
  >     "standard_error": 0.08968392898699,
  >     "p_value": 0.007023178985487,
  >     "interval": [
  >       -0.4175421117714,
  >       -0.06598757015828
  >     ],
  >     "unit": "log points",
  >     "reason": "Extending to 2021 gives -21.5%, but this is a different question. It treats post-2012 years as committed after the first period expired and Canada withdrew, and it adds later policies. It is not a check on the target."
  >   },
  >   {
  >     "name": "exclude_transition_economies",
  >     "threat": "T4",
  >     "source_call": "step6_06",
  >     "overrides": {
  >       "excluded_units": [
  >         "Czech Republic",
  >         "Romania",
  >         "Bulgaria",
  >         "Hungary",
  >         "Poland",
  >         "Slovak Republic",
  >         "Russia"
  >       ]
  >     },
  >     "estimate": -0.09907832197533,
  >     "standard_error": 0.06959422777546,
  >     "p_value": 0.1545457351558,
  >     "interval": [
  >       -0.2354805019471,
  >       0.03732385799645
  >     ],
  >     "unit": "log points",
  >     "reason": "Without the 7 transition economies the estimate is -9.4% and the interval includes 0. This changes the target population to developed Annex B countries. Part of the main effect comes from restructuring economies with slack targets."
  >   },
  >   {
  >     "name": "exclude_china_india_brazil",
  >     "threat": "T5",
  >     "source_call": "step6_07",
  >     "overrides": {
  >       "excluded_units": [
  >         "China",
  >         "India",
  >         "Brazil"
  >       ]
  >     },
  >     "estimate": -0.1414419311164,
  >     "standard_error": 0.06753333259685,
  >     "p_value": 0.03622420550857,
  >     "interval": [
  >       -0.2738048307622,
  >       -0.009079031470574
  >     ],
  >     "unit": "log points",
  >     "reason": "Dropping the main CDM hosts and fast-growing controls (T5, T1) gives -13.2%, which is stable. This does not rule out leakage or CDM effects on the remaining controls."
  >   },
  >   {
  >     "name": "exclude_china",
  >     "threat": "T7",
  >     "source_call": "step6_13",
  >     "overrides": {
  >       "excluded_units": [
  >         "China"
  >       ]
  >     },
  >     "estimate": -0.1366661001687,
  >     "standard_error": 0.05763919074445,
  >     "p_value": 0.01773705107773,
  >     "interval": [
  >       -0.2496368381259,
  >       -0.02369536221159
  >     ],
  >     "unit": "log points",
  >     "reason": "Leave-one-out on a high-leverage control: -12.8%, which is stable."
  >   },
  >   {
  >     "name": "exclude_united_states",
  >     "threat": "T7",
  >     "source_call": "step6_11",
  >     "overrides": {
  >       "excluded_units": [
  >         "United States"
  >       ]
  >     },
  >     "estimate": -0.1738358573798,
  >     "standard_error": 0.0753684085459,
  >     "p_value": 0.02108372980446,
  >     "interval": [
  >       -0.3215552237018,
  >       -0.02611649105769
  >     ],
  >     "unit": "log points",
  >     "reason": "Leave-one-out on the only rich control: -16.0%. Without the US, the counterfactual for rich treated countries is extrapolated from middle-income controls. The size depends on a single cluster."
  >   },
  >   {
  >     "name": "log_per_capita",
  >     "threat": "T1",
  >     "source_call": "step6_08",
  >     "overrides": {
  >       "outcome_scale": "log_per_capita"
  >     },
  >     "estimate": -0.07895711890173,
  >     "standard_error": 0.04073309145184,
  >     "p_value": 0.05257415781645,
  >     "interval": [
  >       -0.1587925111263,
  >       0.0008782733228433
  >     ],
  >     "unit": "log points",
  >     "reason": "This is the scale check requested in step 1: -7.6% (p=0.053). The scale is comparable in log points but the target is different. About 4.6 log points of the total-emissions effect reflects slower population growth in treated countries, not policy."
  >   }
  > ]
  - Reason: Each step 2 threat is addressed. T1: step6_02, 09, 04, 12, 08, 10. T2: step6_01. T4: step6_06. T5: step6_07. T6: step6_05 and 14. T7: step6_03, 11, 13. T3 goes to step 7. The sign is negative in every check except the one with unit trends. Sizes range from -4% to -22%, and significance is lost with the 2007 window end and without transition economies, and is borderline per capita.
- **sensitivity_to_parallel_trends**: 
  > {
  >   "status": "not_available",
  >   "explanation": "The tools provide no formal bound on departures from parallel trends; the checks above are alternative specifications, not bounds. Informally: the 2002 cohort has one pre-difference (e=-1: +0.032, SE 0.018), and allowing linear differential trends (step6_04) reverses the sign. A differential trend of about 1-2 log points a year over the 6-8 average post-years would remove the -0.13 estimate, and the pre-period cannot rule out a trend of that size."
  > }
  - Reason: No bound tool is available. The informal reasoning is kept separate from the specification checks.
- **Evidence from the tool:**
  - {"source": "step6_01", "result": "placebo shift 1: 0.0322 (0.0180), p=0.074"}
  - {"source": "step6_10", "result": "placebo shift 2: -0.0009 (0.0257), 3 treated"}
  - {"source": "step6_02 / step6_03", "result": "no covariate: -0.2473"}
  - {"source": "step6_04 / step6_12", "result": "TWFE with trends: +0.0582; without trends: -0.1195"}
  - {"source": "step6_09", "result": "doubly robust: -0.0895"}
  - {"source": "step6_05 / step6_14", "result": "2000-2007: -0.0441; 2000-2021: -0.2418"}
  - {"source": "step6_06", "result": "without transition economies: -0.0991 (0.0696)"}
  - {"source": "step6_07 / step6_13 / step6_11", "result": "-0.1414 / -0.1367 / -0.1738"}
  - {"source": "step6_08", "result": "log per capita: -0.0790 (0.0407)"}
  - {"source": "step5_01", "result": "main: -0.1299 (0.0586)"}
- **Open points and checks the tools do not offer:**
  - 
  > {
  >   "falsification": "uncovered_outcome",
  >   "threat": "T3",
  >   "reason": "The Annex B target covers national total GHG across all sectors, so every outcome_sector the tool offers is covered and there is no uncovered outcome. Even a partly covered outcome would be a weak test, because each channel is plausible here: economy-wide fuel and sector substitution, energy prices through the EU ETS from 2005, economic activity and the 2008-09 crisis, and policies adopted together with Kyoto (EU MEPS and labels, national energy taxes). Movement or no movement would not be evidence either way."
  > }
  - T1: no formal parallel-trends bound (HonestDiD-type) is available.
  - T2: anticipation from the 1997 signing cannot be tested; the placebos cover only 2001-2006.
  - T5: spillovers (leakage vs CDM) cannot be measured; step6_07 only checks whether these controls drive the result.
  - T3: EU ETS and EU instruments are left to step 7.
  - T4: only the exclusion check was run. A separate transition-only estimate is left to step 7.
  - T7: no small-cluster correction (wild bootstrap or randomization inference) is available; leave-one-out covered only China and the US.
  - Unit trends are available only in static TWFE, so a heterogeneity-robust estimate with trend adjustment could not be run.
- **Issues recorded by this step:**
  - step 7, field heterogeneity: Compare EU and non-EU treated countries, and transition and developed economies, and look at timing before and after 2008. Reason: step6_06 and step6_05 show that the effect depends on transition economies and on 2008-2012. T3 is unresolved.
  - step 8, field identification_after_checks: Keep identification unresolved and report the range -4% to -22%, including the sign flip with unit trends. Reason: Results are highly sensitive to the assumed counterfactual trend, and no formal bound is available.
  - step 8, field interpretation: Note the population-growth component (step6_08) and the dependence on the US as the only rich control (step6_11). Reason: Both affect the stated size of the effect.
- **Refused before the accepted submission (1):**
  - submit: name each check and give its printed unit; address threats ['T7', 'T4'] under a check or open

## 7. Heterogeneity

- **heterogeneity**: 
  > step5_01/by_years_since_adoption/0 (event-time estimate): 0.0116 log points; years_since_adoption 0; standard_error 0.0156; cohorts 5; units 27
  > step5_01/by_years_since_adoption/1 (event-time estimate): 0.0095 log points; years_since_adoption 1; standard_error 0.0222; cohorts 5; units 27
  > step5_01/by_years_since_adoption/2 (event-time estimate): -0.0261 log points; years_since_adoption 2; standard_error 0.0294; cohorts 5; units 27
  > step5_01/by_years_since_adoption/3 (event-time estimate): -0.0620 log points; years_since_adoption 3; standard_error 0.0371; cohorts 5; units 27
  > step5_01/by_years_since_adoption/4 (event-time estimate): -0.0792 log points; years_since_adoption 4; standard_error 0.0458; cohorts 5; units 27
  > step5_01/by_years_since_adoption/5 (event-time estimate): -0.1154 log points; years_since_adoption 5; standard_error 0.0545; cohorts 5; units 27
  > step5_01/by_years_since_adoption/6 (event-time estimate): -0.1591 log points; years_since_adoption 6; standard_error 0.0677; cohorts 4; units 26
  > step5_01/by_years_since_adoption/7 (event-time estimate): -0.1899 log points; years_since_adoption 7; standard_error 0.0882; cohorts 4; units 26
  > step5_01/by_years_since_adoption/8 (event-time estimate): -0.2307 log points; years_since_adoption 8; standard_error 0.0940; cohorts 4; units 26
  > step5_01/by_years_since_adoption/9 (event-time estimate): -0.2784 log points; years_since_adoption 9; standard_error 0.1051; cohorts 3; units 25
  > step5_01/by_years_since_adoption/10 (event-time estimate): -0.3205 log points; years_since_adoption 10; standard_error 0.1147; cohorts 2; units 24
  > step5_01/by_years_since_adoption/11 (event-time estimate): -0.5072 log points; years_since_adoption 11; standard_error 0.0749; cohorts 1; units 2
  > step5_01/by_cohort/2001 (cohort estimate): -0.1985 log points; cohort 2001; standard_error 0.0375; units 2
  > step5_01/by_cohort/2002 (cohort estimate): -0.1284 log points; cohort 2002; standard_error 0.0612; units 22
  > step5_01/by_cohort/2003 (cohort estimate): -0.0242 log points; cohort 2003; standard_error 0.0794; units 1
  > step5_01/by_cohort/2004 (cohort estimate): -0.1871 log points; cohort 2004; standard_error 0.0300; units 1
  > step5_01/by_cohort/2007 (cohort estimate): -0.0068 log points; cohort 2007; standard_error 0.0536; units 1
  > step7_01/estimate/main (policy effect estimate): -0.1502 log points; standard_error 0.0567; p_value 0.0081; interval [-0.2614, -0.0390]
  > step7_02/estimate/main (policy effect estimate): -0.0646 log points; standard_error 0.0675; p_value 0.3387; interval [-0.1969, 0.0677]
  > step7_03/estimate/main (policy effect estimate): -0.2156 log points; standard_error 0.0378; p_value 0.0000; interval [-0.2897, -0.1415]
  > step7_04/estimate/main (policy effect estimate): -0.1197 log points; standard_error 0.0694; p_value 0.0847; interval [-0.2557, 0.0164]
  > step7_05/estimate/main (policy effect estimate): -0.0462 log points; standard_error 0.0703; p_value 0.5110; interval [-0.1839, 0.0915]
  > step7_03/by_years_since_adoption/-1 (event-time estimate): 0.0087 log points; years_since_adoption -1; standard_error 0.0213; cohorts 2; units 5
  > step7_03/by_years_since_adoption/5 (event-time estimate): -0.1867 log points; years_since_adoption 5; standard_error 0.0446; cohorts 3; units 7
  > step7_03/by_years_since_adoption/10 (event-time estimate): -0.4844 log points; years_since_adoption 10; standard_error 0.0697; cohorts 2; units 6
  > step7_04/by_years_since_adoption/-1 (event-time estimate): 0.0456 log points; years_since_adoption -1; standard_error 0.0216; cohorts 1; units 14
  > step7_04/by_years_since_adoption/5 (event-time estimate): -0.1063 log points; years_since_adoption 5; standard_error 0.0657; cohorts 1; units 14
  > step7_04/by_years_since_adoption/10 (event-time estimate): -0.3113 log points; years_since_adoption 10; standard_error 0.1306; cohorts 1; units 14
  > step7_05/by_years_since_adoption/5 (event-time estimate): -0.0535 log points; years_since_adoption 5; standard_error 0.0722; cohorts 3; units 6
  > step7_05/by_years_since_adoption/10 (event-time estimate): -0.1066 log points; years_since_adoption 10; standard_error 0.1437; cohorts 1; units 4
  - Reason: Timing: the step 5 event-time and cohort rows (step5_01) match the accepted outcome, window, sample and specification, so I use them directly. Effects are close to zero at e=0-1 (+0.012, +0.009), turn negative from e=2 and grow steadily, reaching -0.115 at e=5 and -0.320 at e=10. For the 2002 cohort, e>=6 corresponds to 2008-2012, so most of the effect falls in the commitment period, which coincides with the financial crisis (T6). This fits step6_05, where the 2000-2007 window gives -0.044. All 5 cohorts (27 countries) support horizons e=0-5. The 2007 cohort (Australia) drops out after e=5 and Russia after e=8. e=11 is the 2001 cohort alone (Czech Republic and Romania, 2 units), so it shows only those two countries, not long-run dynamics. Cohort estimates: three cohorts are singletons (Switzerland -0.024, Russia -0.187, Australia -0.007), so they describe individual countries only. Groups: the tool has no subgroup option, so I re-ran the accepted design (Callaway-Sant'Anna, never_treated, log GDP per capita by outcome regression, 2000-2012, log four-sector CO2), dropping treated countries outside each group. Every run keeps the same 14 controls. Each estimand is the ATT for that subgroup of treated countries, which is a different population from the overall target. EU treated (20 countries, step7_01): -0.150 (SE 0.057). Non-EU treated (7, step7_02): -0.065 (SE 0.067). Transition economies (7, step7_03): -0.216 (SE 0.038), and their gap grows steadily to -0.48 at e=10. EU developed / EU-15 in sample (14, all from the 2002 cohort, step7_04): -0.120 (SE 0.069, p=0.085). Non-EU developed (6, step7_05): -0.046 (SE 0.070). Developed overall (20) is in step6_06: -0.099 (SE 0.070). The ranking is transition > EU developed > non-EU developed. The EU/non-EU gap in the main split is partly driven by the 6 EU transition members. Among developed countries alone, EU members show about 7 log points more reduction than non-EU members (-0.120 vs -0.046). That fits a bundle of Kyoto plus EU instruments (ETS from 2005) (T3), but the intervals overlap heavily and I did not test the difference. In the developed subgroups, effects appear only from about e=5 onward. The pre-period leads at e=-1 are positive for EU developed (+0.046, SE 0.022) and transition (+0.009). The large and very precise transition effect is consistent with post-socialist restructuring and slack 'hot air' targets (T4), not only with a commitment response.
- **Evidence from the tool:**
  - 
  > {
  >   "source": "step5_01 by_years_since_adoption",
  >   "result": "e=0 0.0116 (0.0156); e=2 -0.0261 (0.0294); e=5 -0.1154 (0.0545), 27 units; e=6 -0.1591, 26 units; e=8 -0.2307 (0.0940); e=10 -0.3205 (0.1147), 24 units; e=11 -0.5072 (0.0749), 2 units"
  > }
  - {"source": "step5_01 by_cohort", "result": "2001 -0.1985 (2 units); 2002 -0.1284 (22); 2003 -0.0242 (1); 2004 -0.1871 (1); 2007 -0.0068 (1)"}
  - {"source": "step7_01", "result": "EU treated only (20 treated, 14 controls): -0.1502, SE 0.0567, p=0.008, CI [-0.261,-0.039]"}
  - {"source": "step7_02", "result": "Non-EU treated only (7): -0.0646, SE 0.0675, p=0.339, CI [-0.197,0.068]"}
  - 
  > {
  >   "source": "step7_03",
  >   "result": "Transition economies only (7: BG, CZ, HU, PL, RO, SK, RU): -0.2156, SE 0.0378, p<0.001; e=-1 +0.0087, e=5 -0.187, e=10 -0.484"
  > }
  - {"source": "step7_04", "result": "EU developed only (14, all in the 2002 cohort): -0.1197, SE 0.0694, p=0.085; e=-1 +0.0456 (0.0216), e=5 -0.106, e=10 -0.311"}
  - {"source": "step7_05", "result": "Non-EU developed only (6: CA, JP, NZ, NO, CH, AU): -0.0462, SE 0.0703, p=0.511"}
  - {"source": "step6_06", "result": "Developed treated only (transition excluded): -0.0991, SE 0.0696"}
  - 
  > {
  >   "source_designs": {
  >     "step7_01": {
  >       "sample": "analysis_sample",
  >       "treatment_column": "adoption_year",
  >       "policy_year": null,
  >       "years": [
  >         2000,
  >         2012
  >       ],
  >       "outcome_sector": "four_sectors",
  >       "outcome_scale": "log",
  >       "excluded_units": [
  >         "Canada",
  >         "Japan",
  >         "New Zealand",
  >         "Norway",
  >         "Switzerland",
  >         "Russia",
  >         "Australia"
  >       ],
  >       "estimator": "callaway_santanna",
  >       "covariate": "log_gdp_per_capita",
  >       "trends": "none",
  >       "covariate_adjustment": "outcome_regression",
  >       "target_horizon": {
  >         "kind": "all_post"
  >       },
  >       "treatment_file": "kyoto_ratification_roster.csv",
  >       "control_group": "never_treated"
  >     },
  >     "step7_02": {
  >       "sample": "analysis_sample",
  >       "treatment_column": "adoption_year",
  >       "policy_year": null,
  >       "years": [
  >         2000,
  >         2012
  >       ],
  >       "outcome_sector": "four_sectors",
  >       "outcome_scale": "log",
  >       "excluded_units": [
  >         "Austria",
  >         "Belgium",
  >         "Bulgaria",
  >         "Czech Republic",
  >         "Denmark",
  >         "Finland",
  >         "France",
  >         "Germany",
  >         "Greece",
  >         "Hungary",
  >         "Ireland",
  >         "Italy",
  >         "Netherlands",
  >         "Poland",
  >         "Portugal",
  >         "Romania",
  >         "Slovak Republic",
  >         "Spain",
  >         "Sweden",
  >         "United Kingdom"
  >       ],
  >       "estimator": "callaway_santanna",
  >       "covariate": "log_gdp_per_capita",
  >       "trends": "none",
  >       "covariate_adjustment": "outcome_regression",
  >       "target_horizon": {
  >         "kind": "all_post"
  >       },
  >       "treatment_file": "kyoto_ratification_roster.csv",
  >       "control_group": "never_treated"
  >     },
  >     "step7_03": {
  >       "sample": "analysis_sample",
  >       "treatment_column": "adoption_year",
  >       "policy_year": null,
  >       "years": [
  >         2000,
  >         2012
  >       ],
  >       "outcome_sector": "four_sectors",
  >       "outcome_scale": "log",
  >       "excluded_units": [
  >         "Austria",
  >         "Belgium",
  >         "Canada",
  >         "Denmark",
  >         "Finland",
  >         "France",
  >         "Germany",
  >         "Greece",
  >         "Ireland",
  >         "Italy",
  >         "Japan",
  >         "Netherlands",
  >         "New Zealand",
  >         "Norway",
  >         "Portugal",
  >         "Spain",
  >         "Sweden",
  >         "United Kingdom",
  >         "Switzerland",
  >         "Australia"
  >       ],
  >       "estimator": "callaway_santanna",
  >       "covariate": "log_gdp_per_capita",
  >       "trends": "none",
  >       "covariate_adjustment": "outcome_regression",
  >       "target_horizon": {
  >         "kind": "all_post"
  >       },
  >       "treatment_file": "kyoto_ratification_roster.csv",
  >       "control_group": "never_treated"
  >     },
  >     "step7_04": {
  >       "sample": "analysis_sample",
  >       "treatment_column": "adoption_year",
  >       "policy_year": null,
  >       "years": [
  >         2000,
  >         2012
  >       ],
  >       "outcome_sector": "four_sectors",
  >       "outcome_scale": "log",
  >       "excluded_units": [
  >         "Canada",
  >         "Japan",
  >         "New Zealand",
  >         "Norway",
  >         "Switzerland",
  >         "Russia",
  >         "Australia",
  >         "Bulgaria",
  >         "Czech Republic",
  >         "Hungary",
  >         "Poland",
  >         "Romania",
  >         "Slovak Republic"
  >       ],
  >       "estimator": "callaway_santanna",
  >       "covariate": "log_gdp_per_capita",
  >       "trends": "none",
  >       "covariate_adjustment": "outcome_regression",
  >       "target_horizon": {
  >         "kind": "all_post"
  >       },
  >       "treatment_file": "kyoto_ratification_roster.csv",
  >       "control_group": "never_treated"
  >     },
  >     "step7_05": {
  >       "sample": "analysis_sample",
  >       "treatment_column": "adoption_year",
  >       "policy_year": null,
  >       "years": [
  >         2000,
  >         2012
  >       ],
  >       "outcome_sector": "four_sectors",
  >       "outcome_scale": "log",
  >       "excluded_units": [
  >         "Austria",
  >         "Belgium",
  >         "Bulgaria",
  >         "Czech Republic",
  >         "Denmark",
  >         "Finland",
  >         "France",
  >         "Germany",
  >         "Greece",
  >         "Hungary",
  >         "Ireland",
  >         "Italy",
  >         "Netherlands",
  >         "Poland",
  >         "Portugal",
  >         "Romania",
  >         "Slovak Republic",
  >         "Spain",
  >         "Sweden",
  >         "United Kingdom",
  >         "Russia"
  >       ],
  >       "estimator": "callaway_santanna",
  >       "covariate": "log_gdp_per_capita",
  >       "trends": "none",
  >       "covariate_adjustment": "outcome_regression",
  >       "target_horizon": {
  >         "kind": "all_post"
  >       },
  >       "treatment_file": "kyoto_ratification_roster.csv",
  >       "control_group": "never_treated"
  >     }
  >   }
  > }
- **Open points and checks the tools do not offer:**
  - No test of the difference between subgroup estimates is available. The groups share the same 14 controls, so the estimates are correlated and I could not compute a difference SE.
  - A calendar-time aggregation (before vs after 2008) is not printed. Timing is inferred from event time, which is exact only for the 2002 cohort.
  - The Kyoto effect cannot be separated from the EU ETS for EU members. The EU vs non-EU comparison also mixes this with income levels, energy mix and composition (singleton Switzerland and Australia).
  - Subgroup-specific doubly robust or no-covariate variants were not run (call budget). The outcome-regression extrapolation for the rich non-EU countries (Switzerland, Norway, Australia) remains a concern.
  - Singleton-cohort and e=11 rows describe one or two countries and do not support general statements.
- **Issues recorded by this step:**
  - step 8, field interpretation: Report that the overall effect is concentrated in transition economies (-0.216) and in late event years (2008-2012), and that non-EU developed Annex B countries show a small, insignificant effect (-0.046). Describe the EU-developed estimate (-0.120) as a Kyoto-plus-EU-policy bundle. Reason: Subgroup ATTs in step7_01 to step7_05 and the event-time profile in step5_01 show where the average comes from. T3 and T4 explain the gaps through mechanisms other than Kyoto.
  - step 8, field identification_after_checks: Note the positive e=-1 lead for EU developed countries (+0.046, SE 0.022) and that the transition gap could reflect restructuring. Reason: The parallel-trends concerns differ by subgroup.

## 8. Interpretation (comparison with published estimates, discussion)

- **interpretation**: Identification is unresolved. Most controls are fast-growing emerging economies, plus the US. The 2002 cohort has one pre-year, anticipation since the 1997 signing cannot be tested, and 2008–2012 overlaps the financial crisis and the EU ETS. The main estimate (step5_01) is −0.130 log points (about −12%), bootstrap SE 0.059, 95% CI [−0.245, −0.015], p=0.027. The one-year placebo (step6_01) gives +0.032 (CI [−0.003, 0.067]): no decline before ratification, but low power. Checks with the same target change the size: −0.247 without the GDP adjustment, −0.090 doubly robust, and +0.058 with unit linear trends, which assume a different counterfactual and use policy years in the fit. The 2000–2007 window (−0.044) and the subgroups answer other questions. Neither a direction nor a size stands as the effect of the policy. The analysis does not establish that Kyoto commitments lowered emissions. The −12% holds only if trends are parallel after the GDP adjustment.
  - Reason: What the comparison identifies: if trends are parallel conditional on baseline log GDP per capita, with no anticipation and no spillovers, step5_01 gives the average gap between the actual and the no-commitment log of four-sector CO2 (log(1+kt) of total emissions) for the 27 Annex B ratifiers in their post-ratification years up to 2012. The tool weights (g,t) cells by cohort size. Step 5's group aggregation gives about −0.127 (its own calculation, no SE). Before the policy: the 2002 cohort has one lead, e=-1 +0.032 (SE 0.018, step5_01). EU developed countries have e=-1 +0.046 (SE 0.022, step7_04). Leads -4 to -6 come from Australia alone, and step 2 found that Australia's unadjusted gap fell by 2–3.5 log points a year. Robustness: step6_02 (−0.247) and step6_09 (−0.090) keep the target. Their spread shows that the result depends on how income-driven divergence is modelled. This is model uncertainty, not a bound. Step6_04 (+0.058, TWFE with unit linear trends) flips the sign. It is a static TWFE with already-treated comparisons, and its trends are fitted with policy years included, so it is not clean pre-period evidence. Still, step 6 notes that a differential trend of 1–2 log points a year would remove the estimate, and one pre-year cannot rule that out. Leave-one-out runs (step6_07 −0.141, step6_13 −0.137, step6_11 −0.174) keep the sign. Without the US, though, the counterfactual for rich treated countries rests only on middle-income controls. Checks that change the target: the 2000–2007 window (step6_05, −0.044, CI includes 0) is another period. It shows that most of the gap comes from 2008–2012, which matches the event-time build-up in step5_01 (e=0 +0.012, e=5 −0.115, e=10 −0.320). In those years the binding commitment period overlaps the 2008–09 crisis, which hit Annex B economies harder. Log per capita (step6_08, −0.079, CI [−0.159, 0.001]) is another outcome. It suggests that part of the total-emissions gap reflects slower population growth. Subgroups (step7_01–05) are other populations: transition economies −0.216 (SE 0.038), EU developed −0.120 (SE 0.069), non-EU developed −0.046 (SE 0.070). The transition gap fits post-socialist restructuring and slack 'hot air' targets. The EU developed gap cannot be separated from the EU ETS (2005) and EU appliance and transport standards. Concurrent changes the design cannot separate from Kyoto: the EU ETS and other EU instruments, the 2008–09 crisis, transition restructuring, pre-2002 national policies (the UK levy, the German eco-tax), and leakage or CDM effects on the controls. Leakage would push the estimate away from zero by raising control emissions. The CDM would push it toward zero by lowering them. Helpful alternatives: a synthetic control or comparisons with rich controls only (this changes the comparison and may change the target population); treatment dated at entry into force (2005) or at the commitment period (2008), which is another estimand; an HonestDiD-type sensitivity bound; small-cluster inference.
- **identification_after_checks**: unresolved
  - Reason: Step 2 judged identification unresolved, and the checks do not change that. The placebo step6_01 finds no pre-ratification decline, but it rests on one year with low power. The pre-period leads are sparse. Step6_04 shows that the sign depends on the trend assumption. Step6_05 places most of the effect in the crisis and ETS years. The confounding from the EU ETS and transition restructuring (step7_03, step7_04) remains.
- **published_estimates_cited**: []
- **Evidence from the tool:**
  - 
  > {
  >   "source": "step5_01",
  >   "result": "ATT −0.1299 log points, SE 0.0586, p 0.0266, 95% CI [−0.2448, −0.0151], −12.2%; e=-1 +0.032 (0.018); e=5 −0.115 (0.054); e=10 −0.320 (0.115)"
  > }
  - {"source": "step6_01", "result": "placebo shift 1: +0.032, CI [−0.003, 0.067], policy_years_in_fit false"}
  - 
  > {
  >   "source": "step6_02 / step6_09 / step6_04 / step6_12",
  >   "result": "no covariate −0.247; doubly robust −0.090; TWFE with unit trends +0.058; TWFE without trends −0.119"
  > }
  - 
  > {
  >   "source": "step6_05 / step6_08 / step6_06",
  >   "result": "2000–2007 −0.044 [−0.107, 0.019]; log per capita −0.079 [−0.159, 0.001]; excluding transition economies −0.099 [−0.235, 0.037]"
  > }
  - 
  > {
  >   "source": "step7_03 / step7_04 / step7_05",
  >   "result": "transition economies −0.216 (0.038); EU developed −0.120 (0.069), e=-1 +0.046 (0.022); non-EU developed −0.046 (0.070)"
  > }
- **Open points and checks the tools do not offer:**
  - No formal parallel-trends sensitivity bound is available, so no causal range can be stated.
  - Anticipation from the 1997 signing cannot be tested.
  - The Kyoto effect cannot be separated from the EU ETS and the 2008–09 crisis in the 2008–2012 years.
  - Leakage and CDM spillovers onto the controls cannot be measured.
  - Small-cluster coverage with 14 controls has not been checked, and it is unknown whether the bootstrap accounts for estimating the outcome-regression coefficients.
  - The step 1 equal-country-weight aggregate (about −0.127) has no reported SE.
  - No test of differences between subgroups is available.
- **All issues recorded in the run:**
  - raised by step 1 on step 2, field anticipation: Assess anticipation in light of the 1997 signing, and the short pre-period (1-2 pre-years for the 2001/2002 cohorts).
  - raised by step 1 on step 2, field threats: Account for the EU ETS (2005) and other EU instruments that coincide with Kyoto for EU members, and for the non-random composition of the control group (large emerging economies plus the US).
  - raised by step 1 on step 6, field robustness_checks: Re-estimate on log_per_capita, and over 2000-2021 to check sensitivity to the cutoff.
  - raised by step 2 on step 3, field covariate: Consider GDP per capita adjustment (doubly robust with log_gdp_per_capita) and/or unit-specific linear trends to address the divergent growth paths of comparison countries (T1, T6).
  - raised by step 2 on step 6, field robustness_checks: Run sensitivity checks that exclude transition economies (T4), exclude China/India/Brazil (T1, T5), end the window in 2007 (T6), and use placebo_shift where pre-periods allow.
  - raised by step 2 on step 7, field heterogeneity: Compare EU and non-EU treated countries, and developed and transition economies.
  - raised by step 3 on step 4, field inference: Use the country-level multiplier bootstrap with a caveat about 41 clusters, of which only 14 are controls, and about singleton cohorts.
  - raised by step 3 on step 6, field robustness_checks: Re-estimate (a) Callaway-Sant'Anna without a covariate, (b) doubly robust where it runs, (c) Sun-Abraham with never_treated, (d) TWFE with linear unit trends and with gdp_per_capita_quadratic, and (e) restrict controls to the richer ones or drop China/India.
  - raised by step 4 on step 5, field interval: Report the bootstrap SE, the two-sided p-value for overall ATT = 0 and the 95% normal interval. State whether the event-study bands are pointwise or uniform, and how many bootstrap draws were used.
  - raised by step 4 on step 6, field robustness_checks: Compare the bootstrap result with the country-clustered t interval from TWFE and the clustered normal interval from Sun-Abraham, and check that the estimate does not depend on leaving out any single control (for example China or the US).
  - raised by step 4 on step 8, field interpretation: Treat p-values near conventional thresholds as fragile, and do not interpret cohort-specific or e=11 estimates as precise.
  - raised by step 5 on step 6, field robustness_checks: Check whether the result depends on the timing of the build-up and on the 2008-09 crisis: end the window in 2007, drop transition economies, and run leave-one-out on major controls (China, US).
  - raised by step 5 on step 8, field interpretation: Report that the overall estimate uses simple cohort-size-weighted (g,t) aggregation rather than the equal-country group aggregation in step 1 (about -0.127 by my calculation). Do not read e=11 (-0.507, 2 units) or the singleton-cohort leads as precise.
  - raised by step 6 on step 7, field heterogeneity: Compare EU and non-EU treated countries, and transition and developed economies, and look at timing before and after 2008.
  - raised by step 6 on step 8, field identification_after_checks: Keep identification unresolved and report the range -4% to -22%, including the sign flip with unit trends.
  - raised by step 6 on step 8, field interpretation: Note the population-growth component (step6_08) and the dependence on the US as the only rich control (step6_11).
  - raised by step 7 on step 8, field interpretation: Report that the overall effect is concentrated in transition economies (-0.216) and in late event years (2008-2012), and that non-EU developed Annex B countries show a small, insignificant effect (-0.046). Describe the EU-developed estimate (-0.120) as a Kyoto-plus-EU-policy bundle.
  - raised by step 7 on step 8, field identification_after_checks: Note the positive e=-1 lead for EU developed countries (+0.046, SE 0.022) and that the transition gap could reflect restructuring.
