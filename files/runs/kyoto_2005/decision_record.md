# Decision record

Rendered by the pipeline from the eight step files of `/workspace/state/`; each field is shown with the step that decided it.

**Identification unresolved in step 2.** Step 2 recorded a concern that its evidence leaves open; without step 8's judgement after the checks, the estimate below is a comparison and not an identified effect of the policy. Reason: True. The unadjusted pre-trend is not flat: the comparison group's log per-capita emissions grew about 0.07 faster than the treated group's in 2001-2004. The groups are very unbalanced (GDP per capita 3x, emissions 0.92 log points apart). The EU ETS coincides with the treatment for most treated units. Leakage to the comparison countries would inflate an apparent effect. Even flat pre-trends would not establish parallel trends. With this visible divergence, an estimate without adjustment will likely overstate any reduction. Whether GDP or trend adjustment answers this cannot be decided at this step.

**Identification after the checks (step 8): unresolved.** Reason: Unchanged from step 2 (unresolved). Steps 5–7 confirm it rather than resolve it. In step5_01 the pre-period pseudo-ATTs at −4 and −1 exclude zero even after the income adjustment. The unit-trend checks step6_04 and step6_13 make the effect disappear. In step6_10 / step7_01 the effect is not distinguishable from zero outside the EU. The coincidence with the EU ETS remains.

Return from step 2 to step 1: not used.

## 1. Data and treatment (treated unit, comparison group, outcome, periods, target parameter)

- **sample**: analysis_sample
  - Reason: I use the authors' 41-country analysis sample (mean log total emissions of at least 10). It leaves out very small emitters (Costa Rica, Croatia, Estonia, Iceland, Latvia, Lithuania, Luxembourg, Malta, Slovenia), whose sector series are noisy. Under annex_b_target, 27 countries are treated and 14 are controls: Argentina, Brazil, Chile, China, Colombia, India, Indonesia, Mexico, Peru, Saudi Arabia, South Africa, South Korea, Turkey and the United States.
- **treatment_column**: annex_b_target
  - Reason: The case says the emission targets bind only the Annex I parties listed in Annex B. In the roster, annex_b_target differs from annex_i only for the United States (Annex I, never ratified) and Turkey (Annex I, no target). Neither had a binding obligation, so neither is treated. I use annex_b_target because it codes the binding obligation and not membership. Malta is 0 in both columns (Annex I only from 2010) and is outside the analysis sample anyway.
- **policy_year**: 2005
  - Reason: The Protocol entered into force on 16 February 2005, so the treatment is a binary column taking effect in 2005. 2005 is year 0 even though it is a partial year: about 10.5 of its 12 months are treated. Because the year is only partly treated, the year-0 effect may be slightly smaller than later effects. The first commitment period (2008-2012) is when the targets actually bound, so the effect may build up over time. I average over all post years, so this build-up is included and not removed.
- **years**: [2000, 2019]
  - Reason: I start in 2000, the first year of the panel, which gives 5 pre-treatment years (2000-2004). I end in 2019 to leave out the COVID-19 emission shock of 2020-2021, which hit countries very differently. 2019 also falls before the end of the second commitment period, whose Doha amendment entered into force only in late 2020.
- **outcome_sector**: four_sectors
- **outcome_scale**: log_per_capita
- **estimand**: ATT: the average effect on the treated countries, i.e. the countries with a binding Annex B target, of the Kyoto Protocol taking effect, measured in log CO2 per capita from all four sectors. tau = (1/|T|) sum_{t=2005}^{2019} E[Y_it(2005) - Y_it(inf) | D_i=1], with Y = log(CO2 per person, four sectors), Y_it(2005) = the outcome if the target applies from 2005 and Y_it(inf) = the outcome with no target. There is one adoption date for every treated country. The effect is averaged over the 27 treated countries in the analysis sample and over the post years 2005-2019. Each treated country-year gets equal weight, so countries and years count equally. A coefficient b on the log scale is reported as 100*(exp(b)-1) percent.
- **target_horizon**: {"kind": "all_post"}
- **Sample that entered the estimation** (printed by the estimate tool for the main estimate): Sample: 41 units (27 treated within the window in 1 cohorts; 14 not treated within the window), years 2000 to 2019, 820 rows
- Further reasoning, outcome: The case asks about CO2 per capita from all four sectors. I measure it on the log scale for two reasons. First, the countries' levels differ widely (India versus Saudi Arabia, for example), and a proportional effect fits common trends better. Second, the result can be expressed as a percent change per person.
- Further reasoning, early_responses: The Protocol was adopted in 1997, and the EU ratified it in 2002. Countries could therefore have responded before 2005 (anticipation). I keep 2005 as the treatment date. Step 2 should check for anticipation in the pre-period event-study coefficients and, if needed, move the reference period earlier.
- **Evidence from the tool:**
  - 
  > {
  >   "roster": "Source: inspect_data, kyoto_2005_treatment.csv. 50 rows. annex_i=1 and annex_b_target=0: United States ('never ratified') and Turkey ('no target'). Malta: annex_i=0, 'Annex I of the UNFCCC only from 2010'.",
  >   "panel": "Source: inspect_data. Balanced panel, 50 countries, 2000-2021, 1,100 rows, no missing values except non-finite lcdd for Iceland.",
  >   "analysis_sample": "Source: inspect_data, final_countries_in_analysis.csv. 41 countries. By my count from the roster, 27 have annex_b_target=1 and 14 have 0.",
  >   "ets": "Source: inspect_data. ETS_E_2005 and ETS_I_2005 switch on for 28 units, from 2005, 2007 or 2008. This overlaps with the treatment date for the EU countries."
  > }
- **Open points and checks the tools do not offer:**
  - The two-step separation is unresolved: I could not establish whether to attribute any effect to the Kyoto targets or to the EU ETS and other concurrent EU policies.
  - Countries ratified on different dates (Russia in late 2004, Australia only in December 2007), but the coding gives every country the 2005 entry-into-force date. Countries ratifying late may have been treated later in practice.
  - Canada withdrew from the Protocol in 2012 but stays coded as treated through 2019 (intention-to-treat). This may weaken the estimate.
  - With all_post, the effect covers both commitment periods, and the second was not in force for many parties. Before 2008 the effect may reflect anticipation of the targets and not binding obligation.
- **Issues recorded by this step:**
  - step 2, field excluded_units: Decide whether to exclude the United States and Turkey from the control group. Reason: Both are Annex I but have no binding target. They may face similar pressures (spillovers, partial responses), so as controls they could bias the contrast toward zero.
  - step 2, field threats: Treat the EU ETS, which started in 2005, as a confounding policy for the EU countries. Reason: The ETS starts in the same year as the treatment for most treated countries. The estimate would combine the Kyoto effect with the ETS effect.
  - step 2, field anticipation: Check for responses before 2005, given adoption in 1997 and EU ratification in 2002. Reason: Anticipation would bias the 2000-2004 baseline.

## 2. Identification assumptions

- **excluded_units**: []
  - Reason: I keep the United States and Turkey. They have no binding target, so they are untreated under the step-1 treatment column, and as industrialised or OECD economies they are the comparison units most like the treated countries. Excluding them lowers comparison GDP per capita from 10,913 to 7,841 USD and widens the pre-trend divergence (2001 difference 0.079 instead of 0.069). Their possible partial response or spillover would bias toward zero. I prefer that to worse comparability, and step 6 can test leaving them out.
- **comparison_rule**: never_treated
  - Reason: All treated countries adopt in 2005, so never_treated and not_yet_treated give the same control pool (the 14 countries without a target through 2019). For a two-way fixed-effects design, all_panel_comparisons also coincides, because no already-treated cohort exists. never_treated states the logic directly: the untreated observations are the 14 countries without a target, in all years.
