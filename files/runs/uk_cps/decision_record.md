# Decision record

Rendered by the pipeline from the eight step files of `/workspace/state/`; each field is shown with the step that decided it.

**Identification unresolved in step 2.** Step 2 recorded a concern that its evidence leaves open; without step 8's judgement after the checks, the estimate below is a comparison and not an identified effect of the policy. Reason: true. The pre-period fit with the EU-19 is good (call 1), but the comparison cannot separate the CPS from UK-only policies running at the same time: the LCPD closures, the Renewables Obligation and CfD (T1). The two spillover channels (T3, T4) bias the estimate upward, and the waterbed channel cannot be tested. Step 8 should revisit after the event-study timing and the robustness checks.

**Identification after the checks (step 8): unresolved.** Reason: Same as step 2 (unresolved). The checks support parallel trends against the EU-19: no pseudo-effect at the 2007 placebo date (step6_01), none in transport (step6_02), and stability under leave-one-out (step6_07), detrending (step6_11) and dropping the 2011-2012 announcement years (step6_03). The threat behind step 2's judgement, other UK-only power policies (T1), is still open. The timing evidence (short_post_2013_2014 / step6_15; step7_01 vs step7_02; step5_01 event study) shows no effect in 2013-2014 and the whole effect from 2015 on, when the LCPD closures coincide with the CPS rate rise. This keeps the design from attributing the gap to the CPS alone. The interconnector spillovers (T3) and the EU ETS waterbed (T4) also remain.

Return from step 2 to step 1: not used.

## 1. Data and treatment (treated unit, comparison group, outcome, periods, target parameter)

- **treated_unit**: United Kingdom
  - Reason: The case concerns the United Kingdom, spelt this way in the panel.
- **sample**: analysis_sample
  - Reason: analysis_sample is the authors' 41 countries, all with substantial emissions. It drops very small emitters, whose log series are noisy.
- **outcome**: log_electricity_heat_co2
  - Reason: The case asks about CO2 from electricity and heat. log_electricity_heat_co2 is that sector's CO2, and the log gives an effect in proportional terms. The GHG version adds little, since CH4 and N2O are tiny in this sector.
- **pre_period**: [2000, 2012]
  - Reason: 2000-2012 uses every year before CPS came into force. It includes 2011-2012, after the March 2011 announcement, because the tax could not be paid before April 2013. Anticipation in those years is left for step 2 to assess.
- **post_period**: [2013, 2019]
  - Reason: Starts in 2013, the adoption year, and ends in 2019, before COVID.
- **excluded_years**: [2020, 2021]
  - Reason: 2020 and 2021 are dropped. COVID-19 shocked emissions in both years, and in 2021 the UK left the EU ETS for the UK ETS, which changes the treatment the UK received relative to EU comparison units.
- **partly_treated_year**: 2013 (CPS in force from 1 April 2013, about 9 of 12 months) is counted as a treated year and is event year 0, the adoption year. It is kept in the post-period, not dropped, so the estimate for 2013 may understate the full-year effect slightly.
  - Reason: CPS was in force for 9 of 12 months in 2013, mostly treated. Dropping 2013 would lose the adoption year.
- **estimand**: ATT for the treated unit, the UK: tau = (1/7) * sum over t=2013..2019 of E[Y_UK,t(1) - Y_UK,t(0)], where Y = log(1 + electricity-and-heat CO2 in kt), Y(1) = the outcome with CPS in force (on top of the EU ETS) and Y(0) = the outcome with the EU ETS but no CPS. In words: the effect in each post year is the gap in log points between the UK's actual emissions and its counterfactual emissions without CPS. We combine the seven yearly effects for 2013-2019 with equal weights, one weight per calendar year (event years 0-6). Multiply by 100 for an approximate percent, or use 100*(exp(tau)-1).
  - Reason: An ATT for one treated unit, in log points, averaged over the retained post years with equal weights.
- **target_horizon**: {"kind": "all_post"}
  - Reason: all_post: we want the average effect over 2013-2019, the full retained post-period, which matches the post_period and exclusions.
- **candidate_units**: 
  > {
  >   "all": [
  >     "Argentina",
  >     "Australia",
  >     "Austria",
  >     "Belgium",
  >     "Brazil",
  >     "Bulgaria",
  >     "Canada",
  >     "Chile",
  >     "China",
  >     "Colombia",
  >     "Czech Republic",
  >     "Denmark",
  >     "Finland",
  >     "France",
  >     "Germany",
  >     "Greece",
  >     "Hungary",
  >     "India",
  >     "Indonesia",
  >     "Ireland",
  >     "Italy",
  >     "Japan",
  >     "Mexico",
  >     "Netherlands",
  >     "New Zealand",
  >     "Norway",
  >     "Peru",
  >     "Poland",
  >     "Portugal",
  >     "Romania",
  >     "Russia",
  >     "Saudi Arabia",
  >     "Slovak Republic",
  >     "South Africa",
  >     "South Korea",
  >     "Spain",
  >     "Sweden",
  >     "Switzerland",
  >     "Turkey",
  >     "United States"
  >   ],
  >   "developed_and_EU": [
  >     "Austria",
  >     "Belgium",
  >     "Bulgaria",
  >     "Czech Republic",
  >     "Denmark",
  >     "Finland",
  >     "France",
  >     "Germany",
  >     "Greece",
  >     "Hungary",
  >     "Ireland",
  >     "Italy",
  >     "Netherlands",
  >     "Poland",
  >     "Portugal",
  >     "Romania",
  >     "Slovak Republic",
  >     "Spain",
  >     "Sweden"
  >   ],
  >   "developed_non_EU": [
  >     "Australia",
  >     "Canada",
  >     "Japan",
  >     "New Zealand",
  >     "Norway",
  >     "Switzerland",
  >     "United States"
  >   ],
  >   "non_developed_non_EU": [
  >     "Argentina",
  >     "Brazil",
  >     "Chile",
  >     "China",
  >     "Colombia",
  >     "India",
  >     "Indonesia",
  >     "Mexico",
  >     "Peru",
  >     "Russia",
  >     "Saudi Arabia",
  >     "South Africa",
  >     "South Korea",
  >     "Turkey"
  >   ],
  >   "without_policy_over_periods": "No treatment file came with the case, so the data do not record which units had a CPS-like policy. No other unit had a UK-style carbon price floor on power-sector fuels. All EU units share the EU ETS with the UK (ETS_E_2005 and ETS_E_2018 switch on for them as they do for the UK), so for the CPS on top of the ETS they are clean of the treatment. From background knowledge, not from the data, some candidates had their own carbon pricing touching electricity during 2000-2019: Australia (carbon tax 2012-2014), New Zealand (ETS from 2008), Switzerland (ETS), South Korea (ETS 2015), China (pilot ETSs 2013), Mexico (2014), Chile and Colombia (2017), South Africa (2019), Japan (small tax from 2012). Step 2 should weigh these."
  > }
  - Reason: All 40 non-UK units in analysis_sample, grouped by the Developed and EU_dummy groupings printed by inspect_data.
- **comparison_group** (chosen in step 2): 
  > [
  >   "Austria",
  >   "Belgium",
  >   "Bulgaria",
  >   "Czech Republic",
  >   "Denmark",
  >   "Finland",
  >   "France",
  >   "Germany",
  >   "Greece",
  >   "Hungary",
  >   "Ireland",
  >   "Italy",
  >   "Netherlands",
  >   "Poland",
  >   "Portugal",
  >   "Romania",
  >   "Slovak Republic",
  >   "Spain",
  >   "Sweden"
  > ]
  - Reason: Included: all 19 EU members in analysis_sample except the UK. They share the EU ETS for electricity with the UK (ETS_E_2005 and ETS_E_2018 switch on for them as for the UK). The counterfactual Y(0) is 'ETS without CPS', which they represent directly, and none had a carbon price floor on power fuels. Their pre-period paths match the UK closely: relative slope 0.0013 per year, every coefficient inside the placebo range (call 1). Bulgaria and Romania are kept despite joining in 2007, because their ETS coverage applies throughout the post-period. Bulgaria has the steepest slope, so T5 checks it. Excluded: the developed non-EU group (Australia, Canada, Japan, New Zealand, Norway, Switzerland, United States). None is covered by the EU ETS. Several had their own carbon pricing on electricity in the window: Australia's carbon tax 2012-2014, the New Zealand ETS, the Swiss ETS and Japan's tax from 2012. The US shale-gas switch is a different shock. Against this group the UK shows a pre-trend of -0.029 per year (call 2). Excluded: the non-developed, non-EU group (Argentina, Brazil, Chile, China, Colombia, India, Indonesia, Mexico, Peru, Russia, Saudi Arabia, South Africa, South Korea, Turkey). Their emissions grew with development (China +0.074, Peru +0.116, Indonesia +0.055 per year in call 3), several adopted carbon pricing in the post-period (China pilot ETSs 2013, Mexico 2014, South Korea 2015, Chile and Colombia 2017, South Africa 2019), and none faces the ETS. The pooled 40-unit group gives a UK pre-trend of -0.027 per year (call 3).