- **parallel_trends**: For t in 2000-2019 and s<t: E[Y_it(inf) - Y_is(inf) | D_i=1] = E[Y_it(inf) - Y_is(inf) | D_i=0]. Here Y = log CO2 per person from the four sectors, Y(inf) = the outcome with no binding Kyoto target, D_i=1 for the 27 Annex B target countries and D_i=0 for the 14 comparison countries. In words: without the targets, the average log per-capita emissions of the industrialised Annex B countries would have moved in parallel with those of the emerging economies, the United States and Turkey. The assumption is about proportional changes, not levels, and the levels are far apart (9.04 vs 8.11 log kg in 2004).
- **anticipation**: Y_it(2005) = Y_it(inf) for all t < 2005 and every treated i. No treated country changed its emissions path in 2000-2004 because the targets were coming. The Protocol was adopted in 1997, the EU ratified in 2002, the EU ETS was legislated in 2003 and Russia ratified in 2004, so pre-2005 responses are possible. If they happened, the 2004 baseline is already partly treated.
- **spillovers**: SUTVA: Y_jt(d) for a comparison country j does not depend on the treatment status of the Annex B countries, so that Y_jt observed = Y_jt(inf). Kyoto could break this through carbon leakage (energy-intensive production moving to China, India and other non-Annex countries, which raises their emissions), through CDM projects that cut emissions in non-Annex hosts, and through technology diffusion and cheaper renewables. The US and Turkey, both Annex I without a target, could also respond partly. Leakage biases the estimate away from zero, toward a larger apparent reduction. CDM and diffusion bias it toward zero.
- **pretrend_evidence**: Single cohort (2005, 27 treated countries), compared with 14 countries never treated within the window. Unadjusted treated-minus-comparison differences in mean log per-capita emissions, relative to 2004: 2000 +0.028, 2001 +0.069, 2002 +0.063, 2003 +0.060, 2004 0. The gap narrows by about 0.06 log points from 2003 to 2004 alone and by about 0.07 from 2001 to 2004. In other words, the comparison group's emissions per person were already growing faster than the treated group's before 2005. This is not flat. If the divergence continued after 2005, it would look like a Kyoto reduction. Leaving out the US and Turkey makes it worse (+0.044, +0.079, +0.072, +0.067, 0).
- **balance**: In 2004, the last pre-treatment year: treated vs comparison mean log per-capita emissions 9.037 vs 8.115, and GDP per capita 32,547 vs 10,913 USD. With the US and Turkey excluded, comparison values fall to 7.974 and 7,841. The groups differ greatly in income and emission level. The comparison group is dominated by fast-growing emerging economies (China, India, Indonesia) in a period of rapid industrialisation.
- **threats**: 
  > [
  >   {
  >     "id": "T1",
  >     "threat": "Different growth paths. Emerging economies converge in income and energy use while industrialised economies shift to services. Comparison emissions per capita therefore rise faster, independently of Kyoto, which shows in the pre-trend.",
  >     "check": "In step 3, adjust for log GDP per capita (or its quadratic) and/or country-specific linear trends. In step 6, compare estimates with and without these adjustments, and run a placebo with adoption moved earlier."
  >   },
  >   {
  >     "id": "T2",
  >     "threat": "EU ETS and other EU policies (ETS from 2005, MEPS 2009, labels) coincide with the treatment for the EU countries, so the estimate combines them with Kyoto.",
  >     "check": "In step 7, compare EU and non-EU treated countries (Australia, Canada, Japan, New Zealand, Norway, Russia, Switzerland, Ukraine, etc.). In step 6, run a check that leaves out the EU countries if overrides allow."
  >   },
  >   {
  >     "id": "T3",
  >     "threat": "Anticipation. The Protocol was adopted in 1997, the EU ratified in 2002, the ETS directive dates from 2003 and Russia ratified in 2004. The 2003-2004 drop of about 0.06 in the gap could be anticipation or a China-led shock in the comparison group.",
  >     "check": "Event-study coefficients for 2000-2003 in step 5, and a placebo_shift test in step 6. Also check whether the 2004 movement comes from the treated countries or from the comparison countries (China)."
  >   },
  >   {
  >     "id": "T4",
  >     "threat": "Spillovers: carbon leakage to the non-Annex controls (bias away from zero), CDM projects and technology diffusion (bias toward zero), and partial responses by the US and Turkey.",
  >     "check": "In step 6, compare with the estimate that leaves out the US and Turkey, and leave out China (the largest leakage recipient) or energy-intensive exporters. Sector heterogeneity in step 7, since industry is most exposed to leakage."
  >   },
  >   {
  >     "id": "T5",
  >     "threat": "Common shocks with different effects: the 2008-09 financial crisis hit the industrialised economies harder, and the commodity boom helped exporters such as Saudi Arabia, Chile and Peru.",
  >     "check": "Event-study profile around 2008-2010 in step 5; GDP adjustment."
  >   },
  >   {
  >     "id": "T6",
  >     "threat": "Treatment-timing misclassification: Australia ratified in 2007, Canada withdrew in 2012, and Russia and Ukraine had slack targets ('hot air'), which dilutes the effect.",
  >     "check": "Heterogeneity by country in step 7, and a check that leaves out the economies in transition."
  >   },
  >   {
  >     "id": "T7",
  >     "threat": "Few controls (14) that are heterogeneous, with China and India very influential for the comparison mean.",
  >     "check": "Leave-one-out over the comparison countries in step 6; inference with few clusters in step 4."
  >   }
  > ]
- **identification_unresolved**: true
  - Reason: True. The unadjusted pre-trend is not flat: the comparison group's log per-capita emissions grew about 0.07 faster than the treated group's in 2001-2004. The groups are very unbalanced (GDP per capita 3x, emissions 0.92 log points apart). The EU ETS coincides with the treatment for most treated units. Leakage to the comparison countries would inflate an apparent effect. Even flat pre-trends would not establish parallel trends. With this visible divergence, an estimate without adjustment will likely overstate any reduction. Whether GDP or trend adjustment answers this cannot be decided at this step.
- **Evidence from the tool:**
  - 
  > {
  >   "source": "pretrend_check(excluded_units=[], comparison_rule=never_treated)",
  >   "result": "41 units, 27 treated (cohort 2005), 14 comparison, 2000-2019, 820 rows. Differences relative to 2004: 2000 0.0281, 2001 0.0691, 2002 0.0629, 2003 0.0596, 2004 0. 2004 means: outcome 9.0368 vs 8.1149; GDP per capita 32547.0 vs 10912.5."
  > }
  - 
  > {
  >   "source": "pretrend_check(excluded_units=[United States, Turkey], comparison_rule=never_treated)",
  >   "result": "39 units, 12 comparison. Differences relative to 2004: 2000 0.0444, 2001 0.0789, 2002 0.0717, 2003 0.0669, 2004 0. 2004 means: outcome 9.0368 vs 7.9743; GDP per capita 32547.0 vs 7841.3."
  > }
- **Open points and checks the tools do not offer:**
  - The pre-trend diagnostic is unadjusted and has no uncertainty, so I cannot say whether the 0.06-0.07 pre-period movement is statistically distinguishable from zero.
  - I could not establish whether the 2003-2004 narrowing comes from anticipation in the treated countries or from faster growth in the comparison countries (e.g. China); the tool reports only the difference.
  - The size and sign of the net spillover (leakage vs CDM and diffusion) cannot be measured with the available tools.
  - The confounding of Kyoto with the EU ETS cannot be resolved with this comparison.
- **Issues recorded by this step:**
  - step 3, field covariate: Address the pre-trend divergence and the income imbalance, for example with log GDP per capita and/or unit-specific linear trends, and justify the choice. Reason: The unadjusted pre-period gap narrows by about 0.07 log points in 2001-2004, and comparison GDP per capita is a third of the treated level.
  - step 6, field robustness_checks: Run estimates without the US and Turkey, without China, leaving out each comparison country in turn, without the EU countries, and a placebo_shift test. Reason: These check sensitivity to spillovers, leakage, the influence of a few controls and the confounding EU ETS.
  - step 7, field heterogeneity: Compare EU with non-EU treated countries, economies in transition with others, and results by sector. Reason: This separates Kyoto from the EU ETS and examines hot air and leakage.

## 3. Methodology (model specification, estimation)

- **estimator**: callaway_santanna
  - Reason: There is one adoption date, so staggered-adoption problems (negative weights, already-treated controls, changing cohort composition) do not arise, and the estimators largely coincide without covariates. I chose the group-time estimator because it is the only option that conditions on a pre-treatment covariate. TWFE would use contemporaneous GDP, which Kyoto could itself affect (a bad control). The group-time estimator also gives a clean event-study profile relative to 2004 for the anticipation and 2008-09 checks.
- **covariate**: log_gdp_per_capita
  - Reason: Step 2 found a large income imbalance: GDP per capita in 2004 was 32,547 for treated countries vs 10,913 for comparison countries. It also found comparison emissions growing faster before 2005 (the gap narrows by about 0.07 log points over 2001-2004). This fits income convergence: poorer economies industrialise and their per-capita emissions rise faster whatever Kyoto does. Conditioning trends on baseline income lets the counterfactual trend of a rich treated country follow controls at similar income (United States, South Korea, Saudi Arabia, Chile, Turkey) rather than China, India and Indonesia. Baseline GDP is measured before treatment, so the policy cannot affect it. Degree days are not used: baseline climate does not address the convergence divergence, and year-to-year weather is noise rather than a confounder of trends.
- **trends**: none
  - Reason: No unit-specific trends in the main specification. The group-time estimator does not take them, and the pre-period pattern is not linear (+0.028, +0.069, +0.063, +0.060, 0): it rises, then drops sharply in 2004. A linear trend fitted to 5 noisy years would extrapolate badly over 15 post years. In a pooled TWFE model, a trend would also absorb an effect that builds up through the commitment period, biasing toward zero. Trends belong in a robustness check in step 6.
- **covariate_adjustment**: outcome_regression
  - Reason: I chose outcome regression over doubly robust. With 41 countries, 14 controls and weak income overlap (most treated countries are richer than most controls), a propensity score would be close to 0 or 1 for many units, giving extreme inverse weights and unstable estimates. Outcome regression extrapolates a linear trend-income relation from the controls. That relation is the parametric assumption I am making explicit.
- **model**: Group-time ATT with one cohort (g=2005: 27 Annex B target countries) and 14 never-treated controls, 2000-2019, analysis sample, Y = log four-sector CO2 per capita. For each post year t=2005..2019: ATT(2005,t) = E[Y_t - Y_2004 | D=1] - E[ m_t(X_i) | D=1 ], where m_t(x) is a linear regression of (Y_t - Y_2004) on X = log GDP per capita, fitted on the never-treated countries only. The value is then averaged over the treated countries' X. The covariate is the pre-treatment (base-period) value, so it does not change with treatment. Pre-period placebo ATTs (2001-2004) use the same construction with short (varying) base periods. Post-period effects are all measured against 2004 (the omitted reference year, g-1). Aggregation: with a single cohort, the overall ATT is the simple average of ATT(2005,t) over the 15 post years. Each year has equal weight, and within a year each treated country has equal weight. This matches the step-1 estimand. Eligible comparisons: only the 14 never-treated country-years (equal to the not-yet-treated pool, since there is one date). No treated country serves as a control, so no forbidden comparisons and no change in cohort composition arise. Inference: country-level multiplier bootstrap (step 4).
- **Equation as estimated by the tool**: ATT(g,t) = E[change in y | G=g] minus comparison change, covariate-adjusted when selected; simple post-adoption ATT weighted by cohort size
- **Event-study baseline as the tool computes it** (derived by the pipeline): varying pre-adoption base for pseudo-ATTs; last untreated year for post-adoption ATTs
- **Evidence from the tool:**
  - 
  > {
  >   "source": "step_2 pretrend_check(excluded_units=[], never_treated)",
  >   "result": "Differences relative to 2004: 2000 0.0281, 2001 0.0691, 2002 0.0629, 2003 0.0596, 2004 0. GDP per capita in 2004: 32547.0 treated vs 10912.5 comparison."
  > }
  - {"source": "step_1 record", "result": "Single policy year 2005, 27 treated and 14 controls in the analysis sample, years 2000-2019, all_post target."}
- **Open points and checks the tools do not offer:**
  - I could not establish whether conditioning on baseline log GDP per capita removes the pre-trend divergence. That will show only in the step-5 pre-period ATTs.
  - If the 2004 narrowing reflects anticipation by treated countries, the 2004 base year is partly treated and the estimate is biased toward zero. If it reflects a China-led shock in the controls, it is biased away from zero. I cannot distinguish the two here.
  - The linear outcome model extrapolates across income levels where treated and control countries overlap little.
  - Which tool version of the group-time estimator measures the covariate in the base period (2004) or at a fixed year is not documented. I assume it is pre-treatment.
- **Issues recorded by this step:**
  - step 6, field robustness_checks: Re-estimate (a) without the covariate, (b) with doubly_robust adjustment, (c) with two_way_fixed_effects plus linear unit trends, and (d) with TWFE plus log GDP per capita. Run the placebo_shift test and the leave-out checks (US/Turkey, China, EU) requested by step 2. Reason: The main estimate rests on a linear outcome model in baseline income with weak overlap. Comparing it with these alternatives shows how much the answer depends on the way the pre-trend divergence is handled.
  - step 4, field inference: Account for having only 14 control clusters, all with large weight in the outcome regression. Reason: The bootstrap with few, heterogeneous controls may understate uncertainty.

## 4. Inference

- **inference**: country_multiplier_bootstrap
  - Reason: Step 3 chose the group-time estimator (callaway_santanna) with outcome-regression adjustment for baseline log GDP per capita. The codebook says this estimator comes with a country-level multiplier bootstrap standard error and a normal interval, so that is the procedure I record. The other options (country_clustered_t for TWFE, country_clustered_normal for Sun-Abraham or imputation) belong to estimators that were not chosen.
- Further reasoning, clustering: The country is the cluster: 41 countries, 27 treated (cohort 2005) and 14 never-treated controls, observed 2000-2019. The bootstrap works on each country's influence function for ATT(2005,t) and for the aggregated ATT. That influence function covers all of the country's years and its part in fitting the control-group outcome regression. In each draw, every country's whole influence function is multiplied by one random weight (mean 0, variance 1) and the results are summed. All years of a country therefore move together, which allows any serial correlation and any heteroskedasticity within a country. The draws assume countries are independent of each other. The SE is the spread of the bootstrap draws, and the interval is estimate ± 1.96·SE (normal). If the event-study intervals are pointwise, they do not cover all years jointly.
- Further reasoning, p_value: Two-sided test of H0: overall ATT = 0. In words, the average effect over 2005-2019 of the binding Annex B targets on log four-sector CO2 per capita in the 27 treated countries is zero. The p-value uses a normal reference with the bootstrap SE. It covers only sampling noise and is valid only if the step-2 assumptions hold: parallel trends conditional on baseline income, no anticipation and no spillovers. It does not test parallel trends, and it does not separate Kyoto from the EU ETS. A small p-value means the estimate is precise, not that it identifies the policy effect. The pre-period ATTs (2001-2004) with their own bootstrap intervals are pointwise placebo tests, and they have little power.
- Further reasoning, when_unreliable: (1) Few clusters, unevenly split. There are only 14 controls, and the outcome regression is fitted on them alone, so a few influential controls (China, India, the United States, Saudi Arabia) drive both m_t(x) and the SE. Bootstrap and normal approximations with this few clusters tend to understate uncertainty and give intervals that cover too rarely. (2) Weak overlap in income. Treated values are extrapolated from a linear fit on controls at different income levels. The SE assumes that linear model is correct, so the error from extrapolation is not in the interval. (3) Countries may not be independent: common shocks with different effects (the 2008-09 crisis, the commodity boom), trade links and carbon leakage correlate outcomes across countries, which goes against the assumption of independent clusters. (4) Treatment is assigned to fixed, non-random groups (industrialised vs emerging economies) with one adoption date, so the procedure measures sampling uncertainty, not design-based or specification uncertainty. (5) The normal interval can be poor if the influence functions are skewed by outlying countries.
- **Evidence from the tool:**
  - {"source": "codebook (fixed R tools)", "result": "The group-time estimator uses a country-level multiplier bootstrap SE and a normal interval."}
  - {"source": "step_1 record / step_2 pretrend_check", "result": "41 countries: 27 treated, cohort 2005, and 14 never-treated controls, 2000-2019, 820 rows."}
  - 
  > {
  >   "source": "step_3 record",
  >   "result": "callaway_santanna, covariate log_gdp_per_capita, outcome_regression fitted on the never-treated only, single cohort, simple average over 15 post years."
  > }
- **Open points and checks the tools do not offer:**
  - The available tools offer no small-cluster correction (wild-cluster bootstrap with restricted null, randomization inference over country assignment), so I could not establish how far the multiplier bootstrap understates uncertainty with 14 controls.
  - The tool documentation does not say whether the event-study intervals are pointwise or uniform (simultaneous) bands, which multiplier weights are used, or how many draws are taken.
  - Correlation across countries (common shocks, leakage) and the extrapolation error of the outcome model are not reflected in the reported SE.
- **Issues recorded by this step:**
  - step 5, field p_value: Report the bootstrap SE, the number of clusters (41, of which 14 controls) and the pointwise pre-period ATTs with their intervals. Note that the p-value tests ATT=0 only under the identifying assumptions. Reason: With few control clusters, readers need the cluster counts and the pre-period uncertainty to judge whether the interval is reliable.
  - step 6, field robustness_checks: Run leave-one-out over the 14 comparison countries (China, India, the US and Saudi Arabia at least) and report how far the estimate and SE move. Compare with the TWFE country-clustered t interval as a cross-check. Reason: The bootstrap may understate uncertainty when there are few influential control clusters. How much the estimate depends on single controls shows how fragile the inference is.

## 5. Estimates

- **estimate**: -0.1728671237941
  - Reason: I ran the design from steps 1-4 with no overrides: the callaway_santanna estimator, never_treated comparisons, log GDP per capita through outcome regression, no unit trends, the analysis sample, 2000-2019, four-sector log CO2 per capita and the all_post target. The overall ATT is -0.1729 log points (SE 0.0546). On the log scale this is 100*(exp(b)-1) = -15.9 percent. It is the simple average of ATT(2005,t) over the 15 post years. There is one cohort, so weighting by cohort size makes no difference, and the result matches the step-1 estimand.