- **Sample that entered the estimation** (printed by the estimate tool for the main estimate): 
  > Treated unit: United Kingdom. Comparison group (19): Austria, Belgium, Bulgaria, Czech Republic, Denmark, Finland, France, Germany, Greece, Hungary, Ireland, Italy, Netherlands, Poland, Portugal, Romania, Slovak Republic, Spain, Sweden.
  > Sample: analysis_sample (41 of the panel's 50 units).
  > Pre-period years (13): 2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012. Post-period years (7): 2013, 2014, 2015, 2016, 2017, 2018, 2019.
  > Years between the first pre-period year and the last post-period year that are not used: none (excluded_years: 2020, 2021).
  > Rows: 400 (20 units x 20 years), no unit-year missing.
  > Covariates enter in the form of the data: hdd and cdd in degree days, lgdp, lgdp_sq and lpop in logs; lhdd and lcdd are not used (lcdd is not finite where cdd is 0).
- **Evidence from the tool:**
  - 
  > {
  >   "panel": "inspect_data(unit='United Kingdom'): 50 units, 2000-2021, balanced, no missing values; analysis sample of 41 units including the United Kingdom; EU_dummy=1 for 26 units; Developed list of 38 names, 3 of them not in the panel.",
  >   "uk_series": "inspect_data(unit='United Kingdom'): UK electricity_heat_co2 was 182424 kt in 2012, 168262 kt in 2013, 72101 kt in 2019 and 68297 kt in 2020, so it fell sharply after 2013.",
  >   "treatment_file": "inspect_data printed no treatment file."
  > }
- **Open points and checks the tools do not offer:**
  - No treatment file: whether other candidates' own carbon pricing contaminates them cannot be checked in the data. Step 2 should decide whether to drop Australia, New Zealand, Switzerland, South Korea, China, Mexico, Chile, Colombia, South Africa and Japan.
  - Anticipation after the March 2011 announcement, in 2011-2012, is not tested here. A pre_period ending in 2010 is an alternative if step 2 finds anticipation.
  - In the same years, other UK policies (Renewables Obligation, Contracts for Difference, the Large Combustion Plant Directive closures) and the EU ETS MSR reform of 2018 may confound the CPS effect.
  - The CPS rate rose until 2015 and was then frozen at GBP 18/t, so the effect in individual years may differ from the average.

## 2. Identification assumptions

- **parallel_trends**: For t = 2013..2019: E[Y_UK,t(0) - Y_UK,2000-2012(0)] = E[Y_EU,t(0) - Y_EU,2000-2012(0)], where Y = log(1 + electricity-and-heat CO2 kt), Y_EU is the mean of the 19 EU comparison countries and the 2000-2012 terms are pre-period means (the reference period is step 3's choice). Y(0) means the EU ETS without the CPS. In words: without the CPS, UK power-sector emissions would have changed, in proportional terms, like the average EU member's under the same EU ETS allowance price. That covers the 2013-2017 allowance price slump and the 2018 MSR price rise, plus common shocks to fuel prices, the economy and EU directives (LCPD/IED, renewables targets).
  - Reason: This assumption is plausible because the UK and the EU-19 faced the same allowance price, the same EU directives and correlated European fuel prices. Pre-period evidence from call 1 supports it but cannot establish it.
- **anticipation**: For t <= 2012: Y_UK,t(1) = Y_UK,t(0). The CPS was announced in March 2011 and charged from 1 April 2013. Generators could have changed long-run investment or plant closure plans in 2011-2012, but the tax could not change dispatch before April 2013. Treated-unit outcomes before 2013 are therefore assumed to equal their no-CPS values.
  - Reason: Dispatch responds to the tax in force, which started in April 2013. In 2012 UK emissions rose relative to the EU (call 1), the opposite of what anticipation would produce. T2 tests the assumption.
- **spillovers**: For every comparison unit j and every t: Y_j,t(UK treated) = Y_j,t(UK untreated), i.e. the CPS left the emissions of the 19 EU countries unchanged. There are two ways this could fail. (i) Interconnectors: the CPS raised GB wholesale prices, so GB imported more from France, the Netherlands, Ireland (the Single Electricity Market; Northern Ireland was exempt from the CPS) and Belgium (from 2019). Generation and emissions in those countries may have risen. (ii) The EU ETS waterbed: lower UK demand for allowances depressed the EU allowance price before MSR cancellation began in 2019, which could raise emissions elsewhere in the ETS. Both channels raise comparison emissions under treatment, so a violation would make the estimated UK reduction too large.
  - Reason: The GB market is linked to France, the Netherlands and Ireland, and all units share one ETS cap. Both channels push comparison emissions up, which would bias the estimated reduction upward.
- **pretrend_evidence**: pretrend_check call 1 (UK vs the 19 EU countries, analysis_sample, log_electricity_heat_co2, 2000-2012, excluded 2020-2021). Re-centred pre-period coefficients run from -0.060 (2011) to +0.071 (2012). Every year lies inside the placebo range, and the UK's |gap| rank among 20 units is 9 to 20, so it is never extreme. The UK pre-period slope relative to the EU is 0.00133 per year, ranked 19 of 20 by absolute value. Comparison slopes reach 0.033 (Bulgaria). Coefficients relative to 2012 are all negative (-0.03 to -0.13). The UK path jumps by +0.13 from 2011 to 2012, its largest year-on-year change, against a median of 0.022. That jump matches the UK's 2012 shift from gas to coal and runs against anticipation, which would push 2011-2012 emissions down. Alternatives: against the developed non-EU group (call 2) the UK coefficients fall from +0.14 in 2000 to -0.23 in 2011, and the relative slope is -0.029 per year (rank 4 of 8). Against all 40 candidates (call 3) the coefficients fall from +0.11 to -0.21, and the slope is -0.027 per year. Both alternatives show a clear pre-trend that the EU group does not.
  - Reason: Numbers from pretrend_check calls 1-3 as described.
- **balance**: Call 1, pre-period means, UK vs the EU-19: lgdp 28.58 vs 26.52 (standardised difference 1.77, UK rank 2 of 20); lpop 17.93 vs 16.47 (1.57, rank 3); log emissions 12.17 vs 10.54 (1.66, rank 2); hdd 2217 vs 2367 (-0.18); cdd 25.6 vs 261 (-0.99, rank 19). The UK is among the largest and coolest units. Unit fixed effects absorb level differences. What remains is the risk that large economies, or ones with a particular fuel mix such as the UK's high gas share and North Sea supply, follow different trends. Only Germany, France, Italy and Spain match the UK in size.
  - Reason: From the balance table of call 1.
- **threats**: 
  > [
  >   {
  >     "id": "T1",
  >     "threat": "Concurrent UK-only policies (Large Combustion Plant Directive opt-out closures of coal plants 2012-2016, Renewables Obligation, CfD, Industrial Emissions Directive) reduced UK coal use for reasons other than the CPS. The comparison does not difference them out.",
  >     "check": "Event-study path by post year: check whether the gap opens at 2013 or tracks the LCPD closure dates (2015-2016) and the CPS rate path (rising to 2015, frozen from 2016). Report as open if the tools cannot separate them."
  >   },
  >   {
  >     "id": "T2",
  >     "threat": "Anticipation in 2011-2012 after the March 2011 announcement, and the 2012 UK coal spike (+0.13 jump) distorting the reference period.",
  >     "check": "Re-estimate with pre_period [2000,2010] (2011-2012 excluded) and with reference_period set to pre_period_mean vs [2010] vs [2012]; compare the 2011-2012 event-study coefficients."
  >   },
  >   {
  >     "id": "T3",
  >     "threat": "Spillovers through interconnectors to France, the Netherlands, Ireland and Belgium.",
  >     "check": "Re-estimate dropping France, Netherlands, Ireland and Belgium from the comparison group."
  >   },
  >   {
  >     "id": "T4",
  >     "threat": "EU ETS waterbed: the CPS lowered UK allowance demand and raised emissions elsewhere in the ETS.",
  >     "check": "Not testable with the tools. Record under open, and note that the bias goes toward overstating the reduction."
  >   },
  >   {
  >     "id": "T5",
  >     "threat": "Comparison units with idiosyncratic shocks or steep pre-trends: Bulgaria and Romania (EU and ETS accession 2007), Hungary, Denmark and Slovak Republic (steepest slopes), Germany (2011 nuclear phase-out decision), Greece (crisis), Nordic national carbon taxes on heat.",
  >     "check": "Leave-one-out re-estimation over the comparison units, plus a version dropping Bulgaria and Romania."
  >   },
  >   {
  >     "id": "T6",
  >     "threat": "Size and fuel-mix imbalance: the UK is among the largest emitters and economies in the group and has a high gas share.",
  >     "check": "Estimate with covariates gdp_population and gdp_population_degree_days, and with weights pre_period_emissions."
  >   },
  >   {
  >     "id": "T7",
  >     "threat": "Differential trends that pre-period flatness cannot rule out.",
  >     "check": "Estimate with trends fitted_on_pre_period, and report the sensitivity of the estimate to linear deviations from parallel trends."
  >   },
  >   {
  >     "id": "T8",
  >     "threat": "Comparison choice: results may depend on using EU countries only.",
  >     "check": "If the estimate tool accepts a comparison group, re-estimate with the developed non-EU group and with all 40 candidates, noting their pre-trends (calls 2 and 3)."
  >   }
  > ]
  - Reason: Each threat comes with the check step 6 should run. T4 cannot be checked with the tools.
- **identification_unresolved**: true
  - Reason: true. The pre-period fit with the EU-19 is good (call 1), but the comparison cannot separate the CPS from UK-only policies running at the same time: the LCPD closures, the Renewables Obligation and CfD (T1). The two spillover channels (T3, T4) bias the estimate upward, and the waterbed channel cannot be tested. Step 8 should revisit after the event-study timing and the robustness checks.
- **Evidence from the tool:**
  - 
  > {
  >   "call": "pretrend_check 1: UK vs EU-19, analysis_sample, log_electricity_heat_co2, pre 2000-2012, excl 2020-2021",
  >   "result": "UK relative slope 0.00133/yr (rank 19/20); coefficients -0.060 to +0.071, all within the placebo range, |gap| rank 9-20; 2011-2012 jump 0.130 vs median 0.022; balance std diffs lgdp 1.77, lpop 1.57, log emissions 1.66, cdd -0.99"
  > }
  - {"call": "pretrend_check 2: UK vs developed non-EU (7)", "result": "UK slope -0.029/yr (rank 4/8); coefficients +0.142 (2000) to -0.232 (2011)"}
  - {"call": "pretrend_check 3: UK vs all 40", "result": "UK slope -0.027/yr (rank 22/41); coefficients +0.124 (2001) to -0.210 (2011)"}
- **Open points and checks the tools do not offer:**
  - No treatment file: the claim that no EU comparison unit had a CPS-like policy rests on background knowledge. National carbon taxes on heat in Sweden, Finland and Denmark predate the window, and the CPS has no counterpart in those countries.
  - The EU ETS waterbed spillover (T4) and the interconnector import volumes cannot be measured with the tools. Both would bias the estimated reduction upward.
  - Separating the CPS from the LCPD, the RO and CfD in the UK cannot be done with a country-level comparison (T1).
  - A flat pre-period (call 1) does not establish parallel trends for 2013-2019.
- **Issues recorded by this step:**
  - step materials, field country_groupings.csv / Developed: Reconcile the number of developed countries. Reason: The codebook says the Developed column lists 27 countries. Step 1's evidence reports that inspect_data printed 38 names, 3 of them not in the panel. This does not affect the EU-19 choice.

## 3. Methodology (model specification, estimation)

- **estimator**: two-way fixed effects, OLS (fixest::feols), fixed R code called as a tool
  - Reason: Single treated unit and single adoption date. This is the two-way fixed-effects DiD Y_it = alpha_i + lambda_t + tau*D_it + e_it on the UK plus the 19 EU comparison units (step 2), with Y = log(1+electricity-and-heat CO2 kt), D_it = 1{i=UK}*1{t in 2013..2019}, the years 2000-2019 and 2020-2021 excluded (step 1). The panel is balanced, has no covariates, weights or trends, and the reference is the pre-period mean. Under these conditions the OLS tau-hat equals exactly the difference between the groups' mean changes: [mean UK Y 2013-2019 - mean UK Y 2000-2012] - [same change for the unweighted mean of the 19 EU units]. The post mean puts weight 1/7 on each calendar year 2013-2019, so tau-hat is the equal-weighted average of the seven yearly UK gaps. That matches the step-1 estimand tau = (1/7) sum_t E[Y_UK,t(1) - Y_UK,t(0)]. Under step 2's assumptions the EU change is an unbiased stand-in for the UK's no-CPS change, so tau-hat is unbiased for the ATT. Those assumptions are: parallel trends in pre-period-mean form; no anticipation before 2013, so the UK pre-period mean equals its Y(0) mean; and no spillovers to the EU units. With one treated unit there is no need to aggregate over heterogeneous cohorts, so the negative-weighting problems of staggered TWFE do not arise. The model adds two assumptions. (1) Parallel trends hold in log(1+kt), i.e. in proportional changes. Because UK emissions are about 7e4 to 1.8e5 kt, log(1+x) is in practice log(x). (2) Effects are additive in logs, so tau is in log points, and 100*(exp(tau)-1) gives the percent. The OLS standard errors are not valid inference with one treated unit. Step 4 handles inference.
- **model**: log_electricity_heat_co2 ~ D | unit effects + year effects; D = 1[unit = United Kingdom] x 1[year in post-period]
- **covariates**: none
  - Reason: none. Step 2 found the pre-trend already flat against the EU-19: relative slope 0.0013 per year, all pre-period coefficients inside the placebo range. So no covariate is needed to make parallel trends plausible. The CPS raised electricity prices, which could in principle move GDP, so GDP and population fail the 'policy could not affect it' test, if only weakly. Degree days are exogenous, but they absorb year-to-year weather noise rather than a trend difference. Adding any covariate would also break the exact equality with the difference in mean changes. gdp_population, degree_days and gdp_population_degree_days belong in step 6 as robustness checks (T6).
- **weights**: none
  - Reason: none. The estimand is the UK's own ATT. With one treated unit, weights only change how the comparison units are averaged. pre_period_emissions weights would let Germany, Italy, Poland and Spain dominate the counterfactual, and the unweighted EU-19 mean is the group whose pre-trend step 2 validated. Weighting is a T6 sensitivity check.
- **trends**: none
  - Reason: none. The UK-EU pre-period relative slope is about 0.0013 per year (step 2, call 1), so there is no trend to remove. Fitting a unit-specific trend on 2000-2012 and extrapolating it over seven post years would add variance. Because the 2012 coal spike (+0.13) sits at the end of the fitting window, the fitted trend would be tilted. The fitted_on_pre_period variant (fitted on 2000-2012 only, then extrapolated) is left to step 6 under T7.
- **reference_period**: pre_period_mean
  - Reason: pre_period_mean (2000-2012) matches the form of the parallel-trends assumption step 2 wrote. It also makes tau-hat equal to the difference in mean changes. Averaging over 13 years dilutes single-year shocks. The obvious single-year alternative, 2012, is the UK's gas-to-coal spike year: a +0.13 jump against a median of 0.022. Using it would inflate the estimated reduction by roughly the size of the spike. 2010 or [2000,2010] are T2 sensitivity checks. The event study still omits 2012 (the pipeline-derived baseline), and its coefficients are re-centred relative to the pre-period mean.
- **Equation as estimated by the tool**: log_electricity_heat_co2 ~ D | unit effects + year effects; D = 1[unit = United Kingdom] x 1[year in post-period]
- **Event-study baseline as the tool computes it** (derived by the pipeline): the last pre-period year, 2012, is omitted in the regression; the coefficients are re-centred on the pre-period mean, the reference period of step 3
- **Evidence from the tool:**
  - 
  > {
  >   "source": "step_2.json pretrend_evidence/evidence call 1",
  >   "numbers": "relative slope 0.00133 per year; pre coefficients -0.060 to +0.071; 2011-2012 jump 0.130 vs median 0.022"
  > }
  - {"source": "step_1.json decisions", "numbers": "pre_period 2000-2012, post_period 2013-2019, excluded 2020-2021; estimand weights 1/7 per post year"}
  - {"source": "step_1.json evidence", "numbers": "UK electricity_heat_co2 182424 kt (2012), 72101 kt (2019), so log(1+x) is in practice log(x)"}
  - {"source": "step_2.json balance", "numbers": "UK lgdp std diff 1.77, log emissions 1.66: unit fixed effects absorb the levels"}
- **Open points and checks the tools do not offer:**
  - Results relative to the pre-period mean vs 2012 or 2010 can differ by up to about 0.13 log points because of the 2012 coal spike. Step 6 should report this under T2.
  - The OLS standard errors are invalid with one treated unit. Step 4 must choose placebo inference.
  - Covariate, weighting and trend variants (T6, T7) are deferred to step 6. If they move the estimate materially, the main specification's reliance on unconditional parallel trends needs revisiting.
  - The 2013 adoption year is only about 9/12 treated, so the 2013 yearly effect, and through it the 7-year average, may slightly understate the full-year effect.

## 4. Inference

- **inference**: 
  > {
  >   "method": "placebo_treated_in_pool",
  >   "statistic": "standardized",
  >   "statistic_description": "The test statistic is the TWFE DiD coefficient for the unit in the treated role, divided by that unit's pre-treatment (2000-2012) root mean squared prediction error. The pre-treatment RMSPE is the root mean square of the unit's pre-period gaps from the fitted DiD model, i.e. how closely the comparison mean tracks it before 2013. The test is two-sided and uses the absolute value. The unscaled coefficient (statistic 'estimate') is also reported, as supporting evidence.",
  >   "procedure": "Pool: the UK and the 19 EU comparison units from step 2, 20 units in total. The actual comparison: the UK is treated and the other 19 EU units are the comparison group. Placebo comparisons: each of the 19 EU units in turn takes the treated role. Its comparison group is the other 18 EU units plus the UK, which stays in the pool. Every comparison keeps the same setup: outcome log_electricity_heat_co2, pre-period 2000-2012, post-period 2013-2019 with 2020-2021 excluded, the TWFE model with unit and year effects, reference = pre-period mean, no covariates, weights or trends, the same 20-unit pool, and the same statistic. p-value: the share of the 20 standardized statistics (the UK's plus the 19 placebos') whose absolute value is at least the UK's. The smallest attainable value is 1/20 = 0.05. Interval: the tool inverts the test. For each hypothesised effect tau0, it subtracts tau0 from the UK's post-period outcomes, so that under the null they equal Y(0). It then recomputes the UK statistic and all placebo statistics, including the placebo comparison groups that contain the adjusted UK. The interval is the set of tau0 values not rejected at the chosen level, expressed in log points."
  > }
  - Reason: There is one treated unit (the UK) and 19 comparison clusters (step_2 comparison_group). Cluster-robust standard errors depend on within-treated-cluster variation, which one cluster cannot provide, so they are invalid here (step_3 also flags this). A permutation test over placebo treated units is the method suited to this setting. The EU-19 can serve as placebos because they are covered by the same EU ETS as the UK but had no carbon price floor on power-sector fuels, so they represent 'ETS without CPS'. Their pre-period paths are comparable to the UK's: UK pre-period coefficients run from -0.060 to +0.071 and lie inside the placebo range (step_2 pretrend_evidence). I chose in-pool over out-of-pool for three reasons. First, under the sharp null tau=tau0, the adjusted UK outcome is a Y(0) outcome, so all 20 units are exchangeable and each comparison has the same structure (one treated unit against 19 others). Second, inverting the test gives an interval with the same logic as the p-value. Third, out-of-pool gives placebos 18 comparison units instead of 19 and builds its interval ad hoc, as the estimate plus or minus the largest placebo statistic, which is conservative. I chose standardization because the units' power-sector series differ greatly in volatility. Bulgaria, Romania, Denmark and Hungary are noisy or steep (step_2 threat T5). Without scaling, noisy placebos would dominate the distribution, and exchangeability of the raw coefficients is implausible. Scaling by pre-RMSPE puts every unit on a common noise scale. The UK's pre-fit is good but includes the 2012 jump of +0.13 (step_2), which raises its RMSPE and so makes the test somewhat more conservative for the UK, not less. The assumption behind the test is that, absent treatment, the UK's standardized statistic is drawn from the same distribution as the placebo units' statistics, and that no placebo unit is treated. The test checks whether the UK's effect is unusual among the units. It does not by itself establish that the effect was caused by the CPS. This assumption is doubtful in several places. (i) Interconnector spillovers to France, the Netherlands, Ireland and Belgium (T3) could shift those units' post-period emissions and widen or bias the placebo distribution. (ii) Idiosyncratic shocks such as Germany's 2011 nuclear decision, the Greek crisis and Bulgaria and Romania's 2007 accession make some units less exchangeable. (iii) The ETS waterbed (T4) affects all placebo units at once. (iv) The UK is much larger than most units (step_2 balance), so its noise may differ, which standardization handles only in part. (v) With 20 units, p-values come in steps of 0.05, so the test can reject at 5% only if the UK is the most extreme unit.
- **Evidence from the tool:**
  - {"source": "step_2.json decisions.comparison_group", "numbers": "19 EU comparison units, so 20 units in the pool and 19 placebos; minimum p-value 1/20 = 0.05"}
  - 
  > {
  >   "source": "step_2.json pretrend_evidence",
  >   "numbers": "UK pre coefficients -0.060 to +0.071, all within the placebo range; |gap| rank 9-20 of 20; 2011-2012 jump 0.130 vs median 0.022; Bulgaria slope 0.033"
  > }
  - {"source": "step_2.json balance", "numbers": "UK log emissions std diff 1.66 (rank 2 of 20), lgdp 1.77"}
  - {"source": "step_3.json reasons.estimator", "numbers": "TWFE with one treated unit; OLS SEs not valid"}
- **Open points and checks the tools do not offer:**
  - With only 20 units, the permutation p-value cannot go below 0.05, so the test can reject at 5% only if the UK is the most extreme unit. A 95% interval from test inversion may therefore be wide. Step 5 should report the UK's rank alongside the p-value.
  - The placebo distribution may be contaminated by interconnector spillovers to France, the Netherlands, Ireland and Belgium (T3). Step 6 could repeat the inference without those units, if the budget allows.
  - Exchangeability of the UK with smaller and more volatile EU units is assumed. Standardization by pre-RMSPE addresses differences in noise only in part. Differences in trends or shocks that are specific to large economies or to gas-heavy fuel mixes are not tested.
  - The tools do not offer an alternative such as Conley-Taber or wild cluster bootstrap with one treated cluster, so I cannot cross-check against another few-cluster method. This limits the conclusion only slightly, because the permutation test is the standard choice here.

## 5. Estimates

- **estimate_log_points**: -0.307
- **estimate_percent**: -26.4
- **p_value**: 0.05
- **interval**: [-0.486, -0.114]
- **event_study**: 
  > step5_01/summary/main (DiD estimate): -0.3071 log points; p 0.1000; ci_low -0.8296; ci_high 0.1632; p_std 0.0500; ci_std_low -0.4862; ci_std_high -0.1137; ci_level 0.9500; se_cluster 0.0404
  > step5_01/event_study/2000 (baseline-centred event-study coefficient): -0.0036 log points; year 2000; period pre; placebo_min -0.2246; placebo_max 0.1949; rank_abs 20
  > step5_01/event_study/2001 (baseline-centred event-study coefficient): 0.0037 log points; year 2001; period pre; placebo_min -0.1927; placebo_max 0.1716; rank_abs 19
  > step5_01/event_study/2002 (baseline-centred event-study coefficient): -0.0371 log points; year 2002; period pre; placebo_min -0.1693; placebo_max 0.1745; rank_abs 14
  > step5_01/event_study/2003 (baseline-centred event-study coefficient): -0.0313 log points; year 2003; period pre; placebo_min -0.1137; placebo_max 0.2378; rank_abs 17
  > step5_01/event_study/2004 (baseline-centred event-study coefficient): -0.0110 log points; year 2004; period pre; placebo_min -0.1128; placebo_max 0.1511; rank_abs 16
  > step5_01/event_study/2005 (baseline-centred event-study coefficient): 0.0198 log points; year 2005; period pre; placebo_min -0.2523; placebo_max 0.1867; rank_abs 19
  > step5_01/event_study/2006 (baseline-centred event-study coefficient): 0.0426 log points; year 2006; period pre; placebo_min -0.1217; placebo_max 0.1808; rank_abs 10
  > step5_01/event_study/2007 (baseline-centred event-study coefficient): 0.0369 log points; year 2007; period pre; placebo_min -0.1664; placebo_max 0.1506; rank_abs 10
  > step5_01/event_study/2008 (baseline-centred event-study coefficient): 0.0376 log points; year 2008; period pre; placebo_min -0.1084; placebo_max 0.0965; rank_abs 10
  > step5_01/event_study/2009 (baseline-centred event-study coefficient): -0.0321 log points; year 2009; period pre; placebo_min -0.1179; placebo_max 0.0977; rank_abs 13
  > step5_01/event_study/2010 (baseline-centred event-study coefficient): -0.0364 log points; year 2010; period pre; placebo_min -0.2830; placebo_max 0.2604; rank_abs 13
  > step5_01/event_study/2011 (baseline-centred event-study coefficient): -0.0597 log points; year 2011; period pre; placebo_min -0.1750; placebo_max 0.2976; rank_abs 10
  > step5_01/event_study/2012 (baseline-centred event-study coefficient): 0.0706 log points; year 2012; period pre; placebo_min -0.3477; placebo_max 0.1835; rank_abs 9
  > step5_01/event_study/2013 (baseline-centred event-study coefficient): 0.0673 log points; year 2013; period post; placebo_min -0.2380; placebo_max 0.2086; rank_abs 14
  > step5_01/event_study/2014 (baseline-centred event-study coefficient): -0.0085 log points; year 2014; period post; placebo_min -0.2723; placebo_max 0.2743; rank_abs 18
  > step5_01/event_study/2015 (baseline-centred event-study coefficient): -0.1908 log points; year 2015; period post; placebo_min -0.5377; placebo_max 0.3380; rank_abs 7
  > step5_01/event_study/2016 (baseline-centred event-study coefficient): -0.3953 log points; year 2016; period post; placebo_min -0.3928; placebo_max 0.3398; rank_abs 1
  > step5_01/event_study/2017 (baseline-centred event-study coefficient): -0.5292 log points; year 2017; period post; placebo_min -0.6435; placebo_max 0.3728; rank_abs 2
  > step5_01/event_study/2018 (baseline-centred event-study coefficient): -0.5480 log points; year 2018; period post; placebo_min -0.5679; placebo_max 0.2744; rank_abs 2
  > step5_01/event_study/2019 (baseline-centred event-study coefficient): -0.5450 log points; year 2019; period post; placebo_min -0.8241; placebo_max 0.3192; rank_abs 2
  > step5_01/event_study/2020 (baseline-centred event-study coefficient): -0.4644 log points; year 2020; period not used; placebo_min -0.8168; placebo_max 0.3691; rank_abs 2
  > step5_01/event_study/2021 (baseline-centred event-study coefficient): -0.4816 log points; year 2021; period not used; placebo_min -0.7083; placebo_max 0.3916; rank_abs 2
- Further reasoning, correspondence: Call step5_01 used exactly the recorded design. Step 1: United Kingdom, analysis_sample, log_electricity_heat_co2, pre-period 2000-2012, post-period 2013-2019, 2020-2021 excluded. Step 2: the 19 EU comparison units. Step 3: no covariates, weights or trends, reference = pre_period_mean. Step 4: placebo_treated_in_pool. The tool printed 400 rows (20 units x 20 years), 13 pre-period years and 7 post-period years (2013-2019), with no unused year inside the window beyond the 2020-2021 exclusions. The fitted post-period years therefore match target_horizon all_post, and the printed equation (TWFE, D = UK x post) matches step 3's model.
- Further reasoning, estimate: beta = -0.3071 log points, which the tool prints as -26.4% (100 x (exp(beta)-1)). This is the equal-weighted mean of the 2013-2019 re-centred coefficients (-0.3071), matching step 1's estimand.
- Further reasoning, inference: Step 4 chose the standardized statistic (estimate / pre-RMSPE). UK standardized = -8.164, rank 1 of 20, two-sided permutation p = 0.05. That is the smallest p the 20 units allow. The test-inversion set for the standardized statistic, at level 0.95 = 1-1/20, is [-0.4862, -0.1137] log points. Both are reported for the standardized statistic only. The raw-estimate results (p = 0.10, set [-0.8296, 0.1632]) are kept separate in evidence. With the raw statistic the effect is not significant, and its set includes 0: Denmark's raw placebo (-0.4788) is larger in absolute value than the UK's.
- Further reasoning, pre_fit: Pre-period fit is good. The re-centred coefficients for 2000-2012 run from -0.0597 (step5_01/event_study/2011) to +0.0706 (step5_01/event_study/2012) and all lie inside the placebo range. The UK's |gap| rank among the 20 units is between 9 and 20, the UK pre-RMSPE is 0.0376 and the pre-period slope is 0.00133 per year (rank 19 of 20). The 2011 to 2012 jump of +0.13 is the largest pre-period year-on-year change (median 0.022).
- Further reasoning, timing: The post-period path does not open at adoption. 2013 = +0.0673 (step5_01/event_study/2013, rank 14) and 2014 = -0.0085 (step5_01/event_study/2014, rank 18). It then turns negative: 2015 = -0.1908 (step5_01/event_study/2015, rank 7), 2016 = -0.3953 (step5_01/event_study/2016, rank 1, below the placebo minimum), 2017 = -0.5292 (rank 2), 2018 = -0.5480 (rank 2), 2019 = -0.5450 (rank 2). The gap grows from 2015 on, in step with the CPS rate rise to GBP 18/t and with the LCPD coal closures of 2015-2016 (threat T1), so timing alone cannot separate the two.
- **Evidence from the tool:**
  - {"call": "step5_01", "row": "step5_01/summary/main", "result": "beta -0.3071 log points; -26.4%; cluster SE 0.0404 (for reference only); UK pre-RMSPE 0.0376"}
  - 
  > {
  >   "call": "step5_01",
  >   "row": "step5_01/summary/main",
  >   "result": "Standardized statistic (chosen): -8.164, p = 0.0500, rank 1/20, inversion set [-0.4862, -0.1137] at level 0.95"
  > }
  - {"call": "step5_01", "row": "step5_01/summary/main", "result": "Raw estimate statistic (other p-value): p = 0.1000, rank 2/20, inversion set [-0.8296, 0.1632]"}
  - 
  > {
  >   "call": "step5_01",
  >   "rows": "step5_01/event_study/2000-2012",
  >   "result": "pre coefficients -0.0597 (2011) to +0.0706 (2012), all within placebo range, rank_abs 9-20"
  > }
  - 
  > {
  >   "call": "step5_01",
  >   "rows": "step5_01/event_study/2013-2019",
  >   "result": "+0.0673, -0.0085, -0.1908, -0.3953, -0.5292, -0.5480, -0.5450; ranks 14, 18, 7, 1, 2, 2, 2"
  > }
  - 
  > {
  >   "call": "step5_01",
  >   "row": "step5_01 sensitivity",
  >   "result": "Drift bound uses baseline 2012 (last pre-period year), not the pre-period mean. Average post coefficient from 2012 = -0.3777; breakdown Mbar = 0.7247 times the largest pre-period change of 0.1303. A linear trend of 0.0307 per year would produce the whole estimate; it would rank 2 among the units' pre-period slopes, against a maximum comparison slope of 0.0326. Rank correlation between placebo RMSPE and |standardized| is -0.346, and between RMSPE and |estimate| 0.239."
  > }
- **Open points and checks the tools do not offer:**
  - The drift-sensitivity breakdown (Mbar 0.72) is measured from 2012, the UK's coal-spike year, not from the main pre-period-mean reference. A drift bound for the pre-period-mean reference is not printed. Step 6 should weigh this under T2/T7.
  - Significance depends on the statistic. Standardized: p = 0.05, the minimum attainable. Raw estimate: p = 0.10, and its interval includes 0. The main result is therefore at the edge of what a 20-unit permutation test can detect.
  - The effect appears only from 2015-2016, when the LCPD closures and the CPS rate rise coincide (T1). The tool cannot separate them; step 8 should take this into account.
  - Spillover and waterbed biases (T3, T4) are untested here; they are left to step 6 or remain open.

## 6. Sensitivity analysis (robustness checks, sensitivity to violations of parallel trends)

- **robustness_checks**: 
  > [
  >   {
  >     "name": "date_placebo_2007",
  >     "threat": "T2",
  >     "falsification": "date_placebo",
  >     "tests": "A false start in 2007. Fitted years are 2000-2006 (baseline) and 2007-2010 (pseudo-post). 2011-2021 are excluded, so neither the announcement years nor the in-force years enter the fit. The tool printed: fitted baseline years 2000-2006, fitted post years 2007-2010, nominal start 2007, actual policy start 2013.",
  >     "fields_changed": {
  >       "pre_period": [
  >         2000,
  >         2006
  >       ],
  >       "post_period": [
  >         2007,
  >         2010
  >       ],
  >       "excluded_years": [
  >         2011,
  >         2012,
  >         2013,
  >         2014,
  >         2015,
  >         2016,
  >         2017,
  >         2018,
  >         2019,
  >         2020,
  >         2021
  >       ],
  >       "placebo_date": 2007
  >     },
  >     "policy_years_in_fit": false,
  >     "estimate": 0.004,
  >     "unit": "log points",
  >     "p_value_std": 0.95,
  >     "interval_std": [
  >       -0.1308,
  >       0.1495
  >     ],
  >     "source_call": "step6_01",
  >     "alters_target": "Yes. This is a pseudo-effect for 2007-2010, not the ATT.",
  >     "changes_conclusion": "No. The pseudo-effect is +0.0039 log points (+0.4%), ranked 19 of 20, p = 0.95. Before the policy there is no spurious 'effect' of the kind the design could produce."
  >   },
  >   {
  >     "name": "uncovered_outcome_transport",
  >     "threat": "none",
  >     "falsification": "uncovered_outcome",
  >     "tests": "The same design with log_transport_co2, a sector the CPS does not tax.",
  >     "fields_changed": {
  >       "outcome": "log_transport_co2"
  >     },
  >     "estimate": -0.041,
  >     "unit": "log points",
  >     "p_value_std": 0.85,
  >     "interval_std": [
  >       -0.2887,
  >       0.1641
  >     ],
  >     "source_call": "step6_02",
  >     "alters_target": "Yes. This is a different outcome.",
  >     "changes_conclusion": "No. The estimate is -0.0411 (-4.0%), rank 17 of 20, p = 0.85, so transport shows no effect comparable to the -0.307 in power. The UK transport pre-period slope relative to the EU is -0.0155 per year (step6_02), which by itself accounts for a small negative value.",
  >     "reason": "Channels by which the CPS could reach transport CO2, each judged for this case. (1) Substitution between sectors or fuels: electric vehicles and rail electrification were a negligible share of UK road fuel use in 2013-2019, so this is not plausible at a size that would matter. (2) Prices: the CPS raised power prices. Transport fuel prices are set by oil and fuel duty, which the CPS does not touch, so this is not plausible. (3) Economic activity: a power-price increase of a few percent has at most a tiny effect on GDP and hence on freight. This is implausible at a detectable size. (4) Policies adopted together with it: UK fuel-duty freezes and the EU car CO2 standards also touch transport. The standards are EU-wide and are differenced out, but the UK fuel-duty freeze from 2011 is UK-specific and could raise UK transport emissions. This is plausible but small. Transport can therefore be expected to be largely unaffected by the CPS, and the test is informative, though not strong: a UK-specific transport policy could hide or create a small movement. The null result is consistent with the design but does not show that the power-sector gap is caused by the CPS rather than by UK power-only policies (T1)."
  >   },
  >   {
  >     "name": "short_post_2013_2014",
  >     "threat": "T1",
  >     "tests": "Restricts the post-period to 2013-2014, when the CPS was in force and rising but before the main LCPD opt-out coal closures of 2015-2016. Years 2015-2019 are excluded. This is not a date placebo: the fit uses actual policy years only as post years.",
  >     "fields_changed": {
  >       "post_period": [
  >         2013,
  >         2014
  >       ],
  >       "excluded_years": [
  >         2015,
  >         2016,
  >         2017,
  >         2018,
  >         2019,
  >         2020,
  >         2021
  >       ]
  >     },
  >     "policy_years_in_fit": false,
  >     "estimate": 0.029,
  >     "unit": "log points",
  >     "p_value_std": 0.65,
  >     "interval_std": [
  >       -0.1674,
  >       0.2464
  >     ],
  >     "source_call": "step6_15",
  >     "alters_target": "Yes. It covers event years 0-1 only, not all_post.",
  >     "changes_conclusion": "Partly. In 2013-2014, while the CPS was in force (rate rising to about GBP 9.55/t, before the GBP 18/t of 2015), there is no measurable effect: +0.029, p = 0.65. The whole reduction appears from 2015 on (step5_01 event study: 2015 -0.191, 2016 -0.395, 2017-2019 about -0.53 to -0.55). That is when the CPS doubled and the LCPD closures occurred, so the timing cannot attribute the effect to the CPS alone."
  >   },
  >   {
  >     "name": "pre_period_2000_2010_excl_2011_2012",
  >     "threat": "T2",
  >     "tests": "Drops the announcement years 2011-2012, including the 2012 coal spike, from the pre-period to address anticipation.",
  >     "fields_changed": {
  >       "pre_period": [
  >         2000,
  >         2010
  >       ],
  >       "excluded_years": [
  >         2011,
  >         2012,
  >         2020,
  >         2021
  >       ]
  >     },
  >     "policy_years_in_fit": false,
  >     "estimate": -0.306,
  >     "unit": "log points",
  >     "p_value_std": 0.05,
  >     "interval_std": [
  >       -0.5421,
  >       -0.0332
  >     ],
  >     "source_call": "step6_03",
  >     "alters_target": "No. Same post-period; only the baseline window changes.",
  >     "changes_conclusion": "No. -0.3061 against -0.3071 in the main estimate; standardized rank 1 of 20."
  >   },
  >   {
  >     "name": "reference_2010",
  >     "threat": "T2",
  >     "tests": "Compares the post-period with 2010 alone instead of the 2000-2012 mean.",
  >     "fields_changed": {
  >       "reference_period": [
  >         2010
  >       ]
  >     },
  >     "estimate": -0.271,
  >     "unit": "log points",
  >     "p_value_std": 0.05,
  >     "interval_std": [
  >       -0.4195,
  >       -0.1071
  >     ],
  >     "source_call": "step6_04",
  >     "alters_target": "No.",
  >     "changes_conclusion": "No. The estimate is -0.2706 (-23.7%). The raw-statistic p rises to 0.20 (rank 4), while the standardized statistic still ranks 1 of 20."
  >   },
  >   {
  >     "name": "reference_2012",
  >     "threat": "T2",
  >     "tests": "Compares the post-period with 2012 alone, the coal-spike year.",
  >     "fields_changed": {
  >       "reference_period": [
  >         2012
  >       ]
  >     },
  >     "estimate": -0.378,
  >     "unit": "log points",
  >     "p_value_std": 0.05,
  >     "interval_std": [
  >       -0.5313,
  >       -0.2206
  >     ],
  >     "source_call": "step6_08",
  >     "alters_target": "No.",
  >     "changes_conclusion": "No change in sign or significance. The magnitude grows to -0.3777 (-31.5%) because the 2012 spike inflates the baseline, as step 3 expected. Across reference choices the estimate runs from -0.27 to -0.38."
  >   },
  >   {
  >     "name": "drop_interconnected_FR_NL_IE_BE",
  >     "threat": "T3",
  >     "tests": "Drops the four interconnected neighbours, whose emissions the CPS may have raised through GB imports.",
  >     "fields_changed": {
  >       "comparison_group": "EU-19 minus France, Netherlands, Ireland, Belgium (15 units)"
  >     },
  >     "estimate": -0.288,
  >     "unit": "log points",
  >     "p_value_std": 0.0625,
  >     "interval_std": [
  >       -0.4748,
  >       -0.0786
  >     ],
  >     "source_call": "step6_05",
  >     "alters_target": "No.",
  >     "changes_conclusion": "No. -0.2881 (-25.0%), standardized rank 1 of 16 (minimum p 0.0625). The estimate shrinks by about 0.02, consistent with a small upward bias from spillovers."
  >   },
  >   {
  >     "name": "leave_one_out",
  >     "threat": "T5",
  >     "tests": "Drops each of the 19 comparison units in turn.",
  >     "fields_changed": {
  >       "leave_one_out": true
  >     },
  >     "estimate": null,
  >     "range": [
  >       -0.3332,
  >       -0.2933
  >     ],
  >     "unit": "log points",
  >     "source_call": "step6_07",
  >     "alters_target": "No.",
  >     "changes_conclusion": "No. No single comparison country drives the result."
  >   },
  >   {
  >     "name": "drop_Bulgaria_Romania",
  >     "threat": "T5",
  >     "tests": "Drops the 2007 accession countries, which have the steepest and noisiest pre-trends.",
  >     "fields_changed": {
  >       "comparison_group": "EU-19 minus Bulgaria, Romania (17 units)"
  >     },
  >     "estimate": -0.303,
  >     "unit": "log points",
  >     "p_value_std": 0.0556,
  >     "interval_std": [
  >       -0.4798,
  >       -0.1106
  >     ],
  >     "source_call": "step6_06",
  >     "alters_target": "No.",
  >     "changes_conclusion": "No. -0.3027, standardized rank 1 of 18."
  >   },
  >   {
  >     "name": "covariates_gdp_population",
  >     "threat": "T6",
  >     "tests": "Adds lgdp, lgdp_sq and lpop.",
  >     "fields_changed": {
  >       "covariates": "gdp_population"
  >     },
  >     "estimate": -0.366,
  >     "unit": "log points",
  >     "p_value_std": 0.05,
  >     "interval_std": [
  >       -0.5289,
  >       -0.1767
  >     ],
  >     "source_call": "step6_16",
  >     "alters_target": "Slightly. GDP may itself respond to the CPS (a bad control), and the regression no longer equals the simple difference in mean changes.",
  >     "changes_conclusion": "No. The estimate is larger, -0.3658 (-30.6%)."
  >   },
  >   {
  >     "name": "covariates_gdp_population_degree_days",
  >     "threat": "T6",
  >     "tests": "Adds GDP, population and heating and cooling degree days.",
  >     "fields_changed": {
  >       "covariates": "gdp_population_degree_days"
  >     },
  >     "estimate": -0.38,
  >     "unit": "log points",
  >     "p_value_std": 0.05,
  >     "interval_std": [
  >       -0.5428,
  >       -0.1982
  >     ],
  >     "source_call": "step6_09",
  >     "alters_target": "Slightly, as above.",
  >     "changes_conclusion": "No. -0.3798 (-31.6%)."
  >   },
  >   {
  >     "name": "weights_pre_period_emissions",
  >     "threat": "T6",
  >     "tests": "Weights units by pre-period emissions, so the large emitters (Germany, Italy, Poland, Spain) dominate the counterfactual.",
  >     "fields_changed": {
  >       "weights": "pre_period_emissions"
  >     },
  >     "estimate": -0.374,
  >     "unit": "log points",
  >     "p_value_std": 0.05,
  >     "interval_std": [
  >       -0.5769,
  >       -0.2186
  >     ],
  >     "source_call": "step6_10",
  >     "alters_target": "No for the UK ATT; only the counterfactual's averaging changes.",
  >     "changes_conclusion": "No. -0.3736 (-31.2%)."
  >   },
  >   {
  >     "name": "trends_fitted_on_pre_period",
  >     "threat": "T7",
  >     "tests": "Removes each unit's linear trend fitted on 2000-2012 and extrapolates it.",
  >     "fields_changed": {
  >       "trends": "fitted_on_pre_period"
  >     },
  >     "estimate": -0.32,
  >     "unit": "log points",
  >     "p_value_std": 0.05,
  >     "interval_std": [
  >       -0.5147,
  >       -0.1451
  >     ],
  >     "source_call": "step6_11",
  >     "alters_target": "No.",
  >     "changes_conclusion": "No. -0.3204 (-27.4%). Both raw and standardized ranks are 1 of 20."
  >   },
  >   {
  >     "name": "comparison_developed_non_EU",
  >     "threat": "T8",
  >     "tests": "Replaces the EU-19 with the 7 developed non-EU countries.",
  >     "fields_changed": {
  >       "comparison_group": [
  >         "Australia",
  >         "Canada",
  >         "Japan",
  >         "New Zealand",
  >         "Norway",
  >         "Switzerland",
  >         "United States"
  >       ]
  >     },
  >     "estimate": -0.568,
  >     "unit": "log points",
  >     "p_value_std": 0.125,
  >     "interval_std": [
  >       -0.9015,
  >       -0.1499
  >     ],
  >     "source_call": "step6_12",
  >     "alters_target": "Yes. The counterfactual is no ETS plus own policies, not ETS without CPS.",
  >     "changes_conclusion": "It inflates the estimate to -0.5683, which is expected given the UK pre-trend of -0.029 per year against this group (step6_12)."
  >   },
  >   {
  >     "name": "comparison_developed_non_EU_detrended",
  >     "threat": "T8",
  >     "tests": "The developed non-EU group with pre-period trends removed.",
  >     "fields_changed": {
  >       "comparison_group": "7 developed non-EU",
  >       "trends": "fitted_on_pre_period"
  >     },
  >     "estimate": -0.278,
  >     "unit": "log points",
  >     "p_value_std": 0.375,
  >     "interval_std": [
  >       -0.5667,
  >       0.1804
  >     ],
  >     "source_call": "step6_14",
  >     "alters_target": "Yes, as above.",
  >     "changes_conclusion": "The point estimate (-0.2784) is close to the main result, but with 8 units it is not significant (standardized rank 3 of 8, p = 0.375). This finding does not support significance."
  >   },
  >   {
  >     "name": "comparison_all_40",
  >     "threat": "T8",
  >     "tests": "All 40 candidate countries as comparisons.",
  >     "fields_changed": {
  >       "comparison_group": "all 40 candidates"
  >     },
  >     "estimate": -0.607,
  >     "unit": "log points",
  >     "p_value_std": 0.0244,
  >     "interval_std": [
  >       -1.1644,
  >       -0.0375
  >     ],
  >     "source_call": "step6_13",
  >     "alters_target": "Yes. Many comparisons are not ETS-covered and some adopted their own carbon pricing.",
  >     "changes_conclusion": "The sign holds, but the estimate (-0.6073) is inflated by the pre-trend of -0.027 per year. On the raw statistic the UK ranks 8 of 41 (p = 0.195); on the standardized statistic it ranks 1 of 41."
  >   }
  > ]
- **sensitivity_to_parallel_trends**: 
  > {
  >   "source_call": "step5_01 (repeated in step6_07)",
  >   "baseline": "The tool's bound is measured from 2012, the last pre-period year. It is not measured from the pre-period mean used by the main estimate. From 2012 the average post coefficient is -0.3777 (step6_08 / step5_01 sensitivity).",
  >   "what_it_measures": "How large a post-2012 drift of the UK-EU gap, absent the policy, would be needed to flip the sign of the estimate. The drift is expressed as Mbar times the largest pre-period year-on-year change of the UK gap (0.1303). It is computed at the point estimates and does not include sampling uncertainty.",
  >   "breakdown_Mbar": 0.7247,
  >   "implied_drift": "0.7247 x 0.1303 = about 0.094 log points per year of drift relative to the 2012 baseline.",
  >   "linear_trend_to_explain_estimate": "0.0307 per year (main, pre-period-mean reference, step6_07). It would rank 2nd among the 20 units' pre-period slopes against a maximum comparison slope of 0.0326 (Bulgaria; step5_01). The UK's own pre-slope is 0.0013.",
  >   "variants": "Breakdown Mbar is 0.6465 with pre 2000-2010 (step6_03), 0.6218 without the interconnected neighbours (step6_05), 0.7425 detrended (step6_11), 1.412 with all covariates (step6_09) and 0.9899 weighted (step6_10).",
  >   "assessment": "A drift below about 0.72 times the largest observed pre-period annual change keeps the sign. A steady differential trend as steep as the steepest comparison unit's would be needed to explain the whole effect, which is unlikely for the UK given its flat pre-period slope. The bound does not address a discrete UK-only shock in 2015-2016, such as the LCPD closures (T1), which is exactly the kind of non-linear deviation the timing evidence points to."
  > }
- Further reasoning, choice_of_checks: I ran the two falsification tests first (step6_01, step6_02), then one check per threat from step 2: T1 timing (step6_15 plus the step5_01 event study), T2 window and reference (step6_03, 04, 08), T3 neighbours (step6_05), T5 leave-one-out and dropping Bulgaria and Romania (step6_07, 06), T6 covariates and weights (step6_16, 09, 10), T7 detrending (step6_11), and T8 alternative groups, with and without detrending (step6_12, 13, 14). T4 cannot be run. I chose 2007 for the placebo so the pseudo-post years end before the March 2011 announcement. I chose transport as the uncovered outcome because the CPS reaches it through the fewest channels; industry contains autogeneration that the CPS taxes, and buildings could shift between electric and gas heating.
- Further reasoning, summary: With the EU-19 comparison, every specification gives -0.27 to -0.38 log points, and the standardized statistic always ranks first. The raw statistic is weaker: p = 0.10-0.20 in most variants, and its intervals include 0. Both falsification tests pass. The main remaining problem is timing (T1): there is no effect in 2013-2014, and all of it arrives in 2015-2019, when the CPS rate doubled and the LCPD closures occurred together.
- **Evidence from the tool:**
  - {"call": "step6_01", "result": "Placebo 2007: fitted baseline 2000-2006, fitted post 2007-2010, actual start 2013; beta 0.0039, p_std 0.95"}
  - {"call": "step6_02", "result": "Transport: beta -0.0411, p 0.85, UK pre-slope -0.0155"}
  - {"call": "step6_03", "result": "Pre 2000-2010: -0.3061, p_std 0.05, Mbar 0.6465"}
  - {"call": "step6_04", "result": "Ref 2010: -0.2706, p_raw 0.20, p_std 0.05"}
  - {"call": "step6_05", "result": "Without FR, NL, IE, BE: -0.2881, p_std 0.0625"}
  - {"call": "step6_06", "result": "Without BG, RO: -0.3027, p_std 0.0556"}
  - {"call": "step6_07", "result": "LOO range -0.3332 to -0.2933; Mbar 0.7247; linear trend 0.03071"}
  - {"call": "step6_08", "result": "Ref 2012: -0.3777, p_raw and p_std 0.05"}
  - {"call": "step6_09", "result": "GDP, population and degree days: -0.3798"}
  - {"call": "step6_10", "result": "Weighted: -0.3736"}
  - {"call": "step6_11", "result": "Detrended: -0.3204, p 0.05"}
  - {"call": "step6_12", "result": "Developed non-EU: -0.5683, p_std 0.125, UK slope -0.029"}
  - {"call": "step6_13", "result": "All 40: -0.6073, p_raw 0.195, p_std 0.0244"}
  - {"call": "step6_14", "result": "Developed non-EU detrended: -0.2784, p_std 0.375"}
  - {"call": "step6_15", "result": "Post 2013-2014: +0.0294, p_std 0.65"}
  - {"call": "step6_16", "result": "GDP and population: -0.3658"}
  - 
  > {
  >   "source": "step_5.json evidence",
  >   "result": "Mbar 0.7247 x largest pre change 0.1303; linear trend 0.0307, rank 2, max comparison slope 0.0326; event study 2015-2019 -0.191 to -0.548"
  > }
- **Open points and checks the tools do not offer:**
  - T4 (EU ETS waterbed) cannot be tested: the tools have no allowance-price or EU-wide cap model. It biases the estimated reduction upward, by an unknown amount, and it affects all comparison units at once, so dropping units cannot reveal it.
  - T1 is not resolved. The short-horizon check (step6_15) shows no effect in 2013-2014, and the effect coincides with the 2015 CPS rise and the LCPD closures. A country-level DiD cannot separate the two; that would need plant-level data or a coal-price/dispatch model. The ATT should be read as the CPS together with concurrent UK power-sector policies.
  - No drift bound is printed for the pre-period-mean reference; the bound uses 2012 as its baseline.
  - No alternative estimator (synthetic control, Conley-Taber) is available to cross-check.

## 7. Heterogeneity

- **heterogeneity**: 
  > step7_01/summary/main (DiD estimate): -0.0440 log points; p 0.9500; ci_low -0.3714; ci_high 0.2506; p_std 0.5500; ci_std_low -0.2332; ci_std_high 0.1646; ci_level 0.9500; se_cluster 0.0331
  > step7_02/summary/main (DiD estimate): -0.5044 log points; p 0.1000; ci_low -1.1732; ci_high 0.0976; p_std 0.0500; ci_std_low -0.6966; ci_std_high -0.2932; ci_level 0.9500; se_cluster 0.0476
  > step5_01/event_study/2013 (baseline-centred event-study coefficient): 0.0673 log points; year 2013; period post; placebo_min -0.2380; placebo_max 0.2086; rank_abs 14
  > step5_01/event_study/2014 (baseline-centred event-study coefficient): -0.0085 log points; year 2014; period post; placebo_min -0.2723; placebo_max 0.2743; rank_abs 18
  > step5_01/event_study/2015 (baseline-centred event-study coefficient): -0.1908 log points; year 2015; period post; placebo_min -0.5377; placebo_max 0.3380; rank_abs 7
  > step5_01/event_study/2016 (baseline-centred event-study coefficient): -0.3953 log points; year 2016; period post; placebo_min -0.3928; placebo_max 0.3398; rank_abs 1
  > step5_01/event_study/2017 (baseline-centred event-study coefficient): -0.5292 log points; year 2017; period post; placebo_min -0.6435; placebo_max 0.3728; rank_abs 2
  > step5_01/event_study/2018 (baseline-centred event-study coefficient): -0.5480 log points; year 2018; period post; placebo_min -0.5679; placebo_max 0.2744; rank_abs 2
  > step5_01/event_study/2019 (baseline-centred event-study coefficient): -0.5450 log points; year 2019; period post; placebo_min -0.8241; placebo_max 0.3192; rank_abs 2
  - Reason: 
  > Comparison: how the effect changes over time after adoption. I split the post-period into two CPS phases. 2013-2015 is the phase when the rate was rising (about GBP 4.9 to 18/t). 2016-2019 is the phase when it was frozen at GBP 18/t, after the main LCPD coal closures. Both windows use the main design: UK against the EU-19, analysis_sample, log_electricity_heat_co2, pre-period 2000-2012, reference = pre-period mean, no covariates, weights or trends, placebo_treated_in_pool, with the other post years excluded. So each window is a proper window ATT with its own placebo test. The existing step-5 event-study rows use the same specification, and I cite them for the yearly path. Each of those rows is a coefficient for one year, with that year's rank among the 20 units' placebo coefficients. None is a test of the effect in that year, and step 5's p = 0.05 is for the 2013-2019 average only.
  > 
  > Results:
  > (1) 2013-2015 (step7_01): -0.044 log points (-4.3%). Standardized p = 0.55 (rank 11/20), raw p = 0.95. Standardized set at level 0.95: [-0.233, 0.165]. There is no detectable effect in the rising-rate phase.
  > (2) 2016-2019 (step7_02): -0.504 log points (-39.6%). Standardized p = 0.05 (rank 1/20, the smallest p possible). Standardized set: [-0.697, -0.293]. The raw statistic gives p = 0.10 (rank 2), and its set [-1.173, 0.098] includes 0.
  > (3) Yearly coefficients (step5_01): 2013 +0.067 (rank 14), 2014 -0.009 (rank 18), 2015 -0.191 (rank 7), 2016 -0.395 (rank 1, just beyond the placebo minimum), 2017 -0.529, 2018 -0.548, 2019 -0.545 (each rank 2). The gap opens in 2015, deepens in 2016-2017 and then stays at about -0.53 to -0.55.
  > 
  > What the data support: there was no measurable reduction in 2013-2014 (also found in step6_15, +0.029, p = 0.65). The whole average effect of -0.307 comes from 2015-2019, and the 2016-2019 window is the only part that stands out on the standardized test. The two standardized sets do not overlap, which strongly suggests the effect differs between the phases. But this is not a formal test of the difference: no test of the difference between the windows is available, and the two windows share the same pre-period and comparison units. The yearly pattern within 2017-2019 looks flat, but no test of differences between years is available.
  > 
  > What remains uncertain: why the effect is timed this way. The phase split cannot tell apart three explanations: (a) the CPS rate reaching GBP 18/t in April 2015, (b) the LCPD opt-out coal closures of 2015-2016 together with the Renewables Obligation and CfD, and (c) a lagged response to the CPS through closure decisions. In the data the rate path and the closures move together (T1). Comparing groups (across units) is not possible, because there is one treated unit and the outcome has no sub-national or plant-level breakdown.
- **Evidence from the tool:**
  - 
  > {
  >   "call": "step7_01",
  >   "row": "step7_01/summary/main",
  >   "result": "post 2013-2015, excluded 2016-2021: beta -0.0440, p_std 0.55 (rank 11/20), p_raw 0.95, std set [-0.2332, 0.1646], raw set [-0.3714, 0.2506]"
  > }
  - 
  > {
  >   "call": "step7_02",
  >   "row": "step7_02/summary/main",
  >   "result": "post 2016-2019, excluded 2013-2015 and 2020-2021: beta -0.5044 (-39.6%), p_std 0.05 (rank 1/20), p_raw 0.10 (rank 2), std set [-0.6966, -0.2932], raw set [-1.1732, 0.0976]; Mbar 0.80; linear trend needed 0.0439/yr"
  > }
  - 
  > {
  >   "source": "step_5.json event_study",
  >   "result": "2013..2019 coefficients +0.067, -0.009, -0.191, -0.395, -0.529, -0.548, -0.545; rank_abs 14, 18, 7, 1, 2, 2, 2"
  > }
  - {"source": "step_6.json short_post_2013_2014 (step6_15)", "result": "+0.029, p_std 0.65"}
  - 
  > {
  >   "source_designs": {
  >     "step7_01": {
  >       "treated_unit": "United Kingdom",
  >       "comparison_group": [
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
  >         "Sweden"
  >       ],
  >       "sample": "analysis_sample",
  >       "outcome": "log_electricity_heat_co2",
  >       "pre_period": [
  >         2000,
  >         2012
  >       ],
  >       "post_period": [
  >         2013,
  >         2015
  >       ],
  >       "excluded_years": [
  >         2016,
  >         2017,
  >         2018,
  >         2019,
  >         2020,
  >         2021
  >       ],
  >       "covariates": "none",
  >       "weights": "none",
  >       "trends": "none",
  >       "reference_period": "pre_period_mean",
  >       "inference": "placebo_treated_in_pool"
  >     },
  >     "step7_02": {
  >       "treated_unit": "United Kingdom",
  >       "comparison_group": [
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
  >         "Sweden"
  >       ],
  >       "sample": "analysis_sample",
  >       "outcome": "log_electricity_heat_co2",
  >       "pre_period": [
  >         2000,
  >         2012
  >       ],
  >       "post_period": [
  >         2016,
  >         2019
  >       ],
  >       "excluded_years": [
  >         2013,
  >         2014,
  >         2015,
  >         2020,
  >         2021
  >       ],
  >       "covariates": "none",
  >       "weights": "none",
  >       "trends": "none",
  >       "reference_period": "pre_period_mean",
  >       "inference": "placebo_treated_in_pool"
  >     }
  >   }
  > }
- **Open points and checks the tools do not offer:**
  - There is no formal test of whether the 2013-2015 and 2016-2019 window effects differ. The windows share a pre-period, so I cannot test the difference by combining the two sets. The tools would need a test of the window difference.
  - The timing cannot be attributed to the CPS rate (GBP 18/t from 2015) rather than to the LCPD coal closures, the RO or CfD (T1). Separating them would need plant-level or dispatch data. This limits any reading of the dose-response.
  - Yearly coefficients come with placebo ranks but no p-values or intervals of their own, so I cannot say with certainty that the effect differs between single years (e.g. 2017 vs 2019).
  - Comparing groups is not feasible: there is one treated unit and no sub-national breakdown of the outcome.
  - 2013 is only about 9/12 treated. That matters little here, because 2013-2014 show no effect either way.

## 8. Interpretation (comparison with published estimates, discussion)

- **interpretation**: Identification is unresolved. The UK-EU comparison cannot separate the CPS from other UK power-sector policies in force at the same time: the Large Combustion Plant Directive (LCPD) coal closures, the Renewables Obligation and Contracts for Difference. The gap appears only from 2015 (2013-2014: +0.029, p=0.65), when the CPS rate rose and the closures peaked. Against 19 EU countries, UK electricity-and-heat CO2 averaged 0.307 log points (-26.4%) below its counterfactual over 2013-2019. Standardized permutation p=0.05 (UK ranks 1 of 20), 95% interval [-0.486, -0.114]. The unscaled statistic's interval includes zero. The date and transport placebos show no effect, and EU-comparison variants give -0.27 to -0.38. Answer: UK power emissions fell markedly relative to the EU after the CPS. The analysis supports a reduction from the CPS together with the other UK policies, not the CPS's own size, which is probably smaller.
  - Reason: The comparison rests on three assumptions: parallel trends in log power-sector CO2 between the UK and the unweighted EU-19 under the common EU ETS, no anticipation before 2013, and no spillovers to the comparison countries. The outcome is the log of EDGAR CO2 from electricity and heat in kt. The pre-period fit is close (coefficients -0.060 to +0.071, all inside the placebo range, step5_01). The date placebo and the transport check keep their targets distinct (a pseudo-period and an untaxed sector) and do not contradict the assumptions. Neither can rule out a UK-only power-sector shock. The timing split (step7_01: -0.044, interval [-0.233, 0.165]; step7_02: -0.504, interval [-0.697, -0.293]) answers a question about sub-periods and is reported beside the main result. It shows that the effect arrives together with the LCPD opt-out closures, the Renewables Obligation and CfD, which the design cannot separate from the CPS. Those policies cut UK coal generation independently. Interconnector spillovers and the ETS waterbed raise comparison-country emissions. All of these push the estimate toward a larger reduction, so the CPS-only effect is probably smaller in magnitude than -0.307. No bound for it is computed in this run. The drift bound (Mbar 0.72, measured from 2012) covers smooth trends, not a discrete shock in 2015-2016. The comparisons with the developed non-EU group and with all 40 countries (step6_12, step6_13) change the counterfactual and carry pre-trends, so they are not evidence on the ATT. Separating the CPS from the other policies would need plant-level dispatch data, a fuel-switching model, or a synthetic-control cross-check.
- **identification_after_checks**: unresolved
  - Reason: Same as step 2 (unresolved). The checks support parallel trends against the EU-19: no pseudo-effect at the 2007 placebo date (step6_01), none in transport (step6_02), and stability under leave-one-out (step6_07), detrending (step6_11) and dropping the 2011-2012 announcement years (step6_03). The threat behind step 2's judgement, other UK-only power policies (T1), is still open. The timing evidence (short_post_2013_2014 / step6_15; step7_01 vs step7_02; step5_01 event study) shows no effect in 2013-2014 and the whole effect from 2015 on, when the LCPD closures coincide with the CPS rate rise. This keeps the design from attributing the gap to the CPS alone. The interconnector spillovers (T3) and the EU ETS waterbed (T4) also remain.
- **published_estimates_cited**: []
- **Evidence from the tool:**
  - 
  > {
  >   "source": "step_5.json step5_01/summary/main",
  >   "result": "beta -0.3071 log points (-26.4%); standardized p 0.05, rank 1/20; standardized 95% set [-0.4862, -0.1137]; raw p 0.10, raw set [-0.8296, 0.1632]"
  > }
  - {"source": "step_5.json event_study 2013-2019 (step5_01)", "result": "+0.067, -0.009, -0.191, -0.395, -0.529, -0.548, -0.545"}
  - {"source": "step_6.json step6_15", "result": "post 2013-2014: +0.029, p_std 0.65"}
  - {"source": "step_6.json step6_01, step6_02", "result": "placebo 2007 +0.004 p 0.95; transport -0.041 p 0.85"}
  - {"source": "step_6.json EU-19 variants (step6_03,04,05,06,07,08,09,10,11,16)", "result": "estimates -0.27 to -0.38; without interconnected neighbours -0.288"}
  - {"source": "step_7.json step7_01, step7_02", "result": "2013-2015 -0.044 [-0.233, 0.165]; 2016-2019 -0.504 [-0.697, -0.293]"}
  - {"source": "step_6.json sensitivity_to_parallel_trends", "result": "Mbar 0.7247 from 2012 baseline; linear trend 0.0307/yr needed"}
- **Open points and checks the tools do not offer:**
  - T1: the CPS cannot be separated from the LCPD closures, the Renewables Obligation and CfD with country-level data. The estimate is the CPS combined with these policies.
  - T4: the EU ETS waterbed cannot be tested, and its upward bias in the estimated reduction is unquantified.
  - Significance depends on the statistic. The unscaled-statistic interval includes zero, and with 20 units p=0.05 is the smallest attainable value.
  - No drift bound is available for the pre-period-mean reference, and no alternative estimator (synthetic control, Conley-Taber) is available for a cross-check.
- **Refused before the accepted submission (1):**
  - submit: `interpretation` has 158 words; give the answer in about 100 and at most 150 (the estimate in its unit, its uncertainty, what can and cannot be said about the effect) and put the reasoning in `reasons`
- **All issues recorded in the run:**
  - raised by step 2 on step materials, field country_groupings.csv / Developed: Reconcile the number of developed countries.