- **estimate_percent**: -15.875061055451
- **p_value**: 0.001546555291795
  - Reason: 0.0015 is a two-sided test of ATT=0 with a normal reference. It uses a multiplier bootstrap clustered by country (9999 draws) over 41 clusters, of which 27 are treated and 14 are controls. It is valid only if conditional parallel trends, no anticipation and no spillovers hold. It does not test those assumptions, and with 14 controls it may overstate precision.
- **interval**: [-0.2798900003049, -0.06584424728324]
  - Reason: The 95% normal interval is -0.2799 to -0.0658 log points, as printed by the tool.
- **event_study**: 
  > step5_01/estimate/main (policy effect estimate): -0.1729 log points; standard_error 0.0546; p_value 0.0015; interval [-0.2799, -0.0658]
  > step5_01/by_years_since_adoption/-4 (event-time estimate): 0.0487 log points; years_since_adoption -4; standard_error 0.0179; cohorts 1; units 27
  > step5_01/by_years_since_adoption/-3 (event-time estimate): 0.0170 log points; years_since_adoption -3; standard_error 0.0150; cohorts 1; units 27
  > step5_01/by_years_since_adoption/-2 (event-time estimate): 0.0098 log points; years_since_adoption -2; standard_error 0.0144; cohorts 1; units 27
  > step5_01/by_years_since_adoption/-1 (event-time estimate): -0.0393 log points; years_since_adoption -1; standard_error 0.0118; cohorts 1; units 27
  > step5_01/by_years_since_adoption/0 (event-time estimate): -0.0221 log points; years_since_adoption 0; standard_error 0.0117; cohorts 1; units 27
  > step5_01/by_years_since_adoption/1 (event-time estimate): -0.0262 log points; years_since_adoption 1; standard_error 0.0172; cohorts 1; units 27
  > step5_01/by_years_since_adoption/2 (event-time estimate): -0.0628 log points; years_since_adoption 2; standard_error 0.0220; cohorts 1; units 27
  > step5_01/by_years_since_adoption/3 (event-time estimate): -0.0963 log points; years_since_adoption 3; standard_error 0.0349; cohorts 1; units 27
  > step5_01/by_years_since_adoption/4 (event-time estimate): -0.1210 log points; years_since_adoption 4; standard_error 0.0477; cohorts 1; units 27
  > step5_01/by_years_since_adoption/5 (event-time estimate): -0.1517 log points; years_since_adoption 5; standard_error 0.0534; cohorts 1; units 27
  > step5_01/by_years_since_adoption/6 (event-time estimate): -0.1886 log points; years_since_adoption 6; standard_error 0.0639; cohorts 1; units 27
  > step5_01/by_years_since_adoption/7 (event-time estimate): -0.2084 log points; years_since_adoption 7; standard_error 0.0769; cohorts 1; units 27
  > step5_01/by_years_since_adoption/8 (event-time estimate): -0.2430 log points; years_since_adoption 8; standard_error 0.0749; cohorts 1; units 27
  > step5_01/by_years_since_adoption/9 (event-time estimate): -0.2599 log points; years_since_adoption 9; standard_error 0.0723; cohorts 1; units 27
  > step5_01/by_years_since_adoption/10 (event-time estimate): -0.2609 log points; years_since_adoption 10; standard_error 0.0812; cohorts 1; units 27
  > step5_01/by_years_since_adoption/11 (event-time estimate): -0.2563 log points; years_since_adoption 11; standard_error 0.0854; cohorts 1; units 27
  > step5_01/by_years_since_adoption/12 (event-time estimate): -0.2365 log points; years_since_adoption 12; standard_error 0.0827; cohorts 1; units 27
  > step5_01/by_years_since_adoption/13 (event-time estimate): -0.2251 log points; years_since_adoption 13; standard_error 0.0713; cohorts 1; units 27
  > step5_01/by_years_since_adoption/14 (event-time estimate): -0.2341 log points; years_since_adoption 14; standard_error 0.0766; cohorts 1; units 27
  > step5_01/by_cohort/2005 (cohort estimate): -0.1729 log points; cohort 2005; standard_error 0.0546; units 27
- Further reasoning, sample_match: The sample matches the question. It has 41 units and 820 rows over 2000-2019, with 27 treated Annex B target countries in one 2005 cohort. All 27 enter the estimate, and 0 of 15 post cells are missing. The 14 comparison countries are the ones recorded in step 1: Argentina, Brazil, Chile, China, Colombia, India, Indonesia, Mexico, Peru, Saudi Arabia, South Africa, South Korea, Turkey and the United States. The target horizon (all_post) can be estimated.
- Further reasoning, dynamics: The effect builds up gradually. It is -0.022 in year 0 (2005) and -0.026 in year 1, falls to about -0.12 by year 4 (2008), and reaches about -0.26 in years 9-10 (2014-2015). It then settles around -0.23. This fits a commitment period that phases in. It also fits a divergence in trend that keeps growing, so it is not clearly a step change.
- **Evidence from the tool:**
  - 
  > {
  >   "source": "step5_01 RESULT_JSON",
  >   "result": "estimate -0.1728671237941 log points, SE 0.0546045117946, p 0.001546555291795, 95% interval [-0.2799, -0.0658], estimate_percent -15.875. Treated entering 27, cohorts {2005: 27}, 14 never-treated controls."
  > }
  - 
  > {
  >   "source": "step5_01 by_years_since_adoption, pre-period (consecutive-year pseudo-ATTs, approx. 95% normal intervals = est ± 1.96·SE)",
  >   "result": "-4: 0.0487 (0.0179) [0.014, 0.084]; -3: 0.0170 (0.0150) [-0.012, 0.046]; -2: 0.0098 (0.0144) [-0.018, 0.038]; -1: -0.0393 (0.0118) [-0.062, -0.016]. Two of the four pre-period pseudo-ATTs exclude zero even after adjusting for baseline income."
  > }
  - 
  > {
  >   "source": "step5_01 by_years_since_adoption, post-period",
  >   "result": "0: -0.0221 (0.0117); 1: -0.0262 (0.0172); 2: -0.0628 (0.0220); 3: -0.0963 (0.0349); 4: -0.1210 (0.0477); 5: -0.1517 (0.0534); 6: -0.1886 (0.0639); 7: -0.2084 (0.0769); 8: -0.2430 (0.0749); 9: -0.2599 (0.0723); 10: -0.2609 (0.0812); 11: -0.2563 (0.0854); 12: -0.2365 (0.0827); 13: -0.2251 (0.0713); 14: -0.2341 (0.0766)."
  > }
- **Open points and checks the tools do not offer:**
  - The pre-period pseudo-ATTs compare consecutive years, while the post-period ATTs compare each year with 2004. The two series are therefore not on the same reference and cannot be read as one event-study line relative to year -1.
  - The significant drop in 2004 (year -1, -0.039) could be anticipation by the treated countries or faster growth among the comparison countries. If it is anticipation, the 2004 base is already partly treated. The tool output does not separate these.
  - The tool does not say whether the event-study standard errors are pointwise or simultaneous. The intervals above are pointwise normal approximations that I computed from the printed SEs.
  - I could not establish whether the multiplier bootstrap with only 14 control clusters understates uncertainty, or by how much.
- **Issues recorded by this step:**
  - step 6, field robustness_checks: Test whether the effect survives allowing for differential trends: two_way_fixed_effects with linear unit trends, a placebo_shift test, and leaving out China, India and the US/Turkey. Reason: After the baseline-income adjustment, the pre-period pseudo-ATTs are still non-zero: year -4 is +0.049 (SE 0.018) and year -1 (2003 to 2004) is -0.039 (SE 0.012). The post effect grows steadily rather than jumping, which fits a continuing divergence between treated and comparison groups.
  - step 8, field identification_after_checks: Do not read the -15.9% as a causal Kyoto effect unless step 6 shows it is robust to trend adjustment. Also state that it includes the effect of the EU ETS. Reason: The pre-period tests fail and the timing of the EU ETS confounds the effect.

## 6. Sensitivity analysis (robustness checks, sensitivity to violations of parallel trends)

- **robustness_checks**: 
  > [
  >   {
  >     "name": "Date placebo: hypothetical start 2002, window 2000-2004",
  >     "threat": "T3",
  >     "source_call": "step6_01",
  >     "falsification": "date_placebo",
  >     "policy_years_in_fit": false,
  >     "estimate": 0.0103,
  >     "standard_error": 0.0166,
  >     "interval": [
  >       -0.0223,
  >       0.0428
  >     ],
  >     "p_value": 0.536,
  >     "unit": "log points",
  >     "changes_target_or_interpretation": "Uses only pre-policy years. It is on the same scale as the main estimate (-0.173) but tests a different question: does the treated-minus-control gap move after a fake 2002 start? The average is near zero. However, it averages a positive 2002 movement with the 2004 drop, so it does not establish flat pre-trends. The step-5 pseudo-ATTs for 2001 (+0.049) and 2004 (-0.039) are still non-zero. This check also bears on T1."
  >   },
  >   {
  >     "name": "Date placebo: hypothetical start 2003, window 2000-2004",
  >     "threat": "T3",
  >     "source_call": "step6_02",
  >     "falsification": "date_placebo",
  >     "policy_years_in_fit": false,
  >     "estimate": -0.0094,
  >     "standard_error": 0.0174,
  >     "interval": [
  >       -0.0435,
  >       0.0248
  >     ],
  >     "p_value": 0.591,
  >     "unit": "log points",
  >     "changes_target_or_interpretation": "The average fake effect for 2003-2004 relative to 2002 is near zero. The 2004 step (-0.039) is diluted, so the test has little power against anticipation in 2004."
  >   },
  >   {
  >     "name": "No covariate (unadjusted CS)",
  >     "threat": "T1",
  >     "source_call": "step6_03",
  >     "estimate": -0.3241,
  >     "standard_error": 0.0492,
  >     "interval": [
  >       -0.4204,
  >       -0.2277
  >     ],
  >     "unit": "log points",
  >     "changes_target_or_interpretation": "Same target and scale. Without the income adjustment the estimate nearly doubles (-27.7%), and the 2004 pseudo-ATT is -0.060 (SE 0.014). Much of the raw gap reflects convergence growth in the poorer controls."
  >   },
  >   {
  >     "name": "Doubly robust adjustment",
  >     "threat": "T1",
  >     "source_call": "step6_06",
  >     "estimate": -0.1301,
  >     "standard_error": 0.0474,
  >     "interval": [
  >       -0.223,
  >       -0.0372
  >     ],
  >     "unit": "log points",
  >     "changes_target_or_interpretation": "Same target. -12.2% vs -15.9%. Pre-period pseudo-ATTs are still non-zero (-4: 0.034, SE 0.010; -1: -0.032, SE 0.008)."
  >   },
  >   {
  >     "name": "TWFE, no covariate, no trends",
  >     "threat": "T1",
  >     "source_call": "step6_12",
  >     "estimate": -0.368,
  >     "standard_error": 0.0609,
  >     "interval": [
  >       -0.4912,
  >       -0.2449
  >     ],
  >     "unit": "log points",
  >     "changes_target_or_interpretation": "Estimator cross-check. With one cohort it is comparable to step6_03, but the reference is all pre-years rather than 2004."
  >   },
  >   {
  >     "name": "TWFE with contemporaneous log GDP per capita (common shocks via income)",
  >     "threat": "T5",
  >     "source_call": "step6_05",
  >     "estimate": -0.2429,
  >     "standard_error": 0.0408,
  >     "interval": [
  >       -0.3253,
  >       -0.1604
  >     ],
  >     "unit": "log points",
  >     "changes_target_or_interpretation": "Contemporaneous GDP absorbs differential cyclical shocks such as the 2008-09 crisis and the commodity boom, but it is a potential bad control. The estimate stays large and negative (-21.6%), so differential income shocks do not explain the effect. This check also bears on T1."
  >   },
  >   {
  >     "name": "TWFE with country-specific linear trends, no covariate",
  >     "threat": "T1",
  >     "source_call": "step6_04",
  >     "estimate": -0.0255,
  >     "standard_error": 0.0303,
  >     "interval": [
  >       -0.0866,
  >       0.0357
  >     ],
  >     "unit": "log points",
  >     "changes_target_or_interpretation": "This changes the interpretation substantively. When each country's trend is extrapolated, the effect falls to -2.5% and is not significant. The trends are fitted on 5 pre-years. They could absorb a gradually building effect, or the main estimate could reflect continuing divergence. The two cannot be separated."
  >   },
  >   {
  >     "name": "TWFE with log GDP per capita and linear trends",
  >     "threat": "T1",
  >     "source_call": "step6_13",
  >     "estimate": -0.0181,
  >     "standard_error": 0.027,
  >     "interval": [
  >       -0.0726,
  >       0.0364
  >     ],
  >     "unit": "log points",
  >     "changes_target_or_interpretation": "Same conclusion as step6_04: the effect is about zero once unit trends are allowed."
  >   },
  >   {
  >     "name": "Exclude EU member states (treated = 7 non-EU Annex B countries)",
  >     "threat": "T2",
  >     "source_call": "step6_10",
  >     "estimate": -0.0665,
  >     "standard_error": 0.0633,
  >     "interval": [
  >       -0.1906,
  >       0.0576
  >     ],
  >     "unit": "log points",
  >     "changes_target_or_interpretation": "Changes the target: the ATT is now for Australia, Canada, Japan, New Zealand, Norway, Russia and Switzerland, which are not subject to the EU ETS. The effect is -6.4% and insignificant. Most of the main effect comes from EU countries, where Kyoto and the EU ETS are confounded."
  >   },
  >   {
  >     "name": "Exclude United States and Turkey from controls",
  >     "threat": "T4",
  >     "source_call": "step6_07",
  >     "estimate": -0.215,
  >     "standard_error": 0.0579,
  >     "interval": [
  >       -0.3285,
  >       -0.1015
  >     ],
  >     "unit": "log points",
  >     "changes_target_or_interpretation": "Same target. The estimate is larger (-19.3%), consistent with a mild bias toward zero from partially responding Annex I controls, but the 2004 pseudo-ATT worsens to -0.051."
  >   },
  >   {
  >     "name": "Exclude China",
  >     "threat": "T4",
  >     "source_call": "step6_08",
  >     "estimate": -0.175,
  >     "standard_error": 0.0583,
  >     "interval": [
  >       -0.2893,
  >       -0.0606
  >     ],
  >     "unit": "log points",
  >     "changes_target_or_interpretation": "Essentially unchanged. The largest leakage recipient does not drive the estimate. This check also bears on T7."
  >   },
  >   {
  >     "name": "Exclude India",
  >     "threat": "T7",
  >     "source_call": "step6_09",
  >     "estimate": -0.1724,
  >     "standard_error": 0.0609,
  >     "interval": [
  >       -0.2918,
  >       -0.053
  >     ],
  >     "unit": "log points",
  >     "changes_target_or_interpretation": "Unchanged."
  >   },
  >   {
  >     "name": "Exclude Saudi Arabia (commodity exporter)",
  >     "threat": "T5",
  >     "source_call": "step6_14",
  >     "estimate": -0.1405,
  >     "standard_error": 0.0461,
  >     "interval": [
  >       -0.2309,
  >       -0.0502
  >     ],
  >     "unit": "log points",
  >     "changes_target_or_interpretation": "Smaller (-13.1%) but still significant. A commodity-boom control is influential but does not create the effect. This check also bears on T7."
  >   },
  >   {
  >     "name": "Exclude South Korea",
  >     "threat": "T7",
  >     "source_call": "step6_15",
  >     "estimate": -0.1599,
  >     "standard_error": 0.0617,
  >     "interval": [
  >       -0.2808,
  >       -0.0389
  >     ],
  >     "unit": "log points",
  >     "changes_target_or_interpretation": "Little change."
  >   },
  >   {
  >     "name": "Exclude economies in transition",
  >     "threat": "T6",
  >     "source_call": "step6_11",
  >     "estimate": -0.1606,
  >     "standard_error": 0.0655,
  >     "interval": [
  >       -0.289,
  >       -0.0321
  >     ],
  >     "unit": "log points",
  >     "changes_target_or_interpretation": "Target is now 20 treated countries. The result is similar (-14.8%), so hot air and restructuring do not drive it."
  >   },
  >   {
  >     "name": "Window 2000-2012",
  >     "threat": "T6",
  >     "source_call": "step6_16",
  >     "estimate": -0.1096,
  >     "standard_error": 0.0373,
  >     "interval": [
  >       -0.1828,
  >       -0.0365
  >     ],
  >     "unit": "log points",
  >     "changes_target_or_interpretation": "Different question: the average over 2005-2012, which avoids Canada's withdrawal and the second commitment period. It is smaller (-10.4%) because the effect grows over time. This is not a falsification."
  >   }
  > ]
- **sensitivity_to_parallel_trends**: No formal bound on departures from parallel trends (HonestDiD-type) is available in the tool. The checks above are alternative specifications, not bounds. Informally, the pre-period consecutive-year deviations reach 0.049 and -0.039 (step 5), while post effects build to about 0.25. Allowing country-specific linear trends removes the effect (step6_04: -0.025; step6_13: -0.018; both insignificant). The conclusion therefore depends on assuming that the pre-2005 divergence does not continue.
- Further reasoning, check_selection: I ran the date placebos first. The other checks map to the step-2 threats. T1: covariate, DR, TWFE and trends. T2: dropping the EU. T3: placebos. T4: dropping the US/Turkey and China. T5: TWFE with contemporaneous GDP and dropping Saudi Arabia. T6: dropping transition economies and the 2012 window. T7: dropping India and South Korea.
- Further reasoning, date_placebo: The policy has a common 2005 start, so I used hypothetical starts in 2002 and 2003 with windows ending in 2004. No actual policy year is in the fit.
- Further reasoning, uncovered_outcome: Not run, because every outcome in the data is covered (see open).
- Further reasoning, overall: The estimate is robust to dropping single controls (-0.14 to -0.22) and the transition economies. It is not robust to unit linear trends (≈0) or to restricting to non-EU treated countries (-0.07, insignificant).
- **Evidence from the tool:**
  - {"source": "step6_01", "result": "0.0103 (0.0166)"}
  - {"source": "step6_02", "result": "-0.0094 (0.0174)"}
  - {"source": "step6_03", "result": "-0.3241 (0.0492)"}
  - {"source": "step6_04", "result": "-0.0255 (0.0303)"}
  - {"source": "step6_05", "result": "-0.2429 (0.0408)"}
  - {"source": "step6_06", "result": "-0.1301 (0.0474)"}
  - {"source": "step6_07", "result": "-0.2150 (0.0579)"}
  - {"source": "step6_08", "result": "-0.1750 (0.0583)"}
  - {"source": "step6_09", "result": "-0.1724 (0.0609)"}
  - {"source": "step6_10", "result": "-0.0665 (0.0633)"}
  - {"source": "step6_11", "result": "-0.1606 (0.0655)"}
  - {"source": "step6_12", "result": "-0.3680 (0.0609)"}
  - {"source": "step6_13", "result": "-0.0181 (0.0270)"}
  - {"source": "step6_14", "result": "-0.1405 (0.0461)"}
  - {"source": "step6_15", "result": "-0.1599 (0.0617)"}
  - {"source": "step6_16", "result": "-0.1096 (0.0373)"}
- **Open points and checks the tools do not offer:**
  - 
  > {
  >   "falsification": "uncovered_outcome",
  >   "reason": "No panel outcome lies outside Kyoto. All four CO2 sectors and the CH4, N2O and F-gas series belong to the economy-wide Kyoto basket. Substitution between sectors or gases, price effects and activity effects would all reach covered outcomes, and the EU ETS and MEPS overlap the sectors. No outcome can be expected to be unaffected."
  > }
  - 
  > {
  >   "threat": "T2",
  >   "reason": "Dropping the EU removes the ETS confound, but the step cannot separate Kyoto from the ETS within EU countries. Non-EU evidence rests on only 7 treated countries."
  > }
  - 
  > {
  >   "threat": "T5",
  >   "reason": "An event-study test of whether the 2008-09 crisis drives the post profile is not available beyond the step-5 profile. GDP adjustment uses a possibly endogenous control."
  > }
  - {"threat": "T1", "reason": "No formal parallel-trends sensitivity bound is available in the tool."}
  - {"threat": "T7", "reason": "I did not run full leave-one-out over all 14 controls (call budget), and no small-cluster inference correction is available."}
  - {"threat": "T6", "reason": "Country-specific ratification and withdrawal dates (Australia 2007, Canada 2012) cannot be coded with the binary column."}
  - {"threat": "T3", "reason": "The placebos have little power against the 2004-specific drop. Whether it is anticipation or a control shock remains unresolved."}
  - {"threat": "T4", "reason": "Net leakage vs CDM and diffusion spillovers cannot be measured."}
- **Issues recorded by this step:**
  - step 8, field identification_after_checks: Report that the -15.9% estimate vanishes with unit linear trends (step6_04, step6_13) and with non-EU treated countries only (step6_10). Do not present it as a causal Kyoto effect. Reason: The result depends on the pre-trend assumption and is concentrated in the EU, where the EU ETS coincides with Kyoto.
  - step 7, field heterogeneity: Compare EU with non-EU treated countries and examine sectors. Reason: Non-EU -0.067 vs full sample -0.173.
- **Refused before the accepted submission (1):**
  - submit: address threats ['T5', 'T2'] under a check or open

## 7. Heterogeneity

- **heterogeneity**: 
  > step5_01/by_years_since_adoption/-4 (event-time estimate): 0.0487 log points; years_since_adoption -4; standard_error 0.0179; cohorts 1; units 27
  > step5_01/by_years_since_adoption/-3 (event-time estimate): 0.0170 log points; years_since_adoption -3; standard_error 0.0150; cohorts 1; units 27
  > step5_01/by_years_since_adoption/-2 (event-time estimate): 0.0098 log points; years_since_adoption -2; standard_error 0.0144; cohorts 1; units 27
  > step5_01/by_years_since_adoption/-1 (event-time estimate): -0.0393 log points; years_since_adoption -1; standard_error 0.0118; cohorts 1; units 27
  > step5_01/by_years_since_adoption/0 (event-time estimate): -0.0221 log points; years_since_adoption 0; standard_error 0.0117; cohorts 1; units 27
  > step5_01/by_years_since_adoption/1 (event-time estimate): -0.0262 log points; years_since_adoption 1; standard_error 0.0172; cohorts 1; units 27
  > step5_01/by_years_since_adoption/2 (event-time estimate): -0.0628 log points; years_since_adoption 2; standard_error 0.0220; cohorts 1; units 27
  > step5_01/by_years_since_adoption/3 (event-time estimate): -0.0963 log points; years_since_adoption 3; standard_error 0.0349; cohorts 1; units 27
  > step5_01/by_years_since_adoption/4 (event-time estimate): -0.1210 log points; years_since_adoption 4; standard_error 0.0477; cohorts 1; units 27
  > step5_01/by_years_since_adoption/5 (event-time estimate): -0.1517 log points; years_since_adoption 5; standard_error 0.0534; cohorts 1; units 27
  > step5_01/by_years_since_adoption/6 (event-time estimate): -0.1886 log points; years_since_adoption 6; standard_error 0.0639; cohorts 1; units 27
  > step5_01/by_years_since_adoption/7 (event-time estimate): -0.2084 log points; years_since_adoption 7; standard_error 0.0769; cohorts 1; units 27
  > step5_01/by_years_since_adoption/8 (event-time estimate): -0.2430 log points; years_since_adoption 8; standard_error 0.0749; cohorts 1; units 27
  > step5_01/by_years_since_adoption/9 (event-time estimate): -0.2599 log points; years_since_adoption 9; standard_error 0.0723; cohorts 1; units 27
  > step5_01/by_years_since_adoption/10 (event-time estimate): -0.2609 log points; years_since_adoption 10; standard_error 0.0812; cohorts 1; units 27
  > step5_01/by_years_since_adoption/11 (event-time estimate): -0.2563 log points; years_since_adoption 11; standard_error 0.0854; cohorts 1; units 27
  > step5_01/by_years_since_adoption/12 (event-time estimate): -0.2365 log points; years_since_adoption 12; standard_error 0.0827; cohorts 1; units 27
  > step5_01/by_years_since_adoption/13 (event-time estimate): -0.2251 log points; years_since_adoption 13; standard_error 0.0713; cohorts 1; units 27
  > step5_01/by_years_since_adoption/14 (event-time estimate): -0.2341 log points; years_since_adoption 14; standard_error 0.0766; cohorts 1; units 27
  > step5_01/by_cohort/2005 (cohort estimate): -0.1729 log points; cohort 2005; standard_error 0.0546; units 27
  > step7_02/estimate/main (policy effect estimate): -0.2101 log points; standard_error 0.0511; p_value 0.0000; interval [-0.3103, -0.1099]
  > step7_02/by_years_since_adoption/-1 (event-time estimate): -0.0430 log points; years_since_adoption -1; standard_error 0.0123; cohorts 1; units 20
  > step7_02/by_years_since_adoption/0 (event-time estimate): -0.0250 log points; years_since_adoption 0; standard_error 0.0145; cohorts 1; units 20
  > step7_02/by_years_since_adoption/4 (event-time estimate): -0.1476 log points; years_since_adoption 4; standard_error 0.0451; cohorts 1; units 20
  > step7_02/by_years_since_adoption/9 (event-time estimate): -0.3219 log points; years_since_adoption 9; standard_error 0.0683; cohorts 1; units 20
  > step7_02/by_years_since_adoption/14 (event-time estimate): -0.2998 log points; years_since_adoption 14; standard_error 0.0742; cohorts 1; units 20
  > step7_01/estimate/main (policy effect estimate): -0.0665 log points; standard_error 0.0633; p_value 0.2938; interval [-0.1906, 0.0576]
  > step7_01/by_years_since_adoption/-1 (event-time estimate): -0.0286 log points; years_since_adoption -1; standard_error 0.0144; cohorts 1; units 7
  > step7_01/by_years_since_adoption/0 (event-time estimate): -0.0139 log points; years_since_adoption 0; standard_error 0.0128; cohorts 1; units 7
  > step7_01/by_years_since_adoption/4 (event-time estimate): -0.0452 log points; years_since_adoption 4; standard_error 0.0567; cohorts 1; units 7
  > step7_01/by_years_since_adoption/9 (event-time estimate): -0.0827 log points; years_since_adoption 9; standard_error 0.0777; cohorts 1; units 7
  > step7_01/by_years_since_adoption/14 (event-time estimate): -0.0465 log points; years_since_adoption 14; standard_error 0.0802; cohorts 1; units 7
  - Reason: The main series over time is the step-5 event-time table (step5_01). Its outcome, timing, sample and specification match the accepted design, so I use it as it is. There is one cohort (2005, 27 treated countries), so every event year has the same 27 treated and 14 never-treated countries. The time profile therefore does not change in composition, and calendar time and event time are the same thing (year e = 2005+e). With one cohort, differences between cohorts cannot be studied. Post-period ATTs are measured against 2004. The effect is small in 2005-2006 (-0.022, -0.026). It grows roughly linearly through the first commitment period (-0.063 in 2007, -0.121 in 2009, -0.189 in 2011). It peaks at about -0.26 in 2014-2015, then levels off at -0.23 to -0.24 in 2016-2019. Step 2 (T2) and step 6 asked for a split by EU membership, so I re-ran the accepted design on two subsets of treated countries with the same 14 controls. The split changes the estimand: each is the ATT for that subgroup only. EU (step7_02, 20 treated countries) gives -0.210 (SE 0.051), or -18.9%. Its profile has the same shape but is steeper, reaching -0.32 in 2014 and staying near -0.28 to -0.30 to 2019. Non-EU Annex B (step7_01: Australia, Canada, Japan, New Zealand, Norway, Russia, Switzerland; 7 treated countries) gives -0.066 (SE 0.063), or -6.4%. Its year effects drift to about -0.11 in 2015-2016 and return to -0.05 by 2019, and no year is distinguishable from zero. Most of the growing effect over time therefore comes from EU countries, where the EU ETS (from 2005, phase 2 from 2008) and MEPS (2009) coincide with Kyoto. The pre-period pseudo-ATTs follow the same pattern in both subgroups: +0.039 and +0.052 in year -4, and -0.029 and -0.043 in year -1. They are consecutive-year differences, not differences relative to 2004. The gradual, near-linear growth, together with step 6's result that unit linear trends remove the effect, means the time profile cannot separate a phased-in policy effect from a continuing divergence in trends.
- **Evidence from the tool:**
  - 
  > {
  >   "source": "step5_01 by_years_since_adoption (all 27 treated, 2005 cohort)",
  >   "result": "0: -0.0221 (0.0117); 2: -0.0628 (0.0220); 4: -0.1210 (0.0477); 6: -0.1886 (0.0639); 9: -0.2599 (0.0723); 10: -0.2609 (0.0812); 14: -0.2341 (0.0766). Pre: -4 +0.0487 (0.0179), -1 -0.0393 (0.0118). Overall -0.1729 (0.0546)."
  > }
  - 
  > {
  >   "source": "step7_02 (EU treated only, 20 units, overrides excluded_units = 7 non-EU Annex B)",
  >   "result": "Overall -0.2101 (0.0511), 95% [-0.3103, -0.1099], p 4.0e-05, -18.9%. Years: 0 -0.0250 (0.0145); 4 -0.1476 (0.0451); 9 -0.3219 (0.0683); 14 -0.2998 (0.0742). Pre: -4 +0.0519 (0.0178), -1 -0.0430 (0.0123)."
  > }
  - 
  > {
  >   "source": "step7_01 (non-EU Annex B only, 7 units, overrides excluded_units = 20 EU)",
  >   "result": "Overall -0.0665 (0.0633), 95% [-0.1906, 0.0576], p 0.294, -6.4%. Years: 0 -0.0139 (0.0128); 4 -0.0452 (0.0567); 10 -0.1119 (0.0918); 11 -0.1135 (0.0962); 14 -0.0465 (0.0802). Pre: -4 +0.0394 (0.0216), -1 -0.0286 (0.0144)."
  > }
  - 
  > {
  >   "source_designs": {
  >     "step7_01": {
  >       "sample": "analysis_sample",
  >       "treatment_column": "annex_b_target",
  >       "policy_year": 2005,
  >       "years": [
  >         2000,
  >         2019
  >       ],
  >       "outcome_sector": "four_sectors",
  >       "outcome_scale": "log_per_capita",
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
  >       "treatment_file": "kyoto_2005_treatment.csv",
  >       "control_group": "never_treated"
  >     },
  >     "step7_02": {
  >       "sample": "analysis_sample",
  >       "treatment_column": "annex_b_target",
  >       "policy_year": 2005,
  >       "years": [
  >         2000,
  >         2019
  >       ],
  >       "outcome_sector": "four_sectors",
  >       "outcome_scale": "log_per_capita",
  >       "excluded_units": [
  >         "Australia",
  >         "Canada",
  >         "Japan",
  >         "New Zealand",
  >         "Norway",
  >         "Russia",
  >         "Switzerland"
  >       ],
  >       "estimator": "callaway_santanna",
  >       "covariate": "log_gdp_per_capita",
  >       "trends": "none",
  >       "covariate_adjustment": "outcome_regression",
  >       "target_horizon": {
  >         "kind": "all_post"
  >       },
  >       "treatment_file": "kyoto_2005_treatment.csv",
  >       "control_group": "never_treated"
  >     }
  >   }
  > }
- **Open points and checks the tools do not offer:**
  - There is one adoption cohort (2005), so the effects of different cohorts or adoption timing cannot be compared. Country-specific ratification dates (Australia 2007) and Canada's 2012 withdrawal cannot be coded.
  - The EU and non-EU estimates come from separate runs. The tool gives no test of the difference between them and no shared covariance, so the gap (-0.210 vs -0.066) has no formal SE. Non-EU rests on only 7 treated countries.
  - Sector heterogeneity (industry, where leakage applies; electricity, where the ETS applies) was requested but not run in this step. It would change the outcome and therefore the estimand.
  - The pre-period pseudo-ATTs use consecutive-year bases while post ATTs use 2004, so the profile is not one line relative to year -1. Whether the bands are pointwise or simultaneous is not documented.
  - Within the EU, the Kyoto and EU ETS timing coincide (2005, phase 2 in 2008 = commitment period), so the time profile cannot separate them.
- **Issues recorded by this step:**
  - step 8, field interpretation: Describe the effect as building gradually over 2005-2015, concentrated in EU countries (-18.9%), and not distinguishable from zero for non-EU Annex B countries (-6.4%, CI includes 0). Do not read the build-up as evidence for Kyoto as opposed to the EU ETS or a continuing divergence in trends. Reason: The subgroup profiles in step7_01 and step7_02 and the trend sensitivity in step 6 (step6_04, step6_13).

## 8. Interpretation (comparison with published estimates, discussion)

- **interpretation**: Identification is unresolved. Pre-2005 pseudo-ATTs are not zero even after the income adjustment: +0.049 log points (SE 0.018) in 2001 and −0.039 (SE 0.012) in 2004 (step5_01). The EU ETS also started alongside Kyoto in 20 of the 27 treated countries. The main estimate (step5_01) is −0.173 log points, about −15.9%, with a 95% interval of [−0.280, −0.066]. It is the 2005–2019 average for 27 Annex B target countries against 14 others. Allowing country linear trends tests whether the pre-2005 divergence, carried forward, explains the gap. With them the estimate falls to −0.026 [−0.087, 0.036] (step6_04). This is evidence against parallel trends, although trends fitted on policy years could also absorb a phased-in effect. Neither a size nor a direction can be attributed to Kyoto. A different target, non-EU countries alone, gives −0.066 [−0.191, 0.058] (step7_01). The analysis does not establish that Kyoto lowered CO2 per capita.
  - Reason: 
  > What is compared: log four-sector CO2 per person from 2005 to 2019, each year against 2004. The 27 Annex B target countries are compared with 14 countries without a target, with the trend adjusted for baseline log GDP per capita through outcome regression. Under conditional parallel trends, no anticipation and no spillovers, this identifies the ATT of the binding targets together with everything else that started for those countries in 2005. Concurrent changes the design cannot separate from Kyoto: the EU ETS (2005; phase 2 from 2008, the same years as the first commitment period), the EU appliance standards (MEPS 2009) and labels, the 2008-09 crisis, which hit rich economies harder, and the commodity boom among the comparison countries.
  > 
  > Pre-period evidence: the income adjustment does not remove the pre-trend. The consecutive-year pseudo-ATTs for 2001 and 2004 exclude zero (step5_01). The 2004 drop points the same way as the estimated effect, which fits either anticipation or continuing divergence. The date placebos (step6_01: 0.010 [−0.022, 0.043]; step6_02: −0.009 [−0.044, 0.025]) use only pre-policy years. They average opposite-signed movements over a 5-year window, so they have little power and do not show flat trends.
  > 
  > Robustness: three kinds of check give different answers, and they mean different things.
  > (1) Unit trends (step6_04: −0.026; step6_13 with GDP: −0.018 [−0.073, 0.036]) keep the target. They are evidence against the identifying assumption: the effect grows almost linearly after 2005 (−0.022 in 2005 to −0.26 in 2014; step5_01), and a pre-2005 trend carried forward accounts for it. These trend models are fitted on all years, including the policy years. So they cannot tell a phased-in effect from divergence that continued, and they are no evidence from the years before the policy. Either way, the main estimate is no longer a credible causal size, and its sign is not secured either.
  > (2) Leaving out single controls (China −0.175, India −0.172, Saudi Arabia −0.141, South Korea −0.160) or the US and Turkey (−0.215) keeps the estimate stable. These checks do not address the trend problem.
  > (3) The specification spread runs from −0.368 (step6_12, TWFE without covariate) through −0.130 (step6_06, doubly robust) to −0.018. This spread is not a causal bound. No HonestDiD-type bound was available, so I report no causal range.
  > 
  > Heterogeneity: the EU-only estimate (step7_02: −0.210 [−0.310, −0.110]) and the non-EU estimate (step7_01) each change the target to a subgroup. I report them next to the main result. Most of the main estimate comes from EU countries, where Kyoto and the ETS coincide. The non-EU estimate rests on 7 countries and has no formal test of the difference from the EU estimate.
  > 
  > Spillovers: carbon leakage to the non-Annex controls would raise their emissions and push the estimate away from zero. CDM projects and technology diffusion would lower them and push it toward zero. The net direction is unknown.
  > 
  > The outcome is EDGAR CO2 from buildings, electricity and heat, industry and transport per person, on the log scale. It covers territorial emissions only, not consumption-based emissions, and not other gases or sectors.
  > 
  > Other evidence that would help: synthetic control for each non-EU Annex B country, which changes the target to effects for single countries. Also: using ratification dates that differ by country (Australia 2007, Canada's 2012 withdrawal) as variation in treatment timing, a formal sensitivity analysis for parallel trends with bounds on how far trends may depart, and a design within the EU that uses ETS-covered versus non-covered sectors. That last design changes the estimand to the ETS effect.
- **identification_after_checks**: unresolved
  - Reason: Unchanged from step 2 (unresolved). Steps 5–7 confirm it rather than resolve it. In step5_01 the pre-period pseudo-ATTs at −4 and −1 exclude zero even after the income adjustment. The unit-trend checks step6_04 and step6_13 make the effect disappear. In step6_10 / step7_01 the effect is not distinguishable from zero outside the EU. The coincidence with the EU ETS remains.
- **published_estimates_cited**: []
- **Evidence from the tool:**
  - 
  > {
  >   "source": "step5_01 estimate/main",
  >   "result": "−0.1729 log points (SE 0.0546), 95% normal interval [−0.2799, −0.0658], p 0.0015; −15.9%. 27 treated, 14 never-treated, 2005–2019 average."
  > }
  - 
  > {
  >   "source": "step5_01 by_years_since_adoption",
  >   "result": "Pre: −4 +0.0487 (0.0179); −1 −0.0393 (0.0118). Post: 0 −0.0221 (0.0117); 4 −0.1210 (0.0477); 9 −0.2599 (0.0723); 14 −0.2341 (0.0766)."
  > }
  - {"source": "step6_04 / step6_13", "result": "Country linear trends: −0.0255 (0.0303) [−0.0866, 0.0357]; with log GDP: −0.0181 (0.0270) [−0.0726, 0.0364]."}
  - {"source": "step6_01 / step6_02 (date placebos, pre-policy years only)", "result": "0.0103 [−0.0223, 0.0428]; −0.0094 [−0.0435, 0.0248]."}
  - {"source": "step7_02 / step7_01 (subgroup targets)", "result": "EU 20 treated: −0.2101 [−0.3103, −0.1099]; non-EU 7 treated: −0.0665 [−0.1906, 0.0576]."}
- **Open points and checks the tools do not offer:**
  - No formal bound on departures from parallel trends was available, so I cannot state a causal range for the Kyoto effect.
  - Whether the unit-trend models absorb an effect that phases in, or remove a divergence that continued, cannot be decided with 5 pre-years.
  - Within EU countries, Kyoto cannot be separated from the EU ETS and the EU efficiency standards.
  - Whether the 2004 drop is anticipation or a shock to the comparison countries is unresolved.
  - Net spillovers (leakage versus CDM and diffusion) cannot be measured.
  - Inference with 14 control clusters may understate uncertainty, and no small-cluster correction was available.
  - There is no formal test of the EU versus non-EU difference, and sector heterogeneity was not run.
  - Ratification and withdrawal dates by country (Australia 2007, Canada 2012) are not coded.
- **Refused before the accepted submission (2):**
  - submit: `interpretation` has 174 words; give the answer in about 100 and at most 150 (the estimate in its unit, its uncertainty, what can and cannot be said about the effect) and put the reasoning in `reasons`
  - submit: `interpretation` has 151 words; give the answer in about 100 and at most 150 (the estimate in its unit, its uncertainty, what can and cannot be said about the effect) and put the reasoning in `reasons`
- **All issues recorded in the run:**
  - raised by step 1 on step 2, field excluded_units: Decide whether to exclude the United States and Turkey from the control group.
  - raised by step 1 on step 2, field threats: Treat the EU ETS, which started in 2005, as a confounding policy for the EU countries.
  - raised by step 1 on step 2, field anticipation: Check for responses before 2005, given adoption in 1997 and EU ratification in 2002.
  - raised by step 2 on step 3, field covariate: Address the pre-trend divergence and the income imbalance, for example with log GDP per capita and/or unit-specific linear trends, and justify the choice.
  - raised by step 2 on step 6, field robustness_checks: Run estimates without the US and Turkey, without China, leaving out each comparison country in turn, without the EU countries, and a placebo_shift test.
  - raised by step 2 on step 7, field heterogeneity: Compare EU with non-EU treated countries, economies in transition with others, and results by sector.
  - raised by step 3 on step 6, field robustness_checks: Re-estimate (a) without the covariate, (b) with doubly_robust adjustment, (c) with two_way_fixed_effects plus linear unit trends, and (d) with TWFE plus log GDP per capita. Run the placebo_shift test and the leave-out checks (US/Turkey, China, EU) requested by step 2.
  - raised by step 3 on step 4, field inference: Account for having only 14 control clusters, all with large weight in the outcome regression.
  - raised by step 4 on step 5, field p_value: Report the bootstrap SE, the number of clusters (41, of which 14 controls) and the pointwise pre-period ATTs with their intervals. Note that the p-value tests ATT=0 only under the identifying assumptions.
  - raised by step 4 on step 6, field robustness_checks: Run leave-one-out over the 14 comparison countries (China, India, the US and Saudi Arabia at least) and report how far the estimate and SE move. Compare with the TWFE country-clustered t interval as a cross-check.
  - raised by step 5 on step 6, field robustness_checks: Test whether the effect survives allowing for differential trends: two_way_fixed_effects with linear unit trends, a placebo_shift test, and leaving out China, India and the US/Turkey.
  - raised by step 5 on step 8, field identification_after_checks: Do not read the -15.9% as a causal Kyoto effect unless step 6 shows it is robust to trend adjustment. Also state that it includes the effect of the EU ETS.
  - raised by step 6 on step 8, field identification_after_checks: Report that the -15.9% estimate vanishes with unit linear trends (step6_04, step6_13) and with non-EU treated countries only (step6_10). Do not present it as a causal Kyoto effect.
  - raised by step 6 on step 7, field heterogeneity: Compare EU with non-EU treated countries and examine sectors.
  - raised by step 7 on step 8, field interpretation: Describe the effect as building gradually over 2005-2015, concentrated in EU countries (-18.9%), and not distinguishable from zero for non-EU Annex B countries (-6.4%, CI includes 0). Do not read the build-up as evidence for Kyoto as opposed to the EU ETS or a continuing divergence in trends.
