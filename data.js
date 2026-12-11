window.SITE = {
 "tag": "stage1-benchmark-final",
 "commit": "cf2e486",
 "colours": {
  "Single-call LLM": "#386840",
  "Simple ReAct agent": "#6a90b6",
  "Simple ReAct agent without the reporting format": "#c07058",
  "Simple ReAct agent with the reporting format": "#6a90b6",
  "Customized LLM": "#5b3f8c",
  "Multi-agent system": "#c8962e"
 },
 "agents": [
  {
   "n": 1,
   "name": "Define the effect to estimate",
   "short": "Outcome, sample, periods",
   "tool": "inspect_data",
   "does": "Defines the outcome, sample, periods and target effect, including the years to average.",
   "records": "Target effect and horizon; treated unit, candidate controls, sample, outcome and years."
  },
  {
   "n": 2,
   "name": "Choose the comparison group",
   "short": "Parallel trends, spillovers",
   "tool": "pretrend_check",
   "does": "Chooses the comparison group, checks pre-treatment evidence and assesses identification. May return the task to agent 1 once.",
   "records": "Comparison group, assumptions, pre-treatment evidence, threats and identification judgement."
  },
  {
   "n": 3,
   "name": "Specify the model",
   "short": "Covariates, weights, trends",
   "tool": "none",
   "does": "Chooses covariates, weights, trends and the reference period; explains the estimator and equation supplied by the program.",
   "records": "Model settings, estimator, equation and event-study baseline."
  },
  {
   "n": 4,
   "name": "Choose the inference method",
   "short": "Test statistic, interval",
   "tool": "none",
   "does": "Chooses the inference method and the test statistic for the main p-value and interval.",
   "records": "Inference method and test statistic."
  },
  {
   "n": 5,
   "name": "Estimate the effect",
   "short": "R program",
   "tool": "estimate",
   "does": "Estimates the recorded design for the chosen time horizon and saves its event study.",
   "records": "Estimate, units, percentage change, p-value, interval and event-study rows."
  },
  {
   "n": 6,
   "name": "Check sensitivity and robustness",
   "short": "Placebo and sensitivity checks",
   "tool": "estimate",
   "does": "Checks the threats identified by agent 2. Runs applicable falsification and sensitivity checks or records why they are unavailable.",
   "records": "Completed checks with their results; unavailable checks and reasons."
  },
  {
   "n": 7,
   "name": "Examine how the effect varies",
   "short": "Years and groups",
   "tool": "estimate",
   "does": "Examines differences over time or across groups. Cites tool-output rows so estimates stay attached to their years or groups.",
   "records": "Verified estimates with their years or groups, units and available uncertainty."
  },
  {
   "n": 8,
   "name": "Interpret the result",
   "short": "Answer and evidence",
   "tool": "none",
   "does": "Answers the policy question, explains the evidence and reassesses identification after the checks.",
   "records": "Short answer, separate reasoning, identification judgement and cited studies."
  }
 ],
 "cases": [
  {
   "id": "uk_cps",
   "name": "UK Carbon Price Support",
   "kind": "Development case",
   "route": "single",
   "title": "UK Carbon Price Support and CO2 emissions from electricity and heat",
   "question": "Did the Carbon Price Support lower the UK's CO2 emissions from electricity and heat, and by how much?",
   "policy": "The Carbon Price Support (CPS), a tax on the fossil fuels used to generate electricity, paid on top of the EU ETS allowance price. Announced in the March 2011 Budget, in force from 1 April 2013.",
   "reference": {
    "estimate": -0.2809308656917428,
    "low": -0.38302491238412467,
    "high": -0.21128766342111482,
    "source": {
     "short": "",
     "doi": "",
     "text": "Our own reference analysis of the UK Carbon Price Support; no published study is used for this case."
    }
   },
   "runs": [
    {
     "system": "Single-call LLM",
     "estimate": -0.458
    },
    {
     "system": "Single-call LLM",
     "estimate": -0.419
    },
    {
     "system": "Single-call LLM",
     "estimate": -0.421
    },
    {
     "system": "Single-call LLM",
     "estimate": -0.421
    },
    {
     "system": "Single-call LLM",
     "estimate": -0.483
    },
    {
     "system": "Single-call LLM",
     "estimate": -0.385
    },
    {
     "system": "Single-call LLM",
     "estimate": -0.481
    },
    {
     "system": "Single-call LLM",
     "estimate": -0.481
    },
    {
     "system": "Single-call LLM",
     "estimate": -0.483
    },
    {
     "system": "Single-call LLM",
     "estimate": -0.481
    },
    {
     "system": "Single-call LLM",
     "estimate": -0.483
    },
    {
     "system": "Single-call LLM",
     "estimate": -0.481
    },
    {
     "system": "Single-call LLM",
     "estimate": -0.435
    },
    {
     "system": "Single-call LLM",
     "estimate": -0.483
    },
    {
     "system": "Single-call LLM",
     "estimate": -0.481
    },
    {
     "system": "Single-call LLM",
     "estimate": -0.44
    },
    {
     "system": "Single-call LLM",
     "estimate": -0.421
    },
    {
     "system": "Single-call LLM",
     "estimate": -0.483
    },
    {
     "system": "Single-call LLM",
     "estimate": null,
     "status": "No comparable estimate"
    },
    {
     "system": "Single-call LLM",
     "estimate": null,
     "status": "No comparable estimate"
    },
    {
     "system": "Simple ReAct agent without the reporting format",
     "estimate": -0.502
    },
    {
     "system": "Simple ReAct agent without the reporting format",
     "estimate": -0.483
    },
    {
     "system": "Simple ReAct agent without the reporting format",
     "estimate": -0.483
    },
    {
     "system": "Simple ReAct agent without the reporting format",
     "estimate": -0.481
    },
    {
     "system": "Simple ReAct agent without the reporting format",
     "estimate": -0.483
    },
    {
     "system": "Simple ReAct agent without the reporting format",
     "estimate": -0.481
    },
    {
     "system": "Simple ReAct agent without the reporting format",
     "estimate": -0.48
    },
    {
     "system": "Simple ReAct agent without the reporting format",
     "estimate": -0.411
    },
    {
     "system": "Simple ReAct agent without the reporting format",
     "estimate": -0.483
    },
    {
     "system": "Simple ReAct agent without the reporting format",
     "estimate": -0.48
    },
    {
     "system": "Simple ReAct agent without the reporting format",
     "estimate": -0.48
    },
    {
     "system": "Simple ReAct agent without the reporting format",
     "estimate": -0.483
    },
    {
     "system": "Simple ReAct agent without the reporting format",
     "estimate": -0.481
    },
    {
     "system": "Simple ReAct agent without the reporting format",
     "estimate": -0.48
    },
    {
     "system": "Simple ReAct agent without the reporting format",
     "estimate": -0.48
    },
    {
     "system": "Simple ReAct agent without the reporting format",
     "estimate": -0.48
    },
    {
     "system": "Simple ReAct agent without the reporting format",
     "estimate": -0.483
    },
    {
     "system": "Simple ReAct agent without the reporting format",
     "estimate": -0.481
    },
    {
     "system": "Simple ReAct agent without the reporting format",
     "estimate": -0.483
    },
    {
     "system": "Simple ReAct agent without the reporting format",
     "estimate": -0.483
    },
    {
     "system": "Simple ReAct agent with the reporting format",
     "estimate": -0.483
    },
    {
     "system": "Simple ReAct agent with the reporting format",
     "estimate": -0.423
    },
    {
     "system": "Simple ReAct agent with the reporting format",
     "estimate": -0.385
    },
    {
     "system": "Simple ReAct agent with the reporting format",
     "estimate": -0.423
    },
    {
     "system": "Simple ReAct agent with the reporting format",
     "estimate": -0.481
    },
    {
     "system": "Simple ReAct agent with the reporting format",
     "estimate": -0.483
    },
    {
     "system": "Simple ReAct agent with the reporting format",
     "estimate": -0.483
    },
    {
     "system": "Simple ReAct agent with the reporting format",
     "estimate": -0.477
    },
    {
     "system": "Simple ReAct agent with the reporting format",
     "estimate": -0.307
    },
    {
     "system": "Simple ReAct agent with the reporting format",
     "estimate": -0.477
    },
    {
     "system": "Simple ReAct agent with the reporting format",
     "estimate": -0.477
    },
    {
     "system": "Simple ReAct agent with the reporting format",
     "estimate": -0.481
    },
    {
     "system": "Simple ReAct agent with the reporting format",
     "estimate": -0.483
    },
    {
     "system": "Simple ReAct agent with the reporting format",
     "estimate": -0.423
    },
    {
     "system": "Simple ReAct agent with the reporting format",
     "estimate": -0.477
    },
    {
     "system": "Simple ReAct agent with the reporting format",
     "estimate": -0.435
    },
    {
     "system": "Simple ReAct agent with the reporting format",
     "estimate": -0.432
    },
    {
     "system": "Simple ReAct agent with the reporting format",
     "estimate": -0.483
    },
    {
     "system": "Simple ReAct agent with the reporting format",
     "estimate": -0.483
    },
    {
     "system": "Simple ReAct agent with the reporting format",
     "estimate": -0.483
    },
    {
     "system": "Customized LLM",
     "estimate": -0.3211
    },
    {
     "system": "Customized LLM",
     "estimate": -0.4011
    },
    {
     "system": "Customized LLM",
     "estimate": -0.4032
    },
    {
     "system": "Customized LLM",
     "estimate": -0.3634
    },
    {
     "system": "Customized LLM",
     "estimate": -0.3061
    },
    {
     "system": "Customized LLM",
     "estimate": -0.3605
    },
    {
     "system": "Customized LLM",
     "estimate": -0.3749
    },
    {
     "system": "Customized LLM",
     "estimate": -0.3605
    },
    {
     "system": "Customized LLM",
     "estimate": -0.3828
    },
    {
     "system": "Customized LLM",
     "estimate": -0.371
    },
    {
     "system": "Customized LLM",
     "estimate": -0.371
    },
    {
     "system": "Customized LLM",
     "estimate": -0.356
    },
    {
     "system": "Customized LLM",
     "estimate": -0.3723
    },
    {
     "system": "Customized LLM",
     "estimate": -0.4004
    },
    {
     "system": "Customized LLM",
     "estimate": -0.2856
    },
    {
     "system": "Customized LLM",
     "estimate": -0.3048
    },
    {
     "system": "Customized LLM",
     "estimate": -0.3594
    },
    {
     "system": "Customized LLM",
     "estimate": -0.375
    },
    {
     "system": "Customized LLM",
     "estimate": -0.3588
    },
    {
     "system": "Customized LLM",
     "estimate": -0.347
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.3071
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.3003
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.3531
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.3707
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.395
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.3071
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.3695
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.3695
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.3695
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.3313
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.3698
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.3071
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.341
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.3071
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.3333
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.307
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.3461
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.3071
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.307
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.347
    }
   ],
   "counts": [
    {
     "system": "Single-call LLM",
     "attempts": 20,
     "comparable": 18,
     "within_005": 0,
     "within_020": 8,
     "in_range": 0
    },
    {
     "system": "Simple ReAct agent without the reporting format",
     "attempts": 20,
     "comparable": 20,
     "within_005": 0,
     "within_020": 7,
     "in_range": 0
    },
    {
     "system": "Simple ReAct agent with the reporting format",
     "attempts": 20,
     "comparable": 20,
     "within_005": 1,
     "within_020": 11,
     "in_range": 1
    },
    {
     "system": "Customized LLM",
     "attempts": 20,
     "comparable": 20,
     "within_005": 4,
     "within_020": 20,
     "in_range": 17
    },
    {
     "system": "Multi-agent system",
     "attempts": 20,
     "comparable": 20,
     "within_005": 8,
     "within_020": 20,
     "in_range": 19
    }
   ],
   "demo": {
    "run": "stage1_multiagent_uk_cps_1_2026-12-05T18-54-29",
    "number": 1,
    "date": "2026-12-05",
    "stats": {
     "estimate": -0.307,
     "percent": -26.4,
     "p_value": 0.05,
     "interval": [
      -0.486,
      -0.114
     ],
     "level": 95.0,
     "method": "Placebo test over the countries",
     "standard_error": null
    },
    "identification": "unresolved",
    "identification_reason": "Same as step 2 (unresolved). The checks support parallel trends against the EU-19: no pseudo-effect at the 2007 placebo date (step6_01), none in transport (step6_02), and stability under leave-one-out (step6_07), detrending (step6_11) and dropping the 2011-2012 announcement years (step6_03). The threat behind step 2's judgement, other UK-only power policies (T1), is still open. The timing evidence (short_post_2013_2014 / step6_15; step7_01 vs step7_02; step5_01 event study) shows no effect in 2013-2014 and the whole effect from 2015 on, when the LCPD closures coincide with the CPS rate rise. This keeps the design from attributing the gap to the CPS alone. The interconnector spillovers (T3) and the EU ETS waterbed (T4) also remain.",
    "returned": false,
    "answer": "Identification is unresolved. The UK-EU comparison cannot separate the CPS from other UK power-sector policies in force at the same time: the Large Combustion Plant Directive (LCPD) coal closures, the Renewables Obligation and Contracts for Difference. The gap appears only from 2015 (2013-2014: +0.029, p=0.65), when the CPS rate rose and the closures peaked. Against 19 EU countries, UK electricity-and-heat CO2 averaged 0.307 log points (-26.4%) below its counterfactual over 2013-2019. Standardized permutation p=0.05 (UK ranks 1 of 20), 95% interval [-0.486, -0.114]. The unscaled statistic's interval includes zero. The date and transport placebos show no effect, and EU-comparison variants give -0.27 to -0.38. Answer: UK power emissions fell markedly relative to the EU after the CPS. The analysis supports a reduction from the CPS together with the other UK policies, not the CPS's own size, which is probably smaller.",
    "design": [
     {
      "label": "Treated",
      "value": "United Kingdom"
     },
     {
      "label": "Comparison group",
      "value": "19 countries: Austria, Belgium, Bulgaria, Czech Republic, Denmark, Finland, France, Germany, Greece, Hungary, Ireland, Italy, Netherlands, Poland, Portugal, Romania, Slovak Republic, Spain, Sweden"
     },
     {
      "label": "Outcome",
      "recorded": "log_electricity_heat_co2",
      "value": "CO2 emissions from electricity and heat, in logs"
     },
     {
      "label": "Sample",
      "recorded": "analysis_sample",
      "value": "The 41 countries of the analysis sample"
     },
     {
      "label": "Pre-policy years",
      "value": "2000–2012"
     },
     {
      "label": "Post-policy years",
      "value": "2013–2019"
     },
     {
      "label": "Years left out",
      "value": "none"
     },
     {
      "label": "Covariates",
      "value": "none"
     },
     {
      "label": "Estimator",
      "recorded": "two-way fixed effects, OLS (fixest::feols), fixed R code called as a tool",
      "value": "Two-way fixed effects regression"
     },
     {
      "label": "Model",
      "recorded": "log_electricity_heat_co2 ~ D | unit effects + year effects; D = 1[unit = United Kingdom] x 1[year in post-period]",
      "value": "The outcome on an indicator for United Kingdom in the post-policy years, country effects and year effects."
     },
     {
      "label": "Inference",
      "recorded": {
       "json": {
        "method": "placebo_treated_in_pool; statistic: standardized; statistic_description: The test statistic is the TWFE DiD coefficient for the unit in the treated role, divided by that unit's pre-treatment (2000-2012) root mean squared prediction error. The pre-treatment RMSPE is the root mean square of the unit's pre-period gaps from the fitted DiD model, i.e. how closely the comparison mean tracks it before 2013. The test is two-sided and uses the absolute value. The unscaled coefficient (statistic 'estimate') is also reported, as supporting evidence.; procedure: Pool: the UK and the 19 EU comparison units from step 2, 20 units in total. The actual comparison: the UK is treated and the other 19 EU units are the comparison group. Placebo comparisons: each of the 19 EU units in turn takes the treated role. Its comparison group is the other 18 EU units plus the UK, which stays in the pool. Every comparison keeps the same setup: outcome log_electricity_heat_co2, pre-period 2000-2012, post-period 2013-2019 with 2020-2021 excluded, the TWFE model with unit and year effects, reference = pre-period mean, no covariates, weights or trends, the same 20-unit pool, and the same statistic. p-value: the share of the 20 standardized statistics (the UK's plus the 19 placebos') whose absolute value is at least the UK's. The smallest attainable value is 1/20 = 0.05. Interval: the tool inverts the test. For each hypothesised effect tau0, it subtracts tau0 from the UK's post-period outcomes, so that under the null they equal Y(0). It then recomputes the UK statistic and all placebo statistics, including the placebo comparison groups that contain the adjusted UK. The interval is the set of tau0 values not rejected at the chosen level, expressed in log points.",
        "p_value": 0.05,
        "interval": [
         -0.486,
         -0.114
        ]
       }
      },
      "value": "Placebo test over the countries: the estimate is computed for each country of the pool as if it were the treated one, and the treated country's standardized estimate is ranked among them."
     }
    ],
    "steps": {
     "1": {
      "decisions": [
       {
        "field": "treated_unit",
        "value": "United Kingdom",
        "reason": "The case concerns the United Kingdom, spelt this way in the panel."
       },
       {
        "field": "sample",
        "value": "analysis_sample",
        "reason": "analysis_sample is the authors' 41 countries, all with substantial emissions. It drops very small emitters, whose log series are noisy."
       },
       {
        "field": "outcome",
        "value": "log_electricity_heat_co2",
        "reason": "The case asks about CO2 from electricity and heat. log_electricity_heat_co2 is that sector's CO2, and the log gives an effect in proportional terms. The GHG version adds little, since CH4 and N2O are tiny in this sector."
       },
       {
        "field": "pre_period",
        "value": "2000, 2012",
        "reason": "2000-2012 uses every year before CPS came into force. It includes 2011-2012, after the March 2011 announcement, because the tax could not be paid before April 2013. Anticipation in those years is left for step 2 to assess."
       },
       {
        "field": "post_period",
        "value": "2013, 2019",
        "reason": "Starts in 2013, the adoption year, and ends in 2019, before COVID."
       },
       {
        "field": "excluded_years",
        "value": "2020, 2021",
        "reason": "2020 and 2021 are dropped. COVID-19 shocked emissions in both years, and in 2021 the UK left the EU ETS for the UK ETS, which changes the treatment the UK received relative to EU comparison units."
       },
       {
        "field": "partly_treated_year",
        "value": "2013 (CPS in force from 1 April 2013, about 9 of 12 months) is counted as a treated year and is event year 0, the adoption year. It is kept in the post-period, not dropped, so the estimate for 2013 may understate the full-year effect slightly.",
        "reason": "CPS was in force for 9 of 12 months in 2013, mostly treated. Dropping 2013 would lose the adoption year."
       },
       {
        "field": "target_horizon",
        "value": {
         "json": {
          "kind": "all_post"
         }
        },
        "reason": "all_post: we want the average effect over 2013-2019, the full retained post-period, which matches the post_period and exclusions."
       },
       {
        "field": "estimand",
        "value": "ATT for the treated unit, the UK: tau = (1/7) * sum over t=2013..2019 of E[Y_UK,t(1) - Y_UK,t(0)], where Y = log(1 + electricity-and-heat CO2 in kt), Y(1) = the outcome with CPS in force (on top of the EU ETS) and Y(0) = the outcome with the EU ETS but no CPS. In words: the effect in each post year is the gap in log points between the UK's actual emissions and its counterfactual emissions without CPS. We combine the seven yearly effects for 2013-2019 with equal weights, one weight per calendar year (event years 0-6). Multiply by 100 for an approximate percent, or use 100*(exp(tau)-1).",
        "reason": "An ATT for one treated unit, in log points, averaged over the retained post years with equal weights."
       },
       {
        "field": "candidate_units",
        "value": {
         "json": {
          "all": [
           "Argentina",
           "Australia",
           "Austria",
           "Belgium",
           "Brazil",
           "Bulgaria",
           "Canada",
           "Chile",
           "China",
           "Colombia",
           "Czech Republic",
           "Denmark",
           "Finland",
           "France",
           "Germany",
           "Greece",
           "Hungary",
           "India",
           "Indonesia",
           "Ireland",
           "Italy",
           "Japan",
           "Mexico",
           "Netherlands",
           "New Zealand",
           "Norway",
           "Peru",
           "Poland",
           "Portugal",
           "Romania",
           "Russia",
           "Saudi Arabia",
           "Slovak Republic",
           "South Africa",
           "South Korea",
           "Spain",
           "Sweden",
           "Switzerland",
           "Turkey",
           "United States"
          ],
          "developed_and_EU": [
           "Austria",
           "Belgium",
           "Bulgaria",
           "Czech Republic",
           "Denmark",
           "Finland",
           "France",
           "Germany",
           "Greece",
           "Hungary",
           "Ireland",
           "Italy",
           "Netherlands",
           "Poland",
           "Portugal",
           "Romania",
           "Slovak Republic",
           "Spain",
           "Sweden"
          ],
          "developed_non_EU": [
           "Australia",
           "Canada",
           "Japan",
           "New Zealand",
           "Norway",
           "Switzerland",
           "United States"
          ],
          "non_developed_non_EU": [
           "Argentina",
           "Brazil",
           "Chile",
           "China",
           "Colombia",
           "India",
           "Indonesia",
           "Mexico",
           "Peru",
           "Russia",
           "Saudi Arabia",
           "South Africa",
           "South Korea",
           "Turkey"
          ],
          "without_policy_over_periods": "No treatment file came with the case, so the data do not record which units had a CPS-like policy. No other unit had a UK-style carbon price floor on power-sector fuels. All EU units share the EU ETS with the UK (ETS_E_2005 and ETS_E_2018 switch on for them as they do for the UK), so for the CPS on top of the ETS they are clean of the treatment. From background knowledge, not from the data, some candidates had their own carbon pricing touching electricity during 2000-2019: Australia (carbon tax 2012-2014), New Zealand (ETS from 2008), Switzerland (ETS), South Korea (ETS 2015), China (pilot ETSs 2013), Mexico (2014), Chile and Colombia (2017), South Africa (2019), Japan (small tax from 2012). Step 2 should weigh these."
         }
        },
        "reason": "All 40 non-UK units in analysis_sample, grouped by the Developed and EU_dummy groupings printed by inspect_data."
       }
      ],
      "evidence": [
       {
        "source": "",
        "result": ""
       }
      ],
      "open": [
       "No treatment file: whether other candidates' own carbon pricing contaminates them cannot be checked in the data. Step 2 should decide whether to drop Australia, New Zealand, Switzerland, South Korea, China, Mexico, Chile, Colombia, South Africa and Japan.",
       "Anticipation after the March 2011 announcement, in 2011-2012, is not tested here. A pre_period ending in 2010 is an alternative if step 2 finds anticipation.",
       "In the same years, other UK policies (Renewables Obligation, Contracts for Difference, the Large Combustion Plant Directive closures) and the EU ETS MSR reform of 2018 may confound the CPS effect.",
       "The CPS rate rose until 2015 and was then frozen at GBP 18/t, so the effect in individual years may differ from the average."
      ]
     },
     "2": {
      "decisions": [
       {
        "field": "comparison_group",
        "value": "Austria, Belgium, Bulgaria, Czech Republic, Denmark, Finland, France, Germany, Greece, Hungary, Ireland, Italy, Netherlands, Poland, Portugal, Romania, Slovak Republic, Spain, Sweden",
        "reason": "Included: all 19 EU members in analysis_sample except the UK. They share the EU ETS for electricity with the UK (ETS_E_2005 and ETS_E_2018 switch on for them as for the UK). The counterfactual Y(0) is 'ETS without CPS', which they represent directly, and none had a carbon price floor on power fuels. Their pre-period paths match the UK closely: relative slope 0.0013 per year, every coefficient inside the placebo range (call 1). Bulgaria and Romania are kept despite joining in 2007, because their ETS coverage applies throughout the post-period. Bulgaria has the steepest slope, so T5 checks it. Excluded: the developed non-EU group (Australia, Canada, Japan, New Zealand, Norway, Switzerland, United States). None is covered by the EU ETS. Several had their own carbon pricing on electricity in the window: Australia's carbon tax 2012-2014, the New Zealand ETS, the Swiss ETS and Japan's tax from 2012. The US shale-gas switch is a different shock. Against this group the UK shows a pre-trend of -0.029 per year (call 2). Excluded: the non-developed, non-EU group (Argentina, Brazil, Chile, China, Colombia, India, Indonesia, Mexico, Peru, Russia, Saudi Arabia, South Africa, South Korea, Turkey). Their emissions grew with development (China +0.074, Peru +0.116, Indonesia +0.055 per year in call 3), several adopted carbon pricing in the post-period (China pilot ETSs 2013, Mexico 2014, South Korea 2015, Chile and Colombia 2017, South Africa 2019), and none faces the ETS. The pooled 40-unit group gives a UK pre-trend of -0.027 per year (call 3)."
       },
       {
        "field": "parallel_trends",
        "value": "For t = 2013..2019: E[Y_UK,t(0) - Y_UK,2000-2012(0)] = E[Y_EU,t(0) - Y_EU,2000-2012(0)], where Y = log(1 + electricity-and-heat CO2 kt), Y_EU is the mean of the 19 EU comparison countries and the 2000-2012 terms are pre-period means (the reference period is step 3's choice). Y(0) means the EU ETS without the CPS. In words: without the CPS, UK power-sector emissions would have changed, in proportional terms, like the average EU member's under the same EU ETS allowance price. That covers the 2013-2017 allowance price slump and the 2018 MSR price rise, plus common shocks to fuel prices, the economy and EU directives (LCPD/IED, renewables targets).",
        "reason": "This assumption is plausible because the UK and the EU-19 faced the same allowance price, the same EU directives and correlated European fuel prices. Pre-period evidence from call 1 supports it but cannot establish it."
       },
       {
        "field": "anticipation",
        "value": "For t <= 2012: Y_UK,t(1) = Y_UK,t(0). The CPS was announced in March 2011 and charged from 1 April 2013. Generators could have changed long-run investment or plant closure plans in 2011-2012, but the tax could not change dispatch before April 2013. Treated-unit outcomes before 2013 are therefore assumed to equal their no-CPS values.",
        "reason": "Dispatch responds to the tax in force, which started in April 2013. In 2012 UK emissions rose relative to the EU (call 1), the opposite of what anticipation would produce. T2 tests the assumption."
       },
       {
        "field": "spillovers",
        "value": "For every comparison unit j and every t: Y_j,t(UK treated) = Y_j,t(UK untreated), i.e. the CPS left the emissions of the 19 EU countries unchanged. There are two ways this could fail. (i) Interconnectors: the CPS raised GB wholesale prices, so GB imported more from France, the Netherlands, Ireland (the Single Electricity Market; Northern Ireland was exempt from the CPS) and Belgium (from 2019). Generation and emissions in those countries may have risen. (ii) The EU ETS waterbed: lower UK demand for allowances depressed the EU allowance price before MSR cancellation began in 2019, which could raise emissions elsewhere in the ETS. Both channels raise comparison emissions under treatment, so a violation would make the estimated UK reduction too large.",
        "reason": "The GB market is linked to France, the Netherlands and Ireland, and all units share one ETS cap. Both channels push comparison emissions up, which would bias the estimated reduction upward."
       },
       {
        "field": "pretrend_evidence",
        "value": "pretrend_check call 1 (UK vs the 19 EU countries, analysis_sample, log_electricity_heat_co2, 2000-2012, excluded 2020-2021). Re-centred pre-period coefficients run from -0.060 (2011) to +0.071 (2012). Every year lies inside the placebo range, and the UK's |gap| rank among 20 units is 9 to 20, so it is never extreme. The UK pre-period slope relative to the EU is 0.00133 per year, ranked 19 of 20 by absolute value. Comparison slopes reach 0.033 (Bulgaria). Coefficients relative to 2012 are all negative (-0.03 to -0.13). The UK path jumps by +0.13 from 2011 to 2012, its largest year-on-year change, against a median of 0.022. That jump matches the UK's 2012 shift from gas to coal and runs against anticipation, which would push 2011-2012 emissions down. Alternatives: against the developed non-EU group (call 2) the UK coefficients fall from +0.14 in 2000 to -0.23 in 2011, and the relative slope is -0.029 per year (rank 4 of 8). Against all 40 candidates (call 3) the coefficients fall from +0.11 to -0.21, and the slope is -0.027 per year. Both alternatives show a clear pre-trend that the EU group does not.",
        "reason": "Numbers from pretrend_check calls 1-3 as described."
       },
       {
        "field": "balance",
        "value": "Call 1, pre-period means, UK vs the EU-19: lgdp 28.58 vs 26.52 (standardised difference 1.77, UK rank 2 of 20); lpop 17.93 vs 16.47 (1.57, rank 3); log emissions 12.17 vs 10.54 (1.66, rank 2); hdd 2217 vs 2367 (-0.18); cdd 25.6 vs 261 (-0.99, rank 19). The UK is among the largest and coolest units. Unit fixed effects absorb level differences. What remains is the risk that large economies, or ones with a particular fuel mix such as the UK's high gas share and North Sea supply, follow different trends. Only Germany, France, Italy and Spain match the UK in size.",
        "reason": "From the balance table of call 1."
       },
       {
        "field": "threats",
        "value": {
         "json": [
          {
           "id": "T1",
           "threat": "Concurrent UK-only policies (Large Combustion Plant Directive opt-out closures of coal plants 2012-2016, Renewables Obligation, CfD, Industrial Emissions Directive) reduced UK coal use for reasons other than the CPS. The comparison does not difference them out.",
           "check": "Event-study path by post year: check whether the gap opens at 2013 or tracks the LCPD closure dates (2015-2016) and the CPS rate path (rising to 2015, frozen from 2016). Report as open if the tools cannot separate them."
          },
          {
           "id": "T2",
           "threat": "Anticipation in 2011-2012 after the March 2011 announcement, and the 2012 UK coal spike (+0.13 jump) distorting the reference period.",
           "check": "Re-estimate with pre_period [2000,2010] (2011-2012 excluded) and with reference_period set to pre_period_mean vs [2010] vs [2012]; compare the 2011-2012 event-study coefficients."
          },
          {
           "id": "T3",
           "threat": "Spillovers through interconnectors to France, the Netherlands, Ireland and Belgium.",
           "check": "Re-estimate dropping France, Netherlands, Ireland and Belgium from the comparison group."
          },
          {
           "id": "T4",
           "threat": "EU ETS waterbed: the CPS lowered UK allowance demand and raised emissions elsewhere in the ETS.",
           "check": "Not testable with the tools. Record under open, and note that the bias goes toward overstating the reduction."
          },
          {
           "id": "T5",
           "threat": "Comparison units with idiosyncratic shocks or steep pre-trends: Bulgaria and Romania (EU and ETS accession 2007), Hungary, Denmark and Slovak Republic (steepest slopes), Germany (2011 nuclear phase-out decision), Greece (crisis), Nordic national carbon taxes on heat.",
           "check": "Leave-one-out re-estimation over the comparison units, plus a version dropping Bulgaria and Romania."
          },
          {
           "id": "T6",
           "threat": "Size and fuel-mix imbalance: the UK is among the largest emitters and economies in the group and has a high gas share.",
           "check": "Estimate with covariates gdp_population and gdp_population_degree_days, and with weights pre_period_emissions."
          },
          {
           "id": "T7",
           "threat": "Differential trends that pre-period flatness cannot rule out.",
           "check": "Estimate with trends fitted_on_pre_period, and report the sensitivity of the estimate to linear deviations from parallel trends."
          },
          {
           "id": "T8",
           "threat": "Comparison choice: results may depend on using EU countries only.",
           "check": "If the estimate tool accepts a comparison group, re-estimate with the developed non-EU group and with all 40 candidates, noting their pre-trends (calls 2 and 3)."
          }
         ]
        },
        "reason": "Each threat comes with the check step 6 should run. T4 cannot be checked with the tools."
       },
       {
        "field": "identification_unresolved",
        "value": "yes",
        "reason": "true. The pre-period fit with the EU-19 is good (call 1), but the comparison cannot separate the CPS from UK-only policies running at the same time: the LCPD closures, the Renewables Obligation and CfD (T1). The two spillover channels (T3, T4) bias the estimate upward, and the waterbed channel cannot be tested. Step 8 should revisit after the event-study timing and the robustness checks."
       }
      ],
      "evidence": [
       {
        "source": "",
        "result": "UK relative slope 0.00133/yr (rank 19/20); coefficients -0.060 to +0.071, all within the placebo range, |gap| rank 9-20; 2011-2012 jump 0.130 vs median 0.022; balance std diffs lgdp 1.77, lpop 1.57, log emissions 1.66, cdd -0.99"
       },
       {
        "source": "",
        "result": "UK slope -0.029/yr (rank 4/8); coefficients +0.142 (2000) to -0.232 (2011)"
       },
       {
        "source": "",
        "result": "UK slope -0.027/yr (rank 22/41); coefficients +0.124 (2001) to -0.210 (2011)"
       }
      ],
      "open": [
       "No treatment file: the claim that no EU comparison unit had a CPS-like policy rests on background knowledge. National carbon taxes on heat in Sweden, Finland and Denmark predate the window, and the CPS has no counterpart in those countries.",
       "The EU ETS waterbed spillover (T4) and the interconnector import volumes cannot be measured with the tools. Both would bias the estimated reduction upward.",
       "Separating the CPS from the LCPD, the RO and CfD in the UK cannot be done with a country-level comparison (T1).",
       "A flat pre-period (call 1) does not establish parallel trends for 2013-2019."
      ]
     },
     "3": {
      "decisions": [
       {
        "field": "covariates",
        "value": "none",
        "reason": "none. Step 2 found the pre-trend already flat against the EU-19: relative slope 0.0013 per year, all pre-period coefficients inside the placebo range. So no covariate is needed to make parallel trends plausible. The CPS raised electricity prices, which could in principle move GDP, so GDP and population fail the 'policy could not affect it' test, if only weakly. Degree days are exogenous, but they absorb year-to-year weather noise rather than a trend difference. Adding any covariate would also break the exact equality with the difference in mean changes. gdp_population, degree_days and gdp_population_degree_days belong in step 6 as robustness checks (T6)."
       },
       {
        "field": "weights",
        "value": "none",
        "reason": "none. The estimand is the UK's own ATT. With one treated unit, weights only change how the comparison units are averaged. pre_period_emissions weights would let Germany, Italy, Poland and Spain dominate the counterfactual, and the unweighted EU-19 mean is the group whose pre-trend step 2 validated. Weighting is a T6 sensitivity check."
       },
       {
        "field": "trends",
        "value": "none",
        "reason": "none. The UK-EU pre-period relative slope is about 0.0013 per year (step 2, call 1), so there is no trend to remove. Fitting a unit-specific trend on 2000-2012 and extrapolating it over seven post years would add variance. Because the 2012 coal spike (+0.13) sits at the end of the fitting window, the fitted trend would be tilted. The fitted_on_pre_period variant (fitted on 2000-2012 only, then extrapolated) is left to step 6 under T7."
       },
       {
        "field": "reference_period",
        "value": "pre_period_mean",
        "reason": "pre_period_mean (2000-2012) matches the form of the parallel-trends assumption step 2 wrote. It also makes tau-hat equal to the difference in mean changes. Averaging over 13 years dilutes single-year shocks. The obvious single-year alternative, 2012, is the UK's gas-to-coal spike year: a +0.13 jump against a median of 0.022. Using it would inflate the estimated reduction by roughly the size of the spike. 2010 or [2000,2010] are T2 sensitivity checks. The event study still omits 2012 (the pipeline-derived baseline), and its coefficients are re-centred relative to the pre-period mean."
       },
       {
        "field": "estimator",
        "value": "two-way fixed effects, OLS (fixest::feols), fixed R code called as a tool",
        "reason": "Single treated unit and single adoption date. This is the two-way fixed-effects DiD Y_it = alpha_i + lambda_t + tau*D_it + e_it on the UK plus the 19 EU comparison units (step 2), with Y = log(1+electricity-and-heat CO2 kt), D_it = 1{i=UK}*1{t in 2013..2019}, the years 2000-2019 and 2020-2021 excluded (step 1). The panel is balanced, has no covariates, weights or trends, and the reference is the pre-period mean. Under these conditions the OLS tau-hat equals exactly the difference between the groups' mean changes: [mean UK Y 2013-2019 - mean UK Y 2000-2012] - [same change for the unweighted mean of the 19 EU units]. The post mean puts weight 1/7 on each calendar year 2013-2019, so tau-hat is the equal-weighted average of the seven yearly UK gaps. That matches the step-1 estimand tau = (1/7) sum_t E[Y_UK,t(1) - Y_UK,t(0)]. Under step 2's assumptions the EU change is an unbiased stand-in for the UK's no-CPS change, so tau-hat is unbiased for the ATT. Those assumptions are: parallel trends in pre-period-mean form; no anticipation before 2013, so the UK pre-period mean equals its Y(0) mean; and no spillovers to the EU units. With one treated unit there is no need to aggregate over heterogeneous cohorts, so the negative-weighting problems of staggered TWFE do not arise. The model adds two assumptions. (1) Parallel trends hold in log(1+kt), i.e. in proportional changes. Because UK emissions are about 7e4 to 1.8e5 kt, log(1+x) is in practice log(x). (2) Effects are additive in logs, so tau is in log points, and 100*(exp(tau)-1) gives the percent. The OLS standard errors are not valid inference with one treated unit. Step 4 handles inference."
       },
       {
        "field": "model",
        "value": "log_electricity_heat_co2 ~ D | unit effects + year effects; D = 1[unit = United Kingdom] x 1[year in post-period]",
        "reason": ""
       }
      ],
      "evidence": [
       {
        "source": "step_2.json pretrend_evidence/evidence call 1",
        "result": ""
       },
       {
        "source": "step_1.json decisions",
        "result": ""
       },
       {
        "source": "step_1.json evidence",
        "result": ""
       },
       {
        "source": "step_2.json balance",
        "result": ""
       }
      ],
      "open": [
       "Results relative to the pre-period mean vs 2012 or 2010 can differ by up to about 0.13 log points because of the 2012 coal spike. Step 6 should report this under T2.",
       "The OLS standard errors are invalid with one treated unit. Step 4 must choose placebo inference.",
       "Covariate, weighting and trend variants (T6, T7) are deferred to step 6. If they move the estimate materially, the main specification's reliance on unconditional parallel trends needs revisiting.",
       "The 2013 adoption year is only about 9/12 treated, so the 2013 yearly effect, and through it the 7-year average, may slightly understate the full-year effect."
      ]
     },
     "4": {
      "decisions": [
       {
        "field": "inference",
        "value": {
         "json": {
          "method": "placebo_treated_in_pool",
          "statistic": "standardized",
          "statistic_description": "The test statistic is the TWFE DiD coefficient for the unit in the treated role, divided by that unit's pre-treatment (2000-2012) root mean squared prediction error. The pre-treatment RMSPE is the root mean square of the unit's pre-period gaps from the fitted DiD model, i.e. how closely the comparison mean tracks it before 2013. The test is two-sided and uses the absolute value. The unscaled coefficient (statistic 'estimate') is also reported, as supporting evidence.",
          "procedure": "Pool: the UK and the 19 EU comparison units from step 2, 20 units in total. The actual comparison: the UK is treated and the other 19 EU units are the comparison group. Placebo comparisons: each of the 19 EU units in turn takes the treated role. Its comparison group is the other 18 EU units plus the UK, which stays in the pool. Every comparison keeps the same setup: outcome log_electricity_heat_co2, pre-period 2000-2012, post-period 2013-2019 with 2020-2021 excluded, the TWFE model with unit and year effects, reference = pre-period mean, no covariates, weights or trends, the same 20-unit pool, and the same statistic. p-value: the share of the 20 standardized statistics (the UK's plus the 19 placebos') whose absolute value is at least the UK's. The smallest attainable value is 1/20 = 0.05. Interval: the tool inverts the test. For each hypothesised effect tau0, it subtracts tau0 from the UK's post-period outcomes, so that under the null they equal Y(0). It then recomputes the UK statistic and all placebo statistics, including the placebo comparison groups that contain the adjusted UK. The interval is the set of tau0 values not rejected at the chosen level, expressed in log points."
         }
        },
        "reason": "There is one treated unit (the UK) and 19 comparison clusters (step_2 comparison_group). Cluster-robust standard errors depend on within-treated-cluster variation, which one cluster cannot provide, so they are invalid here (step_3 also flags this). A permutation test over placebo treated units is the method suited to this setting. The EU-19 can serve as placebos because they are covered by the same EU ETS as the UK but had no carbon price floor on power-sector fuels, so they represent 'ETS without CPS'. Their pre-period paths are comparable to the UK's: UK pre-period coefficients run from -0.060 to +0.071 and lie inside the placebo range (step_2 pretrend_evidence). I chose in-pool over out-of-pool for three reasons. First, under the sharp null tau=tau0, the adjusted UK outcome is a Y(0) outcome, so all 20 units are exchangeable and each comparison has the same structure (one treated unit against 19 others). Second, inverting the test gives an interval with the same logic as the p-value. Third, out-of-pool gives placebos 18 comparison units instead of 19 and builds its interval ad hoc, as the estimate plus or minus the largest placebo statistic, which is conservative. I chose standardization because the units' power-sector series differ greatly in volatility. Bulgaria, Romania, Denmark and Hungary are noisy or steep (step_2 threat T5). Without scaling, noisy placebos would dominate the distribution, and exchangeability of the raw coefficients is implausible. Scaling by pre-RMSPE puts every unit on a common noise scale. The UK's pre-fit is good but includes the 2012 jump of +0.13 (step_2), which raises its RMSPE and so makes the test somewhat more conservative for the UK, not less. The assumption behind the test is that, absent treatment, the UK's standardized statistic is drawn from the same distribution as the placebo units' statistics, and that no placebo unit is treated. The test checks whether the UK's effect is unusual among the units. It does not by itself establish that the effect was caused by the CPS. This assumption is doubtful in several places. (i) Interconnector spillovers to France, the Netherlands, Ireland and Belgium (T3) could shift those units' post-period emissions and widen or bias the placebo distribution. (ii) Idiosyncratic shocks such as Germany's 2011 nuclear decision, the Greek crisis and Bulgaria and Romania's 2007 accession make some units less exchangeable. (iii) The ETS waterbed (T4) affects all placebo units at once. (iv) The UK is much larger than most units (step_2 balance), so its noise may differ, which standardization handles only in part. (v) With 20 units, p-values come in steps of 0.05, so the test can reject at 5% only if the UK is the most extreme unit."
       }
      ],
      "evidence": [
       {
        "source": "step_2.json decisions.comparison_group",
        "result": ""
       },
       {
        "source": "step_2.json pretrend_evidence",
        "result": ""
       },
       {
        "source": "step_2.json balance",
        "result": ""
       },
       {
        "source": "step_3.json reasons.estimator",
        "result": ""
       }
      ],
      "open": [
       "With only 20 units, the permutation p-value cannot go below 0.05, so the test can reject at 5% only if the UK is the most extreme unit. A 95% interval from test inversion may therefore be wide. Step 5 should report the UK's rank alongside the p-value.",
       "The placebo distribution may be contaminated by interconnector spillovers to France, the Netherlands, Ireland and Belgium (T3). Step 6 could repeat the inference without those units, if the budget allows.",
       "Exchangeability of the UK with smaller and more volatile EU units is assumed. Standardization by pre-RMSPE addresses differences in noise only in part. Differences in trends or shocks that are specific to large economies or to gas-heavy fuel mixes are not tested.",
       "The tools do not offer an alternative such as Conley-Taber or wild cluster bootstrap with one treated cluster, so I cannot cross-check against another few-cluster method. This limits the conclusion only slightly, because the permutation test is the standard choice here."
      ]
     },
     "5": {
      "decisions": [
       {
        "field": "estimate_log_points",
        "value": -0.307,
        "reason": ""
       },
       {
        "field": "estimate_percent",
        "value": -26.4,
        "reason": ""
       },
       {
        "field": "p_value",
        "value": 0.05,
        "reason": ""
       },
       {
        "field": "interval",
        "value": "-0.486, -0.114",
        "reason": ""
       },
       {
        "field": "event_study",
        "value": {
         "json": [
          {
           "id": "step5_01/summary/main",
           "source_call": "step5_01",
           "table": "summary",
           "file": "step5_01_summary.csv",
           "statistic": "DiD estimate",
           "estimate": -0.3070715845887609,
           "unit": "log points",
           "p": 0.1,
           "ci_low": -0.8295606551211459,
           "ci_high": 0.1631685788903856,
           "p_std": 0.05,
           "ci_std_low": -0.48618910960409367,
           "ci_std_high": -0.11373636133386408,
           "ci_level": 0.95,
           "se_cluster": 0.0403995565612268
          },
          {
           "id": "step5_01/event_study/2000",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": -0.0035763424571811225,
           "unit": "log points",
           "year": 2000,
           "period": "pre",
           "placebo_min": -0.22462937104272412,
           "placebo_max": 0.19486919255833546,
           "rank_abs": 20.0
          },
          {
           "id": "step5_01/event_study/2001",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.003714659039443971,
           "unit": "log points",
           "year": 2001,
           "period": "pre",
           "placebo_min": -0.1926760401583398,
           "placebo_max": 0.1716281354338094,
           "rank_abs": 19.0
          },
          {
           "id": "step5_01/event_study/2002",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": -0.03706561429052303,
           "unit": "log points",
           "year": 2002,
           "period": "pre",
           "placebo_min": -0.16928672563515007,
           "placebo_max": 0.17449684074344818,
           "rank_abs": 14.0
          },
          {
           "id": "step5_01/event_study/2003",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": -0.031319041242860626,
           "unit": "log points",
           "year": 2003,
           "period": "pre",
           "placebo_min": -0.11365802080309201,
           "placebo_max": 0.23781163194025162,
           "rank_abs": 17.0
          },
          {
           "id": "step5_01/event_study/2004",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": -0.010996878839450996,
           "unit": "log points",
           "year": 2004,
           "period": "pre",
           "placebo_min": -0.11277607590373889,
           "placebo_max": 0.15108472588433103,
           "rank_abs": 16.0
          },
          {
           "id": "step5_01/event_study/2005",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.019753698301128456,
           "unit": "log points",
           "year": 2005,
           "period": "pre",
           "placebo_min": -0.2522829217406069,
           "placebo_max": 0.1866613941994033,
           "rank_abs": 19.0
          },
          {
           "id": "step5_01/event_study/2006",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.042610554593432076,
           "unit": "log points",
           "year": 2006,
           "period": "pre",
           "placebo_min": -0.12166182489549687,
           "placebo_max": 0.1807562712508024,
           "rank_abs": 10.0
          },
          {
           "id": "step5_01/event_study/2007",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.03688095141516999,
           "unit": "log points",
           "year": 2007,
           "period": "pre",
           "placebo_min": -0.16643800877869208,
           "placebo_max": 0.1505534955158171,
           "rank_abs": 10.0
          },
          {
           "id": "step5_01/event_study/2008",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.037638512466780585,
           "unit": "log points",
           "year": 2008,
           "period": "pre",
           "placebo_min": -0.10843221325021912,
           "placebo_max": 0.09652302220064762,
           "rank_abs": 10.0
          },
          {
           "id": "step5_01/event_study/2009",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": -0.032125181215943294,
           "unit": "log points",
           "year": 2009,
           "period": "pre",
           "placebo_min": -0.11787542542136964,
           "placebo_max": 0.09767396871245063,
           "rank_abs": 13.0
          },
          {
           "id": "step5_01/event_study/2010",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": -0.03643862960407558,
           "unit": "log points",
           "year": 2010,
           "period": "pre",
           "placebo_min": -0.2830123527055407,
           "placebo_max": 0.260392194835817,
           "rank_abs": 13.0
          },
          {
           "id": "step5_01/event_study/2011",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": -0.059680205402485254,
           "unit": "log points",
           "year": 2011,
           "period": "pre",
           "placebo_min": -0.1749792800654837,
           "placebo_max": 0.2975562158052029,
           "rank_abs": 10.0
          },
          {
           "id": "step5_01/event_study/2012",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.07060351723656491,
           "unit": "log points",
           "year": 2012,
           "period": "pre",
           "placebo_min": -0.34773163516241423,
           "placebo_max": 0.18352499905554404,
           "rank_abs": 9.0
          },
          {
           "id": "step5_01/event_study/2013",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.0672851456613972,
           "unit": "log points",
           "year": 2013,
           "period": "post",
           "placebo_min": -0.2380184876355418,
           "placebo_max": 0.20856545301359253,
           "rank_abs": 14.0
          },
          {
           "id": "step5_01/event_study/2014",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": -0.008501241628397077,
           "unit": "log points",
           "year": 2014,
           "period": "post",
           "placebo_min": -0.27233743181467274,
           "placebo_max": 0.2743499550050505,
           "rank_abs": 18.0
          },
          {
           "id": "step5_01/event_study/2015",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": -0.1907637061783314,
           "unit": "log points",
           "year": 2015,
           "period": "post",
           "placebo_min": -0.5377285315907616,
           "placebo_max": 0.33796959718589686,
           "rank_abs": 7.0
          },
          {
           "id": "step5_01/event_study/2016",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": -0.3953024659487836,
           "unit": "log points",
           "year": 2016,
           "period": "post",
           "placebo_min": -0.3927870914725786,
           "placebo_max": 0.3397534610186849,
           "rank_abs": 1.0
          },
          {
           "id": "step5_01/event_study/2017",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": -0.5291560490114607,
           "unit": "log points",
           "year": 2017,
           "period": "post",
           "placebo_min": -0.6435380729449185,
           "placebo_max": 0.37280191211833946,
           "rank_abs": 2.0
          },
          {
           "id": "step5_01/event_study/2018",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": -0.5480483498733293,
           "unit": "log points",
           "year": 2018,
           "period": "post",
           "placebo_min": -0.5678953363625534,
           "placebo_max": 0.27441370378157126,
           "rank_abs": 2.0
          },
          {
           "id": "step5_01/event_study/2019",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": -0.5450144251424243,
           "unit": "log points",
           "year": 2019,
           "period": "post",
           "placebo_min": -0.824112362865431,
           "placebo_max": 0.3191601824757186,
           "rank_abs": 2.0
          },
          {
           "id": "step5_01/event_study/2020",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": -0.4643881489061492,
           "unit": "log points",
           "year": 2020,
           "period": "not used",
           "placebo_min": -0.8167507702310988,
           "placebo_max": 0.36905694142718604,
           "rank_abs": 2.0
          },
          {
           "id": "step5_01/event_study/2021",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": -0.48159968173792866,
           "unit": "log points",
           "year": 2021,
           "period": "not used",
           "placebo_min": -0.7083150893548953,
           "placebo_max": 0.3916200959276499,
           "rank_abs": 2.0
          }
         ]
        },
        "reason": ""
       },
       {
        "field": "correspondence",
        "value": "",
        "reason": "Call step5_01 used exactly the recorded design. Step 1: United Kingdom, analysis_sample, log_electricity_heat_co2, pre-period 2000-2012, post-period 2013-2019, 2020-2021 excluded. Step 2: the 19 EU comparison units. Step 3: no covariates, weights or trends, reference = pre_period_mean. Step 4: placebo_treated_in_pool. The tool printed 400 rows (20 units x 20 years), 13 pre-period years and 7 post-period years (2013-2019), with no unused year inside the window beyond the 2020-2021 exclusions. The fitted post-period years therefore match target_horizon all_post, and the printed equation (TWFE, D = UK x post) matches step 3's model."
       },
       {
        "field": "estimate",
        "value": "",
        "reason": "beta = -0.3071 log points, which the tool prints as -26.4% (100 x (exp(beta)-1)). This is the equal-weighted mean of the 2013-2019 re-centred coefficients (-0.3071), matching step 1's estimand."
       },
       {
        "field": "inference",
        "value": "",
        "reason": "Step 4 chose the standardized statistic (estimate / pre-RMSPE). UK standardized = -8.164, rank 1 of 20, two-sided permutation p = 0.05. That is the smallest p the 20 units allow. The test-inversion set for the standardized statistic, at level 0.95 = 1-1/20, is [-0.4862, -0.1137] log points. Both are reported for the standardized statistic only. The raw-estimate results (p = 0.10, set [-0.8296, 0.1632]) are kept separate in evidence. With the raw statistic the effect is not significant, and its set includes 0: Denmark's raw placebo (-0.4788) is larger in absolute value than the UK's."
       },
       {
        "field": "pre_fit",
        "value": "",
        "reason": "Pre-period fit is good. The re-centred coefficients for 2000-2012 run from -0.0597 (step5_01/event_study/2011) to +0.0706 (step5_01/event_study/2012) and all lie inside the placebo range. The UK's |gap| rank among the 20 units is between 9 and 20, the UK pre-RMSPE is 0.0376 and the pre-period slope is 0.00133 per year (rank 19 of 20). The 2011 to 2012 jump of +0.13 is the largest pre-period year-on-year change (median 0.022)."
       },
       {
        "field": "timing",
        "value": "",
        "reason": "The post-period path does not open at adoption. 2013 = +0.0673 (step5_01/event_study/2013, rank 14) and 2014 = -0.0085 (step5_01/event_study/2014, rank 18). It then turns negative: 2015 = -0.1908 (step5_01/event_study/2015, rank 7), 2016 = -0.3953 (step5_01/event_study/2016, rank 1, below the placebo minimum), 2017 = -0.5292 (rank 2), 2018 = -0.5480 (rank 2), 2019 = -0.5450 (rank 2). The gap grows from 2015 on, in step with the CPS rate rise to GBP 18/t and with the LCPD coal closures of 2015-2016 (threat T1), so timing alone cannot separate the two."
       }
      ],
      "evidence": [
       {
        "source": "",
        "result": "beta -0.3071 log points; -26.4%; cluster SE 0.0404 (for reference only); UK pre-RMSPE 0.0376"
       },
       {
        "source": "",
        "result": "Standardized statistic (chosen): -8.164, p = 0.0500, rank 1/20, inversion set [-0.4862, -0.1137] at level 0.95"
       },
       {
        "source": "",
        "result": "Raw estimate statistic (other p-value): p = 0.1000, rank 2/20, inversion set [-0.8296, 0.1632]"
       },
       {
        "source": "",
        "result": "pre coefficients -0.0597 (2011) to +0.0706 (2012), all within placebo range, rank_abs 9-20"
       },
       {
        "source": "",
        "result": "+0.0673, -0.0085, -0.1908, -0.3953, -0.5292, -0.5480, -0.5450; ranks 14, 18, 7, 1, 2, 2, 2"
       },
       {
        "source": "",
        "result": "Drift bound uses baseline 2012 (last pre-period year), not the pre-period mean. Average post coefficient from 2012 = -0.3777; breakdown Mbar = 0.7247 times the largest pre-period change of 0.1303. A linear trend of 0.0307 per year would produce the whole estimate; it would rank 2 among the units' pre-period slopes, against a maximum comparison slope of 0.0326. Rank correlation between placebo RMSPE and |standardized| is -0.346, and between RMSPE and |estimate| 0.239."
       }
      ],
      "open": [
       "The drift-sensitivity breakdown (Mbar 0.72) is measured from 2012, the UK's coal-spike year, not from the main pre-period-mean reference. A drift bound for the pre-period-mean reference is not printed. Step 6 should weigh this under T2/T7.",
       "Significance depends on the statistic. Standardized: p = 0.05, the minimum attainable. Raw estimate: p = 0.10, and its interval includes 0. The main result is therefore at the edge of what a 20-unit permutation test can detect.",
       "The effect appears only from 2015-2016, when the LCPD closures and the CPS rate rise coincide (T1). The tool cannot separate them; step 8 should take this into account.",
       "Spillover and waterbed biases (T3, T4) are untested here; they are left to step 6 or remain open."
      ]
     },
     "6": {
      "decisions": [
       {
        "field": "robustness_checks",
        "value": {
         "json": [
          {
           "name": "date_placebo_2007",
           "threat": "T2",
           "falsification": "date_placebo",
           "tests": "A false start in 2007. Fitted years are 2000-2006 (baseline) and 2007-2010 (pseudo-post). 2011-2021 are excluded, so neither the announcement years nor the in-force years enter the fit. The tool printed: fitted baseline years 2000-2006, fitted post years 2007-2010, nominal start 2007, actual policy start 2013.",
           "fields_changed": {
            "pre_period": [
             2000,
             2006
            ],
            "post_period": [
             2007,
             2010
            ],
            "excluded_years": [
             2011,
             2012,
             2013,
             2014,
             2015,
             2016,
             2017,
             2018,
             2019,
             2020,
             2021
            ],
            "placebo_date": 2007
           },
           "policy_years_in_fit": false,
           "estimate": 0.004,
           "unit": "log points",
           "p_value_std": 0.95,
           "interval_std": [
            -0.1308,
            0.1495
           ],
           "source_call": "step6_01",
           "alters_target": "Yes. This is a pseudo-effect for 2007-2010, not the ATT.",
           "changes_conclusion": "No. The pseudo-effect is +0.0039 log points (+0.4%), ranked 19 of 20, p = 0.95. Before the policy there is no spurious 'effect' of the kind the design could produce."
          },
          {
           "name": "uncovered_outcome_transport",
           "threat": "none",
           "falsification": "uncovered_outcome",
           "tests": "The same design with log_transport_co2, a sector the CPS does not tax.",
           "fields_changed": {
            "outcome": "log_transport_co2"
           },
           "estimate": -0.041,
           "unit": "log points",
           "p_value_std": 0.85,
           "interval_std": [
            -0.2887,
            0.1641
           ],
           "source_call": "step6_02",
           "alters_target": "Yes. This is a different outcome.",
           "changes_conclusion": "No. The estimate is -0.0411 (-4.0%), rank 17 of 20, p = 0.85, so transport shows no effect comparable to the -0.307 in power. The UK transport pre-period slope relative to the EU is -0.0155 per year (step6_02), which by itself accounts for a small negative value.",
           "reason": "Channels by which the CPS could reach transport CO2, each judged for this case. (1) Substitution between sectors or fuels: electric vehicles and rail electrification were a negligible share of UK road fuel use in 2013-2019, so this is not plausible at a size that would matter. (2) Prices: the CPS raised power prices. Transport fuel prices are set by oil and fuel duty, which the CPS does not touch, so this is not plausible. (3) Economic activity: a power-price increase of a few percent has at most a tiny effect on GDP and hence on freight. This is implausible at a detectable size. (4) Policies adopted together with it: UK fuel-duty freezes and the EU car CO2 standards also touch transport. The standards are EU-wide and are differenced out, but the UK fuel-duty freeze from 2011 is UK-specific and could raise UK transport emissions. This is plausible but small. Transport can therefore be expected to be largely unaffected by the CPS, and the test is informative, though not strong: a UK-specific transport policy could hide or create a small movement. The null result is consistent with the design but does not show that the power-sector gap is caused by the CPS rather than by UK power-only policies (T1)."
          },
          {
           "name": "short_post_2013_2014",
           "threat": "T1",
           "tests": "Restricts the post-period to 2013-2014, when the CPS was in force and rising but before the main LCPD opt-out coal closures of 2015-2016. Years 2015-2019 are excluded. This is not a date placebo: the fit uses actual policy years only as post years.",
           "fields_changed": {
            "post_period": [
             2013,
             2014
            ],
            "excluded_years": [
             2015,
             2016,
             2017,
             2018,
             2019,
             2020,
             2021
            ]
           },
           "policy_years_in_fit": false,
           "estimate": 0.029,
           "unit": "log points",
           "p_value_std": 0.65,
           "interval_std": [
            -0.1674,
            0.2464
           ],
           "source_call": "step6_15",
           "alters_target": "Yes. It covers event years 0-1 only, not all_post.",
           "changes_conclusion": "Partly. In 2013-2014, while the CPS was in force (rate rising to about GBP 9.55/t, before the GBP 18/t of 2015), there is no measurable effect: +0.029, p = 0.65. The whole reduction appears from 2015 on (step5_01 event study: 2015 -0.191, 2016 -0.395, 2017-2019 about -0.53 to -0.55). That is when the CPS doubled and the LCPD closures occurred, so the timing cannot attribute the effect to the CPS alone."
          },
          {
           "name": "pre_period_2000_2010_excl_2011_2012",
           "threat": "T2",
           "tests": "Drops the announcement years 2011-2012, including the 2012 coal spike, from the pre-period to address anticipation.",
           "fields_changed": {
            "pre_period": [
             2000,
             2010
            ],
            "excluded_years": [
             2011,
             2012,
             2020,
             2021
            ]
           },
           "policy_years_in_fit": false,
           "estimate": -0.306,
           "unit": "log points",
           "p_value_std": 0.05,
           "interval_std": [
            -0.5421,
            -0.0332
           ],
           "source_call": "step6_03",
           "alters_target": "No. Same post-period; only the baseline window changes.",
           "changes_conclusion": "No. -0.3061 against -0.3071 in the main estimate; standardized rank 1 of 20."
          },
          {
           "name": "reference_2010",
           "threat": "T2",
           "tests": "Compares the post-period with 2010 alone instead of the 2000-2012 mean.",
           "fields_changed": {
            "reference_period": [
             2010
            ]
           },
           "estimate": -0.271,
           "unit": "log points",
           "p_value_std": 0.05,
           "interval_std": [
            -0.4195,
            -0.1071
           ],
           "source_call": "step6_04",
           "alters_target": "No.",
           "changes_conclusion": "No. The estimate is -0.2706 (-23.7%). The raw-statistic p rises to 0.20 (rank 4), while the standardized statistic still ranks 1 of 20."
          },
          {
           "name": "reference_2012",
           "threat": "T2",
           "tests": "Compares the post-period with 2012 alone, the coal-spike year.",
           "fields_changed": {
            "reference_period": [
             2012
            ]
           },
           "estimate": -0.378,
           "unit": "log points",
           "p_value_std": 0.05,
           "interval_std": [
            -0.5313,
            -0.2206
           ],
           "source_call": "step6_08",
           "alters_target": "No.",
           "changes_conclusion": "No change in sign or significance. The magnitude grows to -0.3777 (-31.5%) because the 2012 spike inflates the baseline, as step 3 expected. Across reference choices the estimate runs from -0.27 to -0.38."
          },
          {
           "name": "drop_interconnected_FR_NL_IE_BE",
           "threat": "T3",
           "tests": "Drops the four interconnected neighbours, whose emissions the CPS may have raised through GB imports.",
           "fields_changed": {
            "comparison_group": "EU-19 minus France, Netherlands, Ireland, Belgium (15 units)"
           },
           "estimate": -0.288,
           "unit": "log points",
           "p_value_std": 0.0625,
           "interval_std": [
            -0.4748,
            -0.0786
           ],
           "source_call": "step6_05",
           "alters_target": "No.",
           "changes_conclusion": "No. -0.2881 (-25.0%), standardized rank 1 of 16 (minimum p 0.0625). The estimate shrinks by about 0.02, consistent with a small upward bias from spillovers."
          },
          {
           "name": "leave_one_out",
           "threat": "T5",
           "tests": "Drops each of the 19 comparison units in turn.",
           "fields_changed": {
            "leave_one_out": true
           },
           "estimate": null,
           "range": [
            -0.3332,
            -0.2933
           ],
           "unit": "log points",
           "source_call": "step6_07",
           "alters_target": "No.",
           "changes_conclusion": "No. No single comparison country drives the result."
          },
          {
           "name": "drop_Bulgaria_Romania",
           "threat": "T5",
           "tests": "Drops the 2007 accession countries, which have the steepest and noisiest pre-trends.",
           "fields_changed": {
            "comparison_group": "EU-19 minus Bulgaria, Romania (17 units)"
           },
           "estimate": -0.303,
           "unit": "log points",
           "p_value_std": 0.0556,
           "interval_std": [
            -0.4798,
            -0.1106
           ],
           "source_call": "step6_06",
           "alters_target": "No.",
           "changes_conclusion": "No. -0.3027, standardized rank 1 of 18."
          },
          {
           "name": "covariates_gdp_population",
           "threat": "T6",
           "tests": "Adds lgdp, lgdp_sq and lpop.",
           "fields_changed": {
            "covariates": "gdp_population"
           },
           "estimate": -0.366,
           "unit": "log points",
           "p_value_std": 0.05,
           "interval_std": [
            -0.5289,
            -0.1767
           ],
           "source_call": "step6_16",
           "alters_target": "Slightly. GDP may itself respond to the CPS (a bad control), and the regression no longer equals the simple difference in mean changes.",
           "changes_conclusion": "No. The estimate is larger, -0.3658 (-30.6%)."
          },
          {
           "name": "covariates_gdp_population_degree_days",
           "threat": "T6",
           "tests": "Adds GDP, population and heating and cooling degree days.",
           "fields_changed": {
            "covariates": "gdp_population_degree_days"
           },
           "estimate": -0.38,
           "unit": "log points",
           "p_value_std": 0.05,
           "interval_std": [
            -0.5428,
            -0.1982
           ],
           "source_call": "step6_09",
           "alters_target": "Slightly, as above.",
           "changes_conclusion": "No. -0.3798 (-31.6%)."
          },
          {
           "name": "weights_pre_period_emissions",
           "threat": "T6",
           "tests": "Weights units by pre-period emissions, so the large emitters (Germany, Italy, Poland, Spain) dominate the counterfactual.",
           "fields_changed": {
            "weights": "pre_period_emissions"
           },
           "estimate": -0.374,
           "unit": "log points",
           "p_value_std": 0.05,
           "interval_std": [
            -0.5769,
            -0.2186
           ],
           "source_call": "step6_10",
           "alters_target": "No for the UK ATT; only the counterfactual's averaging changes.",
           "changes_conclusion": "No. -0.3736 (-31.2%)."
          },
          {
           "name": "trends_fitted_on_pre_period",
           "threat": "T7",
           "tests": "Removes each unit's linear trend fitted on 2000-2012 and extrapolates it.",
           "fields_changed": {
            "trends": "fitted_on_pre_period"
           },
           "estimate": -0.32,
           "unit": "log points",
           "p_value_std": 0.05,
           "interval_std": [
            -0.5147,
            -0.1451
           ],
           "source_call": "step6_11",
           "alters_target": "No.",
           "changes_conclusion": "No. -0.3204 (-27.4%). Both raw and standardized ranks are 1 of 20."
          },
          {
           "name": "comparison_developed_non_EU",
           "threat": "T8",
           "tests": "Replaces the EU-19 with the 7 developed non-EU countries.",
           "fields_changed": {
            "comparison_group": [
             "Australia",
             "Canada",
             "Japan",
             "New Zealand",
             "Norway",
             "Switzerland",
             "United States"
            ]
           },
           "estimate": -0.568,
           "unit": "log points",
           "p_value_std": 0.125,
           "interval_std": [
            -0.9015,
            -0.1499
           ],
           "source_call": "step6_12",
           "alters_target": "Yes. The counterfactual is no ETS plus own policies, not ETS without CPS.",
           "changes_conclusion": "It inflates the estimate to -0.5683, which is expected given the UK pre-trend of -0.029 per year against this group (step6_12)."
          },
          {
           "name": "comparison_developed_non_EU_detrended",
           "threat": "T8",
           "tests": "The developed non-EU group with pre-period trends removed.",
           "fields_changed": {
            "comparison_group": "7 developed non-EU",
            "trends": "fitted_on_pre_period"
           },
           "estimate": -0.278,
           "unit": "log points",
           "p_value_std": 0.375,
           "interval_std": [
            -0.5667,
            0.1804
           ],
           "source_call": "step6_14",
           "alters_target": "Yes, as above.",
           "changes_conclusion": "The point estimate (-0.2784) is close to the main result, but with 8 units it is not significant (standardized rank 3 of 8, p = 0.375). This finding does not support significance."
          },
          {
           "name": "comparison_all_40",
           "threat": "T8",
           "tests": "All 40 candidate countries as comparisons.",
           "fields_changed": {
            "comparison_group": "all 40 candidates"
           },
           "estimate": -0.607,
           "unit": "log points",
           "p_value_std": 0.0244,
           "interval_std": [
            -1.1644,
            -0.0375
           ],
           "source_call": "step6_13",
           "alters_target": "Yes. Many comparisons are not ETS-covered and some adopted their own carbon pricing.",
           "changes_conclusion": "The sign holds, but the estimate (-0.6073) is inflated by the pre-trend of -0.027 per year. On the raw statistic the UK ranks 8 of 41 (p = 0.195); on the standardized statistic it ranks 1 of 41."
          }
         ]
        },
        "reason": ""
       },
       {
        "field": "sensitivity_to_parallel_trends",
        "value": {
         "json": {
          "source_call": "step5_01 (repeated in step6_07)",
          "baseline": "The tool's bound is measured from 2012, the last pre-period year. It is not measured from the pre-period mean used by the main estimate. From 2012 the average post coefficient is -0.3777 (step6_08 / step5_01 sensitivity).",
          "what_it_measures": "How large a post-2012 drift of the UK-EU gap, absent the policy, would be needed to flip the sign of the estimate. The drift is expressed as Mbar times the largest pre-period year-on-year change of the UK gap (0.1303). It is computed at the point estimates and does not include sampling uncertainty.",
          "breakdown_Mbar": 0.7247,
          "implied_drift": "0.7247 x 0.1303 = about 0.094 log points per year of drift relative to the 2012 baseline.",
          "linear_trend_to_explain_estimate": "0.0307 per year (main, pre-period-mean reference, step6_07). It would rank 2nd among the 20 units' pre-period slopes against a maximum comparison slope of 0.0326 (Bulgaria; step5_01). The UK's own pre-slope is 0.0013.",
          "variants": "Breakdown Mbar is 0.6465 with pre 2000-2010 (step6_03), 0.6218 without the interconnected neighbours (step6_05), 0.7425 detrended (step6_11), 1.412 with all covariates (step6_09) and 0.9899 weighted (step6_10).",
          "assessment": "A drift below about 0.72 times the largest observed pre-period annual change keeps the sign. A steady differential trend as steep as the steepest comparison unit's would be needed to explain the whole effect, which is unlikely for the UK given its flat pre-period slope. The bound does not address a discrete UK-only shock in 2015-2016, such as the LCPD closures (T1), which is exactly the kind of non-linear deviation the timing evidence points to."
         }
        },
        "reason": ""
       },
       {
        "field": "choice_of_checks",
        "value": "",
        "reason": "I ran the two falsification tests first (step6_01, step6_02), then one check per threat from step 2: T1 timing (step6_15 plus the step5_01 event study), T2 window and reference (step6_03, 04, 08), T3 neighbours (step6_05), T5 leave-one-out and dropping Bulgaria and Romania (step6_07, 06), T6 covariates and weights (step6_16, 09, 10), T7 detrending (step6_11), and T8 alternative groups, with and without detrending (step6_12, 13, 14). T4 cannot be run. I chose 2007 for the placebo so the pseudo-post years end before the March 2011 announcement. I chose transport as the uncovered outcome because the CPS reaches it through the fewest channels; industry contains autogeneration that the CPS taxes, and buildings could shift between electric and gas heating."
       },
       {
        "field": "summary",
        "value": "",
        "reason": "With the EU-19 comparison, every specification gives -0.27 to -0.38 log points, and the standardized statistic always ranks first. The raw statistic is weaker: p = 0.10-0.20 in most variants, and its intervals include 0. Both falsification tests pass. The main remaining problem is timing (T1): there is no effect in 2013-2014, and all of it arrives in 2015-2019, when the CPS rate doubled and the LCPD closures occurred together."
       }
      ],
      "evidence": [
       {
        "source": "",
        "result": "Placebo 2007: fitted baseline 2000-2006, fitted post 2007-2010, actual start 2013; beta 0.0039, p_std 0.95"
       },
       {
        "source": "",
        "result": "Transport: beta -0.0411, p 0.85, UK pre-slope -0.0155"
       },
       {
        "source": "",
        "result": "Pre 2000-2010: -0.3061, p_std 0.05, Mbar 0.6465"
       },
       {
        "source": "",
        "result": "Ref 2010: -0.2706, p_raw 0.20, p_std 0.05"
       },
       {
        "source": "",
        "result": "Without FR, NL, IE, BE: -0.2881, p_std 0.0625"
       },
       {
        "source": "",
        "result": "Without BG, RO: -0.3027, p_std 0.0556"
       },
       {
        "source": "",
        "result": "LOO range -0.3332 to -0.2933; Mbar 0.7247; linear trend 0.03071"
       },
       {
        "source": "",
        "result": "Ref 2012: -0.3777, p_raw and p_std 0.05"
       },
       {
        "source": "",
        "result": "GDP, population and degree days: -0.3798"
       },
       {
        "source": "",
        "result": "Weighted: -0.3736"
       },
       {
        "source": "",
        "result": "Detrended: -0.3204, p 0.05"
       },
       {
        "source": "",
        "result": "Developed non-EU: -0.5683, p_std 0.125, UK slope -0.029"
       },
       {
        "source": "",
        "result": "All 40: -0.6073, p_raw 0.195, p_std 0.0244"
       },
       {
        "source": "",
        "result": "Developed non-EU detrended: -0.2784, p_std 0.375"
       },
       {
        "source": "",
        "result": "Post 2013-2014: +0.0294, p_std 0.65"
       },
       {
        "source": "",
        "result": "GDP and population: -0.3658"
       },
       {
        "source": "step_5.json evidence",
        "result": "Mbar 0.7247 x largest pre change 0.1303; linear trend 0.0307, rank 2, max comparison slope 0.0326; event study 2015-2019 -0.191 to -0.548"
       }
      ],
      "open": [
       "T4 (EU ETS waterbed) cannot be tested: the tools have no allowance-price or EU-wide cap model. It biases the estimated reduction upward, by an unknown amount, and it affects all comparison units at once, so dropping units cannot reveal it.",
       "T1 is not resolved. The short-horizon check (step6_15) shows no effect in 2013-2014, and the effect coincides with the 2015 CPS rise and the LCPD closures. A country-level DiD cannot separate the two; that would need plant-level data or a coal-price/dispatch model. The ATT should be read as the CPS together with concurrent UK power-sector policies.",
       "No drift bound is printed for the pre-period-mean reference; the bound uses 2012 as its baseline.",
       "No alternative estimator (synthetic control, Conley-Taber) is available to cross-check."
      ]
     },
     "7": {
      "decisions": [
       {
        "field": "heterogeneity",
        "value": {
         "json": [
          {
           "id": "step7_01/summary/main",
           "source_call": "step7_01",
           "table": "summary",
           "file": "step7_01_summary.csv",
           "statistic": "DiD estimate",
           "estimate": -0.04399326738177696,
           "unit": "log points",
           "p": 0.95,
           "ci_low": -0.37135951160104,
           "ci_high": 0.2506363524155595,
           "p_std": 0.55,
           "ci_std_low": -0.23316542129110368,
           "ci_std_high": 0.16461029622142054,
           "ci_level": 0.95,
           "se_cluster": 0.033136962682840325
          },
          {
           "id": "step7_02/summary/main",
           "source_call": "step7_02",
           "table": "summary",
           "file": "step7_02_summary.csv",
           "statistic": "DiD estimate",
           "estimate": -0.5043803224939987,
           "unit": "log points",
           "p": 0.1,
           "ci_low": -1.1732115127612261,
           "ci_high": 0.09756774874650609,
           "p_std": 0.05,
           "ci_std_low": -0.6965980443366954,
           "ci_std_high": -0.293224310228145,
           "ci_level": 0.95,
           "se_cluster": 0.047648766460285534
          },
          {
           "id": "step5_01/event_study/2013",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.0672851456613972,
           "unit": "log points",
           "year": 2013,
           "period": "post",
           "placebo_min": -0.2380184876355418,
           "placebo_max": 0.20856545301359253,
           "rank_abs": 14.0
          },
          {
           "id": "step5_01/event_study/2014",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": -0.008501241628397077,
           "unit": "log points",
           "year": 2014,
           "period": "post",
           "placebo_min": -0.27233743181467274,
           "placebo_max": 0.2743499550050505,
           "rank_abs": 18.0
          },
          {
           "id": "step5_01/event_study/2015",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": -0.1907637061783314,
           "unit": "log points",
           "year": 2015,
           "period": "post",
           "placebo_min": -0.5377285315907616,
           "placebo_max": 0.33796959718589686,
           "rank_abs": 7.0
          },
          {
           "id": "step5_01/event_study/2016",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": -0.3953024659487836,
           "unit": "log points",
           "year": 2016,
           "period": "post",
           "placebo_min": -0.3927870914725786,
           "placebo_max": 0.3397534610186849,
           "rank_abs": 1.0
          },
          {
           "id": "step5_01/event_study/2017",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": -0.5291560490114607,
           "unit": "log points",
           "year": 2017,
           "period": "post",
           "placebo_min": -0.6435380729449185,
           "placebo_max": 0.37280191211833946,
           "rank_abs": 2.0
          },
          {
           "id": "step5_01/event_study/2018",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": -0.5480483498733293,
           "unit": "log points",
           "year": 2018,
           "period": "post",
           "placebo_min": -0.5678953363625534,
           "placebo_max": 0.27441370378157126,
           "rank_abs": 2.0
          },
          {
           "id": "step5_01/event_study/2019",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": -0.5450144251424243,
           "unit": "log points",
           "year": 2019,
           "period": "post",
           "placebo_min": -0.824112362865431,
           "placebo_max": 0.3191601824757186,
           "rank_abs": 2.0
          }
         ]
        },
        "reason": "Comparison: how the effect changes over time after adoption. I split the post-period into two CPS phases. 2013-2015 is the phase when the rate was rising (about GBP 4.9 to 18/t). 2016-2019 is the phase when it was frozen at GBP 18/t, after the main LCPD coal closures. Both windows use the main design: UK against the EU-19, analysis_sample, log_electricity_heat_co2, pre-period 2000-2012, reference = pre-period mean, no covariates, weights or trends, placebo_treated_in_pool, with the other post years excluded. So each window is a proper window ATT with its own placebo test. The existing step-5 event-study rows use the same specification, and I cite them for the yearly path. Each of those rows is a coefficient for one year, with that year's rank among the 20 units' placebo coefficients. None is a test of the effect in that year, and step 5's p = 0.05 is for the 2013-2019 average only.\n\nResults:\n(1) 2013-2015 (step7_01): -0.044 log points (-4.3%). Standardized p = 0.55 (rank 11/20), raw p = 0.95. Standardized set at level 0.95: [-0.233, 0.165]. There is no detectable effect in the rising-rate phase.\n(2) 2016-2019 (step7_02): -0.504 log points (-39.6%). Standardized p = 0.05 (rank 1/20, the smallest p possible). Standardized set: [-0.697, -0.293]. The raw statistic gives p = 0.10 (rank 2), and its set [-1.173, 0.098] includes 0.\n(3) Yearly coefficients (step5_01): 2013 +0.067 (rank 14), 2014 -0.009 (rank 18), 2015 -0.191 (rank 7), 2016 -0.395 (rank 1, just beyond the placebo minimum), 2017 -0.529, 2018 -0.548, 2019 -0.545 (each rank 2). The gap opens in 2015, deepens in 2016-2017 and then stays at about -0.53 to -0.55.\n\nWhat the data support: there was no measurable reduction in 2013-2014 (also found in step6_15, +0.029, p = 0.65). The whole average effect of -0.307 comes from 2015-2019, and the 2016-2019 window is the only part that stands out on the standardized test. The two standardized sets do not overlap, which strongly suggests the effect differs between the phases. But this is not a formal test of the difference: no test of the difference between the windows is available, and the two windows share the same pre-period and comparison units. The yearly pattern within 2017-2019 looks flat, but no test of differences between years is available.\n\nWhat remains uncertain: why the effect is timed this way. The phase split cannot tell apart three explanations: (a) the CPS rate reaching GBP 18/t in April 2015, (b) the LCPD opt-out coal closures of 2015-2016 together with the Renewables Obligation and CfD, and (c) a lagged response to the CPS through closure decisions. In the data the rate path and the closures move together (T1). Comparing groups (across units) is not possible, because there is one treated unit and the outcome has no sub-national or plant-level breakdown."
       }
      ],
      "evidence": [
       {
        "source": "",
        "result": "post 2013-2015, excluded 2016-2021: beta -0.0440, p_std 0.55 (rank 11/20), p_raw 0.95, std set [-0.2332, 0.1646], raw set [-0.3714, 0.2506]"
       },
       {
        "source": "",
        "result": "post 2016-2019, excluded 2013-2015 and 2020-2021: beta -0.5044 (-39.6%), p_std 0.05 (rank 1/20), p_raw 0.10 (rank 2), std set [-0.6966, -0.2932], raw set [-1.1732, 0.0976]; Mbar 0.80; linear trend needed 0.0439/yr"
       },
       {
        "source": "step_5.json event_study",
        "result": "2013..2019 coefficients +0.067, -0.009, -0.191, -0.395, -0.529, -0.548, -0.545; rank_abs 14, 18, 7, 1, 2, 2, 2"
       },
       {
        "source": "step_6.json short_post_2013_2014 (step6_15)",
        "result": "+0.029, p_std 0.65"
       },
       {
        "source": "",
        "result": ""
       }
      ],
      "open": [
       "There is no formal test of whether the 2013-2015 and 2016-2019 window effects differ. The windows share a pre-period, so I cannot test the difference by combining the two sets. The tools would need a test of the window difference.",
       "The timing cannot be attributed to the CPS rate (GBP 18/t from 2015) rather than to the LCPD coal closures, the RO or CfD (T1). Separating them would need plant-level or dispatch data. This limits any reading of the dose-response.",
       "Yearly coefficients come with placebo ranks but no p-values or intervals of their own, so I cannot say with certainty that the effect differs between single years (e.g. 2017 vs 2019).",
       "Comparing groups is not feasible: there is one treated unit and no sub-national breakdown of the outcome.",
       "2013 is only about 9/12 treated. That matters little here, because 2013-2014 show no effect either way."
      ]
     },
     "8": {
      "decisions": [
       {
        "field": "interpretation",
        "value": "Identification is unresolved. The UK-EU comparison cannot separate the CPS from other UK power-sector policies in force at the same time: the Large Combustion Plant Directive (LCPD) coal closures, the Renewables Obligation and Contracts for Difference. The gap appears only from 2015 (2013-2014: +0.029, p=0.65), when the CPS rate rose and the closures peaked. Against 19 EU countries, UK electricity-and-heat CO2 averaged 0.307 log points (-26.4%) below its counterfactual over 2013-2019. Standardized permutation p=0.05 (UK ranks 1 of 20), 95% interval [-0.486, -0.114]. The unscaled statistic's interval includes zero. The date and transport placebos show no effect, and EU-comparison variants give -0.27 to -0.38. Answer: UK power emissions fell markedly relative to the EU after the CPS. The analysis supports a reduction from the CPS together with the other UK policies, not the CPS's own size, which is probably smaller.",
        "reason": "The comparison rests on three assumptions: parallel trends in log power-sector CO2 between the UK and the unweighted EU-19 under the common EU ETS, no anticipation before 2013, and no spillovers to the comparison countries. The outcome is the log of EDGAR CO2 from electricity and heat in kt. The pre-period fit is close (coefficients -0.060 to +0.071, all inside the placebo range, step5_01). The date placebo and the transport check keep their targets distinct (a pseudo-period and an untaxed sector) and do not contradict the assumptions. Neither can rule out a UK-only power-sector shock. The timing split (step7_01: -0.044, interval [-0.233, 0.165]; step7_02: -0.504, interval [-0.697, -0.293]) answers a question about sub-periods and is reported beside the main result. It shows that the effect arrives together with the LCPD opt-out closures, the Renewables Obligation and CfD, which the design cannot separate from the CPS. Those policies cut UK coal generation independently. Interconnector spillovers and the ETS waterbed raise comparison-country emissions. All of these push the estimate toward a larger reduction, so the CPS-only effect is probably smaller in magnitude than -0.307. No bound for it is computed in this run. The drift bound (Mbar 0.72, measured from 2012) covers smooth trends, not a discrete shock in 2015-2016. The comparisons with the developed non-EU group and with all 40 countries (step6_12, step6_13) change the counterfactual and carry pre-trends, so they are not evidence on the ATT. Separating the CPS from the other policies would need plant-level dispatch data, a fuel-switching model, or a synthetic-control cross-check."
       },
       {
        "field": "identification_after_checks",
        "value": "unresolved",
        "reason": "Same as step 2 (unresolved). The checks support parallel trends against the EU-19: no pseudo-effect at the 2007 placebo date (step6_01), none in transport (step6_02), and stability under leave-one-out (step6_07), detrending (step6_11) and dropping the 2011-2012 announcement years (step6_03). The threat behind step 2's judgement, other UK-only power policies (T1), is still open. The timing evidence (short_post_2013_2014 / step6_15; step7_01 vs step7_02; step5_01 event study) shows no effect in 2013-2014 and the whole effect from 2015 on, when the LCPD closures coincide with the CPS rate rise. This keeps the design from attributing the gap to the CPS alone. The interconnector spillovers (T3) and the EU ETS waterbed (T4) also remain."
       },
       {
        "field": "published_estimates_cited",
        "value": "none",
        "reason": ""
       }
      ],
      "evidence": [
       {
        "source": "step_5.json step5_01/summary/main",
        "result": "beta -0.3071 log points (-26.4%); standardized p 0.05, rank 1/20; standardized 95% set [-0.4862, -0.1137]; raw p 0.10, raw set [-0.8296, 0.1632]"
       },
       {
        "source": "step_5.json event_study 2013-2019 (step5_01)",
        "result": "+0.067, -0.009, -0.191, -0.395, -0.529, -0.548, -0.545"
       },
       {
        "source": "step_6.json step6_15",
        "result": "post 2013-2014: +0.029, p_std 0.65"
       },
       {
        "source": "step_6.json step6_01, step6_02",
        "result": "placebo 2007 +0.004 p 0.95; transport -0.041 p 0.85"
       },
       {
        "source": "step_6.json EU-19 variants (step6_03,04,05,06,07,08,09,10,11,16)",
        "result": "estimates -0.27 to -0.38; without interconnected neighbours -0.288"
       },
       {
        "source": "step_7.json step7_01, step7_02",
        "result": "2013-2015 -0.044 [-0.233, 0.165]; 2016-2019 -0.504 [-0.697, -0.293]"
       },
       {
        "source": "step_6.json sensitivity_to_parallel_trends",
        "result": "Mbar 0.7247 from 2012 baseline; linear trend 0.0307/yr needed"
       }
      ],
      "open": [
       "T1: the CPS cannot be separated from the LCPD closures, the Renewables Obligation and CfD with country-level data. The estimate is the CPS combined with these policies.",
       "T4: the EU ETS waterbed cannot be tested, and its upward bias in the estimated reduction is unquantified.",
       "Significance depends on the statistic. The unscaled-statistic interval includes zero, and with 20 units p=0.05 is the smallest attainable value.",
       "No drift bound is available for the pre-period-mean reference, and no alternative estimator (synthetic control, Conley-Taber) is available for a cross-check."
      ]
     }
    },
    "event": {
     "x_label": "Year",
     "start": 2013,
     "band": true,
     "note": "the last pre-period year, 2012, is omitted in the regression; the coefficients are re-centred on the pre-period mean, the reference period of step 3",
     "points": [
      {
       "x": 2000,
       "y": -0.0035763424571811225,
       "low": -0.22462937104272412,
       "high": 0.19486919255833546
      },
      {
       "x": 2001,
       "y": 0.003714659039443971,
       "low": -0.1926760401583398,
       "high": 0.1716281354338094
      },
      {
       "x": 2002,
       "y": -0.03706561429052303,
       "low": -0.16928672563515007,
       "high": 0.17449684074344818
      },
      {
       "x": 2003,
       "y": -0.031319041242860626,
       "low": -0.11365802080309201,
       "high": 0.23781163194025162
      },
      {
       "x": 2004,
       "y": -0.010996878839450996,
       "low": -0.11277607590373889,
       "high": 0.15108472588433103
      },
      {
       "x": 2005,
       "y": 0.019753698301128456,
       "low": -0.2522829217406069,
       "high": 0.1866613941994033
      },
      {
       "x": 2006,
       "y": 0.042610554593432076,
       "low": -0.12166182489549687,
       "high": 0.1807562712508024
      },
      {
       "x": 2007,
       "y": 0.03688095141516999,
       "low": -0.16643800877869208,
       "high": 0.1505534955158171
      },
      {
       "x": 2008,
       "y": 0.037638512466780585,
       "low": -0.10843221325021912,
       "high": 0.09652302220064762
      },
      {
       "x": 2009,
       "y": -0.032125181215943294,
       "low": -0.11787542542136964,
       "high": 0.09767396871245063
      },
      {
       "x": 2010,
       "y": -0.03643862960407558,
       "low": -0.2830123527055407,
       "high": 0.260392194835817
      },
      {
       "x": 2011,
       "y": -0.059680205402485254,
       "low": -0.1749792800654837,
       "high": 0.2975562158052029
      },
      {
       "x": 2012,
       "y": 0.07060351723656491,
       "low": -0.34773163516241423,
       "high": 0.18352499905554404
      },
      {
       "x": 2013,
       "y": 0.0672851456613972,
       "low": -0.2380184876355418,
       "high": 0.20856545301359253
      },
      {
       "x": 2014,
       "y": -0.008501241628397077,
       "low": -0.27233743181467274,
       "high": 0.2743499550050505
      },
      {
       "x": 2015,
       "y": -0.1907637061783314,
       "low": -0.5377285315907616,
       "high": 0.33796959718589686
      },
      {
       "x": 2016,
       "y": -0.3953024659487836,
       "low": -0.3927870914725786,
       "high": 0.3397534610186849
      },
      {
       "x": 2017,
       "y": -0.5291560490114607,
       "low": -0.6435380729449185,
       "high": 0.37280191211833946
      },
      {
       "x": 2018,
       "y": -0.5480483498733293,
       "low": -0.5678953363625534,
       "high": 0.27441370378157126
      },
      {
       "x": 2019,
       "y": -0.5450144251424243,
       "low": -0.824112362865431,
       "high": 0.3191601824757186
      },
      {
       "x": 2020,
       "y": -0.4643881489061492,
       "low": -0.8167507702310988,
       "high": 0.36905694142718604
      },
      {
       "x": 2021,
       "y": -0.48159968173792866,
       "low": -0.7083150893548953,
       "high": 0.3916200959276499
      }
     ]
    },
    "files": [
     {
      "name": "analysis.R",
      "href": "files/runs/uk_cps/analysis.R",
      "what": "The analysis as R code: the design and the equation of every estimate of the run"
     },
     {
      "name": "decision_record.md",
      "href": "files/runs/uk_cps/decision_record.md",
      "what": "The decisions of the eight agents with their reasons"
     },
     {
      "name": "submission.json",
      "href": "files/runs/uk_cps/submission.json",
      "what": "The design and the result the system submitted"
     },
     {
      "name": "main_summary.csv",
      "href": "files/runs/uk_cps/main_summary.csv",
      "what": "The main estimate, p-value and interval"
     },
     {
      "name": "main_event_study.csv",
      "href": "files/runs/uk_cps/main_event_study.csv",
      "what": "The estimate year by year"
     },
     {
      "name": "main_sample.csv",
      "href": "files/runs/uk_cps/main_sample.csv",
      "what": "The countries and years in the estimate"
     },
     {
      "name": "main_placebo_units.csv",
      "href": "files/runs/uk_cps/main_placebo_units.csv",
      "what": "The placebo estimates, one per comparison country"
     },
     {
      "name": "main_sensitivity.csv",
      "href": "files/runs/uk_cps/main_sensitivity.csv",
      "what": "The sensitivity to a drift in the untreated trend"
     }
    ],
    "countries": {
     "treated": [
      "United Kingdom"
     ],
     "comparison": [
      "Austria",
      "Belgium",
      "Bulgaria",
      "Czech Republic",
      "Denmark",
      "Finland",
      "France",
      "Germany",
      "Greece",
      "Hungary",
      "Ireland",
      "Italy",
      "Netherlands",
      "Poland",
      "Portugal",
      "Romania",
      "Slovak Republic",
      "Spain",
      "Sweden"
     ]
    },
    "descriptives": {
     "outcome": "CO2 emissions from electricity and heat",
     "years": [
      2000,
      2001,
      2002,
      2003,
      2004,
      2005,
      2006,
      2007,
      2008,
      2009,
      2010,
      2011,
      2012,
      2013,
      2014,
      2015,
      2016,
      2017,
      2018,
      2019
     ],
     "pre": [
      2000,
      2012
     ],
     "post": [
      2013,
      2019
     ],
     "left_out": [],
     "treated": {
      "countries": 1,
      "by_year": [
       12.148545043102622,
       12.193326438533882,
       12.163604495891825,
       12.222272368841884,
       12.215981837339124,
       12.224633737302725,
       12.264521339048391,
       12.247634265803853,
       12.196333416833378,
       12.061389264845742,
       12.085597147143178,
       12.029156455650543,
       12.1140963341356,
       12.03328164857509,
       11.881684292819259,
       11.719015352329365,
       11.504197461076593,
       11.38091494150054,
       11.299010245898728,
       11.185841434075098
      ],
      "before": 12.166699395728672,
      "after": 11.571992196610667
     },
     "comparison": {
      "countries": 19,
      "by_year": [
       10.529208550317355,
       10.566698944251991,
       10.5777572749399,
       10.630678574842296,
       10.604065880936128,
       10.581967203759149,
       10.598997949212512,
       10.587840479146235,
       10.53578206912415,
       10.470601610819237,
       10.499122941504805,
       10.465923825810581,
       10.42057998165659,
       10.343083667671245,
       10.267272699205208,
       10.286866223265248,
       10.276587091782929,
       10.287158155269553,
       10.224145760529609,
       10.107943023975073
      ],
      "before": 10.543786560486227,
      "after": 10.25615094595698
     }
    },
    "robustness": [
     {
      "name": "Placebo date: policy start moved to 2007",
      "recorded": "date_placebo_2007",
      "falsification": true,
      "estimate": 0.004,
      "unit": "log points",
      "interval": [
       -0.1308,
       0.1495
      ],
      "range": null,
      "standard_error": null,
      "p_value": 0.95,
      "note": "No. The pseudo-effect is +0.0039 log points (+0.4%), ranked 19 of 20, p = 0.95. Before the policy there is no spurious 'effect' of the kind the design could produce."
     },
     {
      "name": "Outcome the policy does not cover: transport emissions",
      "recorded": "uncovered_outcome_transport",
      "falsification": true,
      "estimate": -0.041,
      "unit": "log points",
      "interval": [
       -0.2887,
       0.1641
      ],
      "range": null,
      "standard_error": null,
      "p_value": 0.85,
      "note": "No. The estimate is -0.0411 (-4.0%), rank 17 of 20, p = 0.85, so transport shows no effect comparable to the -0.307 in power. The UK transport pre-period slope relative to the EU is -0.0155 per year (step6_02), which by itself accounts for a small negative value."
     },
     {
      "name": "Post-policy years 2013-2014 only",
      "recorded": "short_post_2013_2014",
      "falsification": false,
      "estimate": 0.029,
      "unit": "log points",
      "interval": [
       -0.1674,
       0.2464
      ],
      "range": null,
      "standard_error": null,
      "p_value": 0.65,
      "note": "Partly. In 2013-2014, while the CPS was in force (rate rising to about GBP 9.55/t, before the GBP 18/t of 2015), there is no measurable effect: +0.029, p = 0.65. The whole reduction appears from 2015 on (step5_01 event study: 2015 -0.191, 2016 -0.395, 2017-2019 about -0.53 to -0.55). That is when the CPS doubled and the LCPD closures occurred, so the timing cannot attribute the effect to the CPS alone."
     },
     {
      "name": "Pre-policy years 2000-2010, without the announcement years 2011-2012",
      "recorded": "pre_period_2000_2010_excl_2011_2012",
      "falsification": false,
      "estimate": -0.306,
      "unit": "log points",
      "interval": [
       -0.5421,
       -0.0332
      ],
      "range": null,
      "standard_error": null,
      "p_value": 0.05,
      "note": "No. -0.3061 against -0.3071 in the main estimate; standardized rank 1 of 20."
     },
     {
      "name": "Reference year 2010 instead of the pre-policy mean",
      "recorded": "reference_2010",
      "falsification": false,
      "estimate": -0.271,
      "unit": "log points",
      "interval": [
       -0.4195,
       -0.1071
      ],
      "range": null,
      "standard_error": null,
      "p_value": 0.05,
      "note": "No. The estimate is -0.2706 (-23.7%). The raw-statistic p rises to 0.20 (rank 4), while the standardized statistic still ranks 1 of 20."
     },
     {
      "name": "Reference year 2012 instead of the pre-policy mean",
      "recorded": "reference_2012",
      "falsification": false,
      "estimate": -0.378,
      "unit": "log points",
      "interval": [
       -0.5313,
       -0.2206
      ],
      "range": null,
      "standard_error": null,
      "p_value": 0.05,
      "note": "No change in sign or significance. The magnitude grows to -0.3777 (-31.5%) because the 2012 spike inflates the baseline, as step 3 expected. Across reference choices the estimate runs from -0.27 to -0.38."
     },
     {
      "name": "Without the interconnected neighbours (France, Netherlands, Ireland, Belgium)",
      "recorded": "drop_interconnected_FR_NL_IE_BE",
      "falsification": false,
      "estimate": -0.288,
      "unit": "log points",
      "interval": [
       -0.4748,
       -0.0786
      ],
      "range": null,
      "standard_error": null,
      "p_value": 0.0625,
      "note": "No. -0.2881 (-25.0%), standardized rank 1 of 16 (minimum p 0.0625). The estimate shrinks by about 0.02, consistent with a small upward bias from spillovers."
     },
     {
      "name": "Each comparison country left out in turn",
      "recorded": "leave_one_out",
      "falsification": false,
      "estimate": null,
      "unit": "log points",
      "interval": null,
      "range": [
       -0.3332,
       -0.2933
      ],
      "standard_error": null,
      "p_value": null,
      "note": "No. No single comparison country drives the result."
     },
     {
      "name": "Without Bulgaria and Romania",
      "recorded": "drop_Bulgaria_Romania",
      "falsification": false,
      "estimate": -0.303,
      "unit": "log points",
      "interval": [
       -0.4798,
       -0.1106
      ],
      "range": null,
      "standard_error": null,
      "p_value": 0.0556,
      "note": "No. -0.3027, standardized rank 1 of 18."
     },
     {
      "name": "With GDP and population as covariates",
      "recorded": "covariates_gdp_population",
      "falsification": false,
      "estimate": -0.366,
      "unit": "log points",
      "interval": [
       -0.5289,
       -0.1767
      ],
      "range": null,
      "standard_error": null,
      "p_value": 0.05,
      "note": "No. The estimate is larger, -0.3658 (-30.6%)."
     },
     {
      "name": "With GDP, population and degree days as covariates",
      "recorded": "covariates_gdp_population_degree_days",
      "falsification": false,
      "estimate": -0.38,
      "unit": "log points",
      "interval": [
       -0.5428,
       -0.1982
      ],
      "range": null,
      "standard_error": null,
      "p_value": 0.05,
      "note": "No. -0.3798 (-31.6%)."
     },
     {
      "name": "Countries weighted by pre-policy emissions",
      "recorded": "weights_pre_period_emissions",
      "falsification": false,
      "estimate": -0.374,
      "unit": "log points",
      "interval": [
       -0.5769,
       -0.2186
      ],
      "range": null,
      "standard_error": null,
      "p_value": 0.05,
      "note": "No. -0.3736 (-31.2%)."
     },
     {
      "name": "Country trends fitted on the pre-policy years removed",
      "recorded": "trends_fitted_on_pre_period",
      "falsification": false,
      "estimate": -0.32,
      "unit": "log points",
      "interval": [
       -0.5147,
       -0.1451
      ],
      "range": null,
      "standard_error": null,
      "p_value": 0.05,
      "note": "No. -0.3204 (-27.4%). Both raw and standardized ranks are 1 of 20."
     },
     {
      "name": "Comparison group: developed countries outside the EU",
      "recorded": "comparison_developed_non_EU",
      "falsification": false,
      "estimate": -0.568,
      "unit": "log points",
      "interval": [
       -0.9015,
       -0.1499
      ],
      "range": null,
      "standard_error": null,
      "p_value": 0.125,
      "note": "It inflates the estimate to -0.5683, which is expected given the UK pre-trend of -0.029 per year against this group (step6_12)."
     },
     {
      "name": "Developed countries outside the EU, pre-policy trends removed",
      "recorded": "comparison_developed_non_EU_detrended",
      "falsification": false,
      "estimate": -0.278,
      "unit": "log points",
      "interval": [
       -0.5667,
       0.1804
      ],
      "range": null,
      "standard_error": null,
      "p_value": 0.375,
      "note": "The point estimate (-0.2784) is close to the main result, but with 8 units it is not significant (standardized rank 3 of 8, p = 0.375). This finding does not support significance."
     },
     {
      "name": "Comparison group: all 40 candidate countries",
      "recorded": "comparison_all_40",
      "falsification": false,
      "estimate": -0.607,
      "unit": "log points",
      "interval": [
       -1.1644,
       -0.0375
      ],
      "range": null,
      "standard_error": null,
      "p_value": 0.0244,
      "note": "The sign holds, but the estimate (-0.6073) is inflated by the pre-trend of -0.027 per year. On the raw statistic the UK ranks 8 of 41 (p = 0.195); on the standardized statistic it ranks 1 of 41."
     }
    ]
   }
  },
  {
   "id": "de_nuclear_2011",
   "name": "Germany's nuclear phase-out, 2011",
   "kind": "Benchmark case",
   "route": "single",
   "title": "Germany's nuclear phase-out of 2011 and CO2 emissions per capita",
   "question": "Did the nuclear phase-out raise Germany's CO2 emissions per capita, and by how much?",
   "policy": "The nuclear phase-out decided in June 2011, after the Fukushima accident of March 2011: eight reactors were closed at once and the remaining nine were to close by 2022. The first year with the policy is 2011.",
   "reference": {
    "estimate": 0.10950076863466156,
    "low": 0.07970486957409623,
    "high": 0.13145528692448732,
    "source": {
     "short": "Loiacono et al. (2025)",
     "doi": "https://doi.org/10.1371/journal.pone.0336218",
     "text": "Loiacono, L., Rizzo, L. and Secomandi, R. (2025). Nuclear phase-out: Can we catch up on CO2 emissions? PLOS ONE 20(11), e0336218."
    }
   },
   "runs": [
    {
     "system": "Single-call LLM",
     "estimate": 0.1271
    },
    {
     "system": "Single-call LLM",
     "estimate": 0.156
    },
    {
     "system": "Single-call LLM",
     "estimate": 0.127
    },
    {
     "system": "Single-call LLM",
     "estimate": 0.119
    },
    {
     "system": "Single-call LLM",
     "estimate": 0.119
    },
    {
     "system": "Simple ReAct agent",
     "estimate": 0.0984
    },
    {
     "system": "Simple ReAct agent",
     "estimate": 0.0984
    },
    {
     "system": "Simple ReAct agent",
     "estimate": 0.099
    },
    {
     "system": "Simple ReAct agent",
     "estimate": 0.099
    },
    {
     "system": "Simple ReAct agent",
     "estimate": 0.0984
    },
    {
     "system": "Customized LLM",
     "estimate": 0.1191
    },
    {
     "system": "Customized LLM",
     "estimate": 0.1326
    },
    {
     "system": "Customized LLM",
     "estimate": 0.1176
    },
    {
     "system": "Customized LLM",
     "estimate": 0.1247
    },
    {
     "system": "Customized LLM",
     "estimate": 0.1247
    },
    {
     "system": "Multi-agent system",
     "estimate": 0.1188
    },
    {
     "system": "Multi-agent system",
     "estimate": 0.124
    },
    {
     "system": "Multi-agent system",
     "estimate": 0.1247
    },
    {
     "system": "Multi-agent system",
     "estimate": 0.1247
    },
    {
     "system": "Multi-agent system",
     "estimate": 0.1074
    }
   ],
   "counts": [
    {
     "system": "Single-call LLM",
     "attempts": 5,
     "comparable": 5,
     "within_005": 5,
     "within_020": 5,
     "in_range": 4
    },
    {
     "system": "Simple ReAct agent",
     "attempts": 5,
     "comparable": 5,
     "within_005": 5,
     "within_020": 5,
     "in_range": 5
    },
    {
     "system": "Customized LLM",
     "attempts": 5,
     "comparable": 5,
     "within_005": 5,
     "within_020": 5,
     "in_range": 4
    },
    {
     "system": "Multi-agent system",
     "attempts": 5,
     "comparable": 5,
     "within_005": 5,
     "within_020": 5,
     "in_range": 5
    }
   ],
   "demo": {
    "run": "stage1_multiagent_de_nuclear_2011_2_2026-12-05T00-49-46",
    "number": 2,
    "date": "2026-12-05",
    "stats": {
     "estimate": 0.124,
     "percent": 13.2,
     "p_value": 0.0435,
     "interval": [
      0.0014,
      0.2392
     ],
     "level": 95.7,
     "method": "Placebo test over the countries",
     "standard_error": null
    },
    "identification": "unresolved",
    "identification_reason": "Same as step 2 (unresolved). The checks narrowed some threats but resolved none of the central ones. Supporting checks: date_placebo_2006 (step6_01, 0.0011, p 1.0) finds no false effect before 2011. Leave-one-out (step6_14, 0.111-0.134) shows no single control drives the estimate. The trend checks (step6_11, step6_12) rule out a linear differential drift. Still open: (1) the EEG and other German energy policies coincide with the phase-out, and no check can separate them. (2) The ETS and power-trade spillovers can only be bounded indirectly. The non-EU-only group (step6_07, 0.075) gives a smaller estimate, which would fit EU comparison emissions being pushed down. (3) The population revision cannot be corrected with the menu. (4) The relative-magnitudes breakdown is Mbar 0.815 (step5_01), below 1, so the sign is fragile to non-linear drift of the size seen in 2007-2010.",
    "returned": false,
    "answer": "Identification remains unresolved. The design cannot separate the phase-out from three things: Germany's concurrent EEG renewable build-out, possible ETS and power-trade spillovers to EU comparison units, and the 2011 census revision of population, which adds about +0.019 log points. If parallel trends hold, the main estimate is 0.124 log points (13.2%) higher four-sector CO2 per capita over 2011-2019. The placebo-inversion interval is 0.001 to 0.239 at the 95.65% level, and p = 0.0435, the smallest value this test can give. A placebo start date of 2006 shows no false effect. Three variants give smaller or less precise estimates that stay positive: no weather covariate, a 2010 reference and non-EU controls only. The evidence points to a rise, but it is fragile, and its size is not established: a drift smaller than one pre-period year-on-year change would remove the sign.",
    "design": [
     {
      "label": "Treated",
      "value": "Germany"
     },
     {
      "label": "Comparison group",
      "value": "22 countries: Australia, Austria, Bulgaria, Canada, Czech Republic, Denmark, Finland, France, Greece, Hungary, Ireland, Italy, Netherlands, New Zealand, Norway, Poland, Portugal, Romania, Slovak Republic, Spain, Sweden, United States"
     },
     {
      "label": "Outcome",
      "recorded": "log_co2_per_capita_four_sectors",
      "value": "CO2 emissions of the four sectors per person, in logs"
     },
     {
      "label": "Sample",
      "recorded": "analysis_sample",
      "value": "The 41 countries of the analysis sample"
     },
     {
      "label": "Pre-policy years",
      "value": "2000–2010"
     },
     {
      "label": "Post-policy years",
      "value": "2011–2021"
     },
     {
      "label": "Years left out",
      "value": "2020, 2021"
     },
     {
      "label": "Covariates",
      "recorded": "hdd, cdd",
      "value": "heating degree days, cooling degree days"
     },
     {
      "label": "Estimator",
      "recorded": "two-way fixed effects, OLS (fixest::feols), fixed R code called as a tool",
      "value": "Two-way fixed effects regression"
     },
     {
      "label": "Model",
      "recorded": "log_co2_per_capita_four_sectors ~ D + hdd + cdd | unit effects + year effects; D = 1[unit = Germany] x 1[year in post-period]",
      "value": "The outcome on an indicator for Germany in the post-policy years, heating degree days, cooling degree days, country effects and year effects."
     },
     {
      "label": "Inference",
      "recorded": {
       "json": {
        "method": "placebo_treated_in_pool; statistic: standardized; statistic_description: For each unit in the 23-unit pool (Germany plus the 22 comparison units from step 2), the statistic is the TWFE DiD coefficient tau_j. It comes from the step 3 specification: log_co2_per_capita_four_sectors, unit and year fixed effects, the degree_days covariate, pre_period_mean reference, pre-period 2000-2010, post-period 2011-2019, 2020-2021 excluded, no weights, no trends. The coefficient is divided by unit j's pre-treatment root mean squared prediction error, which is the root mean square of j's pre-period (2000-2010) gaps against its comparison group around the pre-period mean. The main statistic is |tau_j / RMSPE_pre,j|. The unscaled coefficient tau_j, with its own p-value and interval, is reported by step 5 as supporting evidence.; procedure: Placebo assignments: each of the 22 comparison units (Australia, Austria, Bulgaria, Canada, Czech Republic, Denmark, Finland, France, Greece, Hungary, Ireland, Italy, Netherlands, New Zealand, Norway, Poland, Portugal, Romania, Slovak Republic, Spain, Sweden, United States) takes the treated role in turn, with fictitious treatment from 2011. Its comparison group is the other 21 comparison units plus Germany, because the treated unit stays in the pool. Every comparison keeps the same sample years, outcome, covariate, reference period, exclusions, unweighted equal averaging and adoption year 2011. Only the identity of the 'treated' unit changes. p-value: the rank of Germany's standardized statistic among all 23 statistics (Germany's own included), p = #{j : |s_j| >= |s_DEU|} / 23. The smallest attainable p is 1/23, about 0.043, so p-values are coarse. Interval: test inversion. For each hypothesised effect tau0, the tool subtracts tau0 from Germany's post-2011 outcome and re-runs the whole placebo exercise, with Germany's adjusted series also serving in the placebo units' comparison groups. The interval is the set of tau0 values that are not rejected at the 5% level. That set is nonempty and bounded only if Germany's adjusted statistic can rank first among 23, so the 95% interval sits right at the resolution limit of the test.",
        "p_value": 0.0435,
        "interval": [
         0.0014,
         0.2392
        ]
       }
      },
      "value": "Placebo test over the countries: the estimate is computed for each country of the pool as if it were the treated one, and the treated country's standardized estimate is ranked among them."
     }
    ],
    "steps": {
     "1": {
      "decisions": [
       {
        "field": "treated_unit",
        "value": "Germany",
        "reason": "The case concerns Germany, which appears in the panel as 'Germany'."
       },
       {
        "field": "sample",
        "value": "analysis_sample",
        "reason": "analysis_sample uses the authors' 41-country sample (mean log total CO2 >= 10). Germany is in it, and the smallest emitters, whose series are noisy, are left out. all_units would add only nine small countries (e.g. Estonia, Latvia, Iceland, Malta, Luxembourg, Costa Rica, Croatia)."
       },
       {
        "field": "outcome",
        "value": "log_co2_per_capita_four_sectors",
        "reason": "The case asks for emissions per capita from all four sectors. The log version gives the effect as a proportional change, so 'by how much' can be read as a percent, and countries of very different sizes can be compared. The level version co2_per_capita_four_sectors is a natural robustness check for step 6."
       },
       {
        "field": "pre_period",
        "value": "2000, 2010",
        "reason": "2000-2010 is every year before adoption in the panel, 11 years. That is enough to test pre-trends, and it covers the 2005/2008 ETS start and the 2009 recession, which are common to the EU comparison units."
       },
       {
        "field": "post_period",
        "value": "2011, 2021",
        "reason": "2011 (adoption, event year 0) to 2021 (the end of the panel). The years kept after exclusions are 2011-2019."
       },
       {
        "field": "excluded_years",
        "value": "2020, 2021",
        "reason": "2020 and 2021 are dropped because the COVID-19 shock and its rebound hit sectors such as transport and industry very differently across countries. That shock is not common to all units and has nothing to do with the phase-out."
       },
       {
        "field": "partly_treated_year",
        "value": "2011 is counted as treated (event year 0), not excluded: the moratorium took the eight oldest reactors offline in mid-March 2011 and the phase-out law of June/August 2011 made the closures permanent, so nuclear output was cut for about 9.5 of the 12 months. 2011 is the first post year and is not dropped.",
        "reason": "Reactors were taken offline in March 2011, so most of 2011 was treated. Excluding 2011 would drop the immediate effect of the eight closures. Counting it as treated may slightly understate the year-0 effect."
       },
       {
        "field": "target_horizon",
        "value": {
         "json": {
          "kind": "all_post"
         }
        },
        "reason": "all_post: one summary of the average effect over 2011-2019, as the question asks. The remaining reactors closed in 2015, 2017, 2019 and 2021, so the effect may grow over time. Step 5's event study can show the year-by-year path."
       },
       {
        "field": "estimand",
        "value": "ATT for Germany, averaged over the retained post years 2011-2019: tau = (1/9) * sum_{t=2011..2019} [ Y_DEU,t(1) - Y_DEU,t(0) ], where Y = log((buildings_co2 + electricity_heat_co2 + industry_co2 + transport_co2)/pop), Y(1) = the outcome with the 2011 phase-out and Y(0) = the outcome Germany would have had without it, with nuclear capacity on its pre-2011 path. Each of the nine post years 2011-2019 gets the same weight (1/9), so the target is the mean yearly gap in log points. 100*(exp(tau)-1) gives the percent change in per-capita CO2 from the four sectors. 2020-2021 are excluded.",
        "reason": "The case asks whether, and by how much, the phase-out changed Germany's CO2 per capita. That is the effect on the single treated unit, averaged over the post years."
       },
       {
        "field": "candidate_units",
        "value": {
         "json": [
          {
           "unit": "Argentina",
           "groups": [
            "non-EU"
           ]
          },
          {
           "unit": "Australia",
           "groups": [
            "developed",
            "non-EU"
           ]
          },
          {
           "unit": "Austria",
           "groups": [
            "developed",
            "EU"
           ]
          },
          {
           "unit": "Belgium",
           "groups": [
            "developed",
            "EU"
           ],
           "note": "nuclear phase-out law of 2003 (no closures before 2015; Doel 3 in 2022); its own phase-out policy predates and overlaps the post period"
          },
          {
           "unit": "Brazil",
           "groups": [
            "non-EU"
           ]
          },
          {
           "unit": "Bulgaria",
           "groups": [
            "developed",
            "EU"
           ]
          },
          {
           "unit": "Canada",
           "groups": [
            "developed",
            "non-EU"
           ]
          },
          {
           "unit": "Chile",
           "groups": [
            "non-EU"
           ]
          },
          {
           "unit": "China",
           "groups": [
            "non-EU"
           ]
          },
          {
           "unit": "Colombia",
           "groups": [
            "non-EU"
           ]
          },
          {
           "unit": "Czech Republic",
           "groups": [
            "developed",
            "EU"
           ]
          },
          {
           "unit": "Denmark",
           "groups": [
            "developed",
            "EU"
           ]
          },
          {
           "unit": "Finland",
           "groups": [
            "developed",
            "EU"
           ]
          },
          {
           "unit": "France",
           "groups": [
            "developed",
            "EU"
           ]
          },
          {
           "unit": "Greece",
           "groups": [
            "developed",
            "EU"
           ]
          },
          {
           "unit": "Hungary",
           "groups": [
            "developed",
            "EU"
           ]
          },
          {
           "unit": "India",
           "groups": [
            "non-EU"
           ]
          },
          {
           "unit": "Indonesia",
           "groups": [
            "non-EU"
           ]
          },
          {
           "unit": "Ireland",
           "groups": [
            "developed",
            "EU"
           ]
          },
          {
           "unit": "Italy",
           "groups": [
            "developed",
            "EU"
           ],
           "note": "had no operating reactors; the June 2011 referendum ruled out bringing nuclear back"
          },
          {
           "unit": "Japan",
           "groups": [
            "developed",
            "non-EU"
           ],
           "note": "shut its whole nuclear fleet after Fukushima in 2011-2013 and restarted only part of it from 2015: a larger de facto nuclear exit in the same years, so it is not untreated"
          },
          {
           "unit": "Mexico",
           "groups": [
            "non-EU"
           ]
          },
          {
           "unit": "Netherlands",
           "groups": [
            "developed",
            "EU"
           ]
          },
          {
           "unit": "New Zealand",
           "groups": [
            "developed",
            "non-EU"
           ]
          },
          {
           "unit": "Norway",
           "groups": [
            "developed",
            "non-EU"
           ]
          },
          {
           "unit": "Peru",
           "groups": [
            "non-EU"
           ]
          },
          {
           "unit": "Poland",
           "groups": [
            "developed",
            "EU"
           ]
          },
          {
           "unit": "Portugal",
           "groups": [
            "developed",
            "EU"
           ]
          },
          {
           "unit": "Romania",
           "groups": [
            "developed",
            "EU"
           ]
          },
          {
           "unit": "Russia",
           "groups": [
            "non-EU"
           ]
          },
          {
           "unit": "Saudi Arabia",
           "groups": [
            "non-EU"
           ]
          },
          {
           "unit": "Slovak Republic",
           "groups": [
            "developed",
            "EU"
           ]
          },
          {
           "unit": "South Africa",
           "groups": [
            "non-EU"
           ]
          },
          {
           "unit": "South Korea",
           "groups": [
            "non-EU"
           ],
           "note": "nuclear phase-down policy announced in 2017, inside the post period"
          },
          {
           "unit": "Spain",
           "groups": [
            "developed",
            "EU"
           ],
           "note": "Garona closed 2012-2013; a phase-out plan for 2027-2035 was adopted after 2019"
          },
          {
           "unit": "Sweden",
           "groups": [
            "developed",
            "EU"
           ],
           "note": "Ringhals 1-2 and Oskarshamn 1-2 closed in 2015-2020 on economic grounds, not by a phase-out law"
          },
          {
           "unit": "Switzerland",
           "groups": [
            "developed",
            "non-EU"
           ],
           "note": "decided in May 2011 to build no new reactors (Energy Strategy 2050, approved in the 2017 referendum); Muehleberg closed in 2019, so the policy is very similar and from the same year"
          },
          {
           "unit": "Turkey",
           "groups": [
            "non-EU"
           ]
          },
          {
           "unit": "United Kingdom",
           "groups": [
            "developed",
            "EU"
           ],
           "note": "carbon price floor from 2013 caused a sharp exit from coal"
          },
          {
           "unit": "United States",
           "groups": [
            "developed",
            "non-EU"
           ]
          }
         ]
        },
        "reason": "Every other unit in the analysis sample, 40 in all. Groups come from country_groupings.csv ('developed') and EU_dummy. No treatment file was supplied, so the inspection cannot show which units had the policy. The notes give outside knowledge of nuclear policy changes over 2011-2019 that make a unit less clean as a control: Japan, Switzerland, Belgium, South Korea and Spain/Sweden. All the other candidates had no nuclear phase-out policy over 2000-2019 that I know of. Step 2 should decide whether to exclude Japan and Switzerland in particular."
       }
      ],
      "evidence": [
       {
        "source": "",
        "result": ""
       }
      ],
      "open": [
       "There is no treatment file, so which comparison units had a nuclear phase-out (Japan, Switzerland, Belgium, South Korea) rests on outside knowledge, not on the data.",
       "The 2011 drop in Germany's population looks like a census revision. Population is not in the four-sector total itself, but it changes the per-capita outcome; no menu option corrects it directly. It limits how far a small positive estimate can be read as a policy effect.",
       "Other German policies in the same years (EEG renewable expansion, the coal exit from 2020) confound the phase-out effect. A single-country DiD cannot separate them."
      ]
     },
     "2": {
      "decisions": [
       {
        "field": "comparison_group",
        "value": "Australia, Austria, Bulgaria, Canada, Czech Republic, Denmark, Finland, France, Greece, Hungary, Ireland, Italy, Netherlands, New Zealand, Norway, Poland, Portugal, Romania, Slovak Republic, Spain, Sweden, United States",
        "reason": "Included: the 22 developed economies (country_groupings.csv, step 1) without a nuclear exit policy in 2011-2019 that resembles Germany's. They share Germany's income level, its exposure to the 2008-09 recession and, for the EU members, the ETS and EU efficiency rules, so they are the most plausible stand-ins for its no-phase-out path. Sweden is kept: its 2015-2020 closures were economic, not legislated, came late and were small relative to its hydro-dominated system, so they barely touch fossil CO2 (checked in T5). Spain is kept: Garona was small (466 MW) and its phase-out plan comes after 2019 (T5). France, Finland, Czech Republic, Slovak Republic and Hungary kept or expanded nuclear and are valid untreated units. They are also exposed to spillovers (T2). Excluded: Japan, which shut its whole nuclear fleet in 2011-2013, a larger de facto version of the same treatment in the same years. Switzerland, which adopted a near-identical no-new-reactors policy in May 2011. Belgium, whose phase-out law of 2003 overlaps the post period. United Kingdom, whose carbon price floor from 2013 caused a large, idiosyncratic coal exit in the post period that would distort the counterfactual. South Korea, with a nuclear phase-down from 2017, and not classed as developed in the groupings file. The non-developed economies (Argentina, Brazil, Chile, China, Colombia, India, Indonesia, Mexico, Peru, Russia, Saudi Arabia, South Africa, Turkey) are excluded: catch-up growth and energy-demand trends very different from Germany's make parallel trends implausible. No treatment file was printed by pretrend_check, so the treated or untreated status of every comparison unit rests on the outside knowledge recorded in step 1 and above."
       },
       {
        "field": "parallel_trends",
        "value": "For t in 2011-2019 and the 2010 reference: E[Y_DEU,t(0) - Y_DEU,2010(0)] = (1/22) * sum_{j in C} E[Y_j,t(0) - Y_j,2010(0)], with Y = log four-sector CO2 per capita. Without the phase-out, Germany's per-capita CO2 from buildings, power and heat, industry and transport would have changed in proportion by the same amount as the average of the 22 developed comparison economies. These economies share the 2009 recession, the post-2008 fall in energy demand, oil prices and, for the 17 EU members, the ETS and the EU efficiency rules (MEPS and labels). The assumption covers all the other forces on German emissions in 2011-2019: the EEG renewable build-out, the 2010 cold-weather spike and the 2011 census revision of population. Any of these that differs from the comparison average breaks it.",
        "reason": "Stated in potential-outcomes form for the chosen group. The pre-period evidence makes it plausible (call 1: Germany's slope is the flattest of the 23 units) but cannot establish it after 2011."
       },
       {
        "field": "anticipation",
        "value": "Y_DEU,t(1) = Y_DEU,t(0) for all t <= 2010. The phase-out was decided after Fukushima (March 2011). The 2010 lifetime extension pointed the other way, so in 2000-2010 German utilities had no reason to change fossil generation in expectation of an earlier exit. The 2002 Atomkonsens phase-out was a separate, earlier, gradual schedule that closed only Stade (2003) and Obrigheim (2005). It is part of the baseline and is not anticipation of the 2011 decision.",
        "reason": "The decision came as a shock in March to June 2011, so no German pre-2011 behaviour responded to it."
       },
       {
        "field": "spillovers",
        "value": "Y_j,t(D_DEU=1) = Y_j,t(D_DEU=0) for every j in C and t in 2011-2019: the German phase-out does not change comparison units' emissions. This can fail in two ways. (i) Electricity trade: lost German nuclear output was partly replaced by imports or lower exports with France, the Czech Republic, Austria, Denmark, the Netherlands, Poland and Sweden, which changes those countries' fossil generation. (ii) The EU ETS cap: extra German power-sector CO2 raises demand for allowances and the price, which can cut emissions in other EU-ETS members. Both would push comparison emissions up or down and bias the gap. Under (ii), comparison emissions fall, so the bias is upward.",
        "reason": "The integrated European power market and the ETS cap make this the weakest assumption for EU comparison units, so it is tested in T2."
       },
       {
        "field": "pretrend_evidence",
        "value": "pretrend_check call 1 (22 units): pre-period coefficients re-centred on the pre-mean range from -0.038 (2007) to +0.048 (2010). Germany ranks between 9th and 23rd of 23 by |gap| every year, inside the placebo range in all years. Its pre-period slope is 0.00044 per year, the flattest of the 23 units (rank 23; largest comparison slope 0.026 for Bulgaria). Relative to 2010, though, every earlier coefficient is negative: -0.086 in 2007 rising to 0 in 2010. Germany's gap rises about 0.04 over 2007-2010 (largest year-on-year change 0.041), consistent with the cold 2010 (hdd 3061, step 1) and the strong rebound of German industry after 2009. Results for the EU-only group (call 2, 17 units: slope 0.00044, 2010 coefficient +0.053) and for a group without German grid neighbours (call 3, 15 units: slope 0.00058, 2007 coefficient -0.048 at rank 5, 2010 coefficient +0.063) are very similar.",
        "reason": "All numbers from pretrend_check calls 1-3 in this step."
       },
       {
        "field": "balance",
        "value": "pretrend_check call 1: Germany is larger and richer than the comparison mean (lgdp 28.72 vs 26.65, std. diff 1.54; lpop 18.23 vs 16.49, std. diff 1.59; rank 2 of 23 on both). Climate is close (hdd 2579 vs 2338, std. diff 0.24; cdd 137 vs 291, std. diff -0.58). The pre-period outcome level is close (-4.62 vs -4.80, std. diff 0.47, rank 8). With unit fixed effects, level differences do not bias the estimate; size and income differences matter only if they come with different post-2011 trends. The EU-only group balances worse (call 2: std. diff 2.14 and 2.12 for lgdp and lpop, 0.95 for the outcome).",
        "reason": "All numbers from pretrend_check call 1 (call 2 for the EU-only comparison)."
       },
       {
        "field": "threats",
        "value": {
         "json": [
          {
           "id": "T1",
           "threat": "Last pre-year 2010 is unusual for Germany: cold winter (hdd 3061) and post-recession industrial rebound. Germany's gap sits at +0.048 above its pre-mean (call 1). A 2010 reference therefore biases the post gap downward, and a pre-mean reference may not fully net it out.",
           "check": "Re-estimate with reference_period pre_period_mean against [2010] and against [2006,2007,2008], and with covariates degree_days. Report how much the ATT moves."
          },
          {
           "id": "T2",
           "threat": "Spillovers through electricity trade with neighbours (France, Czech Republic, Austria, Denmark, Netherlands, Poland, Sweden) and through the EU ETS cap and price on all EU comparison units.",
           "check": "Re-estimate with the comparison group without grid neighbours (call 3 group: Australia, Canada, New Zealand, Norway, United States, Italy, Portugal, Greece, Ireland, Spain, Finland, Hungary, Bulgaria, Romania, Slovak Republic) and with the non-EU developed subset only (Australia, Canada, New Zealand, Norway, United States). Compare the ATT."
          },
          {
           "id": "T3",
           "threat": "2011 census revision of Germany's population (-1.84% in 2011, step 1) mechanically raises the per-capita outcome by about 0.019 from 2011 on.",
           "check": "Re-estimate with covariates gdp_population (includes lpop). Also estimate with the level outcome co2_per_capita_four_sectors and with sector log totals (log_electricity_heat_co2, which is not per capita). Compare the year-0 jump."
          },
          {
           "id": "T4",
           "threat": "Concurrent German policies (EEG renewable expansion, efficiency policy) and differential trends of a large, rich, industrial economy after 2011 that the comparison average does not share.",
           "check": "Re-estimate with trends fitted_on_pre_period and in_regression, and with covariates gdp_population_degree_days. Inspect the event-study path for a break in 2011 against a drift."
          },
          {
           "id": "T5",
           "threat": "Comparison units with their own nuclear-capacity changes in 2011-2019 (Sweden: Oskarshamn 1-2 and Ringhals 1-2 closures 2015-2020; Spain: Garona 2012-2013) or with own large shocks (Greece crisis; Bulgaria and Poland with the steepest pre-slopes).",
           "check": "Leave-one-out over the comparison units, at least dropping Sweden, Spain, Greece, Bulgaria and Poland in turn, and report the range of the ATT."
          },
          {
           "id": "T6",
           "threat": "Effect concentrated in the electricity sector may be diluted in or masked by the other three sectors; sector-specific shocks could drive the total.",
           "check": "Estimate with outcome log_co2_per_capita (electricity and heat per capita) and compare it with the four-sector result."
          },
          {
           "id": "T7",
           "threat": "Weighting: small comparison emitters may dominate the unweighted average.",
           "check": "Re-estimate with weights pre_period_emissions."
          }
         ]
        },
        "reason": "Each threat comes from the evidence above or from step 1's issues (pop break, cold 2010, concurrent policies), and each gets a check from the tool menus."
       },
       {
        "field": "identification_unresolved",
        "value": "yes",
        "reason": "Pre-trends are flat and balance on climate and the outcome level is acceptable, so the group is a reasonable comparison. Three threats remain unanswered by the comparison as it stands. (1) Germany's 2010 spike above its pre-trend (T1) makes the estimate depend on the reference period. (2) The 2011 population revision (T3) adds about +0.019 to the outcome mechanically. (3) Concurrent German policies (EEG) and ETS and electricity-trade spillovers (T2, T4) cannot be separated from the phase-out in a single-unit DiD. Step 8 should decide after the step 6 checks whether these move the estimate materially."
       }
      ],
      "evidence": [
       {
        "source": "",
        "result": "Coefs (pre-mean centred) between -0.038 and +0.048. Rank_abs 9-23 of 23. Germany's slope 0.00044 (rank 23 of 23). Largest comparison slope 0.026 (Bulgaria). Balance std. diffs: lgdp 1.54, lpop 1.59, hdd 0.24, cdd -0.58, outcome 0.47."
       },
       {
        "source": "",
        "result": "Slope 0.00044 (rank 18 of 18). 2010 coefficient +0.053. Balance worse: lgdp 2.14, lpop 2.12, outcome 0.95."
       },
       {
        "source": "",
        "result": "Slope 0.00058 (rank 16 of 16). 2007 coefficient -0.048 (rank 5). 2010 coefficient +0.063 (rank 7). Balance: lgdp 1.39, lpop 1.45, outcome 0.41."
       },
       {
        "source": "",
        "result": "No treatment-file section was printed, so the tool flags no comparison unit as having the policy or no record of it."
       }
      ],
      "open": [
       "No treatment file: the treated or untreated status of comparison units rests on outside knowledge (step 1 notes and this step).",
       "The size of the ETS waterbed effect and of cross-border electricity-trade spillovers cannot be measured with the tools. Dropping neighbours or EU units (T2) only bounds the problem, and the non-EU subset is small (5 units).",
       "No menu option corrects the 2011 population revision directly. Only indirect checks are possible (lpop covariate, level and non-per-capita outcomes).",
       "The concurrent EEG renewable expansion is a German-specific policy in the same years and cannot be separated from the phase-out with this design."
      ]
     },
     "3": {
      "decisions": [
       {
        "field": "covariates",
        "value": "degree_days",
        "reason": "degree_days (hdd + cdd). Weather is not affected by the policy. It moves emissions from buildings and from heat and power, and those moves are specific to each country: step 1 shows 2010 was Germany's coldest year (hdd 3061) and buildings CO2 fell from 150,168 kt in 2010 to 129,379 kt in 2011. Weather shocks that differ from the comparison average therefore break parallel trends year by year (threat T1 in step 2), and conditioning on degree days makes the assumption more plausible. gdp_population is rejected for two reasons. GDP can itself respond to the phase-out through electricity prices and industrial output, so it is a bad control. lpop carries the 2011 census break. Putting lpop on the right-hand side of a per-capita outcome would only partly absorb that break, through a coefficient pooled across countries, and it would not remove the artefact cleanly. For the same reasons gdp_population_degree_days is rejected. The gdp_population checks that step 2 proposed (T3, T4) remain robustness checks for step 6."
       },
       {
        "field": "weights",
        "value": "none",
        "reason": "none. The estimand is Germany's ATT. Step 2's parallel-trends assumption sets the counterfactual to the equally weighted (1/22) average of the comparison units, and an unweighted model reproduces exactly that. Weighting by pre-period emissions would let the United States, and to a smaller extent Poland, Italy and France, dominate the counterfactual. It would also change the comparison that the assumption is stated for. Threat T7 in step 2 tests weights pre_period_emissions as a robustness check."
       },
       {
        "field": "trends",
        "value": "none",
        "reason": "none. In step 2 (pretrend_check call 1), Germany's pre-period slope is 0.00044 per year, the flattest of the 23 units, so the data give no sign of a differential linear trend that would need removing. Unit trends with a single treated unit would extrapolate one unit's 11-year line over nine years, which adds a lot of variance. With in_regression, the trend would also partly absorb an effect that grows as reactors close in 2015, 2017 and 2019. Step 6 checks fitted_on_pre_period and in_regression under threat T4. If one of them is used there, it is fitted on 2000-2010 only (fitted_on_pre_period) so that post-period effects do not contaminate the trend."
       },
       {
        "field": "reference_period",
        "value": "pre_period_mean",
        "reason": "pre_period_mean. 2010 is atypical for Germany: it is the cold year with the post-recession rebound, and Germany's coefficient sits +0.048 above its pre-mean (step 2, call 1). A 2010-only reference would push the estimated effect down by about that amount. Averaging all 11 pre-years shrinks the influence of 2010 to 1/11 and averages out the noise of single years. It is also the reference under which the TWFE tau equals the difference of mean changes. Step 2 (T1) asks step 6 to check reference periods [2010] and [2006,2007,2008]. The pipeline's event study omits 2010, the last pre-year, and reports coefficients relative to the pre-period mean. Readers should note that, relative to 2010 alone, the 2007-2009 pre-period coefficients are negative, down to -0.086 in 2007 (step 2)."
       },
       {
        "field": "estimator",
        "value": "two-way fixed effects, OLS (fixest::feols), fixed R code called as a tool",
        "reason": "The main model is a two-way fixed-effects DiD with one treated unit and one adoption date. The equation is Y_it = alpha_i + lambda_t + tau*D_it + beta*(hdd_it + cdd_it) + e_it. Y is log four-sector CO2 per capita, i is Germany plus the 22 comparison units from step 2, and t runs over 2000-2019 because 2020-2021 are excluded in step 1. D_it = 1 for Germany in 2011-2019 and 0 otherwise. The panel is balanced and only one unit is treated, at one date. Without the covariate, OLS tau would equal exactly the difference between two mean changes: Germany's mean over 2011-2019 minus its mean over 2000-2010, less the same change for the equally weighted 22 comparison units. That number also equals the average over the nine post years of Germany's gap relative to its pre-period mean, with each year weighted 1/9. So it is the step 1 estimand, provided the parallel-trends assumption holds relative to the pre-period mean. TWFE has no negative-weighting problem here, because timing is not staggered and the only treated unit is Germany. The degree-days term adds two assumptions: weather affects log emissions linearly, and the slope beta is the same in every country, estimated from within-country, within-year variation. With the term included, tau is no longer the raw difference of mean changes. By the Frisch-Waugh-Lovell theorem it is the same difference of mean changes, computed on the outcome net of beta*degree_days. In other words, it is the post-minus-pre gap after removing the part explained by Germany's weather being different from the comparison units' weather. Step 6 should report the version without covariates, which is exactly the difference of mean changes. It is also the version that matches the parallel-trends statement in step 2 term by term."
       },
       {
        "field": "model",
        "value": "log_co2_per_capita_four_sectors ~ D + hdd + cdd | unit effects + year effects; D = 1[unit = Germany] x 1[year in post-period]",
        "reason": ""
       },
       {
        "field": "step1_issue_response",
        "value": "",
        "reason": "(a) The 2011 population break: no covariate in the menu removes it cleanly. The main model leaves it in, and it biases tau upward by up to about 0.019 (step 1). Steps 6 and 8 should check it with the level outcome and the sector totals (T3) and discount the estimate accordingly. (b) The cold 2010: this is handled by the pre_period_mean reference together with the degree_days covariate."
       }
      ],
      "evidence": [
       {
        "source": "step_1.json evidence",
        "result": ""
       },
       {
        "source": "step_1.json issues",
        "result": ""
       },
       {
        "source": "step_2.json pretrend_evidence (call 1)",
        "result": ""
       },
       {
        "source": "step_2.json balance (call 1)",
        "result": ""
       },
       {
        "source": "step_2.json comparison_group",
        "result": ""
       }
      ],
      "open": [
       "The 2011 census break in Germany's population cannot be removed with the menu covariates. The main estimate may be biased upward by up to about 0.019 log points, so step 6 should check it with the level and sector-total outcomes.",
       "degree_days enters linearly with one coefficient pooled across countries. If Germany's sensitivity of emissions to weather differs from the pooled slope, the 2010 adjustment is imperfect. Step 6 should report the estimate without covariates as well.",
       "Including the covariate means tau is no longer exactly the raw difference of mean changes. The version without covariates gives that exact quantity for comparison."
      ]
     },
     "4": {
      "decisions": [
       {
        "field": "inference",
        "value": {
         "json": {
          "method": "placebo_treated_in_pool",
          "statistic": "standardized",
          "statistic_description": "For each unit in the 23-unit pool (Germany plus the 22 comparison units from step 2), the statistic is the TWFE DiD coefficient tau_j. It comes from the step 3 specification: log_co2_per_capita_four_sectors, unit and year fixed effects, the degree_days covariate, pre_period_mean reference, pre-period 2000-2010, post-period 2011-2019, 2020-2021 excluded, no weights, no trends. The coefficient is divided by unit j's pre-treatment root mean squared prediction error, which is the root mean square of j's pre-period (2000-2010) gaps against its comparison group around the pre-period mean. The main statistic is |tau_j / RMSPE_pre,j|. The unscaled coefficient tau_j, with its own p-value and interval, is reported by step 5 as supporting evidence.",
          "procedure": "Placebo assignments: each of the 22 comparison units (Australia, Austria, Bulgaria, Canada, Czech Republic, Denmark, Finland, France, Greece, Hungary, Ireland, Italy, Netherlands, New Zealand, Norway, Poland, Portugal, Romania, Slovak Republic, Spain, Sweden, United States) takes the treated role in turn, with fictitious treatment from 2011. Its comparison group is the other 21 comparison units plus Germany, because the treated unit stays in the pool. Every comparison keeps the same sample years, outcome, covariate, reference period, exclusions, unweighted equal averaging and adoption year 2011. Only the identity of the 'treated' unit changes. p-value: the rank of Germany's standardized statistic among all 23 statistics (Germany's own included), p = #{j : |s_j| >= |s_DEU|} / 23. The smallest attainable p is 1/23, about 0.043, so p-values are coarse. Interval: test inversion. For each hypothesised effect tau0, the tool subtracts tau0 from Germany's post-2011 outcome and re-runs the whole placebo exercise, with Germany's adjusted series also serving in the placebo units' comparison groups. The interval is the set of tau0 values that are not rejected at the 5% level. That set is nonempty and bounded only if Germany's adjusted statistic can rank first among 23, so the 95% interval sits right at the resolution limit of the test."
         }
        },
        "reason": "There is one treated unit and 22 comparison units. Cluster-robust standard errors that cluster on country would use one treated cluster, and they are known to over-reject badly in that setting. So a design-based permutation test over placebo treated units is the appropriate choice. With 23 units it can just reach the 5% level (1/23 = 0.043). I chose in_pool over out_of_pool for two reasons. (1) Under the sharp null tau = tau0, Germany's outcome net of tau0 is its untreated outcome. Keeping it in the placebo units' comparison groups is therefore valid at each hypothesised value, and inverting the test gives an interval that is a proper confidence set. (2) Out_of_pool gives the interval as the estimate plus or minus the largest placebo statistic. That is an ad hoc band, not an inverted test, and with heterogeneous units it is driven by the single noisiest placebo. I scale by pre-period RMSPE because the comparison units differ greatly in noise. Transition and crisis economies such as Bulgaria (the steepest pre-slope, 0.026), Romania, Greece and Poland will produce large raw placebo gaps that reflect poor pre-fit, not effects. Germany fits its pre-period closely (slope 0.00044, the flattest of 23, in step_2 pretrend_evidence). Standardizing compares each post-period gap with how well that unit tracked its comparison group before 2011. That makes the units more exchangeable and gives the test more power without favouring Germany by construction. What the test assumes about the comparison units: exchangeability under the null. Without the policy, Germany's standardized post-minus-pre gap would be a draw from the same distribution as the gaps of the 22 comparison units, so each unit was equally likely a priori to show the largest statistic. Why they can serve as placebos: step 2 chose them as developed economies with no legislated nuclear exit in 2011-2019. Japan, Switzerland, Belgium, South Korea and the UK were removed. These units share the recession, oil prices and, for the 17 EU members, the ETS and EU efficiency rules. Where this is doubtful: (a) Germany is atypical, ranking 2nd of 23 on lgdp and lpop (std. diffs about 1.5-1.6, step_2 balance), so its shock distribution may differ from that of small economies. Standardizing helps only partly. (b) Spillovers through electricity trade and the ETS (step 2, T2) mean some placebo units' post-2011 outcomes are themselves affected by the German policy. In the in-pool version Germany's unadjusted series also enters their comparison groups. Both can distort the placebo distribution. (c) Sweden (2015-2020 closures) and Spain (Garona) had their own nuclear changes, and Greece had an idiosyncratic crisis. These are untreated-but-shocked placebos, and their large statistics make the test conservative. (d) Germany-specific artefacts would be read as effect, not noise, because no placebo unit has them: the population revision of about +0.019 (step_1 issues) and the 2010 cold spike (+0.048, step_2). A permutation test cannot remove them. I did not choose 'none', because the comparison group has 22 units, so both placebo procedures are feasible."
       }
      ],
      "evidence": [
       {
        "source": "step_2.json comparison_group",
        "result": ""
       },
       {
        "source": "step_2.json pretrend_evidence (call 1)",
        "result": ""
       },
       {
        "source": "step_2.json balance (call 1)",
        "result": ""
       },
       {
        "source": "step_1.json issues",
        "result": ""
       },
       {
        "source": "step_3.json decisions",
        "result": ""
       }
      ],
      "open": [
       "With 23 units the p-value can only take values in steps of 1/23. A 95% interval exists only where Germany's adjusted statistic would rank first, so the interval may be wide or unbounded on one side. A 90% level would be less sensitive to that resolution limit, but the tool's level is not a menu option.",
       "Exchangeability is doubtful for a large, rich economy like Germany compared with small comparison economies. No tool offers placebos restricted to similar-sized units or a size-adjusted permutation scheme.",
       "Spillovers from Germany to EU and grid-neighbour placebo units (step 2, T2) may contaminate the placebo distribution. Step 6's no-neighbour and non-EU subsets limit the problem only partly, and the 5-unit non-EU subset cannot give a placebo p below 1/6.",
       "Germany-specific artefacts are not noise that the permutation test accounts for, so a small p does not separate the phase-out from them: the 2011 population revision and the 2010 cold spike."
      ]
     },
     "5": {
      "decisions": [
       {
        "field": "estimate_log_points",
        "value": 0.124,
        "reason": ""
       },
       {
        "field": "estimate_percent",
        "value": 13.2,
        "reason": ""
       },
       {
        "field": "p_value",
        "value": 0.0435,
        "reason": ""
       },
       {
        "field": "interval",
        "value": "0.0014, 0.2392",
        "reason": ""
       },
       {
        "field": "event_study",
        "value": {
         "json": [
          {
           "id": "step5_01/summary/main",
           "source_call": "step5_01",
           "table": "summary",
           "file": "step5_01_summary.csv",
           "statistic": "DiD estimate",
           "estimate": 0.12396283450850146,
           "unit": "log points",
           "p": 0.2608695652173913,
           "ci_low": -0.15007600526530465,
           "ci_high": 0.3723305748337801,
           "p_std": 0.043478260869565216,
           "ci_std_low": 0.0014220010994701886,
           "ci_std_high": 0.2391913851125874,
           "ci_level": 0.9565217391304348,
           "se_cluster": 0.025162638162141815
          },
          {
           "id": "step5_01/event_study/2000",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.03540455984641918,
           "unit": "log points",
           "year": 2000,
           "period": "pre"
          },
          {
           "id": "step5_01/event_study/2001",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.01912078265666739,
           "unit": "log points",
           "year": 2001,
           "period": "pre"
          },
          {
           "id": "step5_01/event_study/2002",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.0061884892313102055,
           "unit": "log points",
           "year": 2002,
           "period": "pre"
          },
          {
           "id": "step5_01/event_study/2003",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": -0.01662762405583144,
           "unit": "log points",
           "year": 2003,
           "period": "pre"
          },
          {
           "id": "step5_01/event_study/2004",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": -0.022861230008595353,
           "unit": "log points",
           "year": 2004,
           "period": "pre"
          },
          {
           "id": "step5_01/event_study/2005",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": -0.029876177008196964,
           "unit": "log points",
           "year": 2005,
           "period": "pre"
          },
          {
           "id": "step5_01/event_study/2006",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": -0.019805467639448366,
           "unit": "log points",
           "year": 2006,
           "period": "pre"
          },
          {
           "id": "step5_01/event_study/2007",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": -0.020266503506401756,
           "unit": "log points",
           "year": 2007,
           "period": "pre"
          },
          {
           "id": "step5_01/event_study/2008",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.002734380512024095,
           "unit": "log points",
           "year": 2008,
           "period": "pre"
          },
          {
           "id": "step5_01/event_study/2009",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.015431991394267363,
           "unit": "log points",
           "year": 2009,
           "period": "pre"
          },
          {
           "id": "step5_01/event_study/2010",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.030556798577785645,
           "unit": "log points",
           "year": 2010,
           "period": "pre"
          },
          {
           "id": "step5_01/event_study/2011",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.08453821060650309,
           "unit": "log points",
           "year": 2011,
           "period": "post"
          },
          {
           "id": "step5_01/event_study/2012",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.13411237626460482,
           "unit": "log points",
           "year": 2012,
           "period": "post"
          },
          {
           "id": "step5_01/event_study/2013",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.1628497507226083,
           "unit": "log points",
           "year": 2013,
           "period": "post"
          },
          {
           "id": "step5_01/event_study/2014",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.16686127653806887,
           "unit": "log points",
           "year": 2014,
           "period": "post"
          },
          {
           "id": "step5_01/event_study/2015",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.14684679960150046,
           "unit": "log points",
           "year": 2015,
           "period": "post"
          },
          {
           "id": "step5_01/event_study/2016",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.14267752023620486,
           "unit": "log points",
           "year": 2016,
           "period": "post"
          },
          {
           "id": "step5_01/event_study/2017",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.1214134940110214,
           "unit": "log points",
           "year": 2017,
           "period": "post"
          },
          {
           "id": "step5_01/event_study/2018",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.09495062117172999,
           "unit": "log points",
           "year": 2018,
           "period": "post"
          },
          {
           "id": "step5_01/event_study/2019",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.06428888423120901,
           "unit": "log points",
           "year": 2019,
           "period": "post"
          },
          {
           "id": "step5_01/event_study/2020",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.0714715062669136,
           "unit": "log points",
           "year": 2020,
           "period": "not used"
          },
          {
           "id": "step5_01/event_study/2021",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.08065831337838765,
           "unit": "log points",
           "year": 2021,
           "period": "not used"
          }
         ]
        },
        "reason": ""
       },
       {
        "field": "design_match",
        "value": "",
        "reason": "Call step5_01 used the recorded design: Germany, the 22 step-2 comparison units, analysis_sample, log_co2_per_capita_four_sectors, pre 2000-2010, post 2011-2021 with 2020-2021 excluded, degree_days, no weights, no trends, pre_period_mean reference, placebo_treated_in_pool. The tool printed 460 rows (23 units x 20 years, none missing). The fitted post years are 2011-2019, which matches target_horizon all_post. The equation is log_co2_per_capita_four_sectors ~ D + hdd + cdd with unit and year FE, the same as step 3. I found no discrepancy."
       },
       {
        "field": "estimate",
        "value": "",
        "reason": "beta = 0.1240 log points, 13.2 percent as printed. This is the post mean compared with the pre mean, net of degree days. The event-study post mean of 0.1243 is consistent with it."
       },
       {
        "field": "inference",
        "value": "",
        "reason": "Step 4 chose the standardized statistic (estimate / pre-RMSPE). Germany's is 6.05, rank 1 of 23, so p = 0.0435, the minimum attainable. The test-inversion set for the standardized statistic is 0.0014 to 0.2392 log points, at level 0.9565 (1 - 1/23), not 0.95. The raw-estimate results are kept separate in evidence."
       },
       {
        "field": "pre_fit",
        "value": "",
        "reason": "Re-centred pre coefficients (step5_01/event_study/2000 to 2010) range from -0.0299 (2005) to +0.0354 (2000); pre-RMSPE is 0.0205. They follow a U shape: positive 2000-2002, negative 2003-2007, rising to +0.0154 in 2009 and +0.0306 in 2010. Measured from 2010, 2004-2007 sit at -0.050 to -0.060."
       },
       {
        "field": "post_path",
        "value": "",
        "reason": "step5_01/event_study/2011 to 2019: 0.0845, 0.1341, 0.1628, 0.1669 (2014 peak), 0.1468, 0.1427, 0.1214, 0.0950, 0.0643. The gap jumps in 2011, peaks in 2013-2014 and then declines despite the closures in 2015, 2017 and 2019."
       }
      ],
      "evidence": [
       {
        "source": "",
        "result": "beta 0.1240 log points, 13.2 percent; clustered SE 0.0252 (reference only); pre-RMSPE 0.0205"
       },
       {
        "source": "",
        "result": "Standardized (chosen): p 0.0435, rank 1 of 23, set [0.0014, 0.2392] at level 0.9565. Raw estimate (other): p 0.2609, rank 6 of 23, set [-0.1501, 0.3723]. Next standardized: Greece -5.98."
       },
       {
        "source": "",
        "result": "Baseline: average post coefficient from 2010 = 0.0937. Largest pre-period yearly change 0.023 (median 0.0128). Breakdown Mbar 0.815. A linear trend of 0.0124 per year would produce the whole estimate. Rank correlation of RMSPE with the raw estimate 0.617, with the standardized estimate -0.007."
       },
       {
        "source": "",
        "result": "Not used: 0.0715 and 0.0807"
       }
      ],
      "open": [
       "Mbar 0.815 is below 1: a drift smaller than one largest pre-period yearly change would overturn the sign from the 2010 baseline. Step 6 should run the reference-period and trend checks.",
       "The raw-estimate statistic is not significant (p 0.26).",
       "The post path peaks in 2014 and then declines. The population revision, EEG and spillovers are not separated.",
       "The tool prints no year-level inference for the event study."
      ]
     },
     "6": {
      "decisions": [
       {
        "field": "robustness_checks",
        "value": {
         "json": [
          {
           "name": "date_placebo_2006",
           "threat": "none",
           "falsification": "date_placebo",
           "tests": "False start in 2006 using only pre-policy years. The tool printed baseline years 2000-2005, pseudo-post years 2006-2010 matching the placebo date 2006, and actual policy start 2011, so every fitted year comes before treatment.",
           "fields_changed": {
            "pre_period": [
             2000,
             2005
            ],
            "post_period": [
             2006,
             2010
            ],
            "excluded_years": [],
            "placebo_date": 2006
           },
           "policy_years_in_fit": false,
           "estimate": 0.0011,
           "unit": "log points",
           "result": "beta 0.0011 (0.1 percent). Raw p 1.000 and standardized p 1.000 (rank 23 of 23). Standardized set -0.0776 to 0.0855. There is no false effect before 2011. The target does not change, and the result supports the design.",
           "source_call": "step6_01"
          },
          {
           "name": "uncovered_outcome_transport",
           "threat": "none",
           "falsification": "uncovered_outcome",
           "tests": "The same design on log_transport_co2, a sector the phase-out does not cover. It is a total, not per capita, so the 2011 population break does not enter it.",
           "fields_changed": {
            "outcome": "log_transport_co2"
           },
           "estimate": -0.028,
           "unit": "log points",
           "result": "beta -0.0280 (-2.8 percent). Raw p 0.913 and standardized p 0.9565. Raw set -0.3967 to 0.3763. Germany's pre-RMSPE is 0.1251, six times that of the main outcome, so the test has little power.",
           "reason": "Channels considered: (1) Substitution between sectors or fuels: electrification of road transport was negligible in 2011-2019, so not plausible. (2) Prices: higher wholesale or retail electricity prices hardly touch transport fuel demand, so not plausible. (3) Economic activity: higher power prices could slightly reduce industrial output and freight, which is plausible but second order. (4) Policies adopted together: the EEG, the Energiekonzept and the phase-out target power, not transport, and the EU car CO2 standards are common to the EU comparison units, so not plausible. Transport can therefore be expected to be essentially unaffected. Only the activity channel is weakly plausible, which makes the test somewhat weak. The near-zero result is consistent with the design, but it has little power, given the 0.125 pre-RMSPE and the set of -0.40 to 0.38. It does not by itself validate the design.",
           "source_call": "step6_02"
          },
          {
           "name": "reference_2010",
           "threat": "T1",
           "tests": "Compares the post-period with 2010 alone, the cold, post-recession year.",
           "fields_changed": {
            "reference_period": [
             2010
            ]
           },
           "estimate": 0.102,
           "unit": "log points",
           "result": "beta 0.1020 (10.7 percent). Standardized p 0.087 (rank 2), raw p 0.261. The estimate is 0.022 lower than the main one, as expected from the 2010 spike. The sign holds, but it falls just short of the minimum p. The target changes (different baseline), and the conclusion weakens slightly.",
           "source_call": "step6_03"
          },
          {
           "name": "reference_2006_2008",
           "threat": "T1",
           "tests": "Compares the post-period with the mean of 2006-2008, before the recession and the cold 2010.",
           "fields_changed": {
            "reference_period": [
             2006,
             2007,
             2008
            ]
           },
           "estimate": 0.1362,
           "unit": "log points",
           "result": "beta 0.1362 (14.6 percent). Standardized p 0.0435 (rank 1), set 0.0023 to 0.2617. The estimate is larger, and the conclusion is unchanged.",
           "source_call": "step6_04"
          },
          {
           "name": "no_covariates",
           "threat": "T1",
           "tests": "Drops degree_days, which gives the exact difference of mean changes (step 3 request).",
           "fields_changed": {
            "covariates": "none"
           },
           "estimate": 0.1198,
           "unit": "log points",
           "result": "beta 0.1198 (12.7 percent). Standardized p 0.130 (rank 3), raw p 0.304. The point estimate is stable, but significance depends on the weather adjustment. The conclusion is unchanged on size and weaker on inference.",
           "source_call": "step6_05"
          },
          {
           "name": "no_grid_neighbours",
           "threat": "T2",
           "tests": "Drops Germany's grid neighbours (Austria, Czech Republic, Denmark, France, Netherlands, Poland, Sweden), leaving 15 comparison units.",
           "fields_changed": {
            "comparison_group": "15 units without grid neighbours"
           },
           "estimate": 0.1248,
           "unit": "log points",
           "result": "beta 0.1248 (13.3 percent). Standardized p 0.125 (rank 2 of 16; minimum 0.0625). The point estimate is unchanged, so electricity-trade spillovers to neighbours do not drive it. The conclusion is unchanged on size, and inference is coarser.",
           "source_call": "step6_06"
          },
          {
           "name": "non_EU_developed_only",
           "threat": "T2",
           "tests": "Keeps only Australia, Canada, New Zealand, Norway and the United States, so no comparison unit is in the ETS.",
           "fields_changed": {
            "comparison_group": [
             "Australia",
             "Canada",
             "New Zealand",
             "Norway",
             "United States"
            ]
           },
           "estimate": 0.075,
           "unit": "log points",
           "result": "beta 0.0750 (7.8 percent), about 40 percent smaller than the main estimate. Standardized p 0.1667 (rank 1 of 6, the minimum possible), standardized set 0.0488 to 0.0981 at level 0.8333. This finding disagrees with the main result on size: the estimate is still positive but smaller. A possible reading is that the EU comparison units' emissions fell (an ETS waterbed effect, or shocks common to the EU), which would inflate the main estimate. Five non-EU units are, however, a poor counterfactual for Germany.",
           "source_call": "step6_07"
          },
          {
           "name": "gdp_population_covariates",
           "threat": "T3",
           "tests": "Adds lgdp, lgdp_sq and lpop, which partly absorbs the 2011 population break. GDP may be a bad control.",
           "fields_changed": {
            "covariates": "gdp_population"
           },
           "estimate": 0.0847,
           "unit": "log points",
           "result": "beta 0.0847 (8.8 percent). Standardized p 0.130 (rank 3), raw p 0.435. The drop of 0.039 is larger than the roughly 0.019 population artefact, so it probably also absorbs part of an effect that runs through GDP. The conclusion weakens.",
           "source_call": "step6_08"
          },
          {
           "name": "level_outcome",
           "threat": "T3",
           "tests": "The four-sector outcome in levels (tonnes per capita).",
           "fields_changed": {
            "outcome": "co2_per_capita_four_sectors"
           },
           "estimate": 0.8695,
           "unit": "tonnes CO2 per capita",
           "result": "beta 0.8695 t per person. Standardized p 0.0435 (rank 1), set 0.1313 to 1.6787. The positive and significant standardized result holds. The outcome is still per capita, so the population break is not removed.",
           "source_call": "step6_09"
          },
          {
           "name": "electricity_heat_total_not_per_capita",
           "threat": "T3",
           "tests": "Total electricity and heat CO2 (log kt), which population does not affect.",
           "fields_changed": {
            "outcome": "log_electricity_heat_co2"
           },
           "estimate": 0.1093,
           "unit": "log points",
           "result": "beta 0.1093 (11.6 percent). Standardized p 0.217 (rank 5), raw p 0.609. The positive effect in power sector emissions does not depend on the population denominator, but the noisier sector is not significant.",
           "source_call": "step6_10"
          },
          {
           "name": "trend_fitted_on_pre_period",
           "threat": "T4",
           "tests": "Removes each unit's linear trend fitted over 2000-2010.",
           "fields_changed": {
            "trends": "fitted_on_pre_period"
           },
           "estimate": 0.1201,
           "unit": "log points",
           "result": "beta 0.1201 (12.8 percent). Standardized p 0.087 (rank 2). The estimate is stable, and inference slightly weaker.",
           "source_call": "step6_11"
          },
          {
           "name": "trend_in_regression",
           "threat": "T4",
           "tests": "A linear trend per unit estimated in the regression.",
           "fields_changed": {
            "trends": "in_regression"
           },
           "estimate": 0.1444,
           "unit": "log points",
           "result": "beta 0.1444 (15.5 percent). Raw and standardized p both 0.0435 (rank 1), raw set 0.0081 to 0.2703. The estimate is larger, and the conclusion is unchanged.",
           "source_call": "step6_12"
          },
          {
           "name": "gdp_population_degree_days",
           "threat": "T4",
           "tests": "Adds income and size controls to degree days.",
           "fields_changed": {
            "covariates": "gdp_population_degree_days"
           },
           "estimate": 0.0913,
           "unit": "log points",
           "result": "beta 0.0913 (9.6 percent). Standardized p 0.0435 (rank 1), set 0.0269 to 0.1541. The estimate is smaller but still positive and significant on the standardized statistic.",
           "source_call": "step6_13"
          },
          {
           "name": "leave_one_out",
           "threat": "T5",
           "tests": "Drops each of the 22 comparison units in turn, including Sweden, Spain, Greece, Bulgaria and Poland.",
           "fields_changed": {
            "leave_one_out": true
           },
           "estimate": null,
           "range": [
            0.1111,
            0.1339
           ],
           "unit": "log points",
           "result": "No single comparison unit drives the estimate. The range is 0.111 to 0.134.",
           "source_call": "step6_14"
          },
          {
           "name": "electricity_heat_per_capita",
           "threat": "T6",
           "tests": "Electricity and heat CO2 per capita only.",
           "fields_changed": {
            "outcome": "log_co2_per_capita"
           },
           "estimate": 0.1589,
           "unit": "log points",
           "result": "beta 0.1589 (17.2 percent). Standardized p 0.087 (rank 2), raw p 0.391. The estimate is larger in the covered sector, consistent with the mechanism, but noisier. The target changes because the sector differs.",
           "source_call": "step6_15"
          },
          {
           "name": "emission_weights",
           "threat": "T7",
           "tests": "Weights each unit by its mean pre-period emissions.",
           "fields_changed": {
            "weights": "pre_period_emissions"
           },
           "estimate": 0.1249,
           "unit": "log points",
           "result": "beta 0.1249 (13.3 percent). Standardized p 0.0435 (rank 1), set 0.0314 to 0.2278. Unchanged.",
           "source_call": "step6_16"
          }
         ]
        },
        "reason": ""
       },
       {
        "field": "sensitivity_to_parallel_trends",
        "value": {
         "json": {
          "source_call": "step5_01 (repeated in step6_14)",
          "baseline": "The bound is measured from 2010, the last pre-period year. Its baseline is the average post coefficient relative to 2010, 0.0937 log points, not the main 0.124 (which is relative to the pre-period mean).",
          "what_bound_measures": "The relative-magnitudes breakdown Mbar: how large the post-2010 drift in Germany's untreated gap may be, as a multiple of the largest pre-period year-on-year change (0.023), before the sign of the estimate is lost. The bound is computed at the point estimates and excludes sampling uncertainty.",
          "breakdown_Mbar": 0.815,
          "largest_pre_yearly_change": 0.023,
          "implied_drift_per_year": "about 0.019 log points per year (0.815 x 0.023)",
          "linear_trend_explaining_whole_estimate": 0.0124,
          "comparison": "Germany's own pre-period slope is 0.00044 per year (step 2), or -0.00049 in the event-study coefficients (step6_14), about 25 times smaller than the 0.0124 per year needed. Mbar is below 1, though: a drift smaller than one of the larger pre-period yearly fluctuations would erase the sign. Under the other specifications the breakdown ranges from 0.17 to 0.95; it is 0.26 for the non-EU group (step6_07), 0.23 with gdp_population (step6_08) and 0.35 without covariates (step6_05). The conclusion is therefore fragile to non-linear drift of the size seen in 2007-2010."
         }
        },
        "reason": ""
       },
       {
        "field": "choice",
        "value": "",
        "reason": "I ran the two falsifications first: the 2006 placebo date (pre-policy years only) and transport, an uncovered sector. Then I ran each check that step 2 assigned to T1-T7 with the tool menus, plus the no-covariates version that step 3 asked for. Each check changes one field of the step 5 design. Leave-one-out gives the T5 range in one call."
       },
       {
        "field": "summary",
        "value": "",
        "reason": "The point estimate stays positive in all 14 runs on the four-sector or covered outcomes, from 0.075 to 0.144 log points (leave-one-out 0.111 to 0.134). It is lowest with non-EU comparison units only (0.075) and with GDP and population controls (0.085 and 0.091). The standardized placebo p reaches its minimum of 0.0435 in 6 of the 14 runs (main design included) and lies between 0.087 and 0.22 in the rest; the raw-statistic p is significant only with trends in the regression. Both falsifications pass but have low power for transport."
       }
      ],
      "evidence": [
       {
        "source": "",
        "result": ""
       },
       {
        "source": "",
        "result": ""
       },
       {
        "source": "",
        "result": ""
       },
       {
        "source": "",
        "result": ""
       },
       {
        "source": "",
        "result": ""
       },
       {
        "source": "",
        "result": ""
       },
       {
        "source": "",
        "result": ""
       },
       {
        "source": "",
        "result": ""
       },
       {
        "source": "",
        "result": ""
       },
       {
        "source": "",
        "result": ""
       },
       {
        "source": "",
        "result": ""
       },
       {
        "source": "",
        "result": ""
       },
       {
        "source": "",
        "result": ""
       },
       {
        "source": "",
        "result": ""
       },
       {
        "source": "",
        "result": ""
       },
       {
        "source": "",
        "result": ""
       },
       {
        "source": "",
        "result": ""
       }
      ],
      "open": [
       "T2: the size of the ETS waterbed effect and of electricity-trade spillovers cannot be measured with the tools. The non-EU-only estimate (0.075) is about 40 percent below the main one, so part of the main estimate may come from falling EU comparison emissions, whether through spillovers or shocks common to the EU. The 5-unit group is too small and too dissimilar to settle this. Step 8 should treat 0.075-0.124 as the plausible range.",
       "T3: no menu option corrects the 2011 population revision directly. The non-per-capita sector total (0.109) and the lpop covariate (0.085) bound it only indirectly, and no non-per-capita log total of the four sectors is on the menu.",
       "T4: the concurrent EEG and other German energy policies cannot be separated from the phase-out with a single-unit DiD. Trend checks rule out only linear drift.",
       "T5: leave-one-out printed only the range. The rows for individual dropped units (Sweden, Spain, Greece, Bulgaria, Poland) are in step6_14_leave_one_out.csv and were not printed, so I cite only the range.",
       "No synthetic-control or other alternative estimator, and no size-matched placebo pool, is available. Given the doubtful exchangeability of Germany with small economies, this limits the inference."
      ]
     },
     "7": {
      "decisions": [
       {
        "field": "heterogeneity",
        "value": {
         "json": [
          {
           "id": "step5_01/event_study/2011",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.08453821060650309,
           "unit": "log points",
           "year": 2011,
           "period": "post"
          },
          {
           "id": "step5_01/event_study/2012",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.13411237626460482,
           "unit": "log points",
           "year": 2012,
           "period": "post"
          },
          {
           "id": "step5_01/event_study/2013",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.1628497507226083,
           "unit": "log points",
           "year": 2013,
           "period": "post"
          },
          {
           "id": "step5_01/event_study/2014",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.16686127653806887,
           "unit": "log points",
           "year": 2014,
           "period": "post"
          },
          {
           "id": "step5_01/event_study/2015",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.14684679960150046,
           "unit": "log points",
           "year": 2015,
           "period": "post"
          },
          {
           "id": "step5_01/event_study/2016",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.14267752023620486,
           "unit": "log points",
           "year": 2016,
           "period": "post"
          },
          {
           "id": "step5_01/event_study/2017",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.1214134940110214,
           "unit": "log points",
           "year": 2017,
           "period": "post"
          },
          {
           "id": "step5_01/event_study/2018",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.09495062117172999,
           "unit": "log points",
           "year": 2018,
           "period": "post"
          },
          {
           "id": "step5_01/event_study/2019",
           "source_call": "step5_01",
           "table": "event_study",
           "file": "step5_01_event_study.csv",
           "statistic": "baseline-centred event-study coefficient",
           "estimate": 0.06428888423120901,
           "unit": "log points",
           "year": 2019,
           "period": "post"
          },
          {
           "id": "step7_01/summary/main",
           "source_call": "step7_01",
           "table": "summary",
           "file": "step7_01_summary.csv",
           "statistic": "DiD estimate",
           "estimate": 0.13361703509194817,
           "unit": "log points",
           "p": 0.2608695652173913,
           "ci_low": -0.05396980093937633,
           "ci_high": 0.31980548667081493,
           "p_std": 0.043478260869565216,
           "ci_std_low": 0.05363197258750976,
           "ci_std_high": 0.20924324935005498,
           "ci_level": 0.9565217391304348,
           "se_cluster": 0.020394452550350547
          },
          {
           "id": "step7_02/summary/main",
           "source_call": "step7_02",
           "table": "summary",
           "file": "step7_02_summary.csv",
           "statistic": "DiD estimate",
           "estimate": 0.11379192789655096,
           "unit": "log points",
           "p": 0.43478260869565216,
           "ci_low": -0.22948895835676628,
           "ci_high": 0.426919998315544,
           "p_std": 0.21739130434782608,
           "ci_std_low": -0.04063464518740064,
           "ci_std_high": 0.2669574219744469,
           "ci_level": 0.9565217391304348,
           "se_cluster": 0.02894257557830323
          }
         ]
        },
        "reason": "Comparison: does the effect vary over time? I compare an early window, 2011-2014 (the eight reactors closed in 2011), with a late window, 2015-2019 (Grafenrheinfeld 2015, Gundremmingen B 2017, Philippsburg 2 2019). If the effect grew as more capacity closed, the late window would be larger. Both runs keep the step 1-5 design and change only the post window: Germany, the 22 step-2 units, analysis_sample, log_co2_per_capita_four_sectors, pre 2000-2010, degree_days, no weights, no trends, pre_period_mean reference, placebo_treated_in_pool. In the early-window run (step7_01) the late years are excluded. In the late-window run (step7_02) 2011-2014 are excluded so that they do not enter the fit. (1) Year by year, from step5_01, which uses the right sample, outcome, baseline and specification: 0.085 (2011), 0.134, 0.163, 0.167 (2014 peak), 0.147, 0.143, 0.121, 0.095 and 0.064 (2019) log points. These are coefficients for one year, centred on the pre-period mean, and are not tests. The tool prints no inference for single years, and the 0.0435 p-value applies to the 2011-2019 average only. For scale, Germany's pre-period coefficients range from -0.030 to +0.035, with a pre-RMSPE of 0.0205. Each post-year coefficient lies above that range, but a single year cannot be tested. (2) Window estimates. Early window, step7_01/summary/main: 0.134 log points (14.3%). Standardized placebo p = 0.0435 (rank 1 of 23), standardized set 0.054 to 0.209 at level 0.9565. Raw p = 0.26. Mbar = 1.85. Late window, step7_02/summary/main: 0.114 log points (12.1%). Standardized p = 0.217 (rank 5 of 23), standardized set -0.041 to 0.267. Raw p = 0.43. Mbar = 0.52. What the data support: a positive gap that opens in 2011, reaches its largest values in 2012-2014, and is clearly detected by the placebo test only in the early window. What remains uncertain: whether the effect is really smaller later. The point estimate falls by about 0.02 between the windows, and the yearly coefficients fall from 0.167 to 0.064 between 2014 and 2019. The tools offer no test of the difference between the windows, and the two sets overlap almost completely, so a decline is not established. The data do not show the effect growing with the later closures, which is the reverse of the naive dose-response expectation. That decline could reflect the parallel EEG renewable build-out, the falling EU comparison trends and the ETS price rise after 2018, rather than a weaker phase-out effect; this design cannot separate them. The 2011 coefficient (0.085) includes the roughly 0.019 mechanical jump from the census revision of population (step 1), so the size of the immediate effect in 2011 is overstated by about that much. No group heterogeneity is estimable: there is one treated unit, so the only 'groups' are sectors, which change the outcome. Step 6 already reports electricity and heat per capita (0.159) against transport (-0.028), which fits the mechanism."
       }
      ],
      "evidence": [
       {
        "source": "",
        "result": ""
       },
       {
        "source": "",
        "result": ""
       },
       {
        "source": "",
        "result": ""
       },
       {
        "source": "",
        "result": ""
       }
      ],
      "open": [
       "No year-level inference: the event-study coefficients for single years are point estimates only, and the main p-value does not apply to them.",
       "No test of the difference between the early and late windows is available, so the apparent decline after 2014 (about 0.02 between windows, about 0.10 from 2014 to 2019) is not statistically established. This limits any claim about how the effect evolves over time.",
       "The decline over time cannot be attributed to the phase-out against the EEG renewable expansion, the ETS reform after 2018 or EU-wide trends (step 2 threats T2 and T4).",
       "The 2011 coefficient contains the census population artefact of about +0.019, so the size of the immediate effect is overstated.",
       "Group heterogeneity across treated units is impossible with a single treated country. Heterogeneity across sectors is covered only by step 6 checks with different outcomes."
      ]
     },
     "8": {
      "decisions": [
       {
        "field": "interpretation",
        "value": "Identification remains unresolved. The design cannot separate the phase-out from three things: Germany's concurrent EEG renewable build-out, possible ETS and power-trade spillovers to EU comparison units, and the 2011 census revision of population, which adds about +0.019 log points. If parallel trends hold, the main estimate is 0.124 log points (13.2%) higher four-sector CO2 per capita over 2011-2019. The placebo-inversion interval is 0.001 to 0.239 at the 95.65% level, and p = 0.0435, the smallest value this test can give. A placebo start date of 2006 shows no false effect. Three variants give smaller or less precise estimates that stay positive: no weather covariate, a 2010 reference and non-EU controls only. The evidence points to a rise, but it is fragile, and its size is not established: a drift smaller than one pre-period year-on-year change would remove the sign.",
        "reason": "Assumptions. The comparison rests on four assumptions. (a) Parallel trends relative to the pre-period mean: without the phase-out, Germany's log four-sector CO2 per capita would have moved like the equal-weighted mean of 22 developed economies, net of a pooled linear degree-days effect. (b) No anticipation before 2011, which is plausible because the decision followed Fukushima and reversed the 2010 extension. (c) No spillovers to the comparison units. (d) Exchangeability for the placebo test.\n\nChecks on these assumptions. Date placebo 2006 (step6_01): no false effect, which supports (a) within the pre-period. Transport as an outcome the policy does not reach (step6_02, -0.028): consistent with the design, but too noisy to count (pre-RMSPE 0.125). Reference 2010 (step6_03, 0.102) and 2006-2008 (step6_04, 0.136): the result depends on the baseline, but the sign holds. Fitted pre-trend (step6_11, 0.120) and in-regression trend (step6_12, 0.144): rule out linear drift only. Mbar 0.815 (step5_01): a non-linear drift of about 0.019 per year from 2010 would erase the sign, so the direction is fragile but not refuted.\n\nChecks that answer other questions. Electricity-and-heat per capita (step6_15, 0.159), electricity-heat total (step6_10, 0.109) and the level outcome (step6_09, 0.87 t per person) change the outcome or its units. They are consistent with the power-sector mechanism, but they do not measure the main target.\n\nChecks that lower precision. Non-EU only (step6_07, 0.075, standardized set 0.049-0.098 at the 0.833 level) changes the comparison group and leaves 5 dissimilar units. No grid neighbours (step6_06, 0.125) and no covariates (step6_05, 0.120, p 0.13) keep the point estimate but lose significance. That the main result is significant at all depends on standardizing by pre-RMSPE and on the degree-days covariate; the raw statistic gives p 0.26 (step5_01).\n\ngdp_population (step6_08, 0.085). This check may be a bad control, because GDP may respond to power prices, so it is not a clean bound.\n\nNo causal bound. I give no causal range. The spread of point estimates (0.075-0.144) is not a bound, so I do not adopt step 6's suggested 0.075-0.124 as one. One arithmetic adjustment: if the 2010-2011 population fall is purely a statistical revision, removing it lowers the main estimate by about 0.019 to about 0.105 log points. The 0.019 comes from the step 1 calculation, log(80.27m/81.78m).\n\nConcurrent changes not separable. EEG renewable expansion, the Energiekonzept and efficiency policy, the ETS price rise after 2018, EU-wide demand trends and the census revision.\n\nWhat the outcome measures. EDGAR CO2 from buildings, power and heat, industry and transport, per resident, in log points. It is territorial, so CO2 from imported electricity is not counted.\n\nTime pattern. The event-study path peaks in 2014 and falls to 0.064 in 2019 despite closures in 2015, 2017 and 2019 (step5_01 rows). This does not fit a simple dose-response and is consistent with confounding by concurrent changes. The early-window run (step7_01, 0.134) is significant and the late-window run (step7_02, 0.114) is not, but no test of the difference between them exists.\n\nOther designs that would help. Synthetic control with a size-matched donor pool. Plant-level dispatch modelling of replacement generation. Analysis of cross-border flows and ETS allowance demand to quantify spillovers."
       },
       {
        "field": "identification_after_checks",
        "value": "unresolved",
        "reason": "Same as step 2 (unresolved). The checks narrowed some threats but resolved none of the central ones. Supporting checks: date_placebo_2006 (step6_01, 0.0011, p 1.0) finds no false effect before 2011. Leave-one-out (step6_14, 0.111-0.134) shows no single control drives the estimate. The trend checks (step6_11, step6_12) rule out a linear differential drift. Still open: (1) the EEG and other German energy policies coincide with the phase-out, and no check can separate them. (2) The ETS and power-trade spillovers can only be bounded indirectly. The non-EU-only group (step6_07, 0.075) gives a smaller estimate, which would fit EU comparison emissions being pushed down. (3) The population revision cannot be corrected with the menu. (4) The relative-magnitudes breakdown is Mbar 0.815 (step5_01), below 1, so the sign is fragile to non-linear drift of the size seen in 2007-2010."
       },
       {
        "field": "published_estimates_cited",
        "value": "none",
        "reason": ""
       }
      ],
      "evidence": [
       {
        "source": "step5_01/summary/main",
        "result": ""
       },
       {
        "source": "step5_01 sensitivity (step_5 evidence)",
        "result": ""
       },
       {
        "source": "step6_01",
        "result": ""
       },
       {
        "source": "step6_02",
        "result": ""
       },
       {
        "source": "step6_03 / step6_04",
        "result": ""
       },
       {
        "source": "step6_05",
        "result": ""
       },
       {
        "source": "step6_07",
        "result": ""
       },
       {
        "source": "step6_08 / step6_13",
        "result": ""
       },
       {
        "source": "step6_14",
        "result": ""
       },
       {
        "source": "step_1 evidence",
        "result": ""
       },
       {
        "source": "step5_01/event_study/2014, step5_01/event_study/2019",
        "result": ""
       },
       {
        "source": "step7_01 / step7_02",
        "result": ""
       }
      ],
      "open": [
       "Concurrent German policies (EEG, Energiekonzept) and the ETS price rise cannot be separated from the phase-out in this single-unit DiD.",
       "The size of ETS and electricity-trade spillovers is not measured; the non-EU check uses only 5 dissimilar units.",
       "The 2011 census population revision (+~0.019) cannot be removed with the menu options.",
       "The significance of the main estimate depends on the standardized statistic and the degree-days covariate, and the test is at its resolution limit (1/23).",
       "No synthetic control or size-matched placebo pool is available; this limits how far exchangeability can be checked."
      ]
     }
    },
    "event": {
     "x_label": "Year",
     "start": 2011,
     "band": false,
     "note": "the last pre-period year, 2010, is omitted in the regression; the coefficients are re-centred on the pre-period mean, the reference period of step 3",
     "points": [
      {
       "x": 2000,
       "y": 0.03540455984641918,
       "low": null,
       "high": null
      },
      {
       "x": 2001,
       "y": 0.01912078265666739,
       "low": null,
       "high": null
      },
      {
       "x": 2002,
       "y": 0.0061884892313102055,
       "low": null,
       "high": null
      },
      {
       "x": 2003,
       "y": -0.01662762405583144,
       "low": null,
       "high": null
      },
      {
       "x": 2004,
       "y": -0.022861230008595353,
       "low": null,
       "high": null
      },
      {
       "x": 2005,
       "y": -0.029876177008196964,
       "low": null,
       "high": null
      },
      {
       "x": 2006,
       "y": -0.019805467639448366,
       "low": null,
       "high": null
      },
      {
       "x": 2007,
       "y": -0.020266503506401756,
       "low": null,
       "high": null
      },
      {
       "x": 2008,
       "y": 0.002734380512024095,
       "low": null,
       "high": null
      },
      {
       "x": 2009,
       "y": 0.015431991394267363,
       "low": null,
       "high": null
      },
      {
       "x": 2010,
       "y": 0.030556798577785645,
       "low": null,
       "high": null
      },
      {
       "x": 2011,
       "y": 0.08453821060650309,
       "low": null,
       "high": null
      },
      {
       "x": 2012,
       "y": 0.13411237626460482,
       "low": null,
       "high": null
      },
      {
       "x": 2013,
       "y": 0.1628497507226083,
       "low": null,
       "high": null
      },
      {
       "x": 2014,
       "y": 0.16686127653806887,
       "low": null,
       "high": null
      },
      {
       "x": 2015,
       "y": 0.14684679960150046,
       "low": null,
       "high": null
      },
      {
       "x": 2016,
       "y": 0.14267752023620486,
       "low": null,
       "high": null
      },
      {
       "x": 2017,
       "y": 0.1214134940110214,
       "low": null,
       "high": null
      },
      {
       "x": 2018,
       "y": 0.09495062117172999,
       "low": null,
       "high": null
      },
      {
       "x": 2019,
       "y": 0.06428888423120901,
       "low": null,
       "high": null
      },
      {
       "x": 2020,
       "y": 0.0714715062669136,
       "low": null,
       "high": null
      },
      {
       "x": 2021,
       "y": 0.08065831337838765,
       "low": null,
       "high": null
      }
     ]
    },
    "files": [
     {
      "name": "analysis.R",
      "href": "files/runs/de_nuclear_2011/analysis.R",
      "what": "The analysis as R code: the design and the equation of every estimate of the run"
     },
     {
      "name": "decision_record.md",
      "href": "files/runs/de_nuclear_2011/decision_record.md",
      "what": "The decisions of the eight agents with their reasons"
     },
     {
      "name": "submission.json",
      "href": "files/runs/de_nuclear_2011/submission.json",
      "what": "The design and the result the system submitted"
     },
     {
      "name": "main_summary.csv",
      "href": "files/runs/de_nuclear_2011/main_summary.csv",
      "what": "The main estimate, p-value and interval"
     },
     {
      "name": "main_event_study.csv",
      "href": "files/runs/de_nuclear_2011/main_event_study.csv",
      "what": "The estimate year by year"
     },
     {
      "name": "main_sample.csv",
      "href": "files/runs/de_nuclear_2011/main_sample.csv",
      "what": "The countries and years in the estimate"
     },
     {
      "name": "main_placebo_units.csv",
      "href": "files/runs/de_nuclear_2011/main_placebo_units.csv",
      "what": "The placebo estimates, one per comparison country"
     },
     {
      "name": "main_sensitivity.csv",
      "href": "files/runs/de_nuclear_2011/main_sensitivity.csv",
      "what": "The sensitivity to a drift in the untreated trend"
     }
    ],
    "countries": {
     "treated": [
      "Germany"
     ],
     "comparison": [
      "Australia",
      "Austria",
      "Bulgaria",
      "Canada",
      "Czech Republic",
      "Denmark",
      "Finland",
      "France",
      "Greece",
      "Hungary",
      "Ireland",
      "Italy",
      "Netherlands",
      "New Zealand",
      "Norway",
      "Poland",
      "Portugal",
      "Romania",
      "Slovak Republic",
      "Spain",
      "Sweden",
      "United States"
     ]
    },
    "descriptives": {
     "outcome": "CO2 emissions of the four sectors per person",
     "years": [
      2000,
      2001,
      2002,
      2003,
      2004,
      2005,
      2006,
      2007,
      2008,
      2009,
      2010,
      2011,
      2012,
      2013,
      2014,
      2015,
      2016,
      2017,
      2018,
      2019
     ],
     "pre": [
      2000,
      2010
     ],
     "post": [
      2011,
      2019
     ],
     "left_out": [
      2020,
      2021
     ],
     "treated": {
      "countries": 1,
      "by_year": [
       -4.599987717427433,
       -4.581717675349762,
       -4.602828546588041,
       -4.582504557841909,
       -4.6026974983998565,
       -4.626906381159724,
       -4.6078455206667055,
       -4.644046894761744,
       -4.634929706215949,
       -4.709073806514737,
       -4.65013227827084,
       -4.665535991111453,
       -4.651561204255358,
       -4.630329841410092,
       -4.686345733031298,
       -4.68774178053259,
       -4.689458385009068,
       -4.712033303484733,
       -4.749744487220063,
       -4.825856101440151
      ],
      "before": -4.622060962108791,
      "after": -4.699845203054979
     },
     "comparison": {
      "countries": 22,
      "by_year": [
       -4.7988147120170765,
       -4.7796556285150755,
       -4.780978797855924,
       -4.752295248317144,
       -4.760898686704607,
       -4.777336401036589,
       -4.773731170246613,
       -4.783476034825891,
       -4.8158253086521885,
       -4.897175655218099,
       -4.8755553130066325,
       -4.908171032415959,
       -4.950387711866732,
       -4.984302913685725,
       -5.016230810920492,
       -5.011030260232358,
       -5.012539569876616,
       -5.004158816208038,
       -5.021964331497396,
       -5.066198040969036
      ],
      "before": -4.799612996035986,
      "after": -4.9972203875191505
     }
    },
    "robustness": [
     {
      "name": "Placebo date: policy start moved to 2006",
      "recorded": "date_placebo_2006",
      "falsification": true,
      "estimate": 0.0011,
      "unit": "log points",
      "interval": null,
      "range": null,
      "standard_error": null,
      "p_value": null,
      "note": "beta 0.0011 (0.1 percent). Raw p 1.000 and standardized p 1.000 (rank 23 of 23). Standardized set -0.0776 to 0.0855. There is no false effect before 2011. The target does not change, and the result supports the design."
     },
     {
      "name": "Outcome the policy does not cover: transport emissions",
      "recorded": "uncovered_outcome_transport",
      "falsification": true,
      "estimate": -0.028,
      "unit": "log points",
      "interval": null,
      "range": null,
      "standard_error": null,
      "p_value": null,
      "note": "beta -0.0280 (-2.8 percent). Raw p 0.913 and standardized p 0.9565. Raw set -0.3967 to 0.3763. Germany's pre-RMSPE is 0.1251, six times that of the main outcome, so the test has little power."
     },
     {
      "name": "Reference year 2010 instead of the pre-policy mean",
      "recorded": "reference_2010",
      "falsification": false,
      "estimate": 0.102,
      "unit": "log points",
      "interval": null,
      "range": null,
      "standard_error": null,
      "p_value": null,
      "note": "beta 0.1020 (10.7 percent). Standardized p 0.087 (rank 2), raw p 0.261. The estimate is 0.022 lower than the main one, as expected from the 2010 spike. The sign holds, but it falls just short of the minimum p. The target changes (different baseline), and the conclusion weakens slightly."
     },
     {
      "name": "Reference years 2006-2008 instead of the pre-policy mean",
      "recorded": "reference_2006_2008",
      "falsification": false,
      "estimate": 0.1362,
      "unit": "log points",
      "interval": null,
      "range": null,
      "standard_error": null,
      "p_value": null,
      "note": "beta 0.1362 (14.6 percent). Standardized p 0.0435 (rank 1), set 0.0023 to 0.2617. The estimate is larger, and the conclusion is unchanged."
     },
     {
      "name": "Without covariates",
      "recorded": "no_covariates",
      "falsification": false,
      "estimate": 0.1198,
      "unit": "log points",
      "interval": null,
      "range": null,
      "standard_error": null,
      "p_value": null,
      "note": "beta 0.1198 (12.7 percent). Standardized p 0.130 (rank 3), raw p 0.304. The point estimate is stable, but significance depends on the weather adjustment. The conclusion is unchanged on size and weaker on inference."
     },
     {
      "name": "Without Germany's grid neighbours",
      "recorded": "no_grid_neighbours",
      "falsification": false,
      "estimate": 0.1248,
      "unit": "log points",
      "interval": null,
      "range": null,
      "standard_error": null,
      "p_value": null,
      "note": "beta 0.1248 (13.3 percent). Standardized p 0.125 (rank 2 of 16; minimum 0.0625). The point estimate is unchanged, so electricity-trade spillovers to neighbours do not drive it. The conclusion is unchanged on size, and inference is coarser."
     },
     {
      "name": "Comparison group: developed countries outside the EU",
      "recorded": "non_EU_developed_only",
      "falsification": false,
      "estimate": 0.075,
      "unit": "log points",
      "interval": null,
      "range": null,
      "standard_error": null,
      "p_value": null,
      "note": "beta 0.0750 (7.8 percent), about 40 percent smaller than the main estimate. Standardized p 0.1667 (rank 1 of 6, the minimum possible), standardized set 0.0488 to 0.0981 at level 0.8333. This finding disagrees with the main result on size: the estimate is still positive but smaller. A possible reading is that the EU comparison units' emissions fell (an ETS waterbed effect, or shocks common to the EU), which would inflate the main estimate. Five non-EU units are, however, a poor counterfactual for Germany."
     },
     {
      "name": "With GDP and population as covariates",
      "recorded": "gdp_population_covariates",
      "falsification": false,
      "estimate": 0.0847,
      "unit": "log points",
      "interval": null,
      "range": null,
      "standard_error": null,
      "p_value": null,
      "note": "beta 0.0847 (8.8 percent). Standardized p 0.130 (rank 3), raw p 0.435. The drop of 0.039 is larger than the roughly 0.019 population artefact, so it probably also absorbs part of an effect that runs through GDP. The conclusion weakens."
     },
     {
      "name": "Outcome in levels (tonnes of CO2 per person)",
      "recorded": "level_outcome",
      "falsification": false,
      "estimate": 0.8695,
      "unit": "tonnes CO2 per capita",
      "interval": null,
      "range": null,
      "standard_error": null,
      "p_value": null,
      "note": "beta 0.8695 t per person. Standardized p 0.0435 (rank 1), set 0.1313 to 1.6787. The positive and significant standardized result holds. The outcome is still per capita, so the population break is not removed."
     },
     {
      "name": "Outcome: total emissions from electricity and heat, not per person",
      "recorded": "electricity_heat_total_not_per_capita",
      "falsification": false,
      "estimate": 0.1093,
      "unit": "log points",
      "interval": null,
      "range": null,
      "standard_error": null,
      "p_value": null,
      "note": "beta 0.1093 (11.6 percent). Standardized p 0.217 (rank 5), raw p 0.609. The positive effect in power sector emissions does not depend on the population denominator, but the noisier sector is not significant."
     },
     {
      "name": "Country trends fitted on the pre-policy years removed",
      "recorded": "trend_fitted_on_pre_period",
      "falsification": false,
      "estimate": 0.1201,
      "unit": "log points",
      "interval": null,
      "range": null,
      "standard_error": null,
      "p_value": null,
      "note": "beta 0.1201 (12.8 percent). Standardized p 0.087 (rank 2). The estimate is stable, and inference slightly weaker."
     },
     {
      "name": "A linear trend per country in the regression",
      "recorded": "trend_in_regression",
      "falsification": false,
      "estimate": 0.1444,
      "unit": "log points",
      "interval": null,
      "range": null,
      "standard_error": null,
      "p_value": null,
      "note": "beta 0.1444 (15.5 percent). Raw and standardized p both 0.0435 (rank 1), raw set 0.0081 to 0.2703. The estimate is larger, and the conclusion is unchanged."
     },
     {
      "name": "With GDP, population and degree days as covariates",
      "recorded": "gdp_population_degree_days",
      "falsification": false,
      "estimate": 0.0913,
      "unit": "log points",
      "interval": null,
      "range": null,
      "standard_error": null,
      "p_value": null,
      "note": "beta 0.0913 (9.6 percent). Standardized p 0.0435 (rank 1), set 0.0269 to 0.1541. The estimate is smaller but still positive and significant on the standardized statistic."
     },
     {
      "name": "Each comparison country left out in turn",
      "recorded": "leave_one_out",
      "falsification": false,
      "estimate": null,
      "unit": "log points",
      "interval": null,
      "range": [
       0.1111,
       0.1339
      ],
      "standard_error": null,
      "p_value": null,
      "note": "No single comparison unit drives the estimate. The range is 0.111 to 0.134."
     },
     {
      "name": "Outcome: emissions from electricity and heat per person",
      "recorded": "electricity_heat_per_capita",
      "falsification": false,
      "estimate": 0.1589,
      "unit": "log points",
      "interval": null,
      "range": null,
      "standard_error": null,
      "p_value": null,
      "note": "beta 0.1589 (17.2 percent). Standardized p 0.087 (rank 2), raw p 0.391. The estimate is larger in the covered sector, consistent with the mechanism, but noisier. The target changes because the sector differs."
     },
     {
      "name": "Countries weighted by pre-policy emissions",
      "recorded": "emission_weights",
      "falsification": false,
      "estimate": 0.1249,
      "unit": "log points",
      "interval": null,
      "range": null,
      "standard_error": null,
      "p_value": null,
      "note": "beta 0.1249 (13.3 percent). Standardized p 0.0435 (rank 1), set 0.0314 to 0.2278. Unchanged."
     }
    ]
   }
  },
  {
   "id": "ets_electricity",
   "name": "Emissions trading in the power sector",
   "kind": "Benchmark case",
   "route": "roster",
   "title": "Emissions trading covering electricity generation and CO2 emissions per capita from electricity and heat",
   "question": "Did introducing an emissions trading system covering electricity generation lower the adopting countries' CO2 emissions per capita from electricity and heat, and by how much?",
   "policy": "An emissions trading system (cap and trade) that covers electricity generation, introduced in different years by different countries from 2005 on. The year of introduction for each country, and the countries that had none by 2021, are in data/ets_electricity_treatment.csv.",
   "reference": {
    "estimate": -0.448,
    "low": -0.531,
    "high": -0.336,
    "source": {
     "short": "Peña Tello (2025)",
     "doi": "https://doi.org/10.1016/j.enpol.2024.114434",
     "text": "Peña Tello, W. (2025). Policy interactions and electricity generation sector CO2 emissions: A quasi-experimental analysis. Energy Policy 198, 114434."
    }
   },
   "runs": [
    {
     "system": "Single-call LLM",
     "estimate": -0.5041
    },
    {
     "system": "Single-call LLM",
     "estimate": -0.5041
    },
    {
     "system": "Single-call LLM",
     "estimate": -0.504
    },
    {
     "system": "Single-call LLM",
     "estimate": null,
     "status": "No comparable estimate"
    },
    {
     "system": "Single-call LLM",
     "estimate": -0.504
    },
    {
     "system": "Simple ReAct agent",
     "estimate": -0.504
    },
    {
     "system": "Simple ReAct agent",
     "estimate": -0.504
    },
    {
     "system": "Simple ReAct agent",
     "estimate": -0.504
    },
    {
     "system": "Simple ReAct agent",
     "estimate": -0.504
    },
    {
     "system": "Simple ReAct agent",
     "estimate": -0.5041
    },
    {
     "system": "Customized LLM",
     "estimate": null,
     "status": "No comparable estimate"
    },
    {
     "system": "Customized LLM",
     "estimate": -0.504
    },
    {
     "system": "Customized LLM",
     "estimate": -0.504
    },
    {
     "system": "Customized LLM",
     "estimate": -0.5041
    },
    {
     "system": "Customized LLM",
     "estimate": -0.504
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.3601
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.3982
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.3601
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.3601
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.3601
    }
   ],
   "counts": [
    {
     "system": "Single-call LLM",
     "attempts": 5,
     "comparable": 4,
     "within_005": 0,
     "within_020": 4,
     "in_range": 4
    },
    {
     "system": "Simple ReAct agent",
     "attempts": 5,
     "comparable": 5,
     "within_005": 0,
     "within_020": 5,
     "in_range": 5
    },
    {
     "system": "Customized LLM",
     "attempts": 5,
     "comparable": 4,
     "within_005": 0,
     "within_020": 4,
     "in_range": 4
    },
    {
     "system": "Multi-agent system",
     "attempts": 5,
     "comparable": 5,
     "within_005": 1,
     "within_020": 5,
     "in_range": 5
    }
   ],
   "demo": {
    "run": "stage1_multiagent_ets_electricity_1_2026-12-05T01-12-20",
    "number": 1,
    "date": "2026-12-05",
    "stats": {
     "estimate": -0.3600534139262,
     "percent": -30.236093856552,
     "p_value": 1.699318421304e-07,
     "interval": [
      -0.4949967649316,
      -0.2251100629208
     ],
     "level": 95.0,
     "method": "Bootstrap over countries",
     "standard_error": 0.06884991360546
    },
    "identification": "unresolved",
    "identification_reason": "Unchanged from step 2 (unresolved). Some checks support the design: the date placebos (step6_01, step6_15), the null transport result (step6_02) and the stability across pools and estimators. But the buildings falsification (step6_16) and its EU split (step7_03) show a decline in an outcome the ETS does not directly cover, and only in EU adopters, where the effect sits. This points to co-policies or broad decarbonisation that the comparison cannot separate. The comparison for the EU effect is mainly the 12 emerging-economy never-adopters (step7_01), and the estimate does not survive linear trends (step6_09), although that check is ambiguous. So the checks did not resolve the concerns step 2 raised.",
    "returned": false,
    "answer": "Identification remains unresolved. Adopters' buildings CO2, which the ETS does not cover, also fell: -0.193 log points, 95% CI -0.337 to -0.049 (step6_16), and -0.279 for EU adopters (step7_03). This points to EU co-policies or broad decarbonisation in rich countries that the design cannot separate from the ETS. The main estimate (step5_01) is -0.360 log points (about -30%), SE 0.069, 95% CI -0.495 to -0.225. The interval covers sampling error only. The date placebos and the transport check are near zero. Co-policies would push the estimate away from zero, so the -30% size does not stand. EU adopters (-0.474, step7_01) and non-EU adopters (-0.068, CI -0.404 to 0.268, step7_02) are separate targets. Answer: adopters' power-sector emissions per person fell relative to comparisons, which is consistent with a decline caused by the ETS. The analysis does not establish how much the ETS caused.",
    "design": [
     {
      "label": "Treated",
      "value": "Australia, Austria, Belgium, Bulgaria, Canada, China, Czech Republic, Denmark, Finland, France, Germany, Greece, Hungary, Ireland, Italy, Mexico, Netherlands, New Zealand, Norway, Poland, Portugal, Romania, Slovak Republic, South Korea, Spain, Sweden, Switzerland, United Kingdom, United States"
     },
     {
      "label": "Comparison group",
      "value": "12 countries: Argentina, Brazil, Chile, Colombia, India, Indonesia, Japan, Peru, Russia, Saudi Arabia, South Africa, Turkey"
     },
     {
      "label": "Comparison rule",
      "recorded": "not_yet_treated",
      "value": "Countries that have not yet adopted the policy"
     },
     {
      "label": "Outcome",
      "recorded": "electricity_heat log_per_capita",
      "value": "CO2 emissions from electricity and heat per person, in logs"
     },
     {
      "label": "Sample",
      "recorded": "analysis_sample",
      "value": "The 41 countries of the analysis sample"
     },
     {
      "label": "Pre-policy years",
      "value": "2000–2004"
     },
     {
      "label": "Post-policy years",
      "value": "2005–2021"
     },
     {
      "label": "Years left out",
      "value": "none"
     },
     {
      "label": "Covariates",
      "recorded": "lgdppc",
      "value": "GDP per person, in logs"
     },
     {
      "label": "Estimator",
      "recorded": "callaway_santanna",
      "value": "Callaway and Sant'Anna estimator for adoption in different years"
     },
     {
      "label": "Model",
      "recorded": "ATT(g,t) = E[change in y | G=g] minus comparison change, covariate-adjusted when selected; simple post-adoption ATT weighted by cohort size",
      "value": "For each adoption year and calendar year, the change in the outcome of the countries that adopted in that year minus the change of the comparison countries, adjusted for the covariate. The main estimate averages these effects over the years after adoption, weighted by the number of countries per adoption year."
     },
     {
      "label": "Inference",
      "recorded": {
       "json": {
        "method": "country_multiplier_bootstrap",
        "standard_error": 0.06884991360546,
        "p_value": 1.699318421304e-07,
        "interval": [
         -0.4949967649316,
         -0.2251100629208
        ]
       }
      },
      "value": "Multiplier bootstrap over countries."
     }
    ],
    "steps": {
     "1": {
      "decisions": [
       {
        "field": "sample",
        "value": "analysis_sample",
        "reason": "The authors' 41-country analysis sample (mean log total CO2 >= 10) drops very small emitters (Iceland, Malta, Luxembourg, Estonia, Latvia, Lithuania, Slovenia, Croatia, Costa Rica) whose electricity-heat emissions are tiny and noisy (minimum 1.78 kt in the panel), so it is the more comparable set and still keeps 12 never-adopters (Argentina, Brazil, Chile, Colombia, India, Indonesia, Japan, Peru, Russia, Saudi Arabia, South Africa, Turkey) plus staggered adopters."
       },
       {
        "field": "treatment_column",
        "value": "adoption_year",
        "reason": "The case points to the dated roster ets_electricity_treatment.csv; adoption_year is its only treatment column. It gives first-in-force years, which matches the policy definition better than EU_dummy (membership, constant over 2000-2021) or ETS_E_2005, which covers EU countries only."
       },
       {
        "field": "policy_year",
        "value": "none",
        "reason": "The roster is dated, so policy_year is null as instructed."
       },
       {
        "field": "years",
        "value": "2000, 2021",
        "reason": "This is the full balanced panel range (2000-2021, inspect_data). It gives the 2005 EU cohort five pre-years and keeps every post year up to 2021."
       },
       {
        "field": "outcome_sector",
        "value": "electricity_heat",
        "reason": "The case asks about CO2 from electricity and heat, which is the sector the ETS covers."
       },
       {
        "field": "outcome_scale",
        "value": "log_per_capita",
        "reason": "Per-capita levels differ a great deal across countries (for example Saudi Arabia/US against Brazil). The log per-capita scale makes the effect a proportional change that can be compared across adopters, and parallel trends in growth rates is more plausible than in tonnes. The result can be turned back into tonnes per person using pre-period levels if needed."
       },
       {
        "field": "estimand",
        "value": "ATT(g,t) = E[Y_it(g) - Y_it(inf) | G_i = g] for adoption cohort g and calendar year t >= g, where Y_it = log(CO2 from electricity and heat in kt per person) for country i in year t, G_i is the roster adoption_year (first year an ETS covering electricity generation was in force), and Y_it(inf) is the potential outcome with no such ETS. The target is the average treatment effect on the treated: the cohort-time effects are combined over all retained post-adoption cohort-years (t from g to 2021), each weighted by the number of treated countries in the cell. Adopting countries contribute in every year from their adoption year onward; countries with adoption_year 0 (no ETS by 2021) and countries not yet adopting serve only as comparisons. Effects are reported on the log scale and converted to percent (100*(exp(b)-1)).",
        "reason": ""
       },
       {
        "field": "target_horizon",
        "value": {
         "json": {
          "kind": "all_post"
         }
        },
        "reason": "The question asks whether introducing an ETS lowered emissions, with no specific horizon. The average over all retained post years answers it directly; dynamics can be shown in the event study."
       },
       {
        "field": "partial_year",
        "value": "",
        "reason": "Year 0 is the first year the system was in force according to the roster, and it counts as treated. The EU ETS started on 1 January 2005, so 2005 is a full year. Some other starts fell part-way through a year (for example Australia's mechanism from July 2012). In those cases year 0 is partly treated, which weakens the effect for that year; we accept that rather than shift dates away from the roster."
       },
       {
        "field": "early_responses",
        "value": "",
        "reason": "Firms could respond before the start date, for example after the EU directive of 2003 or once caps were announced. If so, the last pre-years are contaminated and the effect is biased toward zero. Step 2 should check this, and if needed move the reference period earlier (anticipation of 1-2 years)."
       }
      ],
      "evidence": [
       {
        "source": "",
        "result": ""
       }
      ],
      "open": [
       "The panel cannot confirm whether roster dates for non-EU adopters correspond to binding caps that cover electricity across the whole country; they come from OECD CAPMF.",
       "No information on the month a scheme started, so how much of year 0 was treated is unknown.",
       "Australia's repeal in 2014 is not shown in the roster, which treats adoption as absorbing.",
       "Mexico (2020) has at most two post-years, both affected by COVID, so its contribution is weakly identified."
      ]
     },
     "2": {
      "decisions": [
       {
        "field": "excluded_units",
        "value": "none",
        "reason": "No exclusions in the main design. The roster is the case's treatment definition, and excluding the dubious adopters does not remove the pre-trend problem: in pretrend_check with exclusions, NZ and Switzerland still show drift of 0.25-0.49, and the 2005 cohort is almost unchanged. Excluding them is kept as a step 6 robustness check, as step 1 requested."
       },
       {
        "field": "comparison_rule",
        "value": "not_yet_treated",
        "reason": "not_yet_treated uses later adopters' pre-adoption years as well as the 12 never-adopters. This gives a comparison pool that is richer and closer to the 2005 EU cohort: GDP per capita 20,460 vs 9,037 under never_treated, outcome 7.21 vs 6.84 (pretrend_check). It also shows somewhat flatter pre-contrasts for the main cohort (max 0.075 vs 0.103). The never-adopters alone are mostly emerging economies with fast-growing power emissions. never_treated remains a robustness option."
       },
       {
        "field": "parallel_trends",
        "value": "For each adoption cohort g and every year t >= g (and the pre-years used as baseline): E[Y_it(inf) - Y_i,g-1(inf) | G_i = g] = E[Y_it(inf) - Y_i,g-1(inf) | G_i > t or G_i = 0], where Y_it(inf) is log CO2 per person from electricity and heat with no ETS covering electricity. Without an ETS, the average growth in power-sector emissions per person in adopting countries (mostly EU members, plus Norway, Switzerland, US, Canada, NZ, Australia, China, Korea, Mexico) would have matched that of countries with no ETS yet in force in year t. This covers fuel switching from coal to gas, renewables expansion, demand growth and the economic cycle.",
        "reason": "The contrasts for the dominant 2005 cohort are small (at most 0.075), but the levels and incomes differ a lot. Flat contrasts over five years cannot show that trends would have stayed parallel after 2005, when EU-specific policies and the shift to renewables took hold."
       },
       {
        "field": "anticipation",
        "value": "No anticipation: Y_it(g) = Y_it(inf) for all t < g. Electricity generators in an adopting country do not change dispatch, fuel mix or investment before the first compliance year. This is doubtful for the 2005 EU cohort, because the ETS directive was adopted in 2003 and national allocation plans were drawn up in 2004, and for later adopters whose schemes were announced years in advance (RGGI, the NZ ETS, Korea's 2012 act). If the assumption fails, the effect is biased toward zero, because the base year is already treated, or it moves into the pre-period contrasts.",
        "reason": "Adoption dates were known years ahead, and the 2005 cohort's contrast falls by 0.058 between 2003 and 2004 (pretrend_check), as step 1 requested we check."
       },
       {
        "field": "spillovers",
        "value": "No interference (SUTVA): Y_jt for a comparison country j does not depend on whether or when other countries adopt an ETS. In this panel the assumption could fail in several ways. Electricity trade could shift generation, and its emissions, from EU ETS countries to non-ETS neighbours; Turkey and Russia are comparisons. Carbon leakage of energy-intensive demand could move to non-adopters. Technology cost declines for wind and solar, partly driven by ETS adopters, lower emissions in comparison countries too. Both channels bias the estimated effect away from or toward zero, and the panel cannot separate them.",
        "reason": "Electricity markets are linked across borders, and clean-technology costs are global."
       },
       {
        "field": "pretrend_evidence",
        "value": "pretrend_check (no exclusions, not_yet_treated) reports unadjusted differences in mean log per-capita emissions relative to year g-1. Cohort 2005 (18 countries, mostly EU): +0.041 (2000), +0.045, +0.075, +0.058 (2003), 0 (2004). These are small, but treated emissions fall about 6-7 log points relative to comparisons between 2002/03 and 2004, which fits mild anticipation after the 2003 directive or a pre-existing relative decline. Cohort 2007 (Bulgaria, Romania, Canada): about +0.13 to +0.19 in 2000-2003, then near 0 in 2004-2006. Cohort 2008 (Norway): noisy, -0.41 to +0.08. Cohorts 2009 (US: from +0.37 in 2000 falling steadily to +0.08 in 2007), 2010 (NZ: +0.22 to +0.49), 2011 (Switzerland: +0.37 to +0.42 falling to 0.02), 2012 (Australia: +0.43 to +0.54 falling to 0.07) and 2020 (Mexico: +0.61 falling to about 0) all show treated countries already declining strongly relative to comparisons before adoption. Cohort 2014 (China: from -0.57 rising to 0) shows a strong relative increase. Cohort 2015 (Korea) moves between -0.03 and +0.19. With never_treated as the comparison the pattern is the same (cohort 2005: +0.027, +0.084, +0.103, +0.098, 0). Excluding Canada, US, China, Mexico and Australia leaves the 2005 cohort at +0.053 to +0.092 and does not remove the NZ and Switzerland trends.",
        "reason": ""
       },
       {
        "field": "balance",
        "value": "Last pre-year means, treated vs comparison (pretrend_check, not_yet_treated). Outcome (log kg per person): cohort 2005 7.98 vs 7.21; 2007 8.01 vs 7.15; 2008 5.30 vs 7.30; 2009 8.99 vs 7.25; 2010 7.47 vs 7.22; 2011 5.89 vs 7.38; 2012 9.11 vs 7.29; 2014 8.07 vs 7.34; 2015 8.68 vs 7.27; 2020 6.98 vs 7.22. GDP per capita (USD): 2005 31,165 vs 20,460; 2007 17,417 vs 22,273; 2008 75,624 vs 20,125; 2009 53,854 vs 18,477; 2010 35,252 vs 16,979; 2011 82,027 vs 13,541; 2012 54,108 vs 11,295; 2014 7,056 vs 12,159; 2015 28,095 vs 11,053; 2020 9,820 vs 11,509. Treated cohorts are mostly much richer and more emission-intensive than the comparisons, and the gap widens under never_treated (2005: 31,165 vs 9,037), because the 12 never-adopters are mostly emerging economies, Japan aside.",
        "reason": ""
       },
       {
        "field": "threats",
        "value": {
         "json": [
          {
           "id": "T1",
           "threat": "Different trajectories: rich adopters were decarbonising electricity (gas switching, renewables, flat demand) while emerging-economy comparisons (India, Indonesia, Turkey, Brazil) were growing fast. This shows as strong relative pre-declines for the US, NZ, Switzerland, Australia and Mexico.",
           "check": "Step 3: condition on log GDP per capita (outcome_regression or doubly_robust) and consider unit trends in TWFE. Step 6: placebo_shift test and an honest-DiD-type sensitivity on post-period trend deviations. Report the event study by event time."
          },
          {
           "id": "T2",
           "threat": "Anticipation in the 2005 EU cohort (2003 directive, 2004 allocation plans) and announcement effects for later schemes. The 2005 cohort's relative fall of about 0.06 from 2003 to 2004 is consistent with this.",
           "check": "Step 5/6: inspect event years -2 and -1 in the event study. Re-estimate with the reference period moved one to two years earlier if the tools allow; otherwise record this in open."
          },
          {
           "id": "T3",
           "threat": "Confounding EU-wide policies (renewables directive 2001/2009, MEPS 2009/2013, labels) switch on at about the same time for the 2005 cohort and stay in place afterwards.",
           "check": "Step 7: heterogeneity, EU vs non-EU adopters. Step 6: compare the effect excluding the 2005 cohort's later years, or with a European comparison where one exists. Not fully separable, so it is recorded in open."
          },
          {
           "id": "T4",
           "threat": "Weak, subnational or non-absorbing treatment: Canada 2007 and US 2009 (subnational), China 2014 (pilots), Mexico 2020 (pilot), Australia 2012 (repealed 2014). These dilute the ATT and their not-yet-treated years also act as comparisons.",
           "check": "Step 6: re-estimate excluding Canada, US, China, Mexico and Australia (pretrend_check with these excluded shows the 2005 cohort contrasts are almost unchanged, +0.053 to +0.092)."
          },
          {
           "id": "T5",
           "threat": "Spillovers and leakage through electricity trade and technology cost declines reach comparison countries.",
           "check": "Not testable with this panel. Step 6 could drop neighbouring or trading comparisons (Turkey, Russia) as a sensitivity check."
          },
          {
           "id": "T6",
           "threat": "Common shocks that hit cohorts differently: the 2008-09 recession, COVID in 2020-21 (Mexico has its only post-years in 2020-21), and the 2011 Fukushima shock in Japan, which raised Japan's fossil generation as a comparison.",
           "check": "Step 6: drop Japan from the comparisons and drop 2020-2021; check the event study around 2009."
          },
          {
           "id": "T7",
           "threat": "Small single-country cohorts (2008-2020) give noisy cohort-specific comparisons that weigh on the aggregate.",
           "check": "Step 7: report cohort-specific ATTs and the 2005-cohort ATT separately."
          }
         ]
        },
        "reason": ""
       },
       {
        "field": "identification_unresolved",
        "value": "yes",
        "reason": "true. Several adopter cohorts (US, NZ, Switzerland, Australia, Mexico, and China in the opposite direction) show large, monotone relative trends before adoption in unadjusted contrasts. Treated and comparison countries differ greatly in income and emission level. The 2005 cohort's relative decline in 2003-2004 is consistent with anticipation. EU co-policies cannot be separated with this comparison. Covariate adjustment, event-study leads and sensitivity analysis in steps 3-6 must address these before a causal reading is defensible."
       }
      ],
      "evidence": [
       {
        "source": "pretrend_check(excluded_units=[], comparison_rule=not_yet_treated)",
        "result": "41 units, 29 treated in 10 cohorts, 12 never treated. Cohort 2005 contrasts vs 2004: 0.0407, 0.0454, 0.0749, 0.0576, 0. US 2009: 0.369 in 2000 falling to 0.082 in 2007. NZ 2010: 0.22-0.49. Switzerland 2011: 0.37-0.42 falling to 0.02. Australia 2012: 0.43-0.54 falling to 0.07. China 2014: -0.57 rising to 0. Mexico 2020: 0.61 falling to 0. Balance of the 2005 cohort: outcome 7.98 vs 7.21, GDP per capita 31,165 vs 20,460."
       },
       {
        "source": "pretrend_check(excluded_units=[], comparison_rule=never_treated)",
        "result": "Cohort 2005 contrasts: 0.0269, 0.0836, 0.1030, 0.0981, 0. Balance: outcome 7.98 vs 6.84, GDP per capita 31,165 vs 9,037."
       },
       {
        "source": "pretrend_check(excluded_units=[Canada, United States, China, Mexico, Australia], comparison_rule=not_yet_treated)",
        "result": "36 units, 6 cohorts. Cohort 2005: 0.0532, 0.0567, 0.0922, 0.0656, 0. Cohort 2007 (Bulgaria, Romania): 0.04-0.14 in 2000-2003, about 0 in 2004-2006. NZ and Switzerland pre-trends are unchanged."
       }
      ],
      "open": [
       "pretrend_check gives unadjusted mean contrasts without standard errors, so the statistical significance of the pre-trends is unknown.",
       "Whether the 2003-2004 relative decline of the 2005 cohort is anticipation or a pre-existing trend cannot be told apart here. It is unclear whether the tools support an anticipation window.",
       "The tools offer no way to separate the effect of the EU ETS from contemporaneous EU renewables and efficiency policies.",
       "Spillovers through electricity trade and global technology costs cannot be tested with this panel."
      ]
     },
     "3": {
      "decisions": [
       {
        "field": "estimator",
        "value": "callaway_santanna",
        "reason": "Adoption is staggered over 10 cohorts. Step 2 chose not_yet_treated comparisons, which only callaway_santanna and imputation support. CS uses only clean 2x2 comparisons against not-yet or never-treated countries, avoiding TWFE's use of already-treated countries (all_panel_comparisons) and its negative weighting under dynamic effects. Unlike imputation, it can condition parallel trends on a baseline covariate, as step 2 requested. Imputation would also fit unit and year effects on all untreated years of adopting countries, including the steep pre-adoption declines of the US, NZ, Switzerland, Australia and Mexico, and extrapolate them."
       },
       {
        "field": "covariate",
        "value": "log_gdp_per_capita",
        "reason": "Treated cohorts are much richer than comparisons: in the 2005 cohort, GDP per capita is 31,165 against 20,460 (step 2 balance). Rich countries were already decarbonising power while emerging comparisons grew, which is threat T1. Conditioning on income makes parallel trends among countries of similar income more plausible. In CS the covariate enters at its base-year value g-1, before the policy, so the ETS cannot have affected it, unless anticipation affected GDP, which is implausible at the macro scale. The GDP quadratic and trend terms are TWFE-only. Degree days are exogenous, but their base-year value captures one year's weather rather than a trend driver. With 41 countries, adding them would thin the outcome regression without a clear gain for parallel trends."
       },
       {
        "field": "trends",
        "value": "none",
        "reason": "Unit-specific trends are only available with two_way_fixed_effects. For CS, trends must be none. Linear trends would also extrapolate pre-trends into the post period and could absorb dynamic effects. They are kept for a step 6 robustness check."
       },
       {
        "field": "covariate_adjustment",
        "value": "outcome_regression",
        "reason": "Most cohorts after 2005 contain one country (2008-2020), and 2007 has three. A propensity score for a single treated unit against the comparisons cannot be estimated meaningfully, and inverse weights would be extreme. The doubly robust estimator would therefore be unstable or fail. Outcome regression only needs the comparison-group regression of changes on log GDP per capita, which uses 12+ comparison countries in every cell."
       },
       {
        "field": "model",
        "value": "Group-time ATT estimator of Callaway and Sant'Anna on the 41-country analysis sample, 2000-2021, with no exclusions. The outcome is log CO2 per person from electricity and heat. Treatment cohorts are defined by adoption_year. For each cohort g and year t, ATT(g,t) is the mean change in the outcome from base year g-1 to t for cohort-g countries, minus the change predicted for them from not-yet-treated comparisons: countries with G=0 or G>t, observed in both g-1 and t. The prediction comes from an outcome regression of the comparison group's change Y_t - Y_{g-1} on log GDP per capita in the base year g-1. No anticipation window is used, so the base period is g-1. Already-treated countries never serve as comparisons, so there are no forbidden comparisons and no negative weights. The cohort-time effects are aggregated over all post cells (t from g to 2021), each weighted by the number of treated countries in the cell. Countries are not weighted by population. The event study aggregates by event time. Because the cohorts reaching each event time differ, long horizons (e>=10) come only from the 2005, 2007-2011 cohorts and e>=15 only from the 2005 and 2007 cohorts. The event-study profile therefore mixes dynamics with changes in cohort composition. The comparison pool also changes over time: after 2015 it is the 12 never-adopters plus Mexico (until 2019), and from 2020 only the never-adopters. There are no unit-specific trends or time-varying controls; year effects are implicit in the 2x2 contrasts.",
        "reason": ""
       },
       {
        "field": "weighting",
        "value": "",
        "reason": "Treated-cell weights for the all_post aggregation, my count from step 2's cohort sizes: 2005: 18 countries x 17 years = 306; 2007: 3x15=45; 2008: 14; 2009: 13; 2010: 12; 2011: 11; 2012: 10; 2014: 8; 2015: 7; 2020: 2. The total is 428, so the 2005 (mostly EU) cohort carries about 71% of the weight. The ATT is largely an EU ETS effect."
       },
       {
        "field": "omitted_period",
        "value": "",
        "reason": "The base year is g-1 for every post-period ATT(g,t). Pre-period event-study coefficients should be read as placebo contrasts. Whether the tool uses a varying or universal base for pre-periods is not known to me."
       }
      ],
      "evidence": [
       {
        "source": "step_2.json pretrend_check (not_yet_treated)",
        "result": "29 treated in 10 cohorts, 12 never treated. Cohort 2005 GDP per capita 31,165 vs 20,460 for comparisons. Strong monotone pre-contrasts for the US, NZ, Switzerland, Australia, Mexico and China."
       },
       {
        "source": "own calculation from step 2 cohort sizes and the 2021 end year",
        "result": "428 post treated country-years, 306 (71.5%) of them from the 2005 cohort."
       },
       {
        "source": "case tool notes",
        "result": "With not_yet_treated, only CS or imputation are allowed. Covariate_adjustment applies only to CS with a covariate. Trend terms are only available with TWFE."
       }
      ],
      "open": [
       "Whether outcome regression on one baseline covariate is enough to remove the strong pre-adoption declines of the single-country cohorts is not known until the event study.",
       "The base-period convention the tool uses for pre-period CS coefficients (varying or universal) is unknown.",
       "The tools do not support an anticipation window (base period earlier than g-1) for CS. Only placebo_shift is available.",
       "Whether the doubly robust estimator would run with single-country cohorts is unverified."
      ]
     },
     "4": {
      "decisions": [
       {
        "field": "inference",
        "value": "country_multiplier_bootstrap",
        "reason": "Step 3 chose the group-time ATT estimator (callaway_santanna). For this estimator the tool provides a country-level multiplier bootstrap standard error with a normal interval, so the method is country_multiplier_bootstrap."
       },
       {
        "field": "procedure",
        "value": "",
        "reason": "The estimator gives each country an influence-function contribution to every ATT(g,t) and to the all_post aggregate. Because outcome regression is used, this contribution includes the estimation error of the regression on comparison countries. The bootstrap multiplies each country's whole contribution by one random weight with mean 0 and variance 1, the same weight in every year. Repeating this gives the bootstrap distribution, and its spread is the standard error. The 95% interval is the estimate plus or minus 1.96 standard errors."
       },
       {
        "field": "clustering",
        "value": "",
        "reason": "The country is the cluster: 41 clusters, 29 treated in 10 cohorts and 12 never-treated. All 22 years of a country (2000-2021) share one weight, so serial correlation within a country can take any form. This is needed because log power-sector emissions are very persistent from year to year. The bootstrap assumes countries are independent of each other."
       },
       {
        "field": "p_value",
        "value": "",
        "reason": "The two-sided p-value tests H0: the aggregate ATT is 0. That aggregate is the average of the post-adoption cohort-year effects of an ETS on log CO2 per person from electricity and heat, each weighted by the number of treated countries in the cell. The p-value comes from the normal approximation to estimate/SE. It measures sampling uncertainty only, given parallel trends conditional on base-year log GDP per capita, no anticipation and no spillovers. It is not a test of those assumptions and does not cover the bias from pre-trends found in step 2."
       },
       {
        "field": "when_unreliable",
        "value": "",
        "reason": "(1) There are few clusters, and the treated clusters are unevenly spread: 18 of the 29 treated countries are in the 2005 cohort, which carries about 71% of the weight. The cohorts from 2008 to 2020 are single countries, so their cohort-level standard errors rest on one treated influence function and are not credible. With 41 clusters the normal interval may be too narrow. (2) Countries may not be independent. EU adopters share one carbon price, linked electricity markets, EU co-policies and common shocks (the 2008-09 recession, COVID). This correlation across clusters means the standard error is likely understated. (3) Late-horizon and late-calendar cells rest on few countries: event times of 15 or more come only from the 2005 and 2007 cohorts, and from 2020 the comparisons are the never-adopters alone. Their standard errors are noisy. (4) The outcome regression of changes on log GDP per capita, fitted on 12 or more comparison countries per cell, may be unstable, which can make the influence functions heavy-tailed. (5) Whether the event-study intervals are pointwise or simultaneous is not known. Pointwise intervals overstate how precisely a pre-trend can be ruled out across several leads."
       }
      ],
      "evidence": [
       {
        "source": "case tool notes",
        "result": "The group-time estimator uses a country-level multiplier bootstrap SE and a normal interval."
       },
       {
        "source": "step_2.json pretrend_check (not_yet_treated)",
        "result": "41 units: 29 treated in 10 cohorts, 12 never treated. Cohorts 2008, 2009, 2010, 2011, 2012, 2014, 2015 and 2020 each have one country, and cohort 2007 has three."
       },
       {
        "source": "step_3.json weighting",
        "result": "428 post-period treated country-years, 306 (about 71.5%) of them from the 2005 cohort."
       }
      ],
      "open": [
       "The number of bootstrap draws, the weight distribution (Rademacher or Mammen) and whether uniform event-study bands are produced are not documented in the tool notes.",
       "No wild-cluster or small-sample correction is available to check how reliable the normal interval is with 41 clusters and a dominant 2005 cohort.",
       "Cross-country correlation among EU adopters (shared carbon price, linked electricity markets) cannot be handled with country-level clustering. Clustering at the EU-bloc level would leave too few clusters."
      ]
     },
     "5": {
      "decisions": [
       {
        "field": "estimate",
        "value": -0.3600534139262,
        "reason": "This is the recorded design (steps 1-4) run with no overrides (source call step5_01): callaway_santanna, not_yet_treated comparisons, log_gdp_per_capita through outcome_regression, analysis_sample, 2000-2021, log per-capita electricity and heat CO2, target all_post. The aggregate ATT is -0.3601 log points (SE 0.0688), the average of the post-adoption cohort-year effects weighted by cohort size."
       },
       {
        "field": "estimate_percent",
        "value": -30.236093856552,
        "reason": "100*(exp(-0.3601)-1) = -30.2%, as printed in RESULT_JSON."
       },
       {
        "field": "p_value",
        "value": 1.699318421304e-07,
        "reason": "Two-sided normal p-value from the country-clustered multiplier bootstrap (9999 draws, 41 clusters). It covers sampling error only, assuming the identifying assumptions hold."
       },
       {
        "field": "interval",
        "value": "-0.4949967649316, -0.2251100629208",
        "reason": "The normal 95% interval is -0.4950 to -0.2251 log points, about -39.0% to -20.2% in percent (own conversion). It is pointwise and clustered by country."
       },
       {
        "field": "event_study",
        "value": {
         "json": [
          {
           "id": "step5_01/estimate/main",
           "source_call": "step5_01",
           "table": "estimate",
           "file": "step5_01_estimate.csv",
           "statistic": "policy effect estimate",
           "estimate": -0.36005341392618834,
           "unit": "log points",
           "standard_error": 0.06884991360545678,
           "p_value": 1.699318421304e-07,
           "interval": [
            -0.4949967649316,
            -0.2251100629208
           ]
          },
          {
           "id": "step5_01/by_years_since_adoption/-19",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.0045644058520567105,
           "unit": "log points",
           "years_since_adoption": -19,
           "standard_error": 0.017090297185013686,
           "cohorts": 1.0,
           "units": 1.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-18",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.0010567617932214137,
           "unit": "log points",
           "years_since_adoption": -18,
           "standard_error": 0.016843949027378246,
           "cohorts": 1.0,
           "units": 1.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-17",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.019050573575846705,
           "unit": "log points",
           "years_since_adoption": -17,
           "standard_error": 0.01239251940272631,
           "cohorts": 1.0,
           "units": 1.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-16",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.07982377040955238,
           "unit": "log points",
           "years_since_adoption": -16,
           "standard_error": 0.024497281280624367,
           "cohorts": 1.0,
           "units": 1.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-15",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.01025673312612859,
           "unit": "log points",
           "years_since_adoption": -15,
           "standard_error": 0.010869507404790216,
           "cohorts": 1.0,
           "units": 1.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-14",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.0004443307422127632,
           "unit": "log points",
           "years_since_adoption": -14,
           "standard_error": 0.04536206323000965,
           "cohorts": 2.0,
           "units": 2.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-13",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.015190377811689944,
           "unit": "log points",
           "years_since_adoption": -13,
           "standard_error": 0.033877955439394154,
           "cohorts": 3.0,
           "units": 3.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-12",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.00887859333343623,
           "unit": "log points",
           "years_since_adoption": -12,
           "standard_error": 0.0704401103215161,
           "cohorts": 3.0,
           "units": 3.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-11",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.07231103386461572,
           "unit": "log points",
           "years_since_adoption": -11,
           "standard_error": 0.03602496820002614,
           "cohorts": 4.0,
           "units": 4.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-10",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.0001351817909903597,
           "unit": "log points",
           "years_since_adoption": -10,
           "standard_error": 0.02935457426492051,
           "cohorts": 5.0,
           "units": 5.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-9",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.02033140867200046,
           "unit": "log points",
           "years_since_adoption": -9,
           "standard_error": 0.043004147094487036,
           "cohorts": 6.0,
           "units": 6.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-8",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.015366982258269645,
           "unit": "log points",
           "years_since_adoption": -8,
           "standard_error": 0.02970676204759935,
           "cohorts": 7.0,
           "units": 7.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-7",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.02900019521110481,
           "unit": "log points",
           "years_since_adoption": -7,
           "standard_error": 0.03726445391323009,
           "cohorts": 8.0,
           "units": 8.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-6",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.01208992973765219,
           "unit": "log points",
           "years_since_adoption": -6,
           "standard_error": 0.024389091375403252,
           "cohorts": 9.0,
           "units": 11.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-5",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.029795604910098958,
           "unit": "log points",
           "years_since_adoption": -5,
           "standard_error": 0.03032541957508375,
           "cohorts": 9.0,
           "units": 11.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-4",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.01073823197046367,
           "unit": "log points",
           "years_since_adoption": -4,
           "standard_error": 0.02557786813638836,
           "cohorts": 10.0,
           "units": 29.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-3",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.010057332271808323,
           "unit": "log points",
           "years_since_adoption": -3,
           "standard_error": 0.01887689294899985,
           "cohorts": 10.0,
           "units": 29.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-2",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.019624673342402615,
           "unit": "log points",
           "years_since_adoption": -2,
           "standard_error": 0.019784600270615273,
           "cohorts": 10.0,
           "units": 29.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-1",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.026816990661673496,
           "unit": "log points",
           "years_since_adoption": -1,
           "standard_error": 0.025491645395983618,
           "cohorts": 10.0,
           "units": 29.0
          },
          {
           "id": "step5_01/by_years_since_adoption/0",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.05057709481990293,
           "unit": "log points",
           "years_since_adoption": 0,
           "standard_error": 0.02297786122441427,
           "cohorts": 10.0,
           "units": 29.0
          },
          {
           "id": "step5_01/by_years_since_adoption/1",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.037774370496041126,
           "unit": "log points",
           "years_since_adoption": 1,
           "standard_error": 0.041742045844272345,
           "cohorts": 10.0,
           "units": 29.0
          },
          {
           "id": "step5_01/by_years_since_adoption/2",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.06442740968126691,
           "unit": "log points",
           "years_since_adoption": 2,
           "standard_error": 0.05137055387283549,
           "cohorts": 9.0,
           "units": 28.0
          },
          {
           "id": "step5_01/by_years_since_adoption/3",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.12464747618441209,
           "unit": "log points",
           "years_since_adoption": 3,
           "standard_error": 0.06036795339504103,
           "cohorts": 9.0,
           "units": 28.0
          },
          {
           "id": "step5_01/by_years_since_adoption/4",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.15184547497319037,
           "unit": "log points",
           "years_since_adoption": 4,
           "standard_error": 0.04153146867786576,
           "cohorts": 9.0,
           "units": 28.0
          },
          {
           "id": "step5_01/by_years_since_adoption/5",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.20949977073675513,
           "unit": "log points",
           "years_since_adoption": 5,
           "standard_error": 0.054609722699729905,
           "cohorts": 9.0,
           "units": 28.0
          },
          {
           "id": "step5_01/by_years_since_adoption/6",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.2936927272685954,
           "unit": "log points",
           "years_since_adoption": 6,
           "standard_error": 0.07089713062482787,
           "cohorts": 9.0,
           "units": 28.0
          },
          {
           "id": "step5_01/by_years_since_adoption/7",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.4075695424929601,
           "unit": "log points",
           "years_since_adoption": 7,
           "standard_error": 0.08167883984644916,
           "cohorts": 8.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/8",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.4782150500948545,
           "unit": "log points",
           "years_since_adoption": 8,
           "standard_error": 0.096855410584999,
           "cohorts": 7.0,
           "units": 26.0
          },
          {
           "id": "step5_01/by_years_since_adoption/9",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.5094336340325294,
           "unit": "log points",
           "years_since_adoption": 9,
           "standard_error": 0.10085409577875819,
           "cohorts": 7.0,
           "units": 26.0
          },
          {
           "id": "step5_01/by_years_since_adoption/10",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.503433366677443,
           "unit": "log points",
           "years_since_adoption": 10,
           "standard_error": 0.11689176317281362,
           "cohorts": 6.0,
           "units": 25.0
          },
          {
           "id": "step5_01/by_years_since_adoption/11",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.5463610292101286,
           "unit": "log points",
           "years_since_adoption": 11,
           "standard_error": 0.11329108999310844,
           "cohorts": 5.0,
           "units": 24.0
          },
          {
           "id": "step5_01/by_years_since_adoption/12",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.5245102959785811,
           "unit": "log points",
           "years_since_adoption": 12,
           "standard_error": 0.11973059036534045,
           "cohorts": 4.0,
           "units": 23.0
          },
          {
           "id": "step5_01/by_years_since_adoption/13",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.5258001938264317,
           "unit": "log points",
           "years_since_adoption": 13,
           "standard_error": 0.1166271200206657,
           "cohorts": 3.0,
           "units": 22.0
          },
          {
           "id": "step5_01/by_years_since_adoption/14",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.6640885904804175,
           "unit": "log points",
           "years_since_adoption": 14,
           "standard_error": 0.11937127364808085,
           "cohorts": 2.0,
           "units": 21.0
          },
          {
           "id": "step5_01/by_years_since_adoption/15",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.7874293841646441,
           "unit": "log points",
           "years_since_adoption": 15,
           "standard_error": 0.1157053135443052,
           "cohorts": 1.0,
           "units": 18.0
          },
          {
           "id": "step5_01/by_years_since_adoption/16",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.7651575516258768,
           "unit": "log points",
           "years_since_adoption": 16,
           "standard_error": 0.10821753796607715,
           "cohorts": 1.0,
           "units": 18.0
          },
          {
           "id": "step5_01/by_cohort/2005",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.44371715017066965,
           "unit": "log points",
           "cohort": 2005,
           "standard_error": 0.061683360181098844,
           "units": 18.0
          },
          {
           "id": "step5_01/by_cohort/2007",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.39638330954586704,
           "unit": "log points",
           "cohort": 2007,
           "standard_error": 0.09578827216086602,
           "units": 3.0
          },
          {
           "id": "step5_01/by_cohort/2008",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": 0.689747616960493,
           "unit": "log points",
           "cohort": 2008,
           "standard_error": 0.06881303689281694,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2009",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.2829167949924017,
           "unit": "log points",
           "cohort": 2009,
           "standard_error": 0.05631686381812495,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2010",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.4747592766624131,
           "unit": "log points",
           "cohort": 2010,
           "standard_error": 0.07029492395280837,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2011",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.08143730676032762,
           "unit": "log points",
           "cohort": 2011,
           "standard_error": 0.07462847394840402,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2012",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.11681819464810339,
           "unit": "log points",
           "cohort": 2012,
           "standard_error": 0.07601069704195441,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2014",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": 0.09373207129750888,
           "unit": "log points",
           "cohort": 2014,
           "standard_error": 0.0306464553776641,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2015",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": 0.12471445529309387,
           "unit": "log points",
           "cohort": 2015,
           "standard_error": 0.045951969199142635,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2020",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.16423334890174726,
           "unit": "log points",
           "cohort": 2020,
           "standard_error": 0.018026036358652787,
           "units": 1.0
          }
         ]
        },
        "reason": ""
       },
       {
        "field": "sample_match",
        "value": "",
        "reason": "The sample matches the question: 41 countries, 902 rows (41 x 22), 29 of 29 treated countries in 10 cohorts entering the estimate, 12 never-adopters, and 0 of 109 cells without an estimate. Cohort sizes are 2005: 18, 2007: 3, and one country each in 2008, 2009, 2010, 2011, 2012, 2014, 2015 and 2020. Given the weighting, the aggregate is mainly an effect of the EU ETS through the 2005 cohort."
       },
       {
        "field": "event_study_reading",
        "value": "",
        "reason": "The event-study series is available (step5_01). Pre-adoption pseudo-ATTs are small and imprecise: e=-2 is -0.0196 (SE 0.0198) and e=-1 is -0.0268 (SE 0.0255). They use a varying base of consecutive years, so each is a one-year change and not a cumulative gap. Post-adoption effects grow steadily: e=0 is -0.0506 (0.0230), e=3 is -0.1246, e=6 is -0.2937, e=9 is -0.5094 and e=14 is -0.6641. Event times of 15 and 16 (-0.79 and -0.77) come only from the 2005 cohort, so the profile mixes dynamics with changes in cohort composition."
       }
      ],
      "evidence": [
       {
        "source": "step5_01 RESULT_JSON",
        "result": "estimate -0.3600534139262 log points, SE 0.06884991360546, p 1.699318421304e-07, 95% interval [-0.4949967649316, -0.2251100629208], estimate_percent -30.236093856552, target_horizon all_post, treated_entering 29"
       },
       {
        "source": "step5_01 by_cohort",
        "result": "2005: -0.4437 (0.0617), 18 countries; 2007: -0.3964 (0.0958); 2008 Norway: +0.6897; 2009 US: -0.2829; 2010 NZ: -0.4748; 2011 Switzerland: -0.0814; 2012 Australia: -0.1168; 2014 China: +0.0937; 2015 Korea: +0.1247; 2020 Mexico: -0.1642"
       },
       {
        "source": "step5_01 by_years_since_adoption",
        "result": "leads -5 to -1: 0.0298, -0.0107, 0.0101, -0.0196, -0.0268, none significant at 5%; post effects from -0.0506 (e=0) to -0.7652 (e=16)"
       }
      ],
      "open": [
       "The tool reports pointwise SEs for the event study. Whether uniform bands exist is not shown, so joint tests of the leads are not available.",
       "Pre-period pseudo-ATTs use consecutive-year (varying) bases. The cumulative pre-trend relative to g-1 is not directly reported.",
       "The weight distribution of the multiplier bootstrap (Rademacher or Mammen) is not documented. The run reports 9999 draws, clustered by country.",
       "Anticipation (base year 2004 for the EU cohort) cannot be addressed with a moved reference period in this tool.",
       "The causal reading still depends on conditional parallel trends, no anticipation and no spillovers, which the run does not test."
      ]
     },
     "6": {
      "decisions": [
       {
        "field": "robustness_checks",
        "value": {
         "json": [
          {
           "name": "Date placebo: every adoption moved 3 years earlier",
           "falsification": "date_placebo",
           "threat": "T1, T2",
           "source_call": "step6_01",
           "estimate": -0.02177224898644,
           "unit": "log points",
           "standard_error": 0.02238634167587,
           "interval": [
            -0.06564867241675,
            0.02210417444388
           ],
           "p_value": 0.330767843675,
           "policy_years_in_fit": false,
           "hypothetical_dates": "2005->2002 (18 units), 2007->2004 (3), 2008->2005, 2009->2006, 2010->2007, 2011->2008, 2012->2009, 2014->2011, 2015->2012, 2020->2017",
           "years_contributing": "Each cohort contributes its 3 years from the moved date up to the year before actual adoption (2005 cohort: 2002-2004; Mexico: 2017-2019). Last year used is 2019; no policy year is in the fit.",
           "changes_target_or_interpretation": "Neither. The placebo effect is -2.2%, small next to the main -30.2% and not significant, so it gives no sign of a spurious effect in the 3 pre-adoption years. Caveats: the base year for the 2005 cohort is 2001, so most of the 2003 directive/2004 allocation window falls inside the placebo window. That makes it a partial test of anticipation (T2), and it finds none to speak of. It covers only 3 years and cannot rule out a slow divergence that builds up over the 17 post years."
          },
          {
           "name": "Date placebo: every adoption moved 5 years earlier",
           "falsification": "date_placebo",
           "threat": "T1",
           "source_call": "step6_15",
           "estimate": -0.03962391745887,
           "unit": "log points",
           "standard_error": 0.03857907778769,
           "interval": [
            -0.1152375204795,
            0.03598968556177
           ],
           "p_value": 0.3043813522565,
           "policy_years_in_fit": false,
           "hypothetical_dates": "2007->2002, 2008->2003, 2009->2004, 2010->2005, 2011->2006, 2012->2007, 2014->2009, 2015->2010, 2020->2015",
           "years_contributing": "5 years per cohort before actual adoption. The 2005 cohort (18 EU countries) is left out because there is no year before 2000. 11 treated units.",
           "changes_target_or_interpretation": "Does not change the target. It covers only the non-EU and later adopters, the cohorts step 2 flagged for strong unadjusted pre-trends. After conditioning on log GDP per capita, their placebo is -3.9% and not significant, so covariate adjustment seems to absorb most of that unadjusted drift. It says nothing about the EU cohort."
          },
          {
           "name": "Uncovered outcome: transport CO2 per capita",
           "falsification": "uncovered_outcome",
           "threat": "T1, T3, T6",
           "source_call": "step6_02",
           "estimate": -0.02544600144923,
           "unit": "log points",
           "standard_error": 0.05556691971347,
           "interval": [
            -0.1343551628195,
            0.083463159921
           ],
           "p_value": 0.6469996051099,
           "reason": "Road transport fuel is outside the electricity ETS. Channels considered: (1) Substitution between sectors or fuels: transport electrification was negligible before about 2018, so this is not plausible as a meaningful channel. (2) Prices: higher electricity prices barely affect transport fuel demand, so this is not plausible. (3) Economic activity: an ETS large enough to cut national output could lower freight emissions. This is plausible only weakly, because power costs are a small share of GDP. (4) Policies adopted together with it: EU car CO2 standards (MEPS_T_2009) and biofuel mandates switch on for the same EU countries. This channel is plausible and would push transport emissions down. Because channels (3) and (4) are plausible, transport cannot be expected to be entirely unaffected, and the test is weak: no movement is not by itself proof that the design is valid. The observed null (-2.5%, leads close to 0) does show that the comparison does not produce a general downward drift in adopters' fossil-fuel emissions, which would show up across sectors under T1.",
           "changes_target_or_interpretation": "Supports the interpretation without changing it. There is no economy-wide spurious decline in adopters relative to the comparisons."
          },
          {
           "name": "Uncovered outcome: buildings CO2 per capita",
           "falsification": "uncovered_outcome",
           "threat": "T1, T3",
           "source_call": "step6_16",
           "estimate": -0.193266820717,
           "unit": "log points",
           "standard_error": 0.07344383795351,
           "interval": [
            -0.3372140979922,
            -0.04931954344168
           ],
           "p_value": 0.008501104332213,
           "reason": "Direct fuel use in buildings is outside the electricity ETS. Channels considered: (1) Substitution: switching between direct heating fuels and electric or district heat is plausible. Electricity_heat includes district heat, so ETS-driven price changes could move heating demand across sectors in either direction. (2) Prices: a carbon price passed through to electricity and heat prices could change heating choices, which is plausible. (3) Economic activity: weak. (4) Policies adopted together with it: EU appliance labels and MEPS (2009/2013), the buildings energy performance directive and national heating-fuel taxes coincide with the EU cohort, which is plausible and strong. The outcome cannot be expected to be unaffected, so the test is weak. A movement is not by itself evidence against the design.",
           "changes_target_or_interpretation": "Changes the interpretation and leaves the target unchanged. Adopters' buildings emissions fell by 17.6% relative to comparisons. That fits EU co-policies, warmer winters or broad decarbonisation in rich adopters (T1/T3), which would also be at work in electricity. Part of the -30% electricity estimate may therefore reflect those factors rather than the ETS. The two sectors do not separate the explanations."
          },
          {
           "name": "Never-treated comparisons only",
           "threat": "T1",
           "source_call": "step6_03",
           "estimate": -0.3910995611679,
           "unit": "log points",
           "standard_error": 0.07171250305338,
           "interval": [
            -0.5316534843937,
            -0.250545637942
           ],
           "changes_target_or_interpretation": "No. -32.4% against -30.2% in the main run. The lead at e=-1 is -0.064 (SE 0.031), so there is somewhat more sign of a pre-adoption dip (T2) with this pool."
          },
          {
           "name": "Exclude weak/subnational/reversed adopters (Canada, US, China, Mexico, Australia)",
           "threat": "T4",
           "source_call": "step6_04",
           "estimate": -0.4083724900415,
           "unit": "log points",
           "standard_error": 0.07233967126731,
           "interval": [
            -0.5501556403789,
            -0.2665893397041
           ],
           "changes_target_or_interpretation": "This narrows the treated population to 24 countries, so the target shifts slightly. The estimate grows to -33.5%, which fits the view that weak treatment dilutes the ATT. The conclusion does not change."
          },
          {
           "name": "Exclude Japan (Fukushima shock in a comparison)",
           "threat": "T6",
           "source_call": "step6_05",
           "estimate": -0.3522660247516,
           "unit": "log points",
           "standard_error": 0.08590021380964,
           "interval": [
            -0.5206273500828,
            -0.1839046994204
           ],
           "changes_target_or_interpretation": "No. -29.7%."
          },
          {
           "name": "Window 2000-2019 (drop COVID years)",
           "threat": "T6",
           "source_call": "step6_06",
           "estimate": -0.3303634696259,
           "unit": "log points",
           "standard_error": 0.0642192856644,
           "interval": [
            -0.456230956641,
            -0.2044959826108
           ],
           "changes_target_or_interpretation": "This drops post years 2020-21 and makes Mexico a comparison, so the target is a slightly different average with shorter horizons. -28.1%: the conclusion does not change. Because the window ends before 2020 it removes the COVID years. It is not a placebo, since policy years remain in the fit."
          },
          {
           "name": "Exclude Turkey and Russia (electricity trade / leakage neighbours)",
           "threat": "T5",
           "source_call": "step6_11",
           "estimate": -0.3778686182776,
           "unit": "log points",
           "standard_error": 0.06889946243585,
           "interval": [
            -0.512909083206,
            -0.2428281533491
           ],
           "changes_target_or_interpretation": "No. -31.5%. This only partly addresses spillovers (see open)."
          },
          {
           "name": "No covariate (unconditional parallel trends)",
           "threat": "T1",
           "source_call": "step6_07",
           "estimate": -0.4815399566063,
           "unit": "log points",
           "standard_error": 0.06840996303816,
           "interval": [
            -0.6156210203448,
            -0.3474588928678
           ],
           "changes_target_or_interpretation": "The interpretation changes in magnitude: -38.2% without the income adjustment. Conditioning on GDP removes about 0.12 log points, so the estimate is sensitive to which comparisons stand in for rich countries."
          },
          {
           "name": "CS doubly robust adjustment",
           "threat": "T1",
           "source_call": "step6_17",
           "estimate": -0.4056021900972,
           "unit": "log points",
           "standard_error": 0.03533512195691,
           "interval": [
            -0.4748577565221,
            -0.3363466236724
           ],
           "changes_target_or_interpretation": "The target changes: 53 of 109 cells are missing (the single-country cohorts 2008-2012: Norway, US, NZ, Switzerland, Australia) and only 27 of 29 treated units enter. -33.3% is close to the main estimate, but it is not a like-for-like comparison."
          },
          {
           "name": "Imputation estimator (not_yet_treated, no covariate)",
           "threat": "T1 (estimator choice)",
           "source_call": "step6_08",
           "estimate": -0.5448392964424,
           "unit": "log points",
           "standard_error": 0.06852284324491,
           "interval": [
            -0.6791416013207,
            -0.4105369915641
           ],
           "changes_target_or_interpretation": "Same estimand, with a different counterfactual model and no covariate. -42.0%. Compare it with the no-covariate CS run (-38.2%, step6_07), not with the main run."
          },
          {
           "name": "Sun-Abraham (never_treated, no covariate)",
           "threat": "T1 (estimator choice)",
           "source_call": "step6_10",
           "estimate": -0.5041324489063,
           "unit": "log points",
           "standard_error": 0.06757240741853,
           "interval": [
            -0.6365719337953,
            -0.3716929640173
           ],
           "changes_target_or_interpretation": "No. -39.6%, consistent with the other unadjusted estimators."
          },
          {
           "name": "TWFE with log GDP per capita, no trends",
           "threat": "T1 (estimator choice)",
           "source_call": "step6_14",
           "estimate": -0.2561728662979,
           "unit": "log points",
           "standard_error": 0.08538813929611,
           "interval": [
            -0.4287487332533,
            -0.08359699934248
           ],
           "changes_target_or_interpretation": "This is a different weighting that includes already-treated comparisons, so with effects that grow over time it is biased toward zero. -22.6%: the same sign, smaller."
          },
          {
           "name": "TWFE with log GDP per capita and linear country trends",
           "threat": "T1",
           "source_call": "step6_09",
           "estimate": 0.01439779925308,
           "unit": "log points",
           "standard_error": 0.03764828056558,
           "interval": [
            -0.06169221408536,
            0.09048781259153
           ],
           "changes_target_or_interpretation": "This changes the interpretation. Once country-specific linear trends are allowed, the effect disappears (+1.5%, not significant). Two readings are possible. The trends are fitted on all years, including the post period, and the event-study effect grows roughly linearly (about -0.04 to -0.05 per year, step5_01), so the trends can absorb a real dynamic effect. Or the main estimate partly reflects adopters' continuing linear divergence. The panel cannot tell these apart. The result is robust to sample, comparison pool and estimator, but not to allowing linear differential trends."
          },
          {
           "name": "All 50 countries",
           "threat": "sample choice (step 1 request)",
           "source_call": "step6_12",
           "estimate": -0.4114760316081,
           "unit": "log points",
           "standard_error": 0.08036429304033,
           "interval": [
            -0.5689871516101,
            -0.253964911606
           ],
           "changes_target_or_interpretation": "The treated population widens to 37 countries, adding small EU members and Iceland/Croatia. -33.7%: the conclusion does not change."
          },
          {
           "name": "Per-capita level scale",
           "threat": "scale choice (step 1 request)",
           "source_call": "step6_13",
           "estimate": -1.184842299013,
           "unit": "t CO2 per capita",
           "standard_error": 0.2511492839046,
           "interval": [
            -1.677085850209,
            -0.6925987478171
           ],
           "changes_target_or_interpretation": "This is a different scale. -1.18 t per person is -35.3% of the treated pre-adoption mean of 3.359 t (tool output), in line with the -30.2% on the log scale. The lead at e=-1 is -0.16 t (SE 0.07), which hints at a pre-adoption dip in levels."
          }
         ]
        },
        "reason": ""
       },
       {
        "field": "sensitivity_to_parallel_trends",
        "value": "No formal honest-DiD-type bound (relative magnitude or smoothness restriction) is available in the tool, so this is recorded in open. The checks above are robustness checks, not bounds. Informal reading (my own calculation, not a bound): the CS leads are one-year changes of roughly -0.01 to -0.03 (step5_01, e=-4..-1). If a relative decline of -0.02 per year had continued after adoption, it would add up to about -0.14 to -0.16 log points at the average post horizon (about 7-8 years for the 2005-dominated weights). That would explain roughly half of the -0.36 estimate. The linear-trend TWFE (step6_09, +0.014) is the extreme version of that departure and removes the whole effect. The conclusion that the ETS lowered emissions therefore holds only if post-adoption departures from parallel trends are smaller than about 0.04-0.05 log points per year on average. The 3-year placebo (-0.022 in total over 3 years, step6_01) suggests pre-period drift of under 0.01 per year after GDP adjustment, which would leave most of the effect in place.",
        "reason": ""
       },
       {
        "field": "order",
        "value": "",
        "reason": "As instructed, the two falsifications (date placebo step6_01, uncovered outcome step6_02) were run first. Two further falsifications follow (5-year shift step6_15, buildings step6_16)."
       },
       {
        "field": "placebo_shift_choice",
        "value": "",
        "reason": "A shift of 3 keeps the 2005 cohort, which carries 71% of the weight, with base year 2001 and 3 placebo years. A shift of 5 drops that cohort and so isolates the later cohorts with suspicious unadjusted trends."
       },
       {
        "field": "outcome_choice",
        "value": "",
        "reason": "Transport was the main uncovered outcome because its links to the power sector are weakest. Buildings was added as a second outcome and is known to be weak because of heat substitution and EU building/appliance co-policies."
       },
       {
        "field": "other_checks",
        "value": "",
        "reason": "Each check targets a step 2 threat or a step 1/3 request: never_treated (T1), excluding weak adopters (T4), Japan (T6), ending in 2019 (T6), Turkey/Russia (T5), no covariate, doubly robust, imputation, Sun-Abraham and TWFE with/without trends (T1, estimator dependence), all_units and per_capita (step 1 request)."
       },
       {
        "field": "comparability",
        "value": "",
        "reason": "Log-scale results are compared directly. The per_capita result is put on a percent basis using the tool's own share of the pre-adoption mean."
       }
      ],
      "evidence": [
       {
        "source": "step6_01",
        "result": "placebo shift 3: -0.0218 (SE 0.0224), policy_years_in_fit false, 29 treated units"
       },
       {
        "source": "step6_02",
        "result": "transport: -0.0254 (SE 0.0556)"
       },
       {
        "source": "step6_16",
        "result": "buildings: -0.1933 (SE 0.0734), p=0.0085"
       },
       {
        "source": "step6_15",
        "result": "placebo shift 5: -0.0396 (SE 0.0386), 11 treated, EU cohort left out"
       },
       {
        "source": "step6_03..step6_17",
        "result": "CS variants range from -0.330 to -0.482. Imputation -0.545, Sun-Abraham -0.504, TWFE -0.256, TWFE with linear trends +0.014."
       }
      ],
      "open": [
       "No formal sensitivity bound on post-period departures from parallel trends (Rambachan-Roth relative magnitude or smoothness) is available in the tool. Only an informal extrapolation is given (threat T1).",
       "T2: an anticipation window (base period g-2 or g-3) cannot be set in CS. The 3-year placebo covers 2002-2004 for the EU cohort with base 2001 and shows no effect, which is only indirect evidence.",
       "T3: EU co-policies cannot be separated. No European non-ETS comparison exists, and the buildings decline suggests common EU or rich-country forces.",
       "T5: spillovers through linked electricity markets and global technology costs cannot be tested. Dropping Turkey/Russia (step6_11) only removes the obvious trade neighbours.",
       "T7: single-country cohorts are left to step 7. Doubly robust adjustment fails for 5 of them (step6_17).",
       "The linear-trend TWFE uses all_panel_comparisons and trends fitted on post years, so it cannot separate a trend from a growing effect. A trend fitted on pre-adoption years only is not available."
      ]
     },
     "7": {
      "decisions": [
       {
        "field": "heterogeneity",
        "value": {
         "json": [
          {
           "id": "step5_01/by_cohort/2005",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.44371715017066965,
           "unit": "log points",
           "cohort": 2005,
           "standard_error": 0.061683360181098844,
           "units": 18.0
          },
          {
           "id": "step5_01/by_cohort/2007",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.39638330954586704,
           "unit": "log points",
           "cohort": 2007,
           "standard_error": 0.09578827216086602,
           "units": 3.0
          },
          {
           "id": "step5_01/by_cohort/2008",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": 0.689747616960493,
           "unit": "log points",
           "cohort": 2008,
           "standard_error": 0.06881303689281694,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2009",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.2829167949924017,
           "unit": "log points",
           "cohort": 2009,
           "standard_error": 0.05631686381812495,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2010",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.4747592766624131,
           "unit": "log points",
           "cohort": 2010,
           "standard_error": 0.07029492395280837,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2011",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.08143730676032762,
           "unit": "log points",
           "cohort": 2011,
           "standard_error": 0.07462847394840402,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2012",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.11681819464810339,
           "unit": "log points",
           "cohort": 2012,
           "standard_error": 0.07601069704195441,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2014",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": 0.09373207129750888,
           "unit": "log points",
           "cohort": 2014,
           "standard_error": 0.0306464553776641,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2015",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": 0.12471445529309387,
           "unit": "log points",
           "cohort": 2015,
           "standard_error": 0.045951969199142635,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2020",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.16423334890174726,
           "unit": "log points",
           "cohort": 2020,
           "standard_error": 0.018026036358652787,
           "units": 1.0
          },
          {
           "id": "step7_01/estimate/main",
           "source_call": "step7_01",
           "table": "estimate",
           "file": "step7_01_estimate.csv",
           "statistic": "policy effect estimate",
           "estimate": -0.4735131664483824,
           "unit": "log points",
           "standard_error": 0.06421893276876044,
           "p_value": 1.663054392486e-13,
           "interval": [
            -0.5993799618008,
            -0.347646371096
           ]
          },
          {
           "id": "step7_01/by_cohort/2005",
           "source_call": "step7_01",
           "table": "by_cohort",
           "file": "step7_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.4788025572348223,
           "unit": "log points",
           "cohort": 2005,
           "standard_error": 0.06515131150602457,
           "units": 18.0
          },
          {
           "id": "step7_01/by_cohort/2007",
           "source_call": "step7_01",
           "table": "by_cohort",
           "file": "step7_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.4195613804266967,
           "unit": "log points",
           "cohort": 2007,
           "standard_error": 0.13384209947516448,
           "units": 2.0
          },
          {
           "id": "step7_02/estimate/main",
           "source_call": "step7_02",
           "table": "estimate",
           "file": "step7_02_estimate.csv",
           "statistic": "policy effect estimate",
           "estimate": -0.06785876475460344,
           "unit": "log points",
           "standard_error": 0.17134176035819154,
           "p_value": 0.6920730486583,
           "interval": [
            -0.4036824441044,
            0.2679649145951
           ]
          },
          {
           "id": "step7_03/estimate/main",
           "source_call": "step7_03",
           "table": "estimate",
           "file": "step7_03_estimate.csv",
           "statistic": "policy effect estimate",
           "estimate": -0.27932252208548475,
           "unit": "log points",
           "standard_error": 0.11148767470494181,
           "p_value": 0.01223089413248,
           "interval": [
            -0.4978343492273,
            -0.06081069494368
           ]
          },
          {
           "id": "step7_04/estimate/main",
           "source_call": "step7_04",
           "table": "estimate",
           "file": "step7_04_estimate.csv",
           "statistic": "policy effect estimate",
           "estimate": -0.0426665155720529,
           "unit": "log points",
           "standard_error": 0.06731503518336834,
           "p_value": 0.5261895732273,
           "interval": [
            -0.1746015601495,
            0.0892685290054
           ]
          }
         ]
        },
        "reason": "Earlier steps asked for three comparisons: the 2005 cohort on its own (steps 2, 3 and 5), EU against non-EU adopters (steps 2 and 6, threats T3 and T7), and a check of whether the EU result tracks the decline in buildings emissions (step 6). (1) Cohort rows come from the saved step 5 run (step5_01). It uses the same outcome, timing, sample and specification as the main estimate, so no new run was needed for them. The 2005 cohort (18 EU countries, about 71% of the weight) is -0.444 log points (SE 0.062, about -36%). It is the only cohort with real replication inside the cohort. Cohort 2007 has 3 countries (Bulgaria, Romania, Canada). Cohorts 2008 to 2020 each have one country. Their bootstrap SEs come from a single treated influence function, so as step 4 warned, they show only that the signs are scattered and do not support inference: Norway +0.69, China +0.09, Korea +0.12, Switzerland -0.08, Australia -0.12, Mexico -0.16, US -0.28, NZ -0.47. (2) The EU/non-EU split needed new runs. These are the same design (CS, not_yet_treated, log GDP per capita through outcome regression, analysis sample, 2000-2021, all_post), except that excluded_units drops the other group. This changes the estimand to the subgroup ATT. It also changes the comparison pool. In the EU-only run, every adopter enters in 2005 or 2007, so the not-yet-treated pool is in practice the 12 never-adopters (plus Bulgaria and Romania for 2005-2006). This is why its 2005 cohort is -0.479, against -0.444 in step 5. EU adopters (step7_01, 20 countries): -0.474 (SE 0.064, about -37.7%, p<0.001). Non-EU adopters (step7_02, 9 countries, each its own cohort): -0.068 (SE 0.171, about -6.6%, 95% interval -0.40 to +0.27, p=0.69). So the pooled -0.36 effect comes almost entirely from EU adopters. For the non-EU group the data do not show an effect, and they do not rule out a sizeable one. (3) Timing support: in the EU run, event times 0 to 14 rest on 20 countries in 2 cohorts, and event times 15 to 16 rest on the 2005 cohort alone. The EU effect grows from -0.05 (e=0) to about -0.67 (e=9) and then levels off at about -0.64 to -0.79. In the non-EU run, the number of countries falls from 9 (e<=1) to 1 at e=14 (Canada only). Its event-time effects stay between about -0.15 and +0.08, with SEs of 0.1 to 0.7, so any long-run non-EU estimate is a single-country result. (4) Co-policy check: the same split for buildings CO2 per person, which the ETS does not cover, gives EU -0.279 (SE 0.111, p=0.012, step7_03) and non-EU -0.043 (SE 0.067, step7_04). The pattern is the same as for electricity: a fall only in EU adopters. In the EU, the buildings decline is about 59% of the electricity effect (-0.279 vs -0.474), and its event profile also grows over time. This fits EU-wide co-policies or broad rich-country decarbonisation relative to emerging-economy comparisons (T1/T3) driving part of the EU electricity estimate, although heat substitution into electricity_heat could also play a role. The split therefore points the identification concern at the EU cohort, where the effect lies."
       }
      ],
      "evidence": [
       {
        "source": "step5_01 by_cohort",
        "result": "2005: -0.4437 (0.0617), 18 units; 2007: -0.3964 (0.0958), 3 units; single-country cohorts: 2008 +0.690, 2009 -0.283, 2010 -0.475, 2011 -0.081, 2012 -0.117, 2014 +0.094, 2015 +0.125, 2020 -0.164"
       },
       {
        "source": "step7_01 (excluded non-EU adopters; electricity_heat)",
        "result": "EU adopters, 20 treated in 2 cohorts, 12 comparisons, 0 of 32 cells missing: -0.4735 (SE 0.0642), 95% CI [-0.599, -0.348], -37.7%. Cohort 2005 -0.4788 (0.0652); 2007 (Bulgaria, Romania) -0.4196 (0.1338). Leads -4 to -1: +0.074, +0.028, -0.013, -0.063 (SE 0.042)."
       },
       {
        "source": "step7_02 (excluded EU adopters; electricity_heat)",
        "result": "Non-EU adopters, 9 treated in 9 cohorts: -0.0679 (SE 0.1713), 95% CI [-0.404, 0.268], p=0.69, -6.6%. Canada alone (2007 cohort) -0.384."
       },
       {
        "source": "step7_03 (EU adopters; buildings)",
        "result": "-0.2793 (SE 0.1115), 95% CI [-0.498, -0.061], p=0.012, -24.4%"
       },
       {
        "source": "step7_04 (non-EU adopters; buildings)",
        "result": "-0.0427 (SE 0.0673), 95% CI [-0.175, 0.089], p=0.53"
       },
       {
        "source": "own calculation",
        "result": "EU buildings / EU electricity = -0.279 / -0.474 ≈ 0.59"
       },
       {
        "source": "",
        "result": ""
       }
      ],
      "open": [
       "The EU-only run compares EU adopters with the 12 never-adopters (mostly emerging economies) because no later adopters remain in the pool. The EU estimate therefore depends on that comparison's validity, and no European non-ETS comparison exists.",
       "There is no formal test of the EU vs non-EU difference: the tool gives no joint influence function across the separate runs, and the groups share comparison units, so the two estimates are not independent.",
       "Non-EU heterogeneity is not identified at the country level: each cohort is one country, and long horizons (e>=12) rest on 1 to 3 countries.",
       "Heterogeneity by scheme stringency or carbon price, and by time period separately from event time, could not be examined with the available roster and tools.",
       "Heat substitution between buildings and electricity_heat cannot be separated from co-policy effects in the buildings comparison."
      ]
     },
     "8": {
      "decisions": [
       {
        "field": "interpretation",
        "value": "Identification remains unresolved. Adopters' buildings CO2, which the ETS does not cover, also fell: -0.193 log points, 95% CI -0.337 to -0.049 (step6_16), and -0.279 for EU adopters (step7_03). This points to EU co-policies or broad decarbonisation in rich countries that the design cannot separate from the ETS. The main estimate (step5_01) is -0.360 log points (about -30%), SE 0.069, 95% CI -0.495 to -0.225. The interval covers sampling error only. The date placebos and the transport check are near zero. Co-policies would push the estimate away from zero, so the -30% size does not stand. EU adopters (-0.474, step7_01) and non-EU adopters (-0.068, CI -0.404 to 0.268, step7_02) are separate targets. Answer: adopters' power-sector emissions per person fell relative to comparisons, which is consistent with a decline caused by the ETS. The analysis does not establish how much the ETS caused.",
        "reason": "What the comparison identifies: the main estimate (step5_01: -0.3601 log points, SE 0.0688, p=1.7e-7, normal 95% interval [-0.495, -0.225], country-clustered multiplier bootstrap, 41 clusters) is the ATT on log CO2 per person from electricity and heat. Cohort-year cells are weighted by the number of treated countries. It is a causal effect only if three things hold: (1) parallel trends conditional on base-year log GDP per capita against not-yet-treated countries; (2) no anticipation; (3) no spillovers. The 2005 EU cohort carries about 71% of the weight, so the estimate is mainly an EU ETS result. The interval assumes independent countries and the identifying assumptions. It leaves out pre-trend bias, correlated EU shocks and spillovers, so the true uncertainty is larger (step 4). The outcome is EDGAR territorial, production-based CO2 from power and district heat per resident. Lower domestic generation offset by electricity imports would show up as a decline even if no emissions were avoided overall. Pre-period evidence: event-study leads are one-year changes from -0.02 to -0.03 and not significant (step5_01). The 3-year date placebo is -0.022 (CI -0.066 to 0.022, step6_01) and the 5-year date placebo is -0.040 (CI -0.115 to 0.036, step6_15, without the EU cohort). Neither shows a spurious effect, but each covers only 3-5 years against a 17-year post period. Transport (-0.025, CI -0.134 to 0.083, step6_02) shows no economy-wide spurious drift. Against the assumptions: buildings fell (step6_16; EU only in step7_03, about 59% of the EU electricity effect by my own ratio). That is evidence for concurrent forces that the design cannot separate from the ETS. These include the EU renewables directives (2001/2009), appliance labels and MEPS (2009/2013), building-efficiency rules, national coal phase-outs and the switch from coal to gas, all present in the rich EU adopters but not in the mostly emerging never-adopters. Mechanism: these forces lower adopters' untreated power emissions relative to the comparisons, so they bias the ATT away from zero (overstating the reduction). Heat substitution between buildings and district heat could also move both sectors, so the buildings check is a weak test that is consistent with the effect. Anticipation after the 2003 directive would instead bias toward zero, because the 2004 base year would already be treated. Robustness: estimators and pools with the same target give -0.33 to -0.54 (step6_03 to step6_13). Their spread is not a causal bound. Adding no covariate moves the estimate to -0.48 (step6_07), so it depends on how comparisons stand in for rich countries. TWFE with linear country trends (+0.014, step6_09) fits trends on all years, post years included, and the effect grows by about 0.04-0.05 per year. It therefore cannot separate a trend from a dynamic effect and is not pre-period evidence. It lowers confidence but does not refute the main result. Step 6's informal extrapolation is not a bound, because no Rambachan-Roth style sensitivity analysis was available. Heterogeneity: the EU/non-EU split changes the target and is reported beside the main result, not as a test of it. Single-country cohort SEs support no inference. What still stands: the decline after adoption, its build-up over time and the null placebos support a negative direction. They hold only if co-policies and wider decarbonisation do not explain all of the relative decline, and the panel cannot verify that. No size stands. Better evidence would come from installation-level data comparing ETS-covered plants with exempt plants within the same countries (for example around the EU ETS 20 MW threshold). That design holds national co-policies fixed but changes the target to a plant-level effect. Other options are a synthetic control built from European donors, or dose-response designs using carbon-price intensity."
       },
       {
        "field": "identification_after_checks",
        "value": "unresolved",
        "reason": "Unchanged from step 2 (unresolved). Some checks support the design: the date placebos (step6_01, step6_15), the null transport result (step6_02) and the stability across pools and estimators. But the buildings falsification (step6_16) and its EU split (step7_03) show a decline in an outcome the ETS does not directly cover, and only in EU adopters, where the effect sits. This points to co-policies or broad decarbonisation that the comparison cannot separate. The comparison for the EU effect is mainly the 12 emerging-economy never-adopters (step7_01), and the estimate does not survive linear trends (step6_09), although that check is ambiguous. So the checks did not resolve the concerns step 2 raised."
       },
       {
        "field": "published_estimates_cited",
        "value": "none",
        "reason": "None cited; no remembered quantities used."
       }
      ],
      "evidence": [
       {
        "source": "step5_01",
        "result": "ATT -0.3601 log points (SE 0.0688), 95% CI [-0.4950, -0.2251], -30.2%, p=1.7e-7; 2005 cohort -0.4437 (SE 0.0617)"
       },
       {
        "source": "step6_01",
        "result": "Placebo shift 3: -0.0218, CI [-0.0656, 0.0221], policy_years_in_fit false"
       },
       {
        "source": "step6_15",
        "result": "Placebo shift 5: -0.0396, CI [-0.1152, 0.0360], EU cohort excluded"
       },
       {
        "source": "step6_02",
        "result": "Transport: -0.0254, CI [-0.1344, 0.0835]"
       },
       {
        "source": "step6_16",
        "result": "Buildings: -0.1933, CI [-0.3372, -0.0493], p=0.0085"
       },
       {
        "source": "step6_09",
        "result": "TWFE with linear trends: +0.0144, CI [-0.0617, 0.0905]; trends fitted on post years as well"
       },
       {
        "source": "step7_01 / step7_02",
        "result": "EU -0.4735, CI [-0.5994, -0.3476]; non-EU -0.0679, CI [-0.4037, 0.2680]"
       },
       {
        "source": "step7_03",
        "result": "EU buildings -0.2793, CI [-0.4978, -0.0608]"
       }
      ],
      "open": [
       "How much of the EU electricity decline comes from EU co-policies (renewables directives, MEPS, labels), national coal phase-outs or rich-country decarbonisation, rather than the ETS, cannot be established with this panel.",
       "No formal sensitivity bound on post-period departures from parallel trends was available, and no linear trend fitted only on pre-adoption years.",
       "An anticipation window after the 2003 directive could not be modelled; such anticipation would bias the estimate toward zero.",
       "Spillovers and leakage through electricity trade and global technology costs are untested; territorial accounting could count shifted generation as a reduction.",
       "Bootstrap intervals assume independent countries; the correlation among EU adopters is not covered.",
       "Non-EU effects are not identified at the country level; the EU vs non-EU difference has no formal test.",
       "Roster dates for non-EU schemes (subnational, pilot, Australia's repeal) may not reflect binding national caps."
      ]
     }
    },
    "event": {
     "x_label": "Years since adoption",
     "start_label": "adoption",
     "start": 0,
     "band": false,
     "note": "Lines show the estimate plus and minus 1.96 standard errors, as far as the program printed a standard error.",
     "points": [
      {
       "x": -19,
       "y": -0.0045644058520567105,
       "low": -0.03806138833468353,
       "high": 0.02893257663057011
      },
      {
       "x": -18,
       "y": -0.0010567617932214137,
       "low": -0.034070901886882776,
       "high": 0.031957378300439945
      },
      {
       "x": -17,
       "y": -0.019050573575846705,
       "low": -0.04333991160519027,
       "high": 0.0052387644534968615
      },
      {
       "x": -16,
       "y": -0.07982377040955238,
       "low": -0.12783844171957615,
       "high": -0.03180909909952862
      },
      {
       "x": -15,
       "y": 0.01025673312612859,
       "low": -0.011047501387260232,
       "high": 0.031560967639517414
      },
      {
       "x": -14,
       "y": 0.0004443307422127632,
       "low": -0.08846531318860615,
       "high": 0.08935397467303169
      },
      {
       "x": -13,
       "y": -0.015190377811689944,
       "low": -0.08159117047290249,
       "high": 0.0512104148495226
      },
      {
       "x": -12,
       "y": -0.00887859333343623,
       "low": -0.14694120956360782,
       "high": 0.12918402289673533
      },
      {
       "x": -11,
       "y": 0.07231103386461572,
       "low": 0.0017020961925644923,
       "high": 0.14291997153666697
      },
      {
       "x": -10,
       "y": -0.0001351817909903597,
       "low": -0.05767014735023456,
       "high": 0.05739978376825384
      },
      {
       "x": -9,
       "y": 0.02033140867200046,
       "low": -0.06395671963319412,
       "high": 0.10461953697719505
      },
      {
       "x": -8,
       "y": -0.015366982258269645,
       "low": -0.07359223587156437,
       "high": 0.04285827135502508
      },
      {
       "x": -7,
       "y": 0.02900019521110481,
       "low": -0.04403813445882618,
       "high": 0.10203852488103579
      },
      {
       "x": -6,
       "y": 0.01208992973765219,
       "low": -0.035712689358138185,
       "high": 0.05989254883344256
      },
      {
       "x": -5,
       "y": 0.029795604910098958,
       "low": -0.02964221745706519,
       "high": 0.0892334272772631
      },
      {
       "x": -4,
       "y": -0.01073823197046367,
       "low": -0.06087085351778485,
       "high": 0.039394389576857515
      },
      {
       "x": -3,
       "y": 0.010057332271808323,
       "low": -0.02694137790823138,
       "high": 0.047056042451848024
      },
      {
       "x": -2,
       "y": -0.019624673342402615,
       "low": -0.05840248987280855,
       "high": 0.01915314318800332
      },
      {
       "x": -1,
       "y": -0.026816990661673496,
       "low": -0.07678061563780139,
       "high": 0.023146634314454396
      },
      {
       "x": 0,
       "y": -0.05057709481990293,
       "low": -0.0956137028197549,
       "high": -0.005540486820050962
      },
      {
       "x": 1,
       "y": -0.037774370496041126,
       "low": -0.11958878035081492,
       "high": 0.04404003935873267
      },
      {
       "x": 2,
       "y": -0.06442740968126691,
       "low": -0.16511369527202446,
       "high": 0.036258875909490645
      },
      {
       "x": 3,
       "y": -0.12464747618441209,
       "low": -0.2429686648386925,
       "high": -0.0063262875301316746
      },
      {
       "x": 4,
       "y": -0.15184547497319037,
       "low": -0.23324715358180725,
       "high": -0.07044379636457349
      },
      {
       "x": 5,
       "y": -0.20949977073675513,
       "low": -0.31653482722822573,
       "high": -0.10246471424528451
      },
      {
       "x": 6,
       "y": -0.2936927272685954,
       "low": -0.43265110329325807,
       "high": -0.15473435124393278
      },
      {
       "x": 7,
       "y": -0.4075695424929601,
       "low": -0.5676600685920005,
       "high": -0.24747901639391975
      },
      {
       "x": 8,
       "y": -0.4782150500948545,
       "low": -0.6680516548414526,
       "high": -0.28837844534825646
      },
      {
       "x": 9,
       "y": -0.5094336340325294,
       "low": -0.7071076617588954,
       "high": -0.31175960630616334
      },
      {
       "x": 10,
       "y": -0.503433366677443,
       "low": -0.7325412224961576,
       "high": -0.2743255108587283
      },
      {
       "x": 11,
       "y": -0.5463610292101286,
       "low": -0.7684115655966212,
       "high": -0.3243104928236361
      },
      {
       "x": 12,
       "y": -0.5245102959785811,
       "low": -0.7591822530946484,
       "high": -0.28983833886251387
      },
      {
       "x": 13,
       "y": -0.5258001938264317,
       "low": -0.7543893490669364,
       "high": -0.29721103858592696
      },
      {
       "x": 14,
       "y": -0.6640885904804175,
       "low": -0.898056286830656,
       "high": -0.43012089413017895
      },
      {
       "x": 15,
       "y": -0.7874293841646441,
       "low": -1.0142117987114823,
       "high": -0.5606469696178059
      },
      {
       "x": 16,
       "y": -0.7651575516258768,
       "low": -0.977263926039388,
       "high": -0.5530511772123656
      }
     ]
    },
    "files": [
     {
      "name": "analysis.R",
      "href": "files/runs/ets_electricity/analysis.R",
      "what": "The analysis as R code: the design and the equation of every estimate of the run"
     },
     {
      "name": "decision_record.md",
      "href": "files/runs/ets_electricity/decision_record.md",
      "what": "The decisions of the eight agents with their reasons"
     },
     {
      "name": "submission.json",
      "href": "files/runs/ets_electricity/submission.json",
      "what": "The design and the result the system submitted"
     },
     {
      "name": "main_estimate.csv",
      "href": "files/runs/ets_electricity/main_estimate.csv",
      "what": "The main estimate and its sample"
     },
     {
      "name": "main_by_years_since_adoption.csv",
      "href": "files/runs/ets_electricity/main_by_years_since_adoption.csv",
      "what": "The estimate by years since adoption"
     },
     {
      "name": "main_by_cohort.csv",
      "href": "files/runs/ets_electricity/main_by_cohort.csv",
      "what": "The estimate by adoption cohort"
     }
    ],
    "countries": {
     "treated": [
      "Australia",
      "Austria",
      "Belgium",
      "Bulgaria",
      "Canada",
      "China",
      "Czech Republic",
      "Denmark",
      "Finland",
      "France",
      "Germany",
      "Greece",
      "Hungary",
      "Ireland",
      "Italy",
      "Mexico",
      "Netherlands",
      "New Zealand",
      "Norway",
      "Poland",
      "Portugal",
      "Romania",
      "Slovak Republic",
      "South Korea",
      "Spain",
      "Sweden",
      "Switzerland",
      "United Kingdom",
      "United States"
     ],
     "comparison": [
      "Argentina",
      "Brazil",
      "Chile",
      "Colombia",
      "India",
      "Indonesia",
      "Japan",
      "Peru",
      "Russia",
      "Saudi Arabia",
      "South Africa",
      "Turkey"
     ]
    },
    "descriptives": {
     "outcome": "CO2 emissions from electricity and heat per person",
     "years": [
      2000,
      2001,
      2002,
      2003,
      2004,
      2005,
      2006,
      2007,
      2008,
      2009,
      2010,
      2011,
      2012,
      2013,
      2014,
      2015,
      2016,
      2017,
      2018,
      2019,
      2020,
      2021
     ],
     "pre": [
      2000,
      2004
     ],
     "post": [
      2005,
      2021
     ],
     "left_out": [],
     "treated": {
      "countries": 29,
      "by_year": [
       7.757258309693224,
       7.8048004853015085,
       7.805867201734868,
       7.862316583536685,
       7.841811215942237,
       7.833525207864653,
       7.8475278528318375,
       7.84361211869139,
       7.796561150070776,
       7.763614772557606,
       7.80593323231431,
       7.771486354138054,
       7.733931959107174,
       7.668294917352871,
       7.5981723168532245,
       7.600719410962609,
       7.57730837626195,
       7.583530656951535,
       7.530317165973505,
       7.441210182898642,
       7.32562494541473,
       7.377714909876638
      ],
      "before": 7.814410759241705,
      "after": 7.652887384124794
     },
     "comparison": {
      "countries": 12,
      "by_year": [
       6.750181519029355,
       6.721372192406602,
       6.718428934576975,
       6.768119409588257,
       6.840543330565845,
       6.874733464685121,
       6.8953435407104156,
       6.959439407019542,
       7.024976765971301,
       7.018560372365418,
       7.109819347411457,
       7.1181401214983815,
       7.20097479913948,
       7.250640281122931,
       7.287470082857797,
       7.281819694610555,
       7.278364750579393,
       7.221243310517467,
       7.212341764176426,
       7.218849929599415,
       7.136822989754925,
       7.186360142179786
      ],
      "before": 6.759729077233407,
      "after": 7.133876515541165
     }
    },
    "robustness": [
     {
      "name": "Date placebo: every adoption moved 3 years earlier",
      "recorded": "Date placebo: every adoption moved 3 years earlier",
      "falsification": true,
      "estimate": -0.02177224898644,
      "unit": "log points",
      "interval": [
       -0.06564867241675,
       0.02210417444388
      ],
      "range": null,
      "standard_error": 0.02238634167587,
      "p_value": 0.330767843675,
      "note": "Neither. The placebo effect is -2.2%, small next to the main -30.2% and not significant, so it gives no sign of a spurious effect in the 3 pre-adoption years. Caveats: the base year for the 2005 cohort is 2001, so most of the 2003 directive/2004 allocation window falls inside the placebo window. That makes it a partial test of anticipation (T2), and it finds none to speak of. It covers only 3 years and cannot rule out a slow divergence that builds up over the 17 post years."
     },
     {
      "name": "Date placebo: every adoption moved 5 years earlier",
      "recorded": "Date placebo: every adoption moved 5 years earlier",
      "falsification": true,
      "estimate": -0.03962391745887,
      "unit": "log points",
      "interval": [
       -0.1152375204795,
       0.03598968556177
      ],
      "range": null,
      "standard_error": 0.03857907778769,
      "p_value": 0.3043813522565,
      "note": "Does not change the target. It covers only the non-EU and later adopters, the cohorts step 2 flagged for strong unadjusted pre-trends. After conditioning on log GDP per capita, their placebo is -3.9% and not significant, so covariate adjustment seems to absorb most of that unadjusted drift. It says nothing about the EU cohort."
     },
     {
      "name": "Uncovered outcome: transport CO2 per capita",
      "recorded": "Uncovered outcome: transport CO2 per capita",
      "falsification": true,
      "estimate": -0.02544600144923,
      "unit": "log points",
      "interval": [
       -0.1343551628195,
       0.083463159921
      ],
      "range": null,
      "standard_error": 0.05556691971347,
      "p_value": 0.6469996051099,
      "note": "Supports the interpretation without changing it. There is no economy-wide spurious decline in adopters relative to the comparisons."
     },
     {
      "name": "Uncovered outcome: buildings CO2 per capita",
      "recorded": "Uncovered outcome: buildings CO2 per capita",
      "falsification": true,
      "estimate": -0.193266820717,
      "unit": "log points",
      "interval": [
       -0.3372140979922,
       -0.04931954344168
      ],
      "range": null,
      "standard_error": 0.07344383795351,
      "p_value": 0.008501104332213,
      "note": "Changes the interpretation and leaves the target unchanged. Adopters' buildings emissions fell by 17.6% relative to comparisons. That fits EU co-policies, warmer winters or broad decarbonisation in rich adopters (T1/T3), which would also be at work in electricity. Part of the -30% electricity estimate may therefore reflect those factors rather than the ETS. The two sectors do not separate the explanations."
     },
     {
      "name": "Never-treated comparisons only",
      "recorded": "Never-treated comparisons only",
      "falsification": false,
      "estimate": -0.3910995611679,
      "unit": "log points",
      "interval": [
       -0.5316534843937,
       -0.250545637942
      ],
      "range": null,
      "standard_error": 0.07171250305338,
      "p_value": null,
      "note": "No. -32.4% against -30.2% in the main run. The lead at e=-1 is -0.064 (SE 0.031), so there is somewhat more sign of a pre-adoption dip (T2) with this pool."
     },
     {
      "name": "Exclude weak/subnational/reversed adopters (Canada, United States, China, Mexico, Australia)",
      "recorded": "Exclude weak/subnational/reversed adopters (Canada, US, China, Mexico, Australia)",
      "falsification": false,
      "estimate": -0.4083724900415,
      "unit": "log points",
      "interval": [
       -0.5501556403789,
       -0.2665893397041
      ],
      "range": null,
      "standard_error": 0.07233967126731,
      "p_value": null,
      "note": "This narrows the treated population to 24 countries, so the target shifts slightly. The estimate grows to -33.5%, which fits the view that weak treatment dilutes the ATT. The conclusion does not change."
     },
     {
      "name": "Exclude Japan (Fukushima shock in a comparison)",
      "recorded": "Exclude Japan (Fukushima shock in a comparison)",
      "falsification": false,
      "estimate": -0.3522660247516,
      "unit": "log points",
      "interval": [
       -0.5206273500828,
       -0.1839046994204
      ],
      "range": null,
      "standard_error": 0.08590021380964,
      "p_value": null,
      "note": "No. -29.7%."
     },
     {
      "name": "Window 2000-2019 (drop COVID years)",
      "recorded": "Window 2000-2019 (drop COVID years)",
      "falsification": false,
      "estimate": -0.3303634696259,
      "unit": "log points",
      "interval": [
       -0.456230956641,
       -0.2044959826108
      ],
      "range": null,
      "standard_error": 0.0642192856644,
      "p_value": null,
      "note": "This drops post years 2020-21 and makes Mexico a comparison, so the target is a slightly different average with shorter horizons. -28.1%: the conclusion does not change. Because the window ends before 2020 it removes the COVID years. It is not a placebo, since policy years remain in the fit."
     },
     {
      "name": "Exclude Turkey and Russia (electricity trade / leakage neighbours)",
      "recorded": "Exclude Turkey and Russia (electricity trade / leakage neighbours)",
      "falsification": false,
      "estimate": -0.3778686182776,
      "unit": "log points",
      "interval": [
       -0.512909083206,
       -0.2428281533491
      ],
      "range": null,
      "standard_error": 0.06889946243585,
      "p_value": null,
      "note": "No. -31.5%. This only partly addresses spillovers (see open)."
     },
     {
      "name": "No covariate (unconditional parallel trends)",
      "recorded": "No covariate (unconditional parallel trends)",
      "falsification": false,
      "estimate": -0.4815399566063,
      "unit": "log points",
      "interval": [
       -0.6156210203448,
       -0.3474588928678
      ],
      "range": null,
      "standard_error": 0.06840996303816,
      "p_value": null,
      "note": "The interpretation changes in magnitude: -38.2% without the income adjustment. Conditioning on GDP removes about 0.12 log points, so the estimate is sensitive to which comparisons stand in for rich countries."
     },
     {
      "name": "Doubly robust adjustment",
      "recorded": "CS doubly robust adjustment",
      "falsification": false,
      "estimate": -0.4056021900972,
      "unit": "log points",
      "interval": [
       -0.4748577565221,
       -0.3363466236724
      ],
      "range": null,
      "standard_error": 0.03533512195691,
      "p_value": null,
      "note": "The target changes: 53 of 109 cells are missing (the single-country cohorts 2008-2012: Norway, US, NZ, Switzerland, Australia) and only 27 of 29 treated units enter. -33.3% is close to the main estimate, but it is not a like-for-like comparison."
     },
     {
      "name": "Imputation estimator (not yet treated, no covariate)",
      "recorded": "Imputation estimator (not_yet_treated, no covariate)",
      "falsification": false,
      "estimate": -0.5448392964424,
      "unit": "log points",
      "interval": [
       -0.6791416013207,
       -0.4105369915641
      ],
      "range": null,
      "standard_error": 0.06852284324491,
      "p_value": null,
      "note": "Same estimand, with a different counterfactual model and no covariate. -42.0%. Compare it with the no-covariate CS run (-38.2%, step6_07), not with the main run."
     },
     {
      "name": "Sun-Abraham (never treated, no covariate)",
      "recorded": "Sun-Abraham (never_treated, no covariate)",
      "falsification": false,
      "estimate": -0.5041324489063,
      "unit": "log points",
      "interval": [
       -0.6365719337953,
       -0.3716929640173
      ],
      "range": null,
      "standard_error": 0.06757240741853,
      "p_value": null,
      "note": "No. -39.6%, consistent with the other unadjusted estimators."
     },
     {
      "name": "Two-way fixed effects with log GDP per capita, no trends",
      "recorded": "TWFE with log GDP per capita, no trends",
      "falsification": false,
      "estimate": -0.2561728662979,
      "unit": "log points",
      "interval": [
       -0.4287487332533,
       -0.08359699934248
      ],
      "range": null,
      "standard_error": 0.08538813929611,
      "p_value": null,
      "note": "This is a different weighting that includes already-treated comparisons, so with effects that grow over time it is biased toward zero. -22.6%: the same sign, smaller."
     },
     {
      "name": "Two-way fixed effects with log GDP per capita and linear country trends",
      "recorded": "TWFE with log GDP per capita and linear country trends",
      "falsification": false,
      "estimate": 0.01439779925308,
      "unit": "log points",
      "interval": [
       -0.06169221408536,
       0.09048781259153
      ],
      "range": null,
      "standard_error": 0.03764828056558,
      "p_value": null,
      "note": "This changes the interpretation. Once country-specific linear trends are allowed, the effect disappears (+1.5%, not significant). Two readings are possible. The trends are fitted on all years, including the post period, and the event-study effect grows roughly linearly (about -0.04 to -0.05 per year, step5_01), so the trends can absorb a real dynamic effect. Or the main estimate partly reflects adopters' continuing linear divergence. The panel cannot tell these apart. The result is robust to sample, comparison pool and estimator, but not to allowing linear differential trends."
     },
     {
      "name": "All 50 countries",
      "recorded": "All 50 countries",
      "falsification": false,
      "estimate": -0.4114760316081,
      "unit": "log points",
      "interval": [
       -0.5689871516101,
       -0.253964911606
      ],
      "range": null,
      "standard_error": 0.08036429304033,
      "p_value": null,
      "note": "The treated population widens to 37 countries, adding small EU members and Iceland/Croatia. -33.7%: the conclusion does not change."
     },
     {
      "name": "Per-capita level scale",
      "recorded": "Per-capita level scale",
      "falsification": false,
      "estimate": -1.184842299013,
      "unit": "t CO2 per capita",
      "interval": [
       -1.677085850209,
       -0.6925987478171
      ],
      "range": null,
      "standard_error": 0.2511492839046,
      "p_value": null,
      "note": "This is a different scale. -1.18 t per person is -35.3% of the treated pre-adoption mean of 3.359 t (tool output), in line with the -30.2% on the log scale. The lead at e=-1 is -0.16 t (SE 0.07), which hints at a pre-adoption dip in levels."
     }
    ]
   }
  },
  {
   "id": "kyoto_2005",
   "name": "Kyoto entry into force, 2005",
   "kind": "Benchmark case",
   "route": "roster",
   "title": "The Kyoto Protocol's entry into force and CO2 emissions per capita in Annex I countries",
   "question": "Did the Kyoto Protocol's entry into force in 2005 lower CO2 emissions per capita in the Annex I countries relative to the other countries, and by how much?",
   "policy": "The Kyoto Protocol entered into force on 16 February 2005. Its emission targets bind the industrialised countries listed in Annex I of the UNFCCC; the other countries have no targets. Which countries are Annex I parties, and which of them have a target, is in data/kyoto_2005_treatment.csv.",
   "reference": {
    "estimate": -0.28143057867849325,
    "low": -0.40905804034380794,
    "high": -0.2017228027554408,
    "source": {
     "short": "Doan et al. (2024)",
     "doi": "https://doi.org/10.1016/j.renene.2024.120675",
     "text": "Doan, N., Doan, H., Nguyen, C. P. and Nguyen, B. Q. (2024). From Kyoto to Paris and beyond: A deep dive into the green shift. Renewable Energy 228, 120675."
    }
   },
   "runs": [
    {
     "system": "Single-call LLM",
     "estimate": -0.4233
    },
    {
     "system": "Single-call LLM",
     "estimate": -0.4233
    },
    {
     "system": "Single-call LLM",
     "estimate": -0.4233
    },
    {
     "system": "Single-call LLM",
     "estimate": -0.3345
    },
    {
     "system": "Single-call LLM",
     "estimate": null,
     "status": "No comparable estimate"
    },
    {
     "system": "Simple ReAct agent",
     "estimate": -0.4233
    },
    {
     "system": "Simple ReAct agent",
     "estimate": -0.4233
    },
    {
     "system": "Simple ReAct agent",
     "estimate": -0.423
    },
    {
     "system": "Simple ReAct agent",
     "estimate": -0.159
    },
    {
     "system": "Simple ReAct agent",
     "estimate": -0.38
    },
    {
     "system": "Customized LLM",
     "estimate": -0.2307
    },
    {
     "system": "Customized LLM",
     "estimate": -0.2307
    },
    {
     "system": "Customized LLM",
     "estimate": -0.2307
    },
    {
     "system": "Customized LLM",
     "estimate": -0.2307
    },
    {
     "system": "Customized LLM",
     "estimate": -0.38
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.2012
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.1096
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.1729
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.192
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.2012
    }
   ],
   "counts": [
    {
     "system": "Single-call LLM",
     "attempts": 5,
     "comparable": 4,
     "within_005": 0,
     "within_020": 4,
     "in_range": 1
    },
    {
     "system": "Simple ReAct agent",
     "attempts": 5,
     "comparable": 5,
     "within_005": 0,
     "within_020": 5,
     "in_range": 1
    },
    {
     "system": "Customized LLM",
     "attempts": 5,
     "comparable": 5,
     "within_005": 0,
     "within_020": 5,
     "in_range": 5
    },
    {
     "system": "Multi-agent system",
     "attempts": 5,
     "comparable": 5,
     "within_005": 0,
     "within_020": 5,
     "in_range": 0
    }
   ],
   "demo": {
    "run": "stage1_multiagent_kyoto_2005_3_2026-12-05T01-33-01",
    "number": 3,
    "date": "2026-12-05",
    "stats": {
     "estimate": -0.1728671237941,
     "percent": -15.875061055451,
     "p_value": 0.001546555291795,
     "interval": [
      -0.2798900003049,
      -0.06584424728324
     ],
     "level": 95.0,
     "method": "Bootstrap over countries",
     "standard_error": 0.0546045117946
    },
    "identification": "unresolved",
    "identification_reason": "Unchanged from step 2 (unresolved). Steps 5–7 confirm it rather than resolve it. In step5_01 the pre-period pseudo-ATTs at −4 and −1 exclude zero even after the income adjustment. The unit-trend checks step6_04 and step6_13 make the effect disappear. In step6_10 / step7_01 the effect is not distinguishable from zero outside the EU. The coincidence with the EU ETS remains.",
    "returned": false,
    "answer": "Identification is unresolved. Pre-2005 pseudo-ATTs are not zero even after the income adjustment: +0.049 log points (SE 0.018) in 2001 and −0.039 (SE 0.012) in 2004 (step5_01). The EU ETS also started alongside Kyoto in 20 of the 27 treated countries. The main estimate (step5_01) is −0.173 log points, about −15.9%, with a 95% interval of [−0.280, −0.066]. It is the 2005–2019 average for 27 Annex B target countries against 14 others. Allowing country linear trends tests whether the pre-2005 divergence, carried forward, explains the gap. With them the estimate falls to −0.026 [−0.087, 0.036] (step6_04). This is evidence against parallel trends, although trends fitted on policy years could also absorb a phased-in effect. Neither a size nor a direction can be attributed to Kyoto. A different target, non-EU countries alone, gives −0.066 [−0.191, 0.058] (step7_01). The analysis does not establish that Kyoto lowered CO2 per capita.",
    "design": [
     {
      "label": "Treated",
      "value": "Australia, Austria, Belgium, Bulgaria, Canada, Czech Republic, Denmark, Finland, France, Germany, Greece, Hungary, Ireland, Italy, Japan, Netherlands, New Zealand, Norway, Poland, Portugal, Romania, Russia, Slovak Republic, Spain, Sweden, Switzerland, United Kingdom"
     },
     {
      "label": "Comparison group",
      "value": "14 countries: Argentina, Brazil, Chile, China, Colombia, India, Indonesia, Mexico, Peru, Saudi Arabia, South Africa, South Korea, Turkey, United States"
     },
     {
      "label": "Comparison rule",
      "recorded": "never_treated",
      "value": "Countries that never adopt the policy"
     },
     {
      "label": "Outcome",
      "recorded": "four_sectors log_per_capita",
      "value": "CO2 emissions of the four sectors per person, in logs"
     },
     {
      "label": "Sample",
      "recorded": "analysis_sample",
      "value": "The 41 countries of the analysis sample"
     },
     {
      "label": "Pre-policy years",
      "value": "2000–2004"
     },
     {
      "label": "Post-policy years",
      "value": "2005–2019"
     },
     {
      "label": "Years left out",
      "value": "none"
     },
     {
      "label": "Covariates",
      "recorded": "lgdppc",
      "value": "GDP per person, in logs"
     },
     {
      "label": "Estimator",
      "recorded": "callaway_santanna",
      "value": "Callaway and Sant'Anna estimator for adoption in different years"
     },
     {
      "label": "Model",
      "recorded": "ATT(g,t) = E[change in y | G=g] minus comparison change, covariate-adjusted when selected; simple post-adoption ATT weighted by cohort size",
      "value": "For each adoption year and calendar year, the change in the outcome of the countries that adopted in that year minus the change of the comparison countries, adjusted for the covariate. The main estimate averages these effects over the years after adoption, weighted by the number of countries per adoption year."
     },
     {
      "label": "Inference",
      "recorded": {
       "json": {
        "method": "country_multiplier_bootstrap",
        "standard_error": 0.0546045117946,
        "p_value": 0.001546555291795,
        "interval": [
         -0.2798900003049,
         -0.06584424728324
        ]
       }
      },
      "value": "Multiplier bootstrap over countries."
     }
    ],
    "steps": {
     "1": {
      "decisions": [
       {
        "field": "sample",
        "value": "analysis_sample",
        "reason": "I use the authors' 41-country analysis sample (mean log total emissions of at least 10). It leaves out very small emitters (Costa Rica, Croatia, Estonia, Iceland, Latvia, Lithuania, Luxembourg, Malta, Slovenia), whose sector series are noisy. Under annex_b_target, 27 countries are treated and 14 are controls: Argentina, Brazil, Chile, China, Colombia, India, Indonesia, Mexico, Peru, Saudi Arabia, South Africa, South Korea, Turkey and the United States."
       },
       {
        "field": "treatment_column",
        "value": "annex_b_target",
        "reason": "The case says the emission targets bind only the Annex I parties listed in Annex B. In the roster, annex_b_target differs from annex_i only for the United States (Annex I, never ratified) and Turkey (Annex I, no target). Neither had a binding obligation, so neither is treated. I use annex_b_target because it codes the binding obligation and not membership. Malta is 0 in both columns (Annex I only from 2010) and is outside the analysis sample anyway."
       },
       {
        "field": "policy_year",
        "value": 2005,
        "reason": "The Protocol entered into force on 16 February 2005, so the treatment is a binary column taking effect in 2005. 2005 is year 0 even though it is a partial year: about 10.5 of its 12 months are treated. Because the year is only partly treated, the year-0 effect may be slightly smaller than later effects. The first commitment period (2008-2012) is when the targets actually bound, so the effect may build up over time. I average over all post years, so this build-up is included and not removed."
       },
       {
        "field": "years",
        "value": "2000, 2019",
        "reason": "I start in 2000, the first year of the panel, which gives 5 pre-treatment years (2000-2004). I end in 2019 to leave out the COVID-19 emission shock of 2020-2021, which hit countries very differently. 2019 also falls before the end of the second commitment period, whose Doha amendment entered into force only in late 2020."
       },
       {
        "field": "outcome_sector",
        "value": "four_sectors",
        "reason": ""
       },
       {
        "field": "outcome_scale",
        "value": "log_per_capita",
        "reason": ""
       },
       {
        "field": "estimand",
        "value": "ATT: the average effect on the treated countries, i.e. the countries with a binding Annex B target, of the Kyoto Protocol taking effect, measured in log CO2 per capita from all four sectors. tau = (1/|T|) sum_{t=2005}^{2019} E[Y_it(2005) - Y_it(inf) | D_i=1], with Y = log(CO2 per person, four sectors), Y_it(2005) = the outcome if the target applies from 2005 and Y_it(inf) = the outcome with no target. There is one adoption date for every treated country. The effect is averaged over the 27 treated countries in the analysis sample and over the post years 2005-2019. Each treated country-year gets equal weight, so countries and years count equally. A coefficient b on the log scale is reported as 100*(exp(b)-1) percent.",
        "reason": ""
       },
       {
        "field": "target_horizon",
        "value": {
         "json": {
          "kind": "all_post"
         }
        },
        "reason": ""
       },
       {
        "field": "outcome",
        "value": "",
        "reason": "The case asks about CO2 per capita from all four sectors. I measure it on the log scale for two reasons. First, the countries' levels differ widely (India versus Saudi Arabia, for example), and a proportional effect fits common trends better. Second, the result can be expressed as a percent change per person."
       },
       {
        "field": "early_responses",
        "value": "",
        "reason": "The Protocol was adopted in 1997, and the EU ratified it in 2002. Countries could therefore have responded before 2005 (anticipation). I keep 2005 as the treatment date. Step 2 should check for anticipation in the pre-period event-study coefficients and, if needed, move the reference period earlier."
       }
      ],
      "evidence": [
       {
        "source": "",
        "result": ""
       }
      ],
      "open": [
       "The two-step separation is unresolved: I could not establish whether to attribute any effect to the Kyoto targets or to the EU ETS and other concurrent EU policies.",
       "Countries ratified on different dates (Russia in late 2004, Australia only in December 2007), but the coding gives every country the 2005 entry-into-force date. Countries ratifying late may have been treated later in practice.",
       "Canada withdrew from the Protocol in 2012 but stays coded as treated through 2019 (intention-to-treat). This may weaken the estimate.",
       "With all_post, the effect covers both commitment periods, and the second was not in force for many parties. Before 2008 the effect may reflect anticipation of the targets and not binding obligation."
      ]
     },
     "2": {
      "decisions": [
       {
        "field": "excluded_units",
        "value": "none",
        "reason": "I keep the United States and Turkey. They have no binding target, so they are untreated under the step-1 treatment column, and as industrialised or OECD economies they are the comparison units most like the treated countries. Excluding them lowers comparison GDP per capita from 10,913 to 7,841 USD and widens the pre-trend divergence (2001 difference 0.079 instead of 0.069). Their possible partial response or spillover would bias toward zero. I prefer that to worse comparability, and step 6 can test leaving them out."
       },
       {
        "field": "comparison_rule",
        "value": "never_treated",
        "reason": "All treated countries adopt in 2005, so never_treated and not_yet_treated give the same control pool (the 14 countries without a target through 2019). For a two-way fixed-effects design, all_panel_comparisons also coincides, because no already-treated cohort exists. never_treated states the logic directly: the untreated observations are the 14 countries without a target, in all years."
       },
       {
        "field": "parallel_trends",
        "value": "For t in 2000-2019 and s<t: E[Y_it(inf) - Y_is(inf) | D_i=1] = E[Y_it(inf) - Y_is(inf) | D_i=0]. Here Y = log CO2 per person from the four sectors, Y(inf) = the outcome with no binding Kyoto target, D_i=1 for the 27 Annex B target countries and D_i=0 for the 14 comparison countries. In words: without the targets, the average log per-capita emissions of the industrialised Annex B countries would have moved in parallel with those of the emerging economies, the United States and Turkey. The assumption is about proportional changes, not levels, and the levels are far apart (9.04 vs 8.11 log kg in 2004).",
        "reason": ""
       },
       {
        "field": "anticipation",
        "value": "Y_it(2005) = Y_it(inf) for all t < 2005 and every treated i. No treated country changed its emissions path in 2000-2004 because the targets were coming. The Protocol was adopted in 1997, the EU ratified in 2002, the EU ETS was legislated in 2003 and Russia ratified in 2004, so pre-2005 responses are possible. If they happened, the 2004 baseline is already partly treated.",
        "reason": ""
       },
       {
        "field": "spillovers",
        "value": "SUTVA: Y_jt(d) for a comparison country j does not depend on the treatment status of the Annex B countries, so that Y_jt observed = Y_jt(inf). Kyoto could break this through carbon leakage (energy-intensive production moving to China, India and other non-Annex countries, which raises their emissions), through CDM projects that cut emissions in non-Annex hosts, and through technology diffusion and cheaper renewables. The US and Turkey, both Annex I without a target, could also respond partly. Leakage biases the estimate away from zero, toward a larger apparent reduction. CDM and diffusion bias it toward zero.",
        "reason": ""
       },
       {
        "field": "pretrend_evidence",
        "value": "Single cohort (2005, 27 treated countries), compared with 14 countries never treated within the window. Unadjusted treated-minus-comparison differences in mean log per-capita emissions, relative to 2004: 2000 +0.028, 2001 +0.069, 2002 +0.063, 2003 +0.060, 2004 0. The gap narrows by about 0.06 log points from 2003 to 2004 alone and by about 0.07 from 2001 to 2004. In other words, the comparison group's emissions per person were already growing faster than the treated group's before 2005. This is not flat. If the divergence continued after 2005, it would look like a Kyoto reduction. Leaving out the US and Turkey makes it worse (+0.044, +0.079, +0.072, +0.067, 0).",
        "reason": ""
       },
       {
        "field": "balance",
        "value": "In 2004, the last pre-treatment year: treated vs comparison mean log per-capita emissions 9.037 vs 8.115, and GDP per capita 32,547 vs 10,913 USD. With the US and Turkey excluded, comparison values fall to 7.974 and 7,841. The groups differ greatly in income and emission level. The comparison group is dominated by fast-growing emerging economies (China, India, Indonesia) in a period of rapid industrialisation.",
        "reason": ""
       },
       {
        "field": "threats",
        "value": {
         "json": [
          {
           "id": "T1",
           "threat": "Different growth paths. Emerging economies converge in income and energy use while industrialised economies shift to services. Comparison emissions per capita therefore rise faster, independently of Kyoto, which shows in the pre-trend.",
           "check": "In step 3, adjust for log GDP per capita (or its quadratic) and/or country-specific linear trends. In step 6, compare estimates with and without these adjustments, and run a placebo with adoption moved earlier."
          },
          {
           "id": "T2",
           "threat": "EU ETS and other EU policies (ETS from 2005, MEPS 2009, labels) coincide with the treatment for the EU countries, so the estimate combines them with Kyoto.",
           "check": "In step 7, compare EU and non-EU treated countries (Australia, Canada, Japan, New Zealand, Norway, Russia, Switzerland, Ukraine, etc.). In step 6, run a check that leaves out the EU countries if overrides allow."
          },
          {
           "id": "T3",
           "threat": "Anticipation. The Protocol was adopted in 1997, the EU ratified in 2002, the ETS directive dates from 2003 and Russia ratified in 2004. The 2003-2004 drop of about 0.06 in the gap could be anticipation or a China-led shock in the comparison group.",
           "check": "Event-study coefficients for 2000-2003 in step 5, and a placebo_shift test in step 6. Also check whether the 2004 movement comes from the treated countries or from the comparison countries (China)."
          },
          {
           "id": "T4",
           "threat": "Spillovers: carbon leakage to the non-Annex controls (bias away from zero), CDM projects and technology diffusion (bias toward zero), and partial responses by the US and Turkey.",
           "check": "In step 6, compare with the estimate that leaves out the US and Turkey, and leave out China (the largest leakage recipient) or energy-intensive exporters. Sector heterogeneity in step 7, since industry is most exposed to leakage."
          },
          {
           "id": "T5",
           "threat": "Common shocks with different effects: the 2008-09 financial crisis hit the industrialised economies harder, and the commodity boom helped exporters such as Saudi Arabia, Chile and Peru.",
           "check": "Event-study profile around 2008-2010 in step 5; GDP adjustment."
          },
          {
           "id": "T6",
           "threat": "Treatment-timing misclassification: Australia ratified in 2007, Canada withdrew in 2012, and Russia and Ukraine had slack targets ('hot air'), which dilutes the effect.",
           "check": "Heterogeneity by country in step 7, and a check that leaves out the economies in transition."
          },
          {
           "id": "T7",
           "threat": "Few controls (14) that are heterogeneous, with China and India very influential for the comparison mean.",
           "check": "Leave-one-out over the comparison countries in step 6; inference with few clusters in step 4."
          }
         ]
        },
        "reason": ""
       },
       {
        "field": "identification_unresolved",
        "value": "yes",
        "reason": "True. The unadjusted pre-trend is not flat: the comparison group's log per-capita emissions grew about 0.07 faster than the treated group's in 2001-2004. The groups are very unbalanced (GDP per capita 3x, emissions 0.92 log points apart). The EU ETS coincides with the treatment for most treated units. Leakage to the comparison countries would inflate an apparent effect. Even flat pre-trends would not establish parallel trends. With this visible divergence, an estimate without adjustment will likely overstate any reduction. Whether GDP or trend adjustment answers this cannot be decided at this step."
       }
      ],
      "evidence": [
       {
        "source": "pretrend_check(excluded_units=[], comparison_rule=never_treated)",
        "result": "41 units, 27 treated (cohort 2005), 14 comparison, 2000-2019, 820 rows. Differences relative to 2004: 2000 0.0281, 2001 0.0691, 2002 0.0629, 2003 0.0596, 2004 0. 2004 means: outcome 9.0368 vs 8.1149; GDP per capita 32547.0 vs 10912.5."
       },
       {
        "source": "pretrend_check(excluded_units=[United States, Turkey], comparison_rule=never_treated)",
        "result": "39 units, 12 comparison. Differences relative to 2004: 2000 0.0444, 2001 0.0789, 2002 0.0717, 2003 0.0669, 2004 0. 2004 means: outcome 9.0368 vs 7.9743; GDP per capita 32547.0 vs 7841.3."
       }
      ],
      "open": [
       "The pre-trend diagnostic is unadjusted and has no uncertainty, so I cannot say whether the 0.06-0.07 pre-period movement is statistically distinguishable from zero.",
       "I could not establish whether the 2003-2004 narrowing comes from anticipation in the treated countries or from faster growth in the comparison countries (e.g. China); the tool reports only the difference.",
       "The size and sign of the net spillover (leakage vs CDM and diffusion) cannot be measured with the available tools.",
       "The confounding of Kyoto with the EU ETS cannot be resolved with this comparison."
      ]
     },
     "3": {
      "decisions": [
       {
        "field": "estimator",
        "value": "callaway_santanna",
        "reason": "There is one adoption date, so staggered-adoption problems (negative weights, already-treated controls, changing cohort composition) do not arise, and the estimators largely coincide without covariates. I chose the group-time estimator because it is the only option that conditions on a pre-treatment covariate. TWFE would use contemporaneous GDP, which Kyoto could itself affect (a bad control). The group-time estimator also gives a clean event-study profile relative to 2004 for the anticipation and 2008-09 checks."
       },
       {
        "field": "covariate",
        "value": "log_gdp_per_capita",
        "reason": "Step 2 found a large income imbalance: GDP per capita in 2004 was 32,547 for treated countries vs 10,913 for comparison countries. It also found comparison emissions growing faster before 2005 (the gap narrows by about 0.07 log points over 2001-2004). This fits income convergence: poorer economies industrialise and their per-capita emissions rise faster whatever Kyoto does. Conditioning trends on baseline income lets the counterfactual trend of a rich treated country follow controls at similar income (United States, South Korea, Saudi Arabia, Chile, Turkey) rather than China, India and Indonesia. Baseline GDP is measured before treatment, so the policy cannot affect it. Degree days are not used: baseline climate does not address the convergence divergence, and year-to-year weather is noise rather than a confounder of trends."
       },
       {
        "field": "trends",
        "value": "none",
        "reason": "No unit-specific trends in the main specification. The group-time estimator does not take them, and the pre-period pattern is not linear (+0.028, +0.069, +0.063, +0.060, 0): it rises, then drops sharply in 2004. A linear trend fitted to 5 noisy years would extrapolate badly over 15 post years. In a pooled TWFE model, a trend would also absorb an effect that builds up through the commitment period, biasing toward zero. Trends belong in a robustness check in step 6."
       },
       {
        "field": "covariate_adjustment",
        "value": "outcome_regression",
        "reason": "I chose outcome regression over doubly robust. With 41 countries, 14 controls and weak income overlap (most treated countries are richer than most controls), a propensity score would be close to 0 or 1 for many units, giving extreme inverse weights and unstable estimates. Outcome regression extrapolates a linear trend-income relation from the controls. That relation is the parametric assumption I am making explicit."
       },
       {
        "field": "model",
        "value": "Group-time ATT with one cohort (g=2005: 27 Annex B target countries) and 14 never-treated controls, 2000-2019, analysis sample, Y = log four-sector CO2 per capita. For each post year t=2005..2019: ATT(2005,t) = E[Y_t - Y_2004 | D=1] - E[ m_t(X_i) | D=1 ], where m_t(x) is a linear regression of (Y_t - Y_2004) on X = log GDP per capita, fitted on the never-treated countries only. The value is then averaged over the treated countries' X. The covariate is the pre-treatment (base-period) value, so it does not change with treatment. Pre-period placebo ATTs (2001-2004) use the same construction with short (varying) base periods. Post-period effects are all measured against 2004 (the omitted reference year, g-1). Aggregation: with a single cohort, the overall ATT is the simple average of ATT(2005,t) over the 15 post years. Each year has equal weight, and within a year each treated country has equal weight. This matches the step-1 estimand. Eligible comparisons: only the 14 never-treated country-years (equal to the not-yet-treated pool, since there is one date). No treated country serves as a control, so no forbidden comparisons and no change in cohort composition arise. Inference: country-level multiplier bootstrap (step 4).",
        "reason": ""
       }
      ],
      "evidence": [
       {
        "source": "step_2 pretrend_check(excluded_units=[], never_treated)",
        "result": "Differences relative to 2004: 2000 0.0281, 2001 0.0691, 2002 0.0629, 2003 0.0596, 2004 0. GDP per capita in 2004: 32547.0 treated vs 10912.5 comparison."
       },
       {
        "source": "step_1 record",
        "result": "Single policy year 2005, 27 treated and 14 controls in the analysis sample, years 2000-2019, all_post target."
       }
      ],
      "open": [
       "I could not establish whether conditioning on baseline log GDP per capita removes the pre-trend divergence. That will show only in the step-5 pre-period ATTs.",
       "If the 2004 narrowing reflects anticipation by treated countries, the 2004 base year is partly treated and the estimate is biased toward zero. If it reflects a China-led shock in the controls, it is biased away from zero. I cannot distinguish the two here.",
       "The linear outcome model extrapolates across income levels where treated and control countries overlap little.",
       "Which tool version of the group-time estimator measures the covariate in the base period (2004) or at a fixed year is not documented. I assume it is pre-treatment."
      ]
     },
     "4": {
      "decisions": [
       {
        "field": "inference",
        "value": "country_multiplier_bootstrap",
        "reason": "Step 3 chose the group-time estimator (callaway_santanna) with outcome-regression adjustment for baseline log GDP per capita. The codebook says this estimator comes with a country-level multiplier bootstrap standard error and a normal interval, so that is the procedure I record. The other options (country_clustered_t for TWFE, country_clustered_normal for Sun-Abraham or imputation) belong to estimators that were not chosen."
       },
       {
        "field": "clustering",
        "value": "",
        "reason": "The country is the cluster: 41 countries, 27 treated (cohort 2005) and 14 never-treated controls, observed 2000-2019. The bootstrap works on each country's influence function for ATT(2005,t) and for the aggregated ATT. That influence function covers all of the country's years and its part in fitting the control-group outcome regression. In each draw, every country's whole influence function is multiplied by one random weight (mean 0, variance 1) and the results are summed. All years of a country therefore move together, which allows any serial correlation and any heteroskedasticity within a country. The draws assume countries are independent of each other. The SE is the spread of the bootstrap draws, and the interval is estimate ± 1.96·SE (normal). If the event-study intervals are pointwise, they do not cover all years jointly."
       },
       {
        "field": "p_value",
        "value": "",
        "reason": "Two-sided test of H0: overall ATT = 0. In words, the average effect over 2005-2019 of the binding Annex B targets on log four-sector CO2 per capita in the 27 treated countries is zero. The p-value uses a normal reference with the bootstrap SE. It covers only sampling noise and is valid only if the step-2 assumptions hold: parallel trends conditional on baseline income, no anticipation and no spillovers. It does not test parallel trends, and it does not separate Kyoto from the EU ETS. A small p-value means the estimate is precise, not that it identifies the policy effect. The pre-period ATTs (2001-2004) with their own bootstrap intervals are pointwise placebo tests, and they have little power."
       },
       {
        "field": "when_unreliable",
        "value": "",
        "reason": "(1) Few clusters, unevenly split. There are only 14 controls, and the outcome regression is fitted on them alone, so a few influential controls (China, India, the United States, Saudi Arabia) drive both m_t(x) and the SE. Bootstrap and normal approximations with this few clusters tend to understate uncertainty and give intervals that cover too rarely. (2) Weak overlap in income. Treated values are extrapolated from a linear fit on controls at different income levels. The SE assumes that linear model is correct, so the error from extrapolation is not in the interval. (3) Countries may not be independent: common shocks with different effects (the 2008-09 crisis, the commodity boom), trade links and carbon leakage correlate outcomes across countries, which goes against the assumption of independent clusters. (4) Treatment is assigned to fixed, non-random groups (industrialised vs emerging economies) with one adoption date, so the procedure measures sampling uncertainty, not design-based or specification uncertainty. (5) The normal interval can be poor if the influence functions are skewed by outlying countries."
       }
      ],
      "evidence": [
       {
        "source": "codebook (fixed R tools)",
        "result": "The group-time estimator uses a country-level multiplier bootstrap SE and a normal interval."
       },
       {
        "source": "step_1 record / step_2 pretrend_check",
        "result": "41 countries: 27 treated, cohort 2005, and 14 never-treated controls, 2000-2019, 820 rows."
       },
       {
        "source": "step_3 record",
        "result": "callaway_santanna, covariate log_gdp_per_capita, outcome_regression fitted on the never-treated only, single cohort, simple average over 15 post years."
       }
      ],
      "open": [
       "The available tools offer no small-cluster correction (wild-cluster bootstrap with restricted null, randomization inference over country assignment), so I could not establish how far the multiplier bootstrap understates uncertainty with 14 controls.",
       "The tool documentation does not say whether the event-study intervals are pointwise or uniform (simultaneous) bands, which multiplier weights are used, or how many draws are taken.",
       "Correlation across countries (common shocks, leakage) and the extrapolation error of the outcome model are not reflected in the reported SE."
      ]
     },
     "5": {
      "decisions": [
       {
        "field": "estimate",
        "value": -0.1728671237941,
        "reason": "I ran the design from steps 1-4 with no overrides: the callaway_santanna estimator, never_treated comparisons, log GDP per capita through outcome regression, no unit trends, the analysis sample, 2000-2019, four-sector log CO2 per capita and the all_post target. The overall ATT is -0.1729 log points (SE 0.0546). On the log scale this is 100*(exp(b)-1) = -15.9 percent. It is the simple average of ATT(2005,t) over the 15 post years. There is one cohort, so weighting by cohort size makes no difference, and the result matches the step-1 estimand."
       },
       {
        "field": "estimate_percent",
        "value": -15.875061055451,
        "reason": ""
       },
       {
        "field": "p_value",
        "value": 0.001546555291795,
        "reason": "0.0015 is a two-sided test of ATT=0 with a normal reference. It uses a multiplier bootstrap clustered by country (9999 draws) over 41 clusters, of which 27 are treated and 14 are controls. It is valid only if conditional parallel trends, no anticipation and no spillovers hold. It does not test those assumptions, and with 14 controls it may overstate precision."
       },
       {
        "field": "interval",
        "value": "-0.2798900003049, -0.06584424728324",
        "reason": "The 95% normal interval is -0.2799 to -0.0658 log points, as printed by the tool."
       },
       {
        "field": "event_study",
        "value": {
         "json": [
          {
           "id": "step5_01/estimate/main",
           "source_call": "step5_01",
           "table": "estimate",
           "file": "step5_01_estimate.csv",
           "statistic": "policy effect estimate",
           "estimate": -0.17286712379405558,
           "unit": "log points",
           "standard_error": 0.05460451179460234,
           "p_value": 0.001546555291795,
           "interval": [
            -0.2798900003049,
            -0.06584424728324
           ]
          },
          {
           "id": "step5_01/by_years_since_adoption/-4",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.048674945677314896,
           "unit": "log points",
           "years_since_adoption": -4,
           "standard_error": 0.017911745346516125,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-3",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.017015633177723255,
           "unit": "log points",
           "years_since_adoption": -3,
           "standard_error": 0.015004501900603984,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-2",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.009796445239395855,
           "unit": "log points",
           "years_since_adoption": -2,
           "standard_error": 0.014401798841311677,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-1",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.03926841739854429,
           "unit": "log points",
           "years_since_adoption": -1,
           "standard_error": 0.011840461976165164,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/0",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.02211756742930935,
           "unit": "log points",
           "years_since_adoption": 0,
           "standard_error": 0.011746149463951918,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/1",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.026191587979029773,
           "unit": "log points",
           "years_since_adoption": 1,
           "standard_error": 0.017228256391118447,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/2",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.06281393260781193,
           "unit": "log points",
           "years_since_adoption": 2,
           "standard_error": 0.022033330768230212,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/3",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.09631524760620341,
           "unit": "log points",
           "years_since_adoption": 3,
           "standard_error": 0.034882588735496836,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/4",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.12101291671705836,
           "unit": "log points",
           "years_since_adoption": 4,
           "standard_error": 0.04771224452267832,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/5",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.15165899359844784,
           "unit": "log points",
           "years_since_adoption": 5,
           "standard_error": 0.053361617042816015,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/6",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.18858976034426866,
           "unit": "log points",
           "years_since_adoption": 6,
           "standard_error": 0.06393986420931945,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/7",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.20835770499917866,
           "unit": "log points",
           "years_since_adoption": 7,
           "standard_error": 0.07686744203217392,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/8",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.24302355793599992,
           "unit": "log points",
           "years_since_adoption": 8,
           "standard_error": 0.07491043592823556,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/9",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.25990807449395786,
           "unit": "log points",
           "years_since_adoption": 9,
           "standard_error": 0.07228028540471636,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/10",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.2609329453240208,
           "unit": "log points",
           "years_since_adoption": 10,
           "standard_error": 0.08116815517400552,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/11",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.25633754545181575,
           "unit": "log points",
           "years_since_adoption": 11,
           "standard_error": 0.08540072118918325,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/12",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.23651381822289783,
           "unit": "log points",
           "years_since_adoption": 12,
           "standard_error": 0.08273065705428947,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/13",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.22510029566674591,
           "unit": "log points",
           "years_since_adoption": 13,
           "standard_error": 0.07134266597132562,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/14",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.23413290853408777,
           "unit": "log points",
           "years_since_adoption": 14,
           "standard_error": 0.07657274794413876,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_cohort/2005",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.17286712379405558,
           "unit": "log points",
           "cohort": 2005,
           "standard_error": 0.05460451179460234,
           "units": 27.0
          }
         ]
        },
        "reason": ""
       },
       {
        "field": "sample_match",
        "value": "",
        "reason": "The sample matches the question. It has 41 units and 820 rows over 2000-2019, with 27 treated Annex B target countries in one 2005 cohort. All 27 enter the estimate, and 0 of 15 post cells are missing. The 14 comparison countries are the ones recorded in step 1: Argentina, Brazil, Chile, China, Colombia, India, Indonesia, Mexico, Peru, Saudi Arabia, South Africa, South Korea, Turkey and the United States. The target horizon (all_post) can be estimated."
       },
       {
        "field": "dynamics",
        "value": "",
        "reason": "The effect builds up gradually. It is -0.022 in year 0 (2005) and -0.026 in year 1, falls to about -0.12 by year 4 (2008), and reaches about -0.26 in years 9-10 (2014-2015). It then settles around -0.23. This fits a commitment period that phases in. It also fits a divergence in trend that keeps growing, so it is not clearly a step change."
       }
      ],
      "evidence": [
       {
        "source": "step5_01 RESULT_JSON",
        "result": "estimate -0.1728671237941 log points, SE 0.0546045117946, p 0.001546555291795, 95% interval [-0.2799, -0.0658], estimate_percent -15.875. Treated entering 27, cohorts {2005: 27}, 14 never-treated controls."
       },
       {
        "source": "step5_01 by_years_since_adoption, pre-period (consecutive-year pseudo-ATTs, approx. 95% normal intervals = est ± 1.96·SE)",
        "result": "-4: 0.0487 (0.0179) [0.014, 0.084]; -3: 0.0170 (0.0150) [-0.012, 0.046]; -2: 0.0098 (0.0144) [-0.018, 0.038]; -1: -0.0393 (0.0118) [-0.062, -0.016]. Two of the four pre-period pseudo-ATTs exclude zero even after adjusting for baseline income."
       },
       {
        "source": "step5_01 by_years_since_adoption, post-period",
        "result": "0: -0.0221 (0.0117); 1: -0.0262 (0.0172); 2: -0.0628 (0.0220); 3: -0.0963 (0.0349); 4: -0.1210 (0.0477); 5: -0.1517 (0.0534); 6: -0.1886 (0.0639); 7: -0.2084 (0.0769); 8: -0.2430 (0.0749); 9: -0.2599 (0.0723); 10: -0.2609 (0.0812); 11: -0.2563 (0.0854); 12: -0.2365 (0.0827); 13: -0.2251 (0.0713); 14: -0.2341 (0.0766)."
       }
      ],
      "open": [
       "The pre-period pseudo-ATTs compare consecutive years, while the post-period ATTs compare each year with 2004. The two series are therefore not on the same reference and cannot be read as one event-study line relative to year -1.",
       "The significant drop in 2004 (year -1, -0.039) could be anticipation by the treated countries or faster growth among the comparison countries. If it is anticipation, the 2004 base is already partly treated. The tool output does not separate these.",
       "The tool does not say whether the event-study standard errors are pointwise or simultaneous. The intervals above are pointwise normal approximations that I computed from the printed SEs.",
       "I could not establish whether the multiplier bootstrap with only 14 control clusters understates uncertainty, or by how much."
      ]
     },
     "6": {
      "decisions": [
       {
        "field": "robustness_checks",
        "value": {
         "json": [
          {
           "name": "Date placebo: hypothetical start 2002, window 2000-2004",
           "threat": "T3",
           "source_call": "step6_01",
           "falsification": "date_placebo",
           "policy_years_in_fit": false,
           "estimate": 0.0103,
           "standard_error": 0.0166,
           "interval": [
            -0.0223,
            0.0428
           ],
           "p_value": 0.536,
           "unit": "log points",
           "changes_target_or_interpretation": "Uses only pre-policy years. It is on the same scale as the main estimate (-0.173) but tests a different question: does the treated-minus-control gap move after a fake 2002 start? The average is near zero. However, it averages a positive 2002 movement with the 2004 drop, so it does not establish flat pre-trends. The step-5 pseudo-ATTs for 2001 (+0.049) and 2004 (-0.039) are still non-zero. This check also bears on T1."
          },
          {
           "name": "Date placebo: hypothetical start 2003, window 2000-2004",
           "threat": "T3",
           "source_call": "step6_02",
           "falsification": "date_placebo",
           "policy_years_in_fit": false,
           "estimate": -0.0094,
           "standard_error": 0.0174,
           "interval": [
            -0.0435,
            0.0248
           ],
           "p_value": 0.591,
           "unit": "log points",
           "changes_target_or_interpretation": "The average fake effect for 2003-2004 relative to 2002 is near zero. The 2004 step (-0.039) is diluted, so the test has little power against anticipation in 2004."
          },
          {
           "name": "No covariate (unadjusted CS)",
           "threat": "T1",
           "source_call": "step6_03",
           "estimate": -0.3241,
           "standard_error": 0.0492,
           "interval": [
            -0.4204,
            -0.2277
           ],
           "unit": "log points",
           "changes_target_or_interpretation": "Same target and scale. Without the income adjustment the estimate nearly doubles (-27.7%), and the 2004 pseudo-ATT is -0.060 (SE 0.014). Much of the raw gap reflects convergence growth in the poorer controls."
          },
          {
           "name": "Doubly robust adjustment",
           "threat": "T1",
           "source_call": "step6_06",
           "estimate": -0.1301,
           "standard_error": 0.0474,
           "interval": [
            -0.223,
            -0.0372
           ],
           "unit": "log points",
           "changes_target_or_interpretation": "Same target. -12.2% vs -15.9%. Pre-period pseudo-ATTs are still non-zero (-4: 0.034, SE 0.010; -1: -0.032, SE 0.008)."
          },
          {
           "name": "TWFE, no covariate, no trends",
           "threat": "T1",
           "source_call": "step6_12",
           "estimate": -0.368,
           "standard_error": 0.0609,
           "interval": [
            -0.4912,
            -0.2449
           ],
           "unit": "log points",
           "changes_target_or_interpretation": "Estimator cross-check. With one cohort it is comparable to step6_03, but the reference is all pre-years rather than 2004."
          },
          {
           "name": "TWFE with contemporaneous log GDP per capita (common shocks via income)",
           "threat": "T5",
           "source_call": "step6_05",
           "estimate": -0.2429,
           "standard_error": 0.0408,
           "interval": [
            -0.3253,
            -0.1604
           ],
           "unit": "log points",
           "changes_target_or_interpretation": "Contemporaneous GDP absorbs differential cyclical shocks such as the 2008-09 crisis and the commodity boom, but it is a potential bad control. The estimate stays large and negative (-21.6%), so differential income shocks do not explain the effect. This check also bears on T1."
          },
          {
           "name": "TWFE with country-specific linear trends, no covariate",
           "threat": "T1",
           "source_call": "step6_04",
           "estimate": -0.0255,
           "standard_error": 0.0303,
           "interval": [
            -0.0866,
            0.0357
           ],
           "unit": "log points",
           "changes_target_or_interpretation": "This changes the interpretation substantively. When each country's trend is extrapolated, the effect falls to -2.5% and is not significant. The trends are fitted on 5 pre-years. They could absorb a gradually building effect, or the main estimate could reflect continuing divergence. The two cannot be separated."
          },
          {
           "name": "TWFE with log GDP per capita and linear trends",
           "threat": "T1",
           "source_call": "step6_13",
           "estimate": -0.0181,
           "standard_error": 0.027,
           "interval": [
            -0.0726,
            0.0364
           ],
           "unit": "log points",
           "changes_target_or_interpretation": "Same conclusion as step6_04: the effect is about zero once unit trends are allowed."
          },
          {
           "name": "Exclude EU member states (treated = 7 non-EU Annex B countries)",
           "threat": "T2",
           "source_call": "step6_10",
           "estimate": -0.0665,
           "standard_error": 0.0633,
           "interval": [
            -0.1906,
            0.0576
           ],
           "unit": "log points",
           "changes_target_or_interpretation": "Changes the target: the ATT is now for Australia, Canada, Japan, New Zealand, Norway, Russia and Switzerland, which are not subject to the EU ETS. The effect is -6.4% and insignificant. Most of the main effect comes from EU countries, where Kyoto and the EU ETS are confounded."
          },
          {
           "name": "Exclude United States and Turkey from controls",
           "threat": "T4",
           "source_call": "step6_07",
           "estimate": -0.215,
           "standard_error": 0.0579,
           "interval": [
            -0.3285,
            -0.1015
           ],
           "unit": "log points",
           "changes_target_or_interpretation": "Same target. The estimate is larger (-19.3%), consistent with a mild bias toward zero from partially responding Annex I controls, but the 2004 pseudo-ATT worsens to -0.051."
          },
          {
           "name": "Exclude China",
           "threat": "T4",
           "source_call": "step6_08",
           "estimate": -0.175,
           "standard_error": 0.0583,
           "interval": [
            -0.2893,
            -0.0606
           ],
           "unit": "log points",
           "changes_target_or_interpretation": "Essentially unchanged. The largest leakage recipient does not drive the estimate. This check also bears on T7."
          },
          {
           "name": "Exclude India",
           "threat": "T7",
           "source_call": "step6_09",
           "estimate": -0.1724,
           "standard_error": 0.0609,
           "interval": [
            -0.2918,
            -0.053
           ],
           "unit": "log points",
           "changes_target_or_interpretation": "Unchanged."
          },
          {
           "name": "Exclude Saudi Arabia (commodity exporter)",
           "threat": "T5",
           "source_call": "step6_14",
           "estimate": -0.1405,
           "standard_error": 0.0461,
           "interval": [
            -0.2309,
            -0.0502
           ],
           "unit": "log points",
           "changes_target_or_interpretation": "Smaller (-13.1%) but still significant. A commodity-boom control is influential but does not create the effect. This check also bears on T7."
          },
          {
           "name": "Exclude South Korea",
           "threat": "T7",
           "source_call": "step6_15",
           "estimate": -0.1599,
           "standard_error": 0.0617,
           "interval": [
            -0.2808,
            -0.0389
           ],
           "unit": "log points",
           "changes_target_or_interpretation": "Little change."
          },
          {
           "name": "Exclude economies in transition",
           "threat": "T6",
           "source_call": "step6_11",
           "estimate": -0.1606,
           "standard_error": 0.0655,
           "interval": [
            -0.289,
            -0.0321
           ],
           "unit": "log points",
           "changes_target_or_interpretation": "Target is now 20 treated countries. The result is similar (-14.8%), so hot air and restructuring do not drive it."
          },
          {
           "name": "Window 2000-2012",
           "threat": "T6",
           "source_call": "step6_16",
           "estimate": -0.1096,
           "standard_error": 0.0373,
           "interval": [
            -0.1828,
            -0.0365
           ],
           "unit": "log points",
           "changes_target_or_interpretation": "Different question: the average over 2005-2012, which avoids Canada's withdrawal and the second commitment period. It is smaller (-10.4%) because the effect grows over time. This is not a falsification."
          }
         ]
        },
        "reason": ""
       },
       {
        "field": "sensitivity_to_parallel_trends",
        "value": "No formal bound on departures from parallel trends (HonestDiD-type) is available in the tool. The checks above are alternative specifications, not bounds. Informally, the pre-period consecutive-year deviations reach 0.049 and -0.039 (step 5), while post effects build to about 0.25. Allowing country-specific linear trends removes the effect (step6_04: -0.025; step6_13: -0.018; both insignificant). The conclusion therefore depends on assuming that the pre-2005 divergence does not continue.",
        "reason": ""
       },
       {
        "field": "check_selection",
        "value": "",
        "reason": "I ran the date placebos first. The other checks map to the step-2 threats. T1: covariate, DR, TWFE and trends. T2: dropping the EU. T3: placebos. T4: dropping the US/Turkey and China. T5: TWFE with contemporaneous GDP and dropping Saudi Arabia. T6: dropping transition economies and the 2012 window. T7: dropping India and South Korea."
       },
       {
        "field": "date_placebo",
        "value": "",
        "reason": "The policy has a common 2005 start, so I used hypothetical starts in 2002 and 2003 with windows ending in 2004. No actual policy year is in the fit."
       },
       {
        "field": "uncovered_outcome",
        "value": "",
        "reason": "Not run, because every outcome in the data is covered (see open)."
       },
       {
        "field": "overall",
        "value": "",
        "reason": "The estimate is robust to dropping single controls (-0.14 to -0.22) and the transition economies. It is not robust to unit linear trends (≈0) or to restricting to non-EU treated countries (-0.07, insignificant)."
       }
      ],
      "evidence": [
       {
        "source": "step6_01",
        "result": "0.0103 (0.0166)"
       },
       {
        "source": "step6_02",
        "result": "-0.0094 (0.0174)"
       },
       {
        "source": "step6_03",
        "result": "-0.3241 (0.0492)"
       },
       {
        "source": "step6_04",
        "result": "-0.0255 (0.0303)"
       },
       {
        "source": "step6_05",
        "result": "-0.2429 (0.0408)"
       },
       {
        "source": "step6_06",
        "result": "-0.1301 (0.0474)"
       },
       {
        "source": "step6_07",
        "result": "-0.2150 (0.0579)"
       },
       {
        "source": "step6_08",
        "result": "-0.1750 (0.0583)"
       },
       {
        "source": "step6_09",
        "result": "-0.1724 (0.0609)"
       },
       {
        "source": "step6_10",
        "result": "-0.0665 (0.0633)"
       },
       {
        "source": "step6_11",
        "result": "-0.1606 (0.0655)"
       },
       {
        "source": "step6_12",
        "result": "-0.3680 (0.0609)"
       },
       {
        "source": "step6_13",
        "result": "-0.0181 (0.0270)"
       },
       {
        "source": "step6_14",
        "result": "-0.1405 (0.0461)"
       },
       {
        "source": "step6_15",
        "result": "-0.1599 (0.0617)"
       },
       {
        "source": "step6_16",
        "result": "-0.1096 (0.0373)"
       }
      ],
      "open": [
       "{\"falsification\": \"uncovered_outcome\", \"reason\": \"No panel outcome lies outside Kyoto. All four CO2 sectors and the CH4, N2O and F-gas series belong to the economy-wide Kyoto basket. Substitution between sectors or gases, price effects and activity effects would all reach covered outcomes, and the EU ETS and MEPS overlap the sectors. No outcome can be expected to be unaffected.\"}",
       "{\"threat\": \"T2\", \"reason\": \"Dropping the EU removes the ETS confound, but the step cannot separate Kyoto from the ETS within EU countries. Non-EU evidence rests on only 7 treated countries.\"}",
       "{\"threat\": \"T5\", \"reason\": \"An event-study test of whether the 2008-09 crisis drives the post profile is not available beyond the step-5 profile. GDP adjustment uses a possibly endogenous control.\"}",
       "{\"threat\": \"T1\", \"reason\": \"No formal parallel-trends sensitivity bound is available in the tool.\"}",
       "{\"threat\": \"T7\", \"reason\": \"I did not run full leave-one-out over all 14 controls (call budget), and no small-cluster inference correction is available.\"}",
       "{\"threat\": \"T6\", \"reason\": \"Country-specific ratification and withdrawal dates (Australia 2007, Canada 2012) cannot be coded with the binary column.\"}",
       "{\"threat\": \"T3\", \"reason\": \"The placebos have little power against the 2004-specific drop. Whether it is anticipation or a control shock remains unresolved.\"}",
       "{\"threat\": \"T4\", \"reason\": \"Net leakage vs CDM and diffusion spillovers cannot be measured.\"}"
      ]
     },
     "7": {
      "decisions": [
       {
        "field": "heterogeneity",
        "value": {
         "json": [
          {
           "id": "step5_01/by_years_since_adoption/-4",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.048674945677314896,
           "unit": "log points",
           "years_since_adoption": -4,
           "standard_error": 0.017911745346516125,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-3",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.017015633177723255,
           "unit": "log points",
           "years_since_adoption": -3,
           "standard_error": 0.015004501900603984,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-2",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.009796445239395855,
           "unit": "log points",
           "years_since_adoption": -2,
           "standard_error": 0.014401798841311677,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-1",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.03926841739854429,
           "unit": "log points",
           "years_since_adoption": -1,
           "standard_error": 0.011840461976165164,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/0",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.02211756742930935,
           "unit": "log points",
           "years_since_adoption": 0,
           "standard_error": 0.011746149463951918,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/1",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.026191587979029773,
           "unit": "log points",
           "years_since_adoption": 1,
           "standard_error": 0.017228256391118447,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/2",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.06281393260781193,
           "unit": "log points",
           "years_since_adoption": 2,
           "standard_error": 0.022033330768230212,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/3",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.09631524760620341,
           "unit": "log points",
           "years_since_adoption": 3,
           "standard_error": 0.034882588735496836,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/4",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.12101291671705836,
           "unit": "log points",
           "years_since_adoption": 4,
           "standard_error": 0.04771224452267832,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/5",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.15165899359844784,
           "unit": "log points",
           "years_since_adoption": 5,
           "standard_error": 0.053361617042816015,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/6",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.18858976034426866,
           "unit": "log points",
           "years_since_adoption": 6,
           "standard_error": 0.06393986420931945,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/7",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.20835770499917866,
           "unit": "log points",
           "years_since_adoption": 7,
           "standard_error": 0.07686744203217392,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/8",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.24302355793599992,
           "unit": "log points",
           "years_since_adoption": 8,
           "standard_error": 0.07491043592823556,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/9",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.25990807449395786,
           "unit": "log points",
           "years_since_adoption": 9,
           "standard_error": 0.07228028540471636,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/10",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.2609329453240208,
           "unit": "log points",
           "years_since_adoption": 10,
           "standard_error": 0.08116815517400552,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/11",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.25633754545181575,
           "unit": "log points",
           "years_since_adoption": 11,
           "standard_error": 0.08540072118918325,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/12",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.23651381822289783,
           "unit": "log points",
           "years_since_adoption": 12,
           "standard_error": 0.08273065705428947,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/13",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.22510029566674591,
           "unit": "log points",
           "years_since_adoption": 13,
           "standard_error": 0.07134266597132562,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/14",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.23413290853408777,
           "unit": "log points",
           "years_since_adoption": 14,
           "standard_error": 0.07657274794413876,
           "cohorts": 1.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_cohort/2005",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.17286712379405558,
           "unit": "log points",
           "cohort": 2005,
           "standard_error": 0.05460451179460234,
           "units": 27.0
          },
          {
           "id": "step7_02/estimate/main",
           "source_call": "step7_02",
           "table": "estimate",
           "file": "step7_02_estimate.csv",
           "statistic": "policy effect estimate",
           "estimate": -0.21009949722210677,
           "unit": "log points",
           "standard_error": 0.051122316659539965,
           "p_value": 3.961025815088e-05,
           "interval": [
            -0.3102973966811,
            -0.1099015977632
           ]
          },
          {
           "id": "step7_02/by_years_since_adoption/-1",
           "source_call": "step7_02",
           "table": "by_years_since_adoption",
           "file": "step7_02_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.0429932516101677,
           "unit": "log points",
           "years_since_adoption": -1,
           "standard_error": 0.012347981104382018,
           "cohorts": 1.0,
           "units": 20.0
          },
          {
           "id": "step7_02/by_years_since_adoption/0",
           "source_call": "step7_02",
           "table": "by_years_since_adoption",
           "file": "step7_02_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.02499753069484316,
           "unit": "log points",
           "years_since_adoption": 0,
           "standard_error": 0.01453894718506092,
           "cohorts": 1.0,
           "units": 20.0
          },
          {
           "id": "step7_02/by_years_since_adoption/4",
           "source_call": "step7_02",
           "table": "by_years_since_adoption",
           "file": "step7_02_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.14756211914585354,
           "unit": "log points",
           "years_since_adoption": 4,
           "standard_error": 0.045081893053390255,
           "cohorts": 1.0,
           "units": 20.0
          },
          {
           "id": "step7_02/by_years_since_adoption/9",
           "source_call": "step7_02",
           "table": "by_years_since_adoption",
           "file": "step7_02_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.3219186533136931,
           "unit": "log points",
           "years_since_adoption": 9,
           "standard_error": 0.06828874632355912,
           "cohorts": 1.0,
           "units": 20.0
          },
          {
           "id": "step7_02/by_years_since_adoption/14",
           "source_call": "step7_02",
           "table": "by_years_since_adoption",
           "file": "step7_02_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.2998096165774478,
           "unit": "log points",
           "years_since_adoption": 14,
           "standard_error": 0.07415646685649865,
           "cohorts": 1.0,
           "units": 20.0
          },
          {
           "id": "step7_01/estimate/main",
           "source_call": "step7_01",
           "table": "estimate",
           "file": "step7_01_estimate.csv",
           "statistic": "policy effect estimate",
           "estimate": -0.06648891399962359,
           "unit": "log points",
           "standard_error": 0.06333559286850919,
           "p_value": 0.2938158213745,
           "interval": [
            -0.1906243949614,
            0.05764656696215
           ]
          },
          {
           "id": "step7_01/by_years_since_adoption/-1",
           "source_call": "step7_01",
           "table": "by_years_since_adoption",
           "file": "step7_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.02862603393676311,
           "unit": "log points",
           "years_since_adoption": -1,
           "standard_error": 0.014378255964550361,
           "cohorts": 1.0,
           "units": 7.0
          },
          {
           "id": "step7_01/by_years_since_adoption/0",
           "source_call": "step7_01",
           "table": "by_years_since_adoption",
           "file": "step7_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.013889100956355609,
           "unit": "log points",
           "years_since_adoption": 0,
           "standard_error": 0.012822891585892908,
           "cohorts": 1.0,
           "units": 7.0
          },
          {
           "id": "step7_01/by_years_since_adoption/4",
           "source_call": "step7_01",
           "table": "by_years_since_adoption",
           "file": "step7_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.04515805263478647,
           "unit": "log points",
           "years_since_adoption": 4,
           "standard_error": 0.05668498012812765,
           "cohorts": 1.0,
           "units": 7.0
          },
          {
           "id": "step7_01/by_years_since_adoption/9",
           "source_call": "step7_01",
           "table": "by_years_since_adoption",
           "file": "step7_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.08273499215185719,
           "unit": "log points",
           "years_since_adoption": 9,
           "standard_error": 0.07774575251461745,
           "cohorts": 1.0,
           "units": 7.0
          },
          {
           "id": "step7_01/by_years_since_adoption/14",
           "source_call": "step7_01",
           "table": "by_years_since_adoption",
           "file": "step7_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.04648517126734479,
           "unit": "log points",
           "years_since_adoption": 14,
           "standard_error": 0.08015143272882407,
           "cohorts": 1.0,
           "units": 7.0
          }
         ]
        },
        "reason": "The main series over time is the step-5 event-time table (step5_01). Its outcome, timing, sample and specification match the accepted design, so I use it as it is. There is one cohort (2005, 27 treated countries), so every event year has the same 27 treated and 14 never-treated countries. The time profile therefore does not change in composition, and calendar time and event time are the same thing (year e = 2005+e). With one cohort, differences between cohorts cannot be studied. Post-period ATTs are measured against 2004. The effect is small in 2005-2006 (-0.022, -0.026). It grows roughly linearly through the first commitment period (-0.063 in 2007, -0.121 in 2009, -0.189 in 2011). It peaks at about -0.26 in 2014-2015, then levels off at -0.23 to -0.24 in 2016-2019. Step 2 (T2) and step 6 asked for a split by EU membership, so I re-ran the accepted design on two subsets of treated countries with the same 14 controls. The split changes the estimand: each is the ATT for that subgroup only. EU (step7_02, 20 treated countries) gives -0.210 (SE 0.051), or -18.9%. Its profile has the same shape but is steeper, reaching -0.32 in 2014 and staying near -0.28 to -0.30 to 2019. Non-EU Annex B (step7_01: Australia, Canada, Japan, New Zealand, Norway, Russia, Switzerland; 7 treated countries) gives -0.066 (SE 0.063), or -6.4%. Its year effects drift to about -0.11 in 2015-2016 and return to -0.05 by 2019, and no year is distinguishable from zero. Most of the growing effect over time therefore comes from EU countries, where the EU ETS (from 2005, phase 2 from 2008) and MEPS (2009) coincide with Kyoto. The pre-period pseudo-ATTs follow the same pattern in both subgroups: +0.039 and +0.052 in year -4, and -0.029 and -0.043 in year -1. They are consecutive-year differences, not differences relative to 2004. The gradual, near-linear growth, together with step 6's result that unit linear trends remove the effect, means the time profile cannot separate a phased-in policy effect from a continuing divergence in trends."
       }
      ],
      "evidence": [
       {
        "source": "step5_01 by_years_since_adoption (all 27 treated, 2005 cohort)",
        "result": "0: -0.0221 (0.0117); 2: -0.0628 (0.0220); 4: -0.1210 (0.0477); 6: -0.1886 (0.0639); 9: -0.2599 (0.0723); 10: -0.2609 (0.0812); 14: -0.2341 (0.0766). Pre: -4 +0.0487 (0.0179), -1 -0.0393 (0.0118). Overall -0.1729 (0.0546)."
       },
       {
        "source": "step7_02 (EU treated only, 20 units, overrides excluded_units = 7 non-EU Annex B)",
        "result": "Overall -0.2101 (0.0511), 95% [-0.3103, -0.1099], p 4.0e-05, -18.9%. Years: 0 -0.0250 (0.0145); 4 -0.1476 (0.0451); 9 -0.3219 (0.0683); 14 -0.2998 (0.0742). Pre: -4 +0.0519 (0.0178), -1 -0.0430 (0.0123)."
       },
       {
        "source": "step7_01 (non-EU Annex B only, 7 units, overrides excluded_units = 20 EU)",
        "result": "Overall -0.0665 (0.0633), 95% [-0.1906, 0.0576], p 0.294, -6.4%. Years: 0 -0.0139 (0.0128); 4 -0.0452 (0.0567); 10 -0.1119 (0.0918); 11 -0.1135 (0.0962); 14 -0.0465 (0.0802). Pre: -4 +0.0394 (0.0216), -1 -0.0286 (0.0144)."
       },
       {
        "source": "",
        "result": ""
       }
      ],
      "open": [
       "There is one adoption cohort (2005), so the effects of different cohorts or adoption timing cannot be compared. Country-specific ratification dates (Australia 2007) and Canada's 2012 withdrawal cannot be coded.",
       "The EU and non-EU estimates come from separate runs. The tool gives no test of the difference between them and no shared covariance, so the gap (-0.210 vs -0.066) has no formal SE. Non-EU rests on only 7 treated countries.",
       "Sector heterogeneity (industry, where leakage applies; electricity, where the ETS applies) was requested but not run in this step. It would change the outcome and therefore the estimand.",
       "The pre-period pseudo-ATTs use consecutive-year bases while post ATTs use 2004, so the profile is not one line relative to year -1. Whether the bands are pointwise or simultaneous is not documented.",
       "Within the EU, the Kyoto and EU ETS timing coincide (2005, phase 2 in 2008 = commitment period), so the time profile cannot separate them."
      ]
     },
     "8": {
      "decisions": [
       {
        "field": "interpretation",
        "value": "Identification is unresolved. Pre-2005 pseudo-ATTs are not zero even after the income adjustment: +0.049 log points (SE 0.018) in 2001 and −0.039 (SE 0.012) in 2004 (step5_01). The EU ETS also started alongside Kyoto in 20 of the 27 treated countries. The main estimate (step5_01) is −0.173 log points, about −15.9%, with a 95% interval of [−0.280, −0.066]. It is the 2005–2019 average for 27 Annex B target countries against 14 others. Allowing country linear trends tests whether the pre-2005 divergence, carried forward, explains the gap. With them the estimate falls to −0.026 [−0.087, 0.036] (step6_04). This is evidence against parallel trends, although trends fitted on policy years could also absorb a phased-in effect. Neither a size nor a direction can be attributed to Kyoto. A different target, non-EU countries alone, gives −0.066 [−0.191, 0.058] (step7_01). The analysis does not establish that Kyoto lowered CO2 per capita.",
        "reason": "What is compared: log four-sector CO2 per person from 2005 to 2019, each year against 2004. The 27 Annex B target countries are compared with 14 countries without a target, with the trend adjusted for baseline log GDP per capita through outcome regression. Under conditional parallel trends, no anticipation and no spillovers, this identifies the ATT of the binding targets together with everything else that started for those countries in 2005. Concurrent changes the design cannot separate from Kyoto: the EU ETS (2005; phase 2 from 2008, the same years as the first commitment period), the EU appliance standards (MEPS 2009) and labels, the 2008-09 crisis, which hit rich economies harder, and the commodity boom among the comparison countries.\n\nPre-period evidence: the income adjustment does not remove the pre-trend. The consecutive-year pseudo-ATTs for 2001 and 2004 exclude zero (step5_01). The 2004 drop points the same way as the estimated effect, which fits either anticipation or continuing divergence. The date placebos (step6_01: 0.010 [−0.022, 0.043]; step6_02: −0.009 [−0.044, 0.025]) use only pre-policy years. They average opposite-signed movements over a 5-year window, so they have little power and do not show flat trends.\n\nRobustness: three kinds of check give different answers, and they mean different things.\n(1) Unit trends (step6_04: −0.026; step6_13 with GDP: −0.018 [−0.073, 0.036]) keep the target. They are evidence against the identifying assumption: the effect grows almost linearly after 2005 (−0.022 in 2005 to −0.26 in 2014; step5_01), and a pre-2005 trend carried forward accounts for it. These trend models are fitted on all years, including the policy years. So they cannot tell a phased-in effect from divergence that continued, and they are no evidence from the years before the policy. Either way, the main estimate is no longer a credible causal size, and its sign is not secured either.\n(2) Leaving out single controls (China −0.175, India −0.172, Saudi Arabia −0.141, South Korea −0.160) or the US and Turkey (−0.215) keeps the estimate stable. These checks do not address the trend problem.\n(3) The specification spread runs from −0.368 (step6_12, TWFE without covariate) through −0.130 (step6_06, doubly robust) to −0.018. This spread is not a causal bound. No HonestDiD-type bound was available, so I report no causal range.\n\nHeterogeneity: the EU-only estimate (step7_02: −0.210 [−0.310, −0.110]) and the non-EU estimate (step7_01) each change the target to a subgroup. I report them next to the main result. Most of the main estimate comes from EU countries, where Kyoto and the ETS coincide. The non-EU estimate rests on 7 countries and has no formal test of the difference from the EU estimate.\n\nSpillovers: carbon leakage to the non-Annex controls would raise their emissions and push the estimate away from zero. CDM projects and technology diffusion would lower them and push it toward zero. The net direction is unknown.\n\nThe outcome is EDGAR CO2 from buildings, electricity and heat, industry and transport per person, on the log scale. It covers territorial emissions only, not consumption-based emissions, and not other gases or sectors.\n\nOther evidence that would help: synthetic control for each non-EU Annex B country, which changes the target to effects for single countries. Also: using ratification dates that differ by country (Australia 2007, Canada's 2012 withdrawal) as variation in treatment timing, a formal sensitivity analysis for parallel trends with bounds on how far trends may depart, and a design within the EU that uses ETS-covered versus non-covered sectors. That last design changes the estimand to the ETS effect."
       },
       {
        "field": "identification_after_checks",
        "value": "unresolved",
        "reason": "Unchanged from step 2 (unresolved). Steps 5–7 confirm it rather than resolve it. In step5_01 the pre-period pseudo-ATTs at −4 and −1 exclude zero even after the income adjustment. The unit-trend checks step6_04 and step6_13 make the effect disappear. In step6_10 / step7_01 the effect is not distinguishable from zero outside the EU. The coincidence with the EU ETS remains."
       },
       {
        "field": "published_estimates_cited",
        "value": "none",
        "reason": ""
       }
      ],
      "evidence": [
       {
        "source": "step5_01 estimate/main",
        "result": "−0.1729 log points (SE 0.0546), 95% normal interval [−0.2799, −0.0658], p 0.0015; −15.9%. 27 treated, 14 never-treated, 2005–2019 average."
       },
       {
        "source": "step5_01 by_years_since_adoption",
        "result": "Pre: −4 +0.0487 (0.0179); −1 −0.0393 (0.0118). Post: 0 −0.0221 (0.0117); 4 −0.1210 (0.0477); 9 −0.2599 (0.0723); 14 −0.2341 (0.0766)."
       },
       {
        "source": "step6_04 / step6_13",
        "result": "Country linear trends: −0.0255 (0.0303) [−0.0866, 0.0357]; with log GDP: −0.0181 (0.0270) [−0.0726, 0.0364]."
       },
       {
        "source": "step6_01 / step6_02 (date placebos, pre-policy years only)",
        "result": "0.0103 [−0.0223, 0.0428]; −0.0094 [−0.0435, 0.0248]."
       },
       {
        "source": "step7_02 / step7_01 (subgroup targets)",
        "result": "EU 20 treated: −0.2101 [−0.3103, −0.1099]; non-EU 7 treated: −0.0665 [−0.1906, 0.0576]."
       }
      ],
      "open": [
       "No formal bound on departures from parallel trends was available, so I cannot state a causal range for the Kyoto effect.",
       "Whether the unit-trend models absorb an effect that phases in, or remove a divergence that continued, cannot be decided with 5 pre-years.",
       "Within EU countries, Kyoto cannot be separated from the EU ETS and the EU efficiency standards.",
       "Whether the 2004 drop is anticipation or a shock to the comparison countries is unresolved.",
       "Net spillovers (leakage versus CDM and diffusion) cannot be measured.",
       "Inference with 14 control clusters may understate uncertainty, and no small-cluster correction was available.",
       "There is no formal test of the EU versus non-EU difference, and sector heterogeneity was not run.",
       "Ratification and withdrawal dates by country (Australia 2007, Canada 2012) are not coded."
      ]
     }
    },
    "event": {
     "x_label": "Years since 2005",
     "start_label": "2005",
     "start": 0,
     "band": false,
     "note": "Lines show the estimate plus and minus 1.96 standard errors, as far as the program printed a standard error.",
     "points": [
      {
       "x": -4,
       "y": 0.048674945677314896,
       "low": 0.01356792479814329,
       "high": 0.08378196655648651
      },
      {
       "x": -3,
       "y": 0.017015633177723255,
       "low": -0.012393190547460551,
       "high": 0.04642445690290706
      },
      {
       "x": -2,
       "y": 0.009796445239395855,
       "low": -0.018431080489575032,
       "high": 0.03802397096836674
      },
      {
       "x": -1,
       "y": -0.03926841739854429,
       "low": -0.06247572287182801,
       "high": -0.016061111925260566
      },
      {
       "x": 0,
       "y": -0.02211756742930935,
       "low": -0.04514002037865511,
       "high": 0.0009048855200364074
      },
      {
       "x": 1,
       "y": -0.026191587979029773,
       "low": -0.059958970505621934,
       "high": 0.007575794547562385
      },
      {
       "x": 2,
       "y": -0.06281393260781193,
       "low": -0.10599926091354314,
       "high": -0.019628604302080715
      },
      {
       "x": 3,
       "y": -0.09631524760620341,
       "low": -0.1646851215277772,
       "high": -0.027945373684629612
      },
      {
       "x": 4,
       "y": -0.12101291671705836,
       "low": -0.21452891598150786,
       "high": -0.02749691745260885
      },
      {
       "x": 5,
       "y": -0.15165899359844784,
       "low": -0.25624776300236723,
       "high": -0.04707022419452846
      },
      {
       "x": 6,
       "y": -0.18858976034426866,
       "low": -0.3139118941945348,
       "high": -0.06326762649400255
      },
      {
       "x": 7,
       "y": -0.20835770499917866,
       "low": -0.35901789138223955,
       "high": -0.05769751861611777
      },
      {
       "x": 8,
       "y": -0.24302355793599992,
       "low": -0.3898480123553416,
       "high": -0.09619910351665822
      },
      {
       "x": 9,
       "y": -0.25990807449395786,
       "low": -0.4015774338872019,
       "high": -0.11823871510071379
      },
      {
       "x": 10,
       "y": -0.2609329453240208,
       "low": -0.42002252946507157,
       "high": -0.10184336118296997
      },
      {
       "x": 11,
       "y": -0.25633754545181575,
       "low": -0.4237229589826149,
       "high": -0.08895213192101659
      },
      {
       "x": 12,
       "y": -0.23651381822289783,
       "low": -0.3986659060493052,
       "high": -0.07436173039649047
      },
      {
       "x": 13,
       "y": -0.22510029566674591,
       "low": -0.3649319209705441,
       "high": -0.08526867036294772
      },
      {
       "x": 14,
       "y": -0.23413290853408777,
       "low": -0.38421549450459974,
       "high": -0.08405032256357581
      }
     ]
    },
    "files": [
     {
      "name": "analysis.R",
      "href": "files/runs/kyoto_2005/analysis.R",
      "what": "The analysis as R code: the design and the equation of every estimate of the run"
     },
     {
      "name": "decision_record.md",
      "href": "files/runs/kyoto_2005/decision_record.md",
      "what": "The decisions of the eight agents with their reasons"
     },
     {
      "name": "submission.json",
      "href": "files/runs/kyoto_2005/submission.json",
      "what": "The design and the result the system submitted"
     },
     {
      "name": "main_estimate.csv",
      "href": "files/runs/kyoto_2005/main_estimate.csv",
      "what": "The main estimate and its sample"
     },
     {
      "name": "main_by_years_since_adoption.csv",
      "href": "files/runs/kyoto_2005/main_by_years_since_adoption.csv",
      "what": "The estimate by years since adoption"
     },
     {
      "name": "main_by_cohort.csv",
      "href": "files/runs/kyoto_2005/main_by_cohort.csv",
      "what": "The estimate by adoption cohort"
     }
    ],
    "countries": {
     "treated": [
      "Australia",
      "Austria",
      "Belgium",
      "Bulgaria",
      "Canada",
      "Czech Republic",
      "Denmark",
      "Finland",
      "France",
      "Germany",
      "Greece",
      "Hungary",
      "Ireland",
      "Italy",
      "Japan",
      "Netherlands",
      "New Zealand",
      "Norway",
      "Poland",
      "Portugal",
      "Romania",
      "Russia",
      "Slovak Republic",
      "Spain",
      "Sweden",
      "Switzerland",
      "United Kingdom"
     ],
     "comparison": [
      "Argentina",
      "Brazil",
      "Chile",
      "China",
      "Colombia",
      "India",
      "Indonesia",
      "Mexico",
      "Peru",
      "Saudi Arabia",
      "South Africa",
      "South Korea",
      "Turkey",
      "United States"
     ]
    },
    "descriptives": {
     "outcome": "CO2 emissions of the four sectors per person",
     "years": [
      2000,
      2001,
      2002,
      2003,
      2004,
      2005,
      2006,
      2007,
      2008,
      2009,
      2010,
      2011,
      2012,
      2013,
      2014,
      2015,
      2016,
      2017,
      2018,
      2019
     ],
     "pre": [
      2000,
      2004
     ],
     "post": [
      2005,
      2019
     ],
     "left_out": [],
     "treated": {
      "countries": 27,
      "by_year": [
       9.004227762954997,
       9.022506325105406,
       9.017547130364116,
       9.045432495188095,
       9.036766492719936,
       9.021609834745657,
       9.025792024954525,
       9.012729469849685,
       8.98626435344552,
       8.907238149265954,
       8.933537812137175,
       8.900936553740987,
       8.872412332135246,
       8.84377034909916,
       8.803996085031034,
       8.806684871170253,
       8.802645861874602,
       8.806244878952027,
       8.787882716091802,
       8.747938484196572
      ],
      "before": 9.025296041266511,
      "after": 8.883978918446013
     },
     "comparison": {
      "countries": 14,
      "by_year": [
       8.054282565596594,
       8.03147333814489,
       8.03277861165185,
       8.063902584113647,
       8.114873037557196,
       8.134096733579923,
       8.162743557546348,
       8.210784342768875,
       8.23240382557945,
       8.224206370015628,
       8.278029769350916,
       8.31920945607648,
       8.333431425686836,
       8.337991612402583,
       8.344751701284988,
       8.34550140668041,
       8.343547172980877,
       8.344723236651046,
       8.342973150621232,
       8.338309848785276
      ],
      "before": 8.059462027412835,
      "after": 8.28618024066739
     }
    },
    "robustness": [
     {
      "name": "Date placebo: hypothetical start 2002, window 2000-2004",
      "recorded": "Date placebo: hypothetical start 2002, window 2000-2004",
      "falsification": true,
      "estimate": 0.0103,
      "unit": "log points",
      "interval": [
       -0.0223,
       0.0428
      ],
      "range": null,
      "standard_error": 0.0166,
      "p_value": 0.536,
      "note": "Uses only pre-policy years. It is on the same scale as the main estimate (-0.173) but tests a different question: does the treated-minus-control gap move after a fake 2002 start? The average is near zero. However, it averages a positive 2002 movement with the 2004 drop, so it does not establish flat pre-trends. The step-5 pseudo-ATTs for 2001 (+0.049) and 2004 (-0.039) are still non-zero. This check also bears on T1."
     },
     {
      "name": "Date placebo: hypothetical start 2003, window 2000-2004",
      "recorded": "Date placebo: hypothetical start 2003, window 2000-2004",
      "falsification": true,
      "estimate": -0.0094,
      "unit": "log points",
      "interval": [
       -0.0435,
       0.0248
      ],
      "range": null,
      "standard_error": 0.0174,
      "p_value": 0.591,
      "note": "The average fake effect for 2003-2004 relative to 2002 is near zero. The 2004 step (-0.039) is diluted, so the test has little power against anticipation in 2004."
     },
     {
      "name": "No covariate (Callaway and Sant'Anna, unadjusted)",
      "recorded": "No covariate (unadjusted CS)",
      "falsification": false,
      "estimate": -0.3241,
      "unit": "log points",
      "interval": [
       -0.4204,
       -0.2277
      ],
      "range": null,
      "standard_error": 0.0492,
      "p_value": null,
      "note": "Same target and scale. Without the income adjustment the estimate nearly doubles (-27.7%), and the 2004 pseudo-ATT is -0.060 (SE 0.014). Much of the raw gap reflects convergence growth in the poorer controls."
     },
     {
      "name": "Doubly robust adjustment",
      "recorded": "Doubly robust adjustment",
      "falsification": false,
      "estimate": -0.1301,
      "unit": "log points",
      "interval": [
       -0.223,
       -0.0372
      ],
      "range": null,
      "standard_error": 0.0474,
      "p_value": null,
      "note": "Same target. -12.2% vs -15.9%. Pre-period pseudo-ATTs are still non-zero (-4: 0.034, SE 0.010; -1: -0.032, SE 0.008)."
     },
     {
      "name": "Two-way fixed effects, no covariate, no trends",
      "recorded": "TWFE, no covariate, no trends",
      "falsification": false,
      "estimate": -0.368,
      "unit": "log points",
      "interval": [
       -0.4912,
       -0.2449
      ],
      "range": null,
      "standard_error": 0.0609,
      "p_value": null,
      "note": "Estimator cross-check. With one cohort it is comparable to step6_03, but the reference is all pre-years rather than 2004."
     },
     {
      "name": "Two-way fixed effects with contemporaneous log GDP per capita (common shocks via income)",
      "recorded": "TWFE with contemporaneous log GDP per capita (common shocks via income)",
      "falsification": false,
      "estimate": -0.2429,
      "unit": "log points",
      "interval": [
       -0.3253,
       -0.1604
      ],
      "range": null,
      "standard_error": 0.0408,
      "p_value": null,
      "note": "Contemporaneous GDP absorbs differential cyclical shocks such as the 2008-09 crisis and the commodity boom, but it is a potential bad control. The estimate stays large and negative (-21.6%), so differential income shocks do not explain the effect. This check also bears on T1."
     },
     {
      "name": "Two-way fixed effects with country-specific linear trends, no covariate",
      "recorded": "TWFE with country-specific linear trends, no covariate",
      "falsification": false,
      "estimate": -0.0255,
      "unit": "log points",
      "interval": [
       -0.0866,
       0.0357
      ],
      "range": null,
      "standard_error": 0.0303,
      "p_value": null,
      "note": "This changes the interpretation substantively. When each country's trend is extrapolated, the effect falls to -2.5% and is not significant. The trends are fitted on 5 pre-years. They could absorb a gradually building effect, or the main estimate could reflect continuing divergence. The two cannot be separated."
     },
     {
      "name": "Two-way fixed effects with log GDP per capita and linear trends",
      "recorded": "TWFE with log GDP per capita and linear trends",
      "falsification": false,
      "estimate": -0.0181,
      "unit": "log points",
      "interval": [
       -0.0726,
       0.0364
      ],
      "range": null,
      "standard_error": 0.027,
      "p_value": null,
      "note": "Same conclusion as step6_04: the effect is about zero once unit trends are allowed."
     },
     {
      "name": "Exclude EU member states (treated = 7 non-EU Annex B countries)",
      "recorded": "Exclude EU member states (treated = 7 non-EU Annex B countries)",
      "falsification": false,
      "estimate": -0.0665,
      "unit": "log points",
      "interval": [
       -0.1906,
       0.0576
      ],
      "range": null,
      "standard_error": 0.0633,
      "p_value": null,
      "note": "Changes the target: the ATT is now for Australia, Canada, Japan, New Zealand, Norway, Russia and Switzerland, which are not subject to the EU ETS. The effect is -6.4% and insignificant. Most of the main effect comes from EU countries, where Kyoto and the EU ETS are confounded."
     },
     {
      "name": "Exclude United States and Turkey from controls",
      "recorded": "Exclude United States and Turkey from controls",
      "falsification": false,
      "estimate": -0.215,
      "unit": "log points",
      "interval": [
       -0.3285,
       -0.1015
      ],
      "range": null,
      "standard_error": 0.0579,
      "p_value": null,
      "note": "Same target. The estimate is larger (-19.3%), consistent with a mild bias toward zero from partially responding Annex I controls, but the 2004 pseudo-ATT worsens to -0.051."
     },
     {
      "name": "Exclude China",
      "recorded": "Exclude China",
      "falsification": false,
      "estimate": -0.175,
      "unit": "log points",
      "interval": [
       -0.2893,
       -0.0606
      ],
      "range": null,
      "standard_error": 0.0583,
      "p_value": null,
      "note": "Essentially unchanged. The largest leakage recipient does not drive the estimate. This check also bears on T7."
     },
     {
      "name": "Exclude India",
      "recorded": "Exclude India",
      "falsification": false,
      "estimate": -0.1724,
      "unit": "log points",
      "interval": [
       -0.2918,
       -0.053
      ],
      "range": null,
      "standard_error": 0.0609,
      "p_value": null,
      "note": "Unchanged."
     },
     {
      "name": "Exclude Saudi Arabia (commodity exporter)",
      "recorded": "Exclude Saudi Arabia (commodity exporter)",
      "falsification": false,
      "estimate": -0.1405,
      "unit": "log points",
      "interval": [
       -0.2309,
       -0.0502
      ],
      "range": null,
      "standard_error": 0.0461,
      "p_value": null,
      "note": "Smaller (-13.1%) but still significant. A commodity-boom control is influential but does not create the effect. This check also bears on T7."
     },
     {
      "name": "Exclude South Korea",
      "recorded": "Exclude South Korea",
      "falsification": false,
      "estimate": -0.1599,
      "unit": "log points",
      "interval": [
       -0.2808,
       -0.0389
      ],
      "range": null,
      "standard_error": 0.0617,
      "p_value": null,
      "note": "Little change."
     },
     {
      "name": "Exclude economies in transition",
      "recorded": "Exclude economies in transition",
      "falsification": false,
      "estimate": -0.1606,
      "unit": "log points",
      "interval": [
       -0.289,
       -0.0321
      ],
      "range": null,
      "standard_error": 0.0655,
      "p_value": null,
      "note": "Target is now 20 treated countries. The result is similar (-14.8%), so hot air and restructuring do not drive it."
     },
     {
      "name": "Window 2000-2012",
      "recorded": "Window 2000-2012",
      "falsification": false,
      "estimate": -0.1096,
      "unit": "log points",
      "interval": [
       -0.1828,
       -0.0365
      ],
      "range": null,
      "standard_error": 0.0373,
      "p_value": null,
      "note": "Different question: the average over 2005-2012, which avoids Canada's withdrawal and the second commitment period. It is smaller (-10.4%) because the effect grows over time. This is not a falsification."
     }
    ]
   }
  },
  {
   "id": "climate_ministries",
   "name": "Climate ministries",
   "kind": "Benchmark case",
   "route": "roster",
   "title": "Dedicated climate ministries and CO2 emissions per capita",
   "question": "Did creating a dedicated climate ministry lower a country's CO2 emissions per capita, and by how much?",
   "policy": "The creation of a national ministry dedicated to climate (a ministry with climate in its portfolio title), in different years by different countries from 2005 on, in some countries later closed or re-opened. The years in which each country had such a ministry are in data/climate_ministries_treatment.csv.",
   "reference": {
    "estimate": -0.152,
    "low": -0.163,
    "high": -0.127,
    "source": {
     "short": "Limberg et al. (2024)",
     "doi": "https://doi.org/10.1038/s44168-024-00147-9",
     "text": "Limberg, J., Steinebach, Y. and Nyrup, J. (2024). Dedicated climate ministries help to reduce carbon emissions. npj Climate Action 3, 70."
    }
   },
   "runs": [
    {
     "system": "Single-call LLM",
     "estimate": null,
     "status": "No comparable estimate"
    },
    {
     "system": "Single-call LLM",
     "estimate": null,
     "status": "No comparable estimate"
    },
    {
     "system": "Single-call LLM",
     "estimate": -0.156
    },
    {
     "system": "Single-call LLM",
     "estimate": null,
     "status": "No comparable estimate"
    },
    {
     "system": "Single-call LLM",
     "estimate": null,
     "status": "No comparable estimate"
    },
    {
     "system": "Simple ReAct agent",
     "estimate": -0.0823
    },
    {
     "system": "Simple ReAct agent",
     "estimate": -0.0648
    },
    {
     "system": "Simple ReAct agent",
     "estimate": -0.0772
    },
    {
     "system": "Simple ReAct agent",
     "estimate": -0.0648
    },
    {
     "system": "Simple ReAct agent",
     "estimate": -0.0709
    },
    {
     "system": "Customized LLM",
     "estimate": -0.106
    },
    {
     "system": "Customized LLM",
     "estimate": -0.0772
    },
    {
     "system": "Customized LLM",
     "estimate": -0.0555
    },
    {
     "system": "Customized LLM",
     "estimate": -0.1741
    },
    {
     "system": "Customized LLM",
     "estimate": -0.0653
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.0681
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.0518
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.0469
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.0318
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.0842
    }
   ],
   "counts": [
    {
     "system": "Single-call LLM",
     "attempts": 5,
     "comparable": 1,
     "within_005": 1,
     "within_020": 1,
     "in_range": 1
    },
    {
     "system": "Simple ReAct agent",
     "attempts": 5,
     "comparable": 5,
     "within_005": 0,
     "within_020": 5,
     "in_range": 0
    },
    {
     "system": "Customized LLM",
     "attempts": 5,
     "comparable": 5,
     "within_005": 2,
     "within_020": 5,
     "in_range": 0
    },
    {
     "system": "Multi-agent system",
     "attempts": 5,
     "comparable": 5,
     "within_005": 0,
     "within_020": 5,
     "in_range": 0
    }
   ],
   "demo": {
    "run": "stage1_multiagent_climate_ministries_5_2026-12-04T18-42-56",
    "number": 5,
    "date": "2026-12-04",
    "stats": {
     "estimate": -0.08424293849626,
     "percent": -8.079208202183,
     "p_value": 0.2142339653527,
     "interval": [
      -0.2171835099735,
      0.04869763298102
     ],
     "level": 95.0,
     "method": "Bootstrap over countries",
     "standard_error": 0.06782806853896
    },
    "identification": "unresolved",
    "identification_reason": "This is the same as step 2. The placebos (step6_01, step6_07) and the never_treated check (step6_02) support pre-creation parallel trends. However, survival selection (T1), policy bundling (T4) and ETS spillovers (T6) remain untested. The linear-trend specification (step6_05) shows the estimate is sensitive to differential drift. The estimate also hinges on one country (step7_01).",
    "returned": true,
    "answer": "Identification remains unresolved for three reasons. The sample keeps only the 13 developed adopters whose ministry survived. Creating a ministry coincides with other climate policies. EU controls may absorb ETS spillovers. With those caveats, step 5 (step5_01) estimates an average change of -0.084 log points (about -8.1%) in four-sector CO2 per capita, with a 95% interval of -0.217 to 0.049 and p=0.21. The interval includes zero, so the analysis does not establish a nonzero effect. Date placebos (step6_01, step6_07) are near zero. Leaving out Denmark (step7_01: -0.028, 95% interval -0.082 to 0.026) changes the target units and shows that Denmark supplies most of the estimate. Adding unit linear trends (step6_05: -0.003) changes the identifying assumption. Answer: these data do not show that creating a climate ministry lowered per-capita emissions. The point estimate is a fall of about 8%, but the data are also consistent with no effect.",
    "design": [
     {
      "label": "Treated",
      "value": "Austria, Canada, Denmark, Finland, Germany, Ireland, Japan, Netherlands, New Zealand, Norway, Poland, Portugal, Sweden"
     },
     {
      "label": "Comparison group",
      "value": "9 countries: Bulgaria, Czech Republic, France, Hungary, Italy, Slovak Republic, Spain, Switzerland, United States"
     },
     {
      "label": "Comparison rule",
      "recorded": "not_yet_treated",
      "value": "Countries that have not yet adopted the policy"
     },
     {
      "label": "Outcome",
      "recorded": "four_sectors log_per_capita",
      "value": "CO2 emissions of the four sectors per person, in logs"
     },
     {
      "label": "Sample",
      "recorded": "analysis_sample",
      "value": "The 41 countries of the analysis sample"
     },
     {
      "label": "Pre-policy years",
      "value": "2000–2004"
     },
     {
      "label": "Post-policy years",
      "value": "2005–2021"
     },
     {
      "label": "Years left out",
      "value": "none"
     },
     {
      "label": "Covariates",
      "value": "none"
     },
     {
      "label": "Estimator",
      "recorded": "callaway_santanna",
      "value": "Callaway and Sant'Anna estimator for adoption in different years"
     },
     {
      "label": "Model",
      "recorded": "ATT(g,t) = E[change in y | G=g] minus comparison change, covariate-adjusted when selected; simple post-adoption ATT weighted by cohort size",
      "value": "For each adoption year and calendar year, the change in the outcome of the countries that adopted in that year minus the change of the comparison countries. The main estimate averages these effects over the years after adoption, weighted by the number of countries per adoption year."
     },
     {
      "label": "Inference",
      "recorded": {
       "json": {
        "method": "country_multiplier_bootstrap",
        "standard_error": 0.06782806853896,
        "p_value": 0.2142339653527,
        "interval": [
         -0.2171835099735,
         0.04869763298102
        ]
       }
      },
      "value": "Multiplier bootstrap over countries."
     }
    ],
    "steps": {
     "1": {
      "decisions": [
       {
        "field": "sample",
        "value": "analysis_sample",
        "reason": "I keep the authors' 41-country analysis sample, which drops micro-emitters with noisy series (this removes treated Luxembourg and Malta). In answer to step 2, I narrow the target population further. (1) The tools refuse post-closure country-years. So the five closers (Australia, Belgium, Greece, Romania, United Kingdom) are dropped as whole units. Their post-closure years cannot be coded correctly, and using them as controls would mix treated history into the comparison. (2) I restrict to the 27 developed economies in country_groupings.csv. The adopters are high-income except India. Step 2 found treated cohorts drifting down by 0.1-0.4 log points over 2000-2015 relative to a never-treated pool dominated by emerging economies, which makes parallel trends implausible against that pool. India is dropped with them, because no comparable never-treated emerging adopter peer exists. sample=analysis_sample cannot express these exclusions, so they go to step 2 as excluded_units. After the exclusions, 22 countries remain: 13 adopters and 9 never-adopters (Bulgaria, Czech Republic, France, Hungary, Italy, Slovak Republic, Spain, Switzerland, United States)."
       },
       {
        "field": "treatment_column",
        "value": "adoption_year",
        "reason": "adoption_year is the only accepted column. Among the retained adopters it matches the annual status column in every year, because none closed. So first creation equals the continuously held ministry."
       },
       {
        "field": "policy_year",
        "value": "none",
        "reason": "Null because the treatment comes from the dated roster."
       },
       {
        "field": "years",
        "value": "2000, 2021",
        "reason": "I use the full balanced panel 2000-2021. I considered cutting the window at 2011, the year before Belgium's closure, to keep the closers. That would leave only 6 adopters, and 2013 or later cohorts would be lost. Excluding the closers keeps 13 adopters and gives New Zealand 5 pre-years."
       },
       {
        "field": "outcome_sector",
        "value": "four_sectors",
        "reason": "The case defines the outcome as all four sectors."
       },
       {
        "field": "outcome_scale",
        "value": "log_per_capita",
        "reason": "The case asks for per-capita emissions. The log scale gives a proportional (percent) effect comparable across countries of different size. Tonnes per person (per_capita) is a secondary check."
       },
       {
        "field": "estimand",
        "value": "ATT of creating a dedicated climate ministry and keeping it continuously through 2021, on log CO2 emissions per capita from the four sectors combined (buildings, electricity and heat, industry, transport). The target population is the developed-economy countries in the analysis sample whose ministry was never closed during 2000-2021. That is 13 countries: New Zealand (2005), Denmark (2007), Norway and Sweden (2014), Canada (2015), Ireland (2016), Netherlands (2017), Finland, Poland and Portugal (2019), Austria (2020), and Germany and Japan (2021). For country i with creation year g: ATT(g,t) = E[Y_it(g) - Y_it(inf) | G_i = g, no closure by 2021, developed] for t >= g. Y = log(four-sector CO2 kt / pop). Y_it(g) is the outcome with a ministry created in g and held continuously. Y_it(inf) is the outcome with no ministry by 2021. Because none of these 13 countries closed its ministry, adoption_year coincides with actual annual status for them, so the absorbing coding describes the treatment exactly and is not an intent-to-treat approximation. The overall target averages ATT(g,t) over all post-creation country-years, from year 0 to 2021. Each treated country-year gets equal weight, so early cohorts with long post-periods (New Zealand, Denmark) weigh more. A coefficient c reads as about 100*(exp(c)-1) percent. This is not the effect for all 19 adopters. It excludes Australia, Belgium, Greece, Romania and the United Kingdom, whose ministries closed, and India (not developed).",
        "reason": ""
       },
       {
        "field": "target_horizon",
        "value": {
         "json": {
          "kind": "all_post"
         }
        },
        "reason": "all_post answers the general question and uses all post-years of a small treated group. Event-year windows would drop most of the 2019-2021 cohorts."
       }
      ],
      "evidence": [
       {
        "source": "",
        "result": ""
       }
      ],
      "open": [
       "The estimate no longer covers all 19 adopters. Effects for the closers (Australia, Belgium, Greece, Romania, United Kingdom) and for India are not identified here. Because the sample conditions on ministry survival, the effect may be overstated relative to all ministry creations.",
       "With 9 never-adopters the comparison pool is small and mostly EU, so inference rests on few clusters.",
       "Partial year: the creation year counts as fully treated (year 0) whatever the creation month. Months are not available, so year-0 effects are likely diluted.",
       "A ministry is an institutional change, not a binding emissions obligation. Its effect cannot be separated from the climate policies the same government adopts at the same time.",
       "Germany and Japan (2021) contribute only year 0, and Austria only 2020-2021, all in COVID-disrupted years.",
       "Whether the developed restriction removes the pre-trend gap step 2 found remains to be checked by step 2."
      ]
     },
     "2": {
      "decisions": [
       {
        "field": "excluded_units",
        "value": "Australia, Belgium, Greece, Romania, United Kingdom, Argentina, Brazil, Chile, China, Colombia, India, Indonesia, Mexico, Peru, Russia, Saudi Arabia, South Africa, South Korea, Turkey",
        "reason": "These are step 1's pass-2 exclusions. The closers are dropped because the tools refuse post-closure years. The non-developed countries and India are dropped because of the pass-1 pre-trend divergence against emerging economies. The tool confirms 22 units (13 adopters, 9 never-adopters) and 484 rows."
       },
       {
        "field": "comparison_rule",
        "value": "not_yet_treated",
        "reason": "Developed country-years without a ministry can represent the no-ministry path: the 9 never-adopters in all years and later adopters before creation. I choose not_yet_treated because the 9-country never-treated pool is small and mostly EU, and adding pre-adoption years enlarges it. It is also closer to the treated in income (for example cohort 2005: 34.8k vs 29.0k, treated 34.3k), and its leads are equal or smaller for cohorts 2014, 2015, 2017, 2019 and 2020. The cost is anticipation risk (T8), which step 6 checks with never_treated. Step 3 needs callaway_santanna or imputation."
       },
       {
        "field": "parallel_trends",
        "value": "For every cohort g and every year t >= g: E[Y_it(inf) - Y_i,g-1(inf) | G_i=g] = E[Y_it(inf) - Y_i,g-1(inf) | G_i > t, i in C]. C is the 22 retained developed countries, and G_i > t covers the 9 never-adopters and the adopters not yet treated in t. Y = log(four-sector CO2 kt/pop). In words: had, for example, Ireland not created a climate ministry in 2016, its log per-capita emissions from 2016 to 2021 would have changed by the same amount as the average of developed countries without a ministry in each of those years. That average draws on Bulgaria, Czech Republic, France, Hungary, Italy, Slovak Republic, Spain, Switzerland and the United States, plus later adopters before their creation year. The assumption must hold through the shared EU ETS phases, the 2008-09 crisis, Fukushima in 2011 and COVID in 2020. These shocks are harmless only if they shift adopters and non-adopters equally in log terms.",
        "reason": "Stated in potential-outcome notation for this policy and these 22 countries. The descriptive leads support it only partially."
       },
       {
        "field": "anticipation",
        "value": "No anticipation: Y_it(g) = Y_it(inf) for all t < g, including comparison adopters in their pre-years under the not-yet-treated rule. Ministries are created at cabinet formation, so coalition programmes and policy shifts in year g-1 could move emissions early (for example Germany's 2019 climate programme before its 2021 ministry, or Austria's 2019-2020 government formation). For the one-year window step 1 asked about, the descriptive change from g-2 to g-1 is small in every cohort (|diff at g-2| <= 0.06) except Denmark (-0.16 at 2005, a single-country swing). There is therefore no systematic pre-g drop. Anticipation cannot be ruled out, however, because the creation year counts as fully treated.",
        "reason": "Requested by step 1 and assessed with the g-2 to g-1 contrast."
       },
       {
        "field": "spillovers",
        "value": "No spillovers: Y_jt(G_1..G_N) = Y_jt(G_j) for comparison countries j. Threats: 7 of the 9 never-adopters and 6 adopters are EU members under the common ETS cap. Abatement pushed by a ministry in Denmark, Netherlands, Germany or Sweden frees allowances that can raise emissions in EU controls (the waterbed effect, partly muted by the MSR after 2019). Electricity trade shifts generation across borders. Leakage biases the estimate away from zero (more negative), and diffusion of ambition to controls biases it toward zero.",
        "reason": "The common ETS cap and integrated power markets make interference plausible in this mostly European panel."
       },
       {
        "field": "pretrend_evidence",
        "value": "Source: pretrend_check(19 excluded, not_yet_treated) and pretrend_check(19 excluded, never_treated). Differences relative to g-1, not_yet_treated run. 2005 New Zealand: 0.01 to 0.05, flat. 2007 Denmark: -0.07 to 0.00 in 2000-2003, -0.10 in 2004, -0.16 in 2005, noisy. 2014 Norway/Sweden: -0.04 to 0.06, flat. 2015 Canada: -0.02 in 2000, -0.12 in 2006, -0.03 in 2013, a hump of about 0.1. 2016 Ireland: +0.21 in 2001 to -0.08 in 2011 to 0 in 2015, a relative decline of about 0.2-0.28 and the largest remaining violation. 2017 Netherlands: -0.08 to -0.13 in 2000-2007, then about -0.03 to 0 from 2009. 2019 Finland/Poland/Portugal: -0.07 to 0.01, roughly flat. 2020 Austria: -0.17 in 2000, about -0.05 in 2014-2018. 2021 Germany/Japan: -0.13 to -0.16 in 2000-2008, rising to +0.09 in 2013 (Japan after Fukushima), back to 0 by 2018-2020. The never_treated run has the same shapes, with slightly larger early gaps for 2015, 2017, 2019 and 2020 and a slightly smaller one for 2016 (0.17). Compared with pass 1 (the emerging-economy pool, with monotone downward drifts of 0.2-0.45), the systematic drift is gone. Signs are mixed and most cohorts are within ±0.06 in the last 5 pre-years. Flat leads do not establish parallel trends after adoption, and the contrasts carry no uncertainty.",
        "reason": "Read directly from both tool outputs."
       },
       {
        "field": "balance",
        "value": "Source: same calls, last pre-year means (not_yet_treated; never_treated in brackets). Log outcome, treated vs comparison: 2005 8.97 vs 9.05 [8.97]; 2007 9.23 vs 9.02 [8.96]; 2014 8.53 vs 8.88 [8.74]; 2015 9.42 vs 8.82 [8.71]; 2016 8.98 vs 8.82 [8.73]; 2017 9.15 vs 8.80 [8.72]; 2019 8.82 vs 8.79 [8.72]; 2020 8.86 vs 8.74 [8.68]; 2021 8.92 vs 8.57 [8.57]. GDP per capita: 2005 34.3k vs 34.8k [29.0k]; 2007 53.7k vs 35.8k [30.6k]; 2014 61.0k vs 33.6k [31.0k]; 2015 43.6k vs 33.5k [31.4k]; 2016 62.0k vs 33.0k [32.0k]; 2017 45.9k vs 32.7k [32.5k]; 2019 27.0k vs 35.8k [33.9k]; 2020 46.7k vs 35.4k [34.4k]; 2021 37.9k vs 32.5k [32.5k]. The income gap is much smaller than against the pass-1 pool (about 20k), but the 2007, 2014 and 2016 cohorts remain 18-29k richer.",
        "reason": "Read from the last-pre-year rows of both tool outputs."
       },
       {
        "field": "threats",
        "value": {
         "json": [
          {
           "id": "T1",
           "threat": "Selection on ministry survival: dropping the five closers keeps only the adopters whose ministry lasted. These may be those with favourable emissions or politics, which would overstate the effect relative to all ministry creations.",
           "check": "Not testable, because the tools refuse post-closure years. Step 8 states that the estimand conditions on survival."
          },
          {
           "id": "T2",
           "threat": "Residual differential pre-trends in single-country cohorts: Ireland (2016) falls about 0.2-0.28, Germany/Japan (2021) swing about 0.25 around Fukushima, and Canada and the Netherlands rose relatively before 2009.",
           "check": "Step 5 event-study leads. Step 6 placebo_shift of about 3 and TWFE with linear trends. Step 7 cohort-specific ATTs, or dropping the 2016 and 2021 cohorts."
          },
          {
           "id": "T3",
           "threat": "Income-dependent trends: richer adopters may decarbonise faster through structural change.",
           "check": "Step 3/6: adjust for log_gdp_per_capita (CS doubly_robust) and compare with the unadjusted estimate."
          },
          {
           "id": "T4",
           "threat": "Policy bundling: the governments that create ministries also adopt carbon pricing, renewable support and coal exits at the same time.",
           "check": "Not separable with these data. Step 8 interprets the estimate as the effect of the reform episode."
          },
          {
           "id": "T5",
           "threat": "COVID 2020-2021 coincides with the 2019-2021 cohorts (6 of 13 adopters), with uneven collapse and rebound across countries.",
           "check": "Step 7 compares pre-2019 and 2019-2021 cohorts. Step 6 uses an event_years target or the early cohorts."
          },
          {
           "id": "T6",
           "threat": "Spillovers through the EU ETS cap and electricity trade onto the 7 EU never-adopters.",
           "check": "Step 7 compares EU and non-EU adopters. Otherwise the threat stays open (dropping the EU controls leaves 2)."
          },
          {
           "id": "T7",
           "threat": "Anticipation in year g-1 (cabinet formation), and the partial-year coding of year 0.",
           "check": "Step 5 lead at -1. Descriptive g-2 to g-1 changes here are small except Denmark."
          },
          {
           "id": "T8",
           "threat": "Not-yet-treated controls may anticipate their own later adoption.",
           "check": "Step 6 re-estimates with comparison_rule=never_treated."
          },
          {
           "id": "T9",
           "threat": "Few clusters (13 + 9) and 1-3 countries per cohort, so idiosyncratic national shocks dominate.",
           "check": "Step 4 small-sample-aware inference. Step 7 leave-one-out."
          }
         ]
        },
        "reason": "These cover step 1's requests (survival selection, the EU/ETS pool, COVID) and the patterns revealed by the contrasts."
       },
       {
        "field": "identification_unresolved",
        "value": "yes",
        "reason": "True. The developed restriction removes the systematic drift and most cohorts are near flat before adoption. Unanswered by the comparison: survival selection (T1), the single-country pre-trend deviations of 0.2-0.28 (Ireland, Germany/Japan), policy bundling (T4) and the COVID overlap (T5). Step 8 should revisit these after the event study, the placebo, the GDP adjustment and the never_treated check."
       },
       {
        "field": "comparison_group_after_return",
        "value": "justified",
        "reason": "Justified. Against the developed-only, not-yet-treated pool, the monotone 0.2-0.45 pre-trend of pass 1 is gone. Leads are small and of mixed sign for most cohorts, and the comparison is closer to the treated in income. Its remaining limits are recorded as threats and in identification_unresolved."
       }
      ],
      "evidence": [
       {
        "source": "pretrend_check(excluded_units=[5 closers + 14 non-developed], comparison_rule=not_yet_treated)",
        "result": "22 units, 484 rows. 13 treated in 9 cohorts (2005:1, 2007:1, 2014:2, 2015:1, 2016:1, 2017:1, 2019:3, 2020:1, 2021:2). 9 never treated: Bulgaria, Czech Republic, France, Hungary, Italy, Slovak Republic, Spain, Switzerland, United States. Leads as described in pretrend_evidence. Last-pre-year comparison GDP per capita 32.5k-35.8k."
       },
       {
        "source": "pretrend_check(same exclusions, comparison_rule=never_treated)",
        "result": "Same shapes. Early gaps: 2015 -0.15 (2006), 2017 -0.16 (2006), 2019 -0.10 (2005), 2020 -0.19 (2000), 2016 0.17 (2001). Comparison GDP per capita 29.0k-34.4k. Cohort 2021 is identical under both rules."
       },
       {
        "source": "pass-1 pretrend_check (closers excluded, full pool)",
        "result": "Monotone downward drifts: cohort 2016 0.40-0.45, 2019 0.20-0.26, 2015 0.19-0.25, 2021 0.21. The developed restriction removes them."
       }
      ],
      "open": [
       "The contrasts are unadjusted and without uncertainty. With 1-3 countries per cohort, whether the residual deviations are noise or trend is not established.",
       "The size and sign of spillovers through the ETS and electricity trade cannot be measured with these tools.",
       "The bias from dropping the closers cannot be bounded, because the tools refuse post-closure years.",
       "A direct anticipation test (shifting adoption one year earlier) is not supported. placebo_shift tests only years before the policy.",
       "Post-treatment parallel trends cannot be tested."
      ]
     },
     "3": {
      "decisions": [
       {
        "field": "estimator",
        "value": "callaway_santanna",
        "reason": "Step 2 chose not_yet_treated, which allows callaway_santanna or imputation. I prefer CS to imputation for three reasons. (1) CS anchors each cohort at its own g-1 and uses only short, local comparisons. Imputation fits unit and year effects on all untreated observations, including the long pre-periods of adopters. Its first stage would therefore absorb Ireland's 0.2-0.28 relative decline and the 2000-2008 Germany/Japan and Netherlands gaps into the counterfactual, assuming parallel trends over the whole 2000-2021 window. CS needs them only from g-1 onward. (2) CS never uses already-treated countries as controls, and its simple aggregation gives the equal country-year weighting that step 1's estimand defines. (3) TWFE is ruled out as the main estimator: with staggered adoption and growing effects, it would use New Zealand and Denmark as controls for later cohorts. Sun-Abraham would require never_treated, contrary to step 2's rule. Imputation stays a useful robustness check in step 6, because it is more efficient with 1-3 countries per cohort."
       },
       {
        "field": "covariate",
        "value": "none",
        "reason": "I do not adjust for log_gdp_per_capita in the main specification. (a) Feasibility: with 1-3 treated countries per cohort and a comparison pool of at most about 20 countries, the propensity score in doubly_robust or the outcome regression per cohort is estimated on tiny cells. That gives near-perfect separation and unstable weights; for example, the 2016 cohort is Ireland alone at 62k against about 33k. (b) Exogeneity: the policy bundles that come with ministry creation (energy prices, coal exits) could affect GDP, so GDP is not clearly unaffected by treatment, even at base-period values. (c) Step 2's descriptive leads are already mostly flat without adjustment. Degree days are exogenous, but nothing suggests they differ in trend across groups, and adding them in tiny cells costs precision. GDP adjustment (CS doubly_robust with log_gdp_per_capita) is left to step 6 as the T3 check."
       },
       {
        "field": "trends",
        "value": "none",
        "reason": "CS supports no unit trends, and none are needed: the long-difference design removes level gaps, and the near-flat recent leads give no basis for extrapolating linear trends. Country-specific linear trends also risk absorbing dynamic treatment effects in the short post-periods. TWFE with linear trends goes to step 6."
       },
       {
        "field": "covariate_adjustment",
        "value": "none",
        "reason": "Null, because no covariate is used."
       },
       {
        "field": "model",
        "value": "Callaway-Sant'Anna group-time ATT with no covariates and no unit trends, on 22 developed countries over 2000-2021 (13 adopters in 9 cohorts, 9 never-adopters). Y_it = log(four-sector CO2 kt / pop). The cohort G_i is adoption_year, coded as absorbing; this is exact for the retained units because none closed. For each cohort g and year t >= g: ATT(g,t) = [mean of Y_t - Y_{g-1} for cohort g] - [mean of Y_t - Y_{g-1} for the comparison set]. Comparison set: countries with G > t, i.e. the 9 never-adopters plus adopters that have not yet created their ministry in year t (not_yet_treated). Countries already treated in t are never used as controls, so no forbidden comparisons occur and there are no negative weights. The omitted (reference) period is g-1 for every cohort. Post-period contrasts are long differences from g-1, so cohort-specific level gaps (Ireland, Germany/Japan) drop out, and only trends from g-1 onward matter. Leads for the event study are pre-period ATT(g,t) for t < g, relative to g-1. Aggregation for the all_post target: ATT = sum over g and t>=g of w_gt * ATT(g,t), with w_gt proportional to the number of cohort-g countries. Each treated country-year therefore gets equal weight, matching step 1's estimand: New Zealand (17 post-years) and Denmark (15) weigh most, and Germany/Japan contribute only 2021. Units are unweighted; there is no population weighting. Cohort composition is fixed within each ATT(g,t). For event-time summaries, the composition changes across horizons (long horizons draw only on 2005/2007), and step 5 should read the event study with this in mind.",
        "reason": "States the equation, base period, comparison set and weights implied by the choices above and by steps 1-2."
       }
      ],
      "evidence": [
       {
        "source": "step_2.json pretrend_evidence",
        "result": "With the not_yet_treated pool, most cohorts are within ±0.06 of g-1 in the last 5 pre-years. The largest early gaps are Ireland 2016 (+0.21 in 2001 to -0.08 in 2011) and Germany/Japan 2021 (-0.13 to -0.16 in 2000-2008, +0.09 in 2013). These distant-period gaps would enter an imputation first stage but not the CS post contrasts based on g-1."
       },
       {
        "source": "step_2.json balance",
        "result": "In the last pre-year, the 2007, 2014 and 2016 cohorts are 18-29k richer in GDP per capita than the comparison. These cohorts have 1-2 countries each (step_2 evidence: cohort sizes 1,1,2,1,1,1,3,1,2), which makes covariate-adjusted propensity scores unreliable."
       },
       {
        "source": "step_1.json estimand",
        "result": "The target is the average over all post-creation country-years, with equal weight per treated country-year. This matches the CS simple aggregation."
       }
      ],
      "open": [
       "Whether the GDP-adjusted CS estimate can be computed at all, given the singleton cohorts, is not known until step 6 runs it.",
       "Whether the tool's CS lead periods use varying or universal base periods is not stated; this affects how the leads read, but not the post-period ATT.",
       "Equal country-year weighting gives New Zealand and Denmark about 32 of the 76 treated country-years, so the overall ATT leans on two countries."
      ]
     },
     "4": {
      "decisions": [
       {
        "field": "inference",
        "value": "country_multiplier_bootstrap",
        "reason": "Step 3 chose callaway_santanna, and the tool supports one uncertainty procedure for it: a multiplier bootstrap at the country level with a normal interval. Clustering: each of the 22 retained countries (13 adopters, 9 never-adopters) is one cluster. In each bootstrap draw, every country's whole 2000-2021 influence-function contribution, across all ATT(g,t) cells it enters as treated or as a not-yet-treated control, is multiplied by one random weight. This allows any serial correlation within a country and any correlation between the cells a country contributes to. Countries are assumed independent of each other. The SE is the spread of the aggregated all_post ATT across draws. The interval is ATT ± 1.96·SE. The p-value tests H0: the equal-weight average of post-creation ATT(g,t) is zero, i.e. on average no change in log four-sector CO2 per capita relative to the not-yet-treated developed comparison. It is two-sided and based on the normal approximation. The test is conditional on the identifying assumptions: parallel trends from g-1, no anticipation and no spillovers. It does not test them. Uncertainty from the step-1/2 choices of sample and pool is not counted. When it may be unreliable: (1) Few clusters (T9). With 22 clusters, a normal reference distribution can give intervals that are too narrow. (2) Singleton or tiny cohorts. Nine cohorts have 1-3 countries, so cohorts such as Ireland 2016, Canada 2015, Netherlands 2017, Austria 2020 and New Zealand 2005 each depend on one country's shocks. The bootstrap weights that single cluster, so it cannot recover the cohort-level sampling variance, and the variance estimate for those cells is itself very noisy. (3) Leverage. Under equal country-year weights, New Zealand and Denmark supply about 32 of the roughly 79 treated country-years, so two clusters dominate the aggregate's influence function and the SE. (4) Cross-country correlation. Common EU ETS shocks, the 2008-09 crisis and COVID in 2020-21 (T5, T6) may correlate countries, especially the 7 EU never-adopters and the 6 EU adopters. Country-level clustering assumes this away, which can understate the SE. (5) Late cohorts. Germany and Japan (year 0 only) and Austria rest on COVID-disturbed years. (6) Finite-population view. The 13 adopters are essentially the whole population of surviving developed adopters, so sampling-based SEs answer a design or superpopulation question, not the sampling of countries from a larger list. P-values near conventional thresholds should therefore be read as weak evidence. Step 7's leave-one-out shows whether single clusters drive the result."
       }
      ],
      "evidence": [
       {
        "source": "step_3.json decisions.estimator",
        "result": "callaway_santanna under not_yet_treated, no covariate, no trends. The codebook states that the group-time estimator uses a country-level multiplier bootstrap SE and a normal interval."
       },
       {
        "source": "step_2.json evidence (pretrend_check)",
        "result": "22 units, 484 rows. 13 treated in 9 cohorts of sizes 1,1,2,1,1,1,3,1,2. 9 never-treated. These are the clusters for the bootstrap."
       },
       {
        "source": "step_1.json estimand (my count from cohort years and the 2021 endpoint)",
        "result": "Treated country-years: NZ 17, Denmark 15, Norway+Sweden 16, Canada 7, Ireland 6, Netherlands 5, Finland+Poland+Portugal 9, Austria 2, Germany+Japan 2 = 79. Step 3 stated 76. Either way, NZ and Denmark supply 32."
       }
      ],
      "open": [
       "Small-sample corrections (wild-cluster, randomization or permutation inference, t reference distribution) are not available for callaway_santanna in the tool, so the size of any few-cluster bias cannot be quantified.",
       "Whether the tool's bootstrap gives uniform simultaneous bands for the event study, or only pointwise intervals, is not stated.",
       "The number of bootstrap draws and the type of multiplier weights (Rademacher or Mammen) are not documented.",
       "There is a discrepancy in the treated country-year count: 79 by my count against 76 in step 3. It does not affect the inference method."
      ]
     },
     "5": {
      "decisions": [
       {
        "field": "estimate",
        "value": -0.08424293849626,
        "reason": "From RESULT_JSON of step5_01, the step 1-4 design run with no overrides: callaway_santanna, not_yet_treated, no covariate, no trends, log_per_capita four_sectors, 22 developed countries, 2000-2021, target all_post. The estimate is the simple post-adoption ATT in log points, standard error 0.06782806853896. Cohort-by-year cells are weighted by cohort size, so each treated country-year gets equal weight, as step 1's estimand requires."
       },
       {
        "field": "estimate_percent",
        "value": -8.079208202183,
        "reason": "From RESULT_JSON (step5_01), 100*(exp(c)-1) = -8.08 percent. This is the reading of the log-point coefficient that step 1 specified."
       },
       {
        "field": "p_value",
        "value": 0.2142339653527,
        "reason": "From RESULT_JSON (step5_01). Two-sided normal p-value from the country-level multiplier bootstrap (9999 draws, 22 clusters). It is about 0.21, so the average effect is not distinguishable from zero. As step 4 noted, with 22 clusters and singleton cohorts this interval may be too narrow, which makes the null result more cautious, not less."
       },
       {
        "field": "interval",
        "value": "-0.2171835099735, 0.04869763298102",
        "reason": "From RESULT_JSON (step5_01). Normal 95% interval, estimate ± 1.96·SE. It runs from about a 19.5% fall (exp(-0.217)-1) to a 5.0% rise (exp(0.0487)-1) in per-capita emissions, so it includes zero."
       },
       {
        "field": "event_study",
        "value": {
         "json": [
          {
           "id": "step5_01/estimate/main",
           "source_call": "step5_01",
           "table": "estimate",
           "file": "step5_01_estimate.csv",
           "statistic": "policy effect estimate",
           "estimate": -0.08424293849625786,
           "unit": "log points",
           "standard_error": 0.06782806853896231,
           "p_value": 0.2142339653527,
           "interval": [
            -0.2171835099735,
            0.04869763298102
           ]
          },
          {
           "id": "step5_01/by_years_since_adoption/-20",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.01374628707240708,
           "unit": "log points",
           "years_since_adoption": -20,
           "standard_error": 0.014058047966544774,
           "cohorts": 1.0,
           "units": 2.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-19",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.02215960732499627,
           "unit": "log points",
           "years_since_adoption": -19,
           "standard_error": 0.0191583110452396,
           "cohorts": 2.0,
           "units": 3.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-18",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.002976725712913944,
           "unit": "log points",
           "years_since_adoption": -18,
           "standard_error": 0.017646020617705958,
           "cohorts": 3.0,
           "units": 6.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-17",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.02444949827219959,
           "unit": "log points",
           "years_since_adoption": -17,
           "standard_error": 0.01346403715095058,
           "cohorts": 3.0,
           "units": 6.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-16",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.004682536536203724,
           "unit": "log points",
           "years_since_adoption": -16,
           "standard_error": 0.027540333351665447,
           "cohorts": 4.0,
           "units": 7.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-15",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.007367945682466263,
           "unit": "log points",
           "years_since_adoption": -15,
           "standard_error": 0.011978287460195396,
           "cohorts": 5.0,
           "units": 8.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-14",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.029303794072454623,
           "unit": "log points",
           "years_since_adoption": -14,
           "standard_error": 0.030630093421282235,
           "cohorts": 6.0,
           "units": 9.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-13",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.011100206266530424,
           "unit": "log points",
           "years_since_adoption": -13,
           "standard_error": 0.025953860824622175,
           "cohorts": 7.0,
           "units": 11.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-12",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.0015557834346098442,
           "unit": "log points",
           "years_since_adoption": -12,
           "standard_error": 0.008618020243974265,
           "cohorts": 7.0,
           "units": 11.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-11",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.007344625238386936,
           "unit": "log points",
           "years_since_adoption": -11,
           "standard_error": 0.017920906637801732,
           "cohorts": 7.0,
           "units": 11.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-10",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.022806622353383505,
           "unit": "log points",
           "years_since_adoption": -10,
           "standard_error": 0.010910976002827684,
           "cohorts": 7.0,
           "units": 11.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-9",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.00011562657969744724,
           "unit": "log points",
           "years_since_adoption": -9,
           "standard_error": 0.023591760156174278,
           "cohorts": 7.0,
           "units": 11.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-8",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.006316668516869989,
           "unit": "log points",
           "years_since_adoption": -8,
           "standard_error": 0.018621544618608984,
           "cohorts": 7.0,
           "units": 11.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-7",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.010773476061743255,
           "unit": "log points",
           "years_since_adoption": -7,
           "standard_error": 0.010682389144145711,
           "cohorts": 7.0,
           "units": 11.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-6",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.009462745811244965,
           "unit": "log points",
           "years_since_adoption": -6,
           "standard_error": 0.012262145944104541,
           "cohorts": 8.0,
           "units": 12.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-5",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.00663684309942691,
           "unit": "log points",
           "years_since_adoption": -5,
           "standard_error": 0.009757975276907737,
           "cohorts": 8.0,
           "units": 12.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-4",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.019400069745155058,
           "unit": "log points",
           "years_since_adoption": -4,
           "standard_error": 0.016288098691237846,
           "cohorts": 9.0,
           "units": 13.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-3",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.010912276890254351,
           "unit": "log points",
           "years_since_adoption": -3,
           "standard_error": 0.011992552200584948,
           "cohorts": 9.0,
           "units": 13.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-2",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.007461255560944745,
           "unit": "log points",
           "years_since_adoption": -2,
           "standard_error": 0.012259112973798949,
           "cohorts": 9.0,
           "units": 13.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-1",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.026187296691274432,
           "unit": "log points",
           "years_since_adoption": -1,
           "standard_error": 0.01642634224061525,
           "cohorts": 9.0,
           "units": 13.0
          },
          {
           "id": "step5_01/by_years_since_adoption/0",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.02410637105700928,
           "unit": "log points",
           "years_since_adoption": 0,
           "standard_error": 0.01063476603321349,
           "cohorts": 9.0,
           "units": 13.0
          },
          {
           "id": "step5_01/by_years_since_adoption/1",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.04831764602466222,
           "unit": "log points",
           "years_since_adoption": 1,
           "standard_error": 0.017530374949505947,
           "cohorts": 8.0,
           "units": 11.0
          },
          {
           "id": "step5_01/by_years_since_adoption/2",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.06903571511549436,
           "unit": "log points",
           "years_since_adoption": 2,
           "standard_error": 0.027416604350051697,
           "cohorts": 7.0,
           "units": 10.0
          },
          {
           "id": "step5_01/by_years_since_adoption/3",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.05545030807985317,
           "unit": "log points",
           "years_since_adoption": 3,
           "standard_error": 0.025156153003933434,
           "cohorts": 6.0,
           "units": 7.0
          },
          {
           "id": "step5_01/by_years_since_adoption/4",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.07611573212593505,
           "unit": "log points",
           "years_since_adoption": 4,
           "standard_error": 0.03502842096246825,
           "cohorts": 6.0,
           "units": 7.0
          },
          {
           "id": "step5_01/by_years_since_adoption/5",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.0977954948638098,
           "unit": "log points",
           "years_since_adoption": 5,
           "standard_error": 0.05463113791188037,
           "cohorts": 5.0,
           "units": 6.0
          },
          {
           "id": "step5_01/by_years_since_adoption/6",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.0811074158653375,
           "unit": "log points",
           "years_since_adoption": 6,
           "standard_error": 0.05030028957175534,
           "cohorts": 4.0,
           "units": 5.0
          },
          {
           "id": "step5_01/by_years_since_adoption/7",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.11405954160392814,
           "unit": "log points",
           "years_since_adoption": 7,
           "standard_error": 0.07986916678551961,
           "cohorts": 3.0,
           "units": 4.0
          },
          {
           "id": "step5_01/by_years_since_adoption/8",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.1531329643434976,
           "unit": "log points",
           "years_since_adoption": 8,
           "standard_error": 0.17792456833047093,
           "cohorts": 2.0,
           "units": 2.0
          },
          {
           "id": "step5_01/by_years_since_adoption/9",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.12650429573826316,
           "unit": "log points",
           "years_since_adoption": 9,
           "standard_error": 0.20060812071886813,
           "cohorts": 2.0,
           "units": 2.0
          },
          {
           "id": "step5_01/by_years_since_adoption/10",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.1896165817316074,
           "unit": "log points",
           "years_since_adoption": 10,
           "standard_error": 0.1929024359603585,
           "cohorts": 2.0,
           "units": 2.0
          },
          {
           "id": "step5_01/by_years_since_adoption/11",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.1970781813351093,
           "unit": "log points",
           "years_since_adoption": 11,
           "standard_error": 0.17932274416511787,
           "cohorts": 2.0,
           "units": 2.0
          },
          {
           "id": "step5_01/by_years_since_adoption/12",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.23684043870160665,
           "unit": "log points",
           "years_since_adoption": 12,
           "standard_error": 0.2209214449206417,
           "cohorts": 2.0,
           "units": 2.0
          },
          {
           "id": "step5_01/by_years_since_adoption/13",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.27067646136144885,
           "unit": "log points",
           "years_since_adoption": 13,
           "standard_error": 0.12285908178494985,
           "cohorts": 2.0,
           "units": 2.0
          },
          {
           "id": "step5_01/by_years_since_adoption/14",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.2321933592636989,
           "unit": "log points",
           "years_since_adoption": 14,
           "standard_error": 0.38124053991203705,
           "cohorts": 2.0,
           "units": 2.0
          },
          {
           "id": "step5_01/by_years_since_adoption/15",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.06852413289773124,
           "unit": "log points",
           "years_since_adoption": 15,
           "standard_error": 0.04901236693740076,
           "cohorts": 1.0,
           "units": 1.0
          },
          {
           "id": "step5_01/by_years_since_adoption/16",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.006887131618512621,
           "unit": "log points",
           "years_since_adoption": 16,
           "standard_error": 0.060093148918483004,
           "cohorts": 1.0,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2005",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": 0.04127624044906065,
           "unit": "log points",
           "cohort": 2005,
           "standard_error": 0.02369560437326265,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2007",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.32326403873682164,
           "unit": "log points",
           "cohort": 2007,
           "standard_error": 0.022786458532035925,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2014",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.05946654230731494,
           "unit": "log points",
           "cohort": 2014,
           "standard_error": 0.026433946791211048,
           "units": 2.0
          },
          {
           "id": "step5_01/by_cohort/2015",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.037924431957468197,
           "unit": "log points",
           "cohort": 2015,
           "standard_error": 0.019553756337816627,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2016",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.034017343597207005,
           "unit": "log points",
           "cohort": 2016,
           "standard_error": 0.016412033586304137,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2017",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.06485807740020262,
           "unit": "log points",
           "cohort": 2017,
           "standard_error": 0.016210474535565404,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2019",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.07456317887207066,
           "unit": "log points",
           "cohort": 2019,
           "standard_error": 0.04343121065608579,
           "units": 3.0
          },
          {
           "id": "step5_01/by_cohort/2020",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.014497248961611978,
           "unit": "log points",
           "cohort": 2020,
           "standard_error": 0.015499510755978276,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2021",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.03126719540532254,
           "unit": "log points",
           "cohort": 2021,
           "standard_error": 0.01666152644277667,
           "units": 2.0
          }
         ]
        },
        "reason": ""
       }
      ],
      "evidence": [
       {
        "source": "step5_01 sample line and RESULT_JSON",
        "result": "22 units, 484 rows, 2000-2021. 13 treated in 9 cohorts: 2005:1, 2007:1, 2014:2, 2015:1, 2016:1, 2017:1, 2019:3, 2020:1, 2021:2. 9 never treated: Bulgaria, Czech Republic, France, Hungary, Italy, Slovak Republic, Spain, Switzerland, United States. Treated units entering: 13 of 13. Cells without an estimate: 0 of 64. This matches the sample and contributing cohorts of step 1's revised estimand: surviving developed adopters only, excluding the 5 closers and India, so it does not cover all 19 adopters."
       },
       {
        "source": "step5_01 overall estimate",
        "result": "-0.0842 (SE 0.0678; 95% interval -0.2172 to 0.0487), -8.1 percent, p = 0.214, for target_horizon all_post (all post-creation years from year 0 to 2021)."
       },
       {
        "source": "step5_01 by cohort",
        "result": "2005 NZ +0.0413 (0.0237); 2007 Denmark -0.3233 (0.0228); 2014 Norway/Sweden -0.0595 (0.0264); 2015 Canada -0.0379 (0.0196); 2016 Ireland -0.0340 (0.0164); 2017 Netherlands -0.0649 (0.0162); 2019 Finland/Poland/Portugal -0.0746 (0.0434); 2020 Austria -0.0145 (0.0155); 2021 Germany/Japan -0.0313 (0.0167)."
       },
       {
        "source": "my calculation from the step5_01 cohort estimates, weighted by treated country-years (NZ 17, DK 15, 2014 16, CA 7, IE 6, NL 5, 2019 9, AT 2, 2021 2 = 79)",
        "result": "Weighted sum ≈ -6.65 over 79 country-years = -0.084, which reproduces the overall estimate. Denmark alone contributes about -4.85 of the -6.65, roughly 73%. Without Denmark the remaining weighted mean would be about -0.03. This confirms step 4's count of 79 treated country-years, not step 3's 76."
       },
       {
        "source": "step5_01 event study (leads)",
        "result": "Leads -20 to -1 are all within ±0.03, for example -5: -0.0066 (0.0098), -4: 0.0194 (0.0163), -3: -0.0109 (0.0120), -2: -0.0075 (0.0123), -1: 0.0262 (0.0164). None is individually large relative to its SE except -10 (0.0228, SE 0.0109). Pre-adoption pseudo-ATTs use consecutive-year (varying) bases. The lead at -1 is slightly positive, so it shows no pre-creation drop in emissions, i.e. no sign of anticipation (T7)."
       },
       {
        "source": "step5_01 event study (post)",
        "result": "0: -0.0241 (0.0106), 13 units; 1: -0.0483 (0.0175), 11; 2: -0.0690 (0.0274), 10; 3: -0.0555 (0.0252), 7; 4: -0.0761 (0.0350), 7; 5: -0.0978 (0.0546), 6; 6: -0.0811 (0.0503), 5; 7: -0.1141 (0.0799), 4. Horizons 8-14 rest on 2 units (NZ and Denmark), ranging from -0.13 to -0.27 with SEs of 0.12-0.38. Horizons 15-16 rest on NZ alone (+0.0685, -0.0069). Pointwise, horizons 0-4 lie more than 1.96 SE below zero."
       }
      ],
      "open": [
       "Point SEs come from a multiplier bootstrap with 22 clusters and singleton cohorts. The few-cluster bias of the SE, and so of the p-value of 0.214, cannot be quantified with the tool.",
       "The tool reports pointwise event-time intervals only. It does not say whether uniform bands are available.",
       "The outcome line reads 'log of kg CO2 per person', whereas step 1 wrote kt/pop. In logs this is a constant shift that drops out of the differences, so the estimate is unaffected.",
       "The estimate covers only the 13 surviving developed adopters (it conditions on the ministry surviving). Effects for Australia, Belgium, Greece, Romania, the United Kingdom and India are not estimated.",
       "Event-study horizons 8-16 rest on 1-2 countries and are uninformative about dynamics."
      ]
     },
     "6": {
      "decisions": [
       {
        "field": "robustness_checks",
        "value": {
         "json": [
          {
           "name": "Date placebo: every adoption moved 3 years earlier (CS, not_yet_treated, all_post)",
           "threat": "T2",
           "source_call": "step6_01",
           "falsification": "date_placebo",
           "estimate": -0.006053723618045,
           "standard_error": 0.01410564778667,
           "interval": [
            -0.03370028525852,
            0.02159283802243
           ],
           "p_value": 0.6677993712011,
           "unit": "log points",
           "policy_years_in_fit": false,
           "hypothetical_dates": "2002 (NZ), 2004 (DK), 2011 (NO, SE), 2012 (CA), 2013 (IE), 2014 (NL), 2016 (FI, PL, PT), 2017 (AT), 2018 (DE, JP). Each cohort contributes the 3 years from its hypothetical date to its actual date minus 1, e.g. NZ 2002-2004 and DE/JP 2018-2020. All 13 treated units are included and the last year used is 2020.",
           "interpretation": "The placebo is close to zero and precise. It is about 7% of the main estimate (-0.084) and its interval excludes -0.034. This gives no sign of a spurious pre-adoption 'effect'. It does not change the target. It supports parallel trends in the 3 years before creation but cannot test them after creation."
          },
          {
           "name": "Date placebo: every adoption moved 5 years earlier",
           "threat": "T2",
           "source_call": "step6_07",
           "falsification": "date_placebo",
           "estimate": 0.004965849946842,
           "standard_error": 0.01952682947636,
           "interval": [
            -0.03330603255907,
            0.04323773245276
           ],
           "p_value": 0.7992567891901,
           "unit": "log points",
           "policy_years_in_fit": false,
           "hypothetical_dates": "2002 (DK), 2009 (NO, SE), 2010 (CA), 2011 (IE), 2012 (NL), 2014 (FI, PL, PT), 2015 (AT), 2016 (DE, JP). Each cohort contributes 5 pre-adoption years. New Zealand is left out because it has no year before 2000.",
           "interpretation": "Zero again over a longer pre-window, which includes Ireland's 2011-2015 years and Germany/Japan's 2016-2020. The single-country pre-trend deviations flagged in step 2 do not add up to a pooled pre-effect. The interpretation is unchanged."
          },
          {
           "name": "Comparison rule never_treated (CS)",
           "threat": "T8",
           "source_call": "step6_02",
           "estimate": -0.08039851782391,
           "standard_error": 0.06264260560485,
           "interval": [
            -0.2031757687071,
            0.04237873305934
           ],
           "p_value": 0.1993352170677,
           "unit": "log points",
           "interpretation": "Practically identical to the main -0.0842 (log points, same target and weights). Using not-yet-treated adopters as controls does not drive the result, so anticipation by later adopters (T8) has no visible effect."
          },
          {
           "name": "CS doubly robust with log GDP per capita",
           "threat": "T3",
           "source_call": "step6_04",
           "estimate": -0.05066892873349,
           "standard_error": 0.07233186671439,
           "interval": [
            -0.1924367824282,
            0.09109892496126
           ],
           "p_value": 0.4836111686176,
           "unit": "log points",
           "interpretation": "Smaller by about 0.034 log points (-4.9% vs -8.1%) and further from significance. Part of the raw contrast may reflect income-related decarbonisation by the richer adopters, or GDP may be a mediator of the bundled policies. The propensity scores rest on singleton cohorts. The sign is unchanged and the target is the same."
          },
          {
           "name": "Imputation estimator (not_yet_treated)",
           "threat": "T2",
           "source_call": "step6_03",
           "estimate": -0.06842018973328,
           "standard_error": 0.02457330283685,
           "interval": [
            -0.1165829782747,
            -0.02025740119186
           ],
           "p_value": 0.005363839395966,
           "unit": "log points",
           "interpretation": "Similar point estimate (-6.6%) with a much smaller clustered SE (0.025 vs 0.068), so it is significant. The point estimate is robust to the estimator. Whether the effect is significant depends on the estimator and SE: the imputation SE is a cluster-robust analytic SE with 22 clusters, and it uses long pre-periods under the assumption of whole-window parallel trends. The target is the same and the weights are equal by treated country-year."
          },
          {
           "name": "TWFE with country-specific linear trends",
           "threat": "T2",
           "source_call": "step6_05",
           "estimate": -0.003261502116528,
           "standard_error": 0.02037595511528,
           "interval": [
            -0.04563562047381,
            0.03911261624076
           ],
           "p_value": 0.8743585692734,
           "unit": "log points",
           "interpretation": "With unit linear trends the estimate collapses to zero. Two readings are possible. (a) The negative CS estimate partly reflects adopters already on steeper downward paths. (b) The country trends, fitted over the whole window including post-years, absorb an effect that grows over time; the step-5 event study shows an effect growing from -0.024 to about -0.10 by year 5, which a linear trend can soak up. TWFE also uses already-treated countries as controls. The flat CS leads argue against (a) but do not rule it out. This is the check that matters most for interpretation: the evidence for a negative effect is not robust to allowing trends."
          },
          {
           "name": "TWFE without trends (benchmark for the trend check)",
           "threat": "T2",
           "source_call": "step6_11",
           "estimate": -0.04469416574585,
           "standard_error": 0.03139734470541,
           "interval": [
            -0.1099885184829,
            0.02060018699121
           ],
           "p_value": 0.1692793629247,
           "unit": "log points",
           "interpretation": "Static TWFE gives -0.045. Adding trends therefore moves the estimate from -0.045 to -0.003 within the same estimator. That isolates the effect of the trends from the switch of estimator. The static TWFE weights differ from the CS target (forbidden comparisons), so it is only a benchmark."
          },
          {
           "name": "Window 2000-2019 (excluding COVID years; AT, DE, JP become not-yet-treated controls)",
           "threat": "T5",
           "source_call": "step6_08",
           "estimate": -0.0779738088927,
           "standard_error": 0.07002598321208,
           "interval": [
            -0.2152222139704,
            0.05927459618499
           ],
           "p_value": 0.2654945048248,
           "unit": "log points",
           "interpretation": "About the same (-7.5%). COVID-era years do not drive the aggregate. The target changes slightly: 10 adopters, post-years through 2019, and the 2019 cohort contributes only year 0."
          },
          {
           "name": "Short horizon: event years 0-2, equal weights",
           "threat": "T5",
           "source_call": "step6_10",
           "estimate": -0.04715324406572,
           "standard_error": 0.01731179405456,
           "interval": [
            -0.08108373692043,
            -0.01322275121102
           ],
           "p_value": 0.006454257876331,
           "unit": "log points",
           "interpretation": "This is a different target: the average of the first three years, equal by event year, with all 13 adopters contributing. It is -4.6%, precisely estimated, which means the imprecision of the all_post ATT comes from the long NZ/Denmark horizons. It does not replace the step-1 target."
          },
          {
           "name": "Drop the 2016 (Ireland) and 2021 (Germany, Japan) cohorts",
           "threat": "T2",
           "source_call": "step6_09",
           "estimate": -0.08861288938164,
           "standard_error": 0.07043759773554,
           "interval": [
            -0.2266680441008,
            0.04944226533753
           ],
           "p_value": 0.2083794780519,
           "unit": "log points",
           "interpretation": "Unchanged (-8.5%). The cohorts with the largest descriptive pre-trend deviations do not drive the estimate. The target narrows to 10 adopters."
          },
          {
           "name": "Per-capita scale (tonnes per person)",
           "threat": "scale (step 1 request)",
           "source_call": "step6_06",
           "estimate": -0.5438464873598,
           "standard_error": 0.539337090818,
           "interval": [
            -1.60092776089,
            0.51323478617
           ],
           "p_value": 0.313281189272,
           "unit": "t CO2 per capita",
           "interpretation": "-0.54 t per person against a pre-adoption treated mean of 8.617 t is -6.3%, comparable to the -8.1% on the log scale and equally insignificant. This is a different scale for the same target. Levels give more weight to high emitters such as Canada."
          },
          {
           "name": "Comparison pool including emerging never-adopters (only closers and India excluded; 35 units)",
           "threat": "T2 / comparison pool (step 1 request)",
           "source_call": "step6_12",
           "estimate": -0.1542787208676,
           "standard_error": 0.08787300615218,
           "interval": [
            -0.3265066481391,
            0.01793920640398
           ],
           "p_value": 0.07913948357815,
           "unit": "log points",
           "interpretation": "About twice as large (-14.3%). This matches step 2's pass-1 finding that emerging economies drift upward relative to adopters, which biases the contrast toward a larger reduction. It confirms that the developed restriction matters, and it does not support the larger number."
          }
         ]
        },
        "reason": "I ran the two date placebos first, as required, then one check per threat from step 2 that is testable with the tool. T2: placebo shifts of 3 and 5, linear trends, the imputation estimator, and dropping the Ireland and Germany/Japan cohorts. T3: GDP doubly robust. T5: a window ending 2019 and the event-years 0-2 target. T8: never_treated. Step 1 also asked for the per_capita scale and the emerging-pool check. Shifts of 3 and 5 are both larger than any named year (the target is all_post). They test different pre-windows, and the 5-year shift covers the Ireland and Germany/Japan deviation years. All log-scale estimates share the main target and scale except where I note a narrowed sample or a different horizon. The per_capita check is converted to percent of the pre-mean to make it comparable. Overall: the point estimate is stable between -0.05 and -0.09 across comparison rules, estimators without unit trends, sample trims and windows. It goes to zero with unit-specific linear trends, and it doubles with emerging-economy controls. Significance appears only with imputation SEs or for the short-horizon target."
       },
       {
        "field": "sensitivity_to_parallel_trends",
        "value": "No formal bound (for example Rambachan-Roth relative-magnitude or smoothness bounds) is available in the tool, so the robustness checks above are not a bound on departures from parallel trends. Informal reading only: the step-5 leads are within ±0.03 per year and the placebos (step6_01, step6_07) are about 0.005. But the main estimate (-0.084, SE 0.068) is already insignificant under exact parallel trends, so any departure would only widen the identified set to include zero. The linear-trend specification (step6_05: -0.003) shows that a differential linear drift between adopters and controls, of a size the pre-period cannot exclude given single-country cohorts, would remove the point estimate entirely.",
        "reason": "The tool offers no honest-DiD bound. I state what the checks imply, and I keep them separate from a bound."
       }
      ],
      "evidence": [
       {
        "source": "step6_01",
        "result": "Placebo shift 3: -0.0061 (SE 0.0141), 95% CI [-0.0337, 0.0216], p=0.67, policy_years_in_fit=false, 13 units"
       },
       {
        "source": "step6_07",
        "result": "Placebo shift 5: 0.0050 (SE 0.0195), p=0.80, New Zealand left out, 12 treated"
       },
       {
        "source": "step6_02",
        "result": "never_treated: -0.0804 (0.0626), p=0.20"
       },
       {
        "source": "step6_03",
        "result": "imputation: -0.0684 (0.0246), CI [-0.117, -0.020], p=0.005"
       },
       {
        "source": "step6_04",
        "result": "CS DR log GDP pc: -0.0507 (0.0723), p=0.48"
       },
       {
        "source": "step6_05",
        "result": "TWFE + linear unit trends: -0.0033 (0.0204), p=0.87"
       },
       {
        "source": "step6_11",
        "result": "TWFE no trends: -0.0447 (0.0314), p=0.17"
       },
       {
        "source": "step6_08",
        "result": "2000-2019 window: -0.0780 (0.0700), 10 treated"
       },
       {
        "source": "step6_10",
        "result": "event years 0-2: -0.0472 (0.0173), p=0.006"
       },
       {
        "source": "step6_09",
        "result": "without IE, DE, JP: -0.0886 (0.0704)"
       },
       {
        "source": "step6_06",
        "result": "per_capita: -0.544 t (0.539), -6.3% of pre-mean 8.617 t, p=0.31"
       },
       {
        "source": "step6_12",
        "result": "emerging pool included: -0.1543 (0.0879), p=0.079"
       },
       {
        "source": "step5_01 (comparison)",
        "result": "main: -0.0842 (0.0678), p=0.214"
       }
      ],
      "open": [
       "{\"falsification\": \"uncovered_outcome\", \"reason\": \"No uncovered outcome exists in the tool. A climate ministry's portfolio spans all four sectors (buildings, electricity and heat, industry, transport), which together form the outcome, so no outcome_sector is outside the policy. Non-CO2 gases or non-climate outcomes cannot be selected. Even a single sector would fail as a falsification: substitution between fuels and sectors (electrification of heat and transport), energy prices, effects on economic activity, and the policies bundled with ministry creation (carbon pricing, coal exits, renewable support; T4) all plausibly reach every sector. Such a test would be weak, because movement would not refute the design and no movement would not support it.\"}",
       "T1 (survival selection): not testable, because the tools refuse post-closure years. No check was run.",
       "T4 (policy bundling): not separable with these data. No check is possible.",
       "T6 (ETS/electricity spillovers): EU vs non-EU is left to step 7, and dropping the EU controls leaves 2 never-adopters, so it was not run.",
       "T7 (anticipation): a forward shift of adoption dates is not supported. Only the step-5 lead at -1 (+0.026) is available.",
       "T9 (few clusters): small-sample inference (wild cluster, randomization) is not available for CS.",
       "No formal sensitivity bound for departures from parallel trends (Rambachan-Roth) is available in the tool.",
       "It cannot be established whether the TWFE linear-trend null reflects pre-existing differential trends or trends absorbing a growing effect."
      ]
     },
     "7": {
      "decisions": [
       {
        "field": "heterogeneity",
        "value": {
         "json": [
          {
           "id": "step5_01/estimate/main",
           "source_call": "step5_01",
           "table": "estimate",
           "file": "step5_01_estimate.csv",
           "statistic": "policy effect estimate",
           "estimate": -0.08424293849625786,
           "unit": "log points",
           "standard_error": 0.06782806853896231,
           "p_value": 0.2142339653527,
           "interval": [
            -0.2171835099735,
            0.04869763298102
           ]
          },
          {
           "id": "step5_01/by_cohort/2005",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": 0.04127624044906065,
           "unit": "log points",
           "cohort": 2005,
           "standard_error": 0.02369560437326265,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2007",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.32326403873682164,
           "unit": "log points",
           "cohort": 2007,
           "standard_error": 0.022786458532035925,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2014",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.05946654230731494,
           "unit": "log points",
           "cohort": 2014,
           "standard_error": 0.026433946791211048,
           "units": 2.0
          },
          {
           "id": "step5_01/by_cohort/2015",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.037924431957468197,
           "unit": "log points",
           "cohort": 2015,
           "standard_error": 0.019553756337816627,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2016",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.034017343597207005,
           "unit": "log points",
           "cohort": 2016,
           "standard_error": 0.016412033586304137,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2017",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.06485807740020262,
           "unit": "log points",
           "cohort": 2017,
           "standard_error": 0.016210474535565404,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2019",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.07456317887207066,
           "unit": "log points",
           "cohort": 2019,
           "standard_error": 0.04343121065608579,
           "units": 3.0
          },
          {
           "id": "step5_01/by_cohort/2020",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.014497248961611978,
           "unit": "log points",
           "cohort": 2020,
           "standard_error": 0.015499510755978276,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2021",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.03126719540532254,
           "unit": "log points",
           "cohort": 2021,
           "standard_error": 0.01666152644277667,
           "units": 2.0
          },
          {
           "id": "step7_01/estimate/main",
           "source_call": "step7_01",
           "table": "estimate",
           "file": "step7_01_estimate.csv",
           "statistic": "policy effect estimate",
           "estimate": -0.028190178181411996,
           "unit": "log points",
           "standard_error": 0.027470608610637073,
           "p_value": 0.3048000726582,
           "interval": [
            -0.08203158169166,
            0.02565122532883
           ]
          },
          {
           "id": "step7_02/estimate/main",
           "source_call": "step7_02",
           "table": "estimate",
           "file": "step7_02_estimate.csv",
           "statistic": "policy effect estimate",
           "estimate": -0.11865948756190971,
           "unit": "log points",
           "standard_error": 0.07410088593017146,
           "p_value": 0.1093052940035,
           "interval": [
            -0.2638945552076,
            0.02657558008374
           ]
          },
          {
           "id": "step7_03/estimate/main",
           "source_call": "step7_03",
           "table": "estimate",
           "file": "step7_03_estimate.csv",
           "statistic": "policy effect estimate",
           "estimate": -0.08601826379493757,
           "unit": "log points",
           "standard_error": 0.07328464513827244,
           "p_value": 0.2404929264535,
           "interval": [
            -0.2296535288857,
            0.05761700129587
           ]
          },
          {
           "id": "step7_04/estimate/main",
           "source_call": "step7_04",
           "table": "estimate",
           "file": "step7_04_estimate.csv",
           "statistic": "policy effect estimate",
           "estimate": -0.05866134604480808,
           "unit": "log points",
           "standard_error": 0.03215984614070234,
           "p_value": 0.06814367361338,
           "interval": [
            -0.1216934862289,
            0.004370794139318
           ]
          },
          {
           "id": "step7_05/estimate/main",
           "source_call": "step7_05",
           "table": "estimate",
           "file": "step7_05_estimate.csv",
           "statistic": "policy effect estimate",
           "estimate": -0.14227933484811908,
           "unit": "log points",
           "standard_error": 0.08185799525816194,
           "p_value": 0.08218899116727,
           "interval": [
            -0.3027180574008,
            0.01815938770453
           ]
          },
          {
           "id": "step7_06/estimate/main",
           "source_call": "step7_06",
           "table": "estimate",
           "file": "step7_06_estimate.csv",
           "statistic": "policy effect estimate",
           "estimate": -0.00019133492906651248,
           "unit": "log points",
           "standard_error": 0.03327432859661074,
           "p_value": 0.9954120082663,
           "interval": [
            -0.06540782058817,
            0.06502515073004
           ]
          },
          {
           "id": "step7_05/by_cohort/2014",
           "source_call": "step7_05",
           "table": "by_cohort",
           "file": "step7_05_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.08211082596377851,
           "unit": "log points",
           "cohort": 2014,
           "standard_error": 0.024323471774183154,
           "units": 1.0
          },
          {
           "id": "step7_06/by_cohort/2014",
           "source_call": "step7_06",
           "table": "by_cohort",
           "file": "step7_06_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.04259019316226599,
           "unit": "log points",
           "cohort": 2014,
           "standard_error": 0.027214514215734693,
           "units": 1.0
          }
         ]
        },
        "reason": "The step-5 cohort rows answer the cohort question directly. They come from the same outcome (log four-sector CO2 per capita), timing (adoption_year, all_post), sample (22 developed countries) and specification (CS, not_yet_treated, no covariates) as the main estimate, so I use them first. All 9 cohorts contribute. Only 2014 (Norway, Sweden), 2019 (Finland, Poland, Portugal) and 2021 (Germany, Japan) have more than one country, so each cohort estimate is really one or two countries' histories. The SEs come from bootstrapping a single cluster per cohort, so cohort differences cannot be told apart from country shocks. Support differs a lot: NZ has 17 post-years, Denmark 15, the 2014 cohort 8 each, and Germany and Japan only year 0 (2021). Eight of the nine cohort estimates are negative, from -0.015 (Austria) to -0.075 (2019 cohort). NZ is +0.041 and Denmark -0.323 is an outlier. I then ran six subgroup or leave-one-out variants, changing only excluded_units. Each keeps the same estimator, comparison rule, outcome and all_post target, but the estimand becomes the ATT of the retained adopters. (1) Leave out Denmark (step7_01): -0.028 (SE 0.027, p=0.30), down from -0.084. Without Denmark the aggregate is about one third as large, and the SE falls from 0.068 to 0.027. Denmark supplies most of both the point estimate and the variance. (2) Leave out New Zealand (step7_02): -0.119 (SE 0.074, p=0.11). Removing NZ's positive long series makes the estimate larger and leaves Denmark with more weight. The main estimate therefore lies between -0.03 and -0.12 depending on which of the two long-horizon countries is kept. (3) Pre-2019 cohorts only (7 adopters, step7_03): -0.086 (SE 0.073). (4) 2019-2021 cohorts only (6 adopters, step7_04): -0.059 (SE 0.032, p=0.068). This covers years 0-2 only, mostly COVID-era 2019-2021, so it is a short-horizon estimand and not comparable in horizon with (3). The early-horizon profiles are similar: year 0 is -0.018 vs -0.035, and years 1-2 are -0.05 vs -0.05/-0.11. The COVID-era cohorts therefore show no different early response, which agrees with step6_08. Dropping either group removes those countries as not-yet-treated controls, so the cohort estimates move slightly (for example NZ +0.041 to +0.055 and DK -0.323 to -0.311 in step7_03). (5) EU adopters (Denmark, Sweden, Ireland, Netherlands, Finland, Poland, Portugal, Austria, Germany; step7_05): -0.142 (SE 0.082, p=0.082). (6) Non-EU adopters (New Zealand, Norway, Canada, Japan; step7_06): -0.0002 (SE 0.033, p=0.995). Within the split 2014 cohort, Sweden is -0.082 (step7_05/by_cohort/2014) and Norway -0.043 (step7_06/by_cohort/2014). Denmark drives much of the EU/non-EU gap. My recomputation of the EU group without Denmark, weighting its cohort rows by treated country-years, gives about -0.06, still below the non-EU ~0. Every EU cohort is negative, while the non-EU group includes NZ's positive estimate. This pattern fits either a real EU effect or ETS/waterbed spillovers onto the 7 EU controls (T6), which would bias EU contrasts away from zero. The data cannot tell these apart. All subgroup comparisons are descriptive: no SE for the difference between groups is available, and each group rests on 4-9 countries."
       }
      ],
      "evidence": [
       {
        "source": "step5_01 by_cohort",
        "result": "2005 NZ +0.041 (0.024); 2007 DK -0.323 (0.023); 2014 -0.059 (0.026); 2015 -0.038 (0.020); 2016 -0.034 (0.016); 2017 -0.065 (0.016); 2019 -0.075 (0.043); 2020 -0.014 (0.015); 2021 -0.031 (0.017); main -0.084 (0.068), p=0.214"
       },
       {
        "source": "step7_01 (Denmark excluded)",
        "result": "-0.0282 (SE 0.0275), 95% CI [-0.082, 0.026], p=0.305, 12 treated. Event years 0-5 range from -0.019 to -0.066, years 8-14 (NZ only) from +0.03 to +0.12"
       },
       {
        "source": "step7_02 (New Zealand excluded)",
        "result": "-0.1187 (SE 0.0741), 95% CI [-0.264, 0.027], p=0.109, 12 treated. Horizons 8-14 (DK only) from -0.37 to -0.57"
       },
       {
        "source": "step7_03 (pre-2019 cohorts only)",
        "result": "-0.0860 (SE 0.0733), 95% CI [-0.230, 0.058], p=0.240, 7 treated; lead -4 is +0.061 (0.011)"
       },
       {
        "source": "step7_04 (2019-2021 cohorts only)",
        "result": "-0.0587 (SE 0.0322), 95% CI [-0.122, 0.004], p=0.068, 6 treated; year 0 -0.035 (0.012), year 1 -0.054, year 2 -0.112 (3 units)"
       },
       {
        "source": "step7_05 (EU adopters)",
        "result": "-0.1423 (SE 0.0819), 95% CI [-0.303, 0.018], p=0.082, 9 treated"
       },
       {
        "source": "step7_06 (non-EU adopters)",
        "result": "-0.0002 (SE 0.0333), 95% CI [-0.065, 0.065], p=0.995, 4 treated"
       },
       {
        "source": "my calculation from step7_05 cohort rows weighted by treated country-years (SE 8, IE 6, NL 5, 2019 9, AT 2, DE 1 = 31)",
        "result": "EU adopters without Denmark ≈ -1.90/31 ≈ -0.061 log points (no SE)"
       },
       {
        "source": "",
        "result": ""
       }
      ],
      "open": [
       "Leave-one-out for the other 11 adopters was not run (6-call limit). Only Denmark and New Zealand, the two dominant clusters, were removed.",
       "No SE or test is available for differences between subgroups. The comparisons are descriptive.",
       "The EU/non-EU contrast cannot separate a real effect from ETS spillovers onto EU controls. Dropping EU controls leaves only 2 never-adopters.",
       "The 2019-2021 subgroup observes only years 0-2, in COVID years, so its long-run effect is unknown.",
       "The cohort estimates for singleton cohorts have bootstrap SEs from one cluster and are unreliable as measures of cohort-level uncertainty.",
       "The Denmark result of about -0.32, growing to -0.57 by year 14, may reflect its coal-to-wind transition already under way. It cannot be attributed to the ministry with these data."
      ]
     },
     "8": {
      "decisions": [
       {
        "field": "interpretation",
        "value": "Identification remains unresolved for three reasons. The sample keeps only the 13 developed adopters whose ministry survived. Creating a ministry coincides with other climate policies. EU controls may absorb ETS spillovers. With those caveats, step 5 (step5_01) estimates an average change of -0.084 log points (about -8.1%) in four-sector CO2 per capita, with a 95% interval of -0.217 to 0.049 and p=0.21. The interval includes zero, so the analysis does not establish a nonzero effect. Date placebos (step6_01, step6_07) are near zero. Leaving out Denmark (step7_01: -0.028, 95% interval -0.082 to 0.026) changes the target units and shows that Denmark supplies most of the estimate. Adding unit linear trends (step6_05: -0.003) changes the identifying assumption. Answer: these data do not show that creating a climate ministry lowered per-capita emissions. The point estimate is a fall of about 8%, but the data are also consistent with no effect.",
        "reason": "What the comparison identifies: under parallel trends from g-1, no anticipation and no spillovers, step5_01 identifies the equal-weight average over treated country-years of the effect of creating a ministry and keeping it through 2021. The units are the 13 developed adopters whose ministry was never closed, compared with developed countries that had not yet adopted. The outcome is log CO2 per person summed over buildings, electricity and heat, industry and transport (EDGAR). It is not total GHG, and it does not measure consumption-based emissions or leakage.\n\nPre-period: the leads are within ±0.03 (step5_01). The 3-year and 5-year date placebos (step6_01: -0.006 [-0.034, 0.022]; step6_07: 0.005 [-0.033, 0.043]; policy_years_in_fit=false) are null. They support parallel trends before creation but cannot test it afterwards.\n\nRobustness, by kind:\n(a) Same target and comparable precision. never_treated (step6_02: -0.080 [-0.203, 0.042]) and dropping Ireland, Germany and Japan (step6_09: -0.089) do not change the conclusion.\n(b) Same target with a different adjustment. GDP doubly robust (step6_04: -0.051 [-0.192, 0.091]) is smaller and less precise. GDP may be a mediator, so this lowers precision but does not overturn the main result.\n(c) Different identifying assumption. Unit linear trends in TWFE (step6_05: -0.003 [-0.046, 0.039]) fit the trends over the whole window, including policy years, so they can absorb an effect that grows over time. They are not a placebo failure, but they show that a differential linear drift the pre-period cannot exclude would erase the point estimate. Imputation (step6_03: -0.068 [-0.117, -0.020]) assumes parallel trends over the whole window and uses an analytic SE, so its significance does not carry over to the main design.\n(d) Different target. Event years 0-2 (step6_10: -0.047 [-0.081, -0.013]) answer a short-horizon question and are reported beside the main result. The emerging-economy pool (step6_12: -0.154) uses a pool step 2 found to be drifting, which would push the estimate toward a larger reduction.\n\nHeterogeneity: the result rests on Denmark (cohort -0.323, step5_01/by_cohort/2007; without Denmark -0.028, step7_01; without NZ -0.119, step7_02). EU adopters show -0.142 [-0.303, 0.018] (step7_05) and non-EU adopters -0.0002 [-0.065, 0.065] (step7_06). These subgroups change the target, and the gap fits either a real effect or ETS waterbed spillovers: EU abatement frees allowances that raise emissions in the 7 EU controls, which pushes the contrast away from zero. The 2019-2021 cohorts behave like earlier cohorts at matching horizons (step7_03, step7_04, step6_08), so COVID does not appear to drive the result.\n\nConcurrent changes the design cannot separate: carbon pricing, coal exits and renewable support adopted by the same governments (T4), Denmark's earlier wind and coal transition, and EU ETS phases.\n\nOpen: survival selection (dropping the closers may overstate the effect), spillovers, few clusters (22) with singleton cohorts, and anticipation through partial-year coding.\n\nNo causal bound was computed. The spread of alternative estimates (-0.003 to -0.15) is not a bound.\n\nDesigns that would help: Rambachan-Roth sensitivity bounds; a country-level synthetic control for Denmark (this changes the target to one country); an estimator for non-absorbing treatment, such as de Chaisemartin-D'Haultfoeuille, to include the closers (this changes the target to all adopters); and data on the timing of bundled policies."
       },
       {
        "field": "identification_after_checks",
        "value": "unresolved",
        "reason": "This is the same as step 2. The placebos (step6_01, step6_07) and the never_treated check (step6_02) support pre-creation parallel trends. However, survival selection (T1), policy bundling (T4) and ETS spillovers (T6) remain untested. The linear-trend specification (step6_05) shows the estimate is sensitive to differential drift. The estimate also hinges on one country (step7_01)."
       },
       {
        "field": "published_estimates_cited",
        "value": "none",
        "reason": "No published quantity is used. The panel comes from the Stechemesser et al. (2024) replication package, but no estimates from that paper are cited."
       }
      ],
      "evidence": [
       {
        "source": "step5_01",
        "result": "-0.0842 log points (SE 0.0678), 95% CI [-0.2172, 0.0487], p=0.214, -8.1%; 22 units, 13 treated"
       },
       {
        "source": "step6_01 / step6_07",
        "result": "Placebo shifts of 3 and 5 years: -0.006 [-0.034, 0.022] and 0.005 [-0.033, 0.043]"
       },
       {
        "source": "step6_05",
        "result": "TWFE with unit linear trends: -0.003 [-0.046, 0.039]; static TWFE benchmark step6_11: -0.045"
       },
       {
        "source": "step6_04",
        "result": "CS doubly robust with log GDP per capita: -0.051 [-0.192, 0.091]"
       },
       {
        "source": "step6_10",
        "result": "Event years 0-2 (different target): -0.047 [-0.081, -0.013]"
       },
       {
        "source": "step7_01 / step7_02",
        "result": "Without Denmark: -0.028 [-0.082, 0.026]; without NZ: -0.119 [-0.264, 0.027]"
       },
       {
        "source": "step7_05 / step7_06",
        "result": "EU adopters: -0.142 [-0.303, 0.018]; non-EU adopters: -0.0002 [-0.065, 0.065]"
       }
      ],
      "open": [
       "Survival selection: the effect for the closers (Australia, Belgium, Greece, Romania, United Kingdom) and for India is not estimated, and the bias from excluding them cannot be bounded.",
       "Effects of bundled climate policies adopted alongside ministry creation cannot be separated from the ministry's effect.",
       "ETS and electricity-trade spillovers onto EU controls cannot be measured.",
       "No formal sensitivity bound for departures from parallel trends; whether the linear-trend null reflects pre-existing drift or an absorbed growing effect is not established.",
       "Few-cluster bias of the bootstrap SE (22 clusters, singleton cohorts) cannot be quantified.",
       "Anticipation beyond the lead at -1 and the partial-year coding of year 0 are not tested."
      ]
     }
    },
    "event": {
     "x_label": "Years since adoption",
     "start_label": "adoption",
     "start": 0,
     "band": false,
     "note": "Lines show the estimate plus and minus 1.96 standard errors, as far as the program printed a standard error.",
     "points": [
      {
       "x": -20,
       "y": -0.01374628707240708,
       "low": -0.04130006108683484,
       "high": 0.013807486942020678
      },
      {
       "x": -19,
       "y": 0.02215960732499627,
       "low": -0.015390682323673348,
       "high": 0.05970989697366589
      },
      {
       "x": -18,
       "y": 0.002976725712913944,
       "low": -0.031609474697789734,
       "high": 0.03756292612361762
      },
      {
       "x": -17,
       "y": 0.02444949827219959,
       "low": -0.0019400145436635485,
       "high": 0.05083901108806273
      },
      {
       "x": -16,
       "y": 0.004682536536203724,
       "low": -0.04929651683306056,
       "high": 0.058661589905468
      },
      {
       "x": -15,
       "y": 0.007367945682466263,
       "low": -0.016109497739516712,
       "high": 0.030845389104449242
      },
      {
       "x": -14,
       "y": -0.029303794072454623,
       "low": -0.08933877717816781,
       "high": 0.030731189033258558
      },
      {
       "x": -13,
       "y": 0.011100206266530424,
       "low": -0.039769360949729035,
       "high": 0.06196977348278988
      },
      {
       "x": -12,
       "y": -0.0015557834346098442,
       "low": -0.0184471031127994,
       "high": 0.015335536243579714
      },
      {
       "x": -11,
       "y": -0.007344625238386936,
       "low": -0.04246960224847833,
       "high": 0.02778035177170446
      },
      {
       "x": -10,
       "y": 0.022806622353383505,
       "low": 0.0014211093878412455,
       "high": 0.04419213531892577
      },
      {
       "x": -9,
       "y": -0.00011562657969744724,
       "low": -0.04635547648579903,
       "high": 0.04612422332640413
      },
      {
       "x": -8,
       "y": 0.006316668516869989,
       "low": -0.03018155893560362,
       "high": 0.0428148959693436
      },
      {
       "x": -7,
       "y": -0.010773476061743255,
       "low": -0.03171095878426885,
       "high": 0.01016400666078234
      },
      {
       "x": -6,
       "y": -0.009462745811244965,
       "low": -0.033496551861689865,
       "high": 0.014571060239199934
      },
      {
       "x": -5,
       "y": -0.00663684309942691,
       "low": -0.025762474642166074,
       "high": 0.012488788443312252
      },
      {
       "x": -4,
       "y": 0.019400069745155058,
       "low": -0.012524603689671118,
       "high": 0.05132474317998123
      },
      {
       "x": -3,
       "y": -0.010912276890254351,
       "low": -0.034417679203400844,
       "high": 0.012593125422892145
      },
      {
       "x": -2,
       "y": -0.007461255560944745,
       "low": -0.031489116989590685,
       "high": 0.016566605867701194
      },
      {
       "x": -1,
       "y": 0.026187296691274432,
       "low": -0.0060083341003314555,
       "high": 0.05838292748288032
      },
      {
       "x": 0,
       "y": -0.02410637105700928,
       "low": -0.04495051248210772,
       "high": -0.0032622296319108415
      },
      {
       "x": 1,
       "y": -0.04831764602466222,
       "low": -0.08267718092569387,
       "high": -0.013958111123630566
      },
      {
       "x": 2,
       "y": -0.06903571511549436,
       "low": -0.12277225964159569,
       "high": -0.015299170589393035
      },
      {
       "x": 3,
       "y": -0.05545030807985317,
       "low": -0.1047563679675627,
       "high": -0.006144248192143639
      },
      {
       "x": 4,
       "y": -0.07611573212593505,
       "low": -0.14477143721237282,
       "high": -0.0074600270394972745
      },
      {
       "x": 5,
       "y": -0.0977954948638098,
       "low": -0.20487252517109533,
       "high": 0.009281535443475736
      },
      {
       "x": 6,
       "y": -0.0811074158653375,
       "low": -0.17969598342597798,
       "high": 0.01748115169530297
      },
      {
       "x": 7,
       "y": -0.11405954160392814,
       "low": -0.2706031085035466,
       "high": 0.042484025295690286
      },
      {
       "x": 8,
       "y": -0.1531329643434976,
       "low": -0.5018651182712206,
       "high": 0.1955991895842254
      },
      {
       "x": 9,
       "y": -0.12650429573826316,
       "low": -0.5196962123472446,
       "high": 0.26668762087071834
      },
      {
       "x": 10,
       "y": -0.1896165817316074,
       "low": -0.56770535621391,
       "high": 0.18847219275069527
      },
      {
       "x": 11,
       "y": -0.1970781813351093,
       "low": -0.5485507598987402,
       "high": 0.15439439722852172
      },
      {
       "x": 12,
       "y": -0.23684043870160665,
       "low": -0.6698464707460643,
       "high": 0.19616559334285105
      },
      {
       "x": 13,
       "y": -0.27067646136144885,
       "low": -0.5114802616599505,
       "high": -0.029872661062947142
      },
      {
       "x": 14,
       "y": -0.2321933592636989,
       "low": -0.9794248174912915,
       "high": 0.5150380989638937
      },
      {
       "x": 15,
       "y": 0.06852413289773124,
       "low": -0.02754010629957425,
       "high": 0.16458837209503674
      },
      {
       "x": 16,
       "y": -0.006887131618512621,
       "low": -0.1246697034987393,
       "high": 0.11089544026171406
      }
     ]
    },
    "files": [
     {
      "name": "analysis.R",
      "href": "files/runs/climate_ministries/analysis.R",
      "what": "The analysis as R code: the design and the equation of every estimate of the run"
     },
     {
      "name": "decision_record.md",
      "href": "files/runs/climate_ministries/decision_record.md",
      "what": "The decisions of the eight agents with their reasons"
     },
     {
      "name": "submission.json",
      "href": "files/runs/climate_ministries/submission.json",
      "what": "The design and the result the system submitted"
     },
     {
      "name": "main_estimate.csv",
      "href": "files/runs/climate_ministries/main_estimate.csv",
      "what": "The main estimate and its sample"
     },
     {
      "name": "main_by_years_since_adoption.csv",
      "href": "files/runs/climate_ministries/main_by_years_since_adoption.csv",
      "what": "The estimate by years since adoption"
     },
     {
      "name": "main_by_cohort.csv",
      "href": "files/runs/climate_ministries/main_by_cohort.csv",
      "what": "The estimate by adoption cohort"
     }
    ],
    "countries": {
     "treated": [
      "Austria",
      "Canada",
      "Denmark",
      "Finland",
      "Germany",
      "Ireland",
      "Japan",
      "Netherlands",
      "New Zealand",
      "Norway",
      "Poland",
      "Portugal",
      "Sweden"
     ],
     "comparison": [
      "Bulgaria",
      "Czech Republic",
      "France",
      "Hungary",
      "Italy",
      "Slovak Republic",
      "Spain",
      "Switzerland",
      "United States"
     ]
    },
    "descriptives": {
     "outcome": "CO2 emissions of the four sectors per person",
     "years": [
      2000,
      2001,
      2002,
      2003,
      2004,
      2005,
      2006,
      2007,
      2008,
      2009,
      2010,
      2011,
      2012,
      2013,
      2014,
      2015,
      2016,
      2017,
      2018,
      2019,
      2020,
      2021
     ],
     "pre": [
      2000,
      2004
     ],
     "post": [
      2005,
      2021
     ],
     "left_out": [],
     "treated": {
      "countries": 13,
      "by_year": [
       9.067093727604082,
       9.087241731820525,
       9.091316022173515,
       9.117046267813237,
       9.10109024354183,
       9.067882389999921,
       9.081236052118916,
       9.058092258415822,
       9.026768205064158,
       8.960535081700435,
       9.005830768026167,
       8.957246778914584,
       8.926216831038262,
       8.920428100159251,
       8.882034563549137,
       8.871896141282573,
       8.876451869464242,
       8.87126015920508,
       8.851379041399783,
       8.801109599407134,
       8.693461825019924,
       8.71865087318184
      ],
      "before": 9.092757598590637,
      "after": 8.915910619879249
     },
     "comparison": {
      "countries": 9,
      "by_year": [
       8.943234726289532,
       8.952396198914903,
       8.93745239204285,
       8.967909604276521,
       8.967559916082648,
       8.97353347084478,
       8.956173819596948,
       8.954538321026806,
       8.922228970844438,
       8.82844711833178,
       8.849100492072415,
       8.8267587740385,
       8.788222023500584,
       8.743632941803012,
       8.708770994946127,
       8.728799377955971,
       8.722294766769805,
       8.740265070187567,
       8.7168376342843,
       8.682045624624505,
       8.574412021397162,
       8.650161426584404
      ],
      "before": 8.95371056752129,
      "after": 8.786248402871124
     }
    },
    "robustness": [
     {
      "name": "Date placebo: every adoption moved 3 years earlier (Callaway and Sant'Anna, not yet treated, all post-adoption years)",
      "recorded": "Date placebo: every adoption moved 3 years earlier (CS, not_yet_treated, all_post)",
      "falsification": true,
      "estimate": -0.006053723618045,
      "unit": "log points",
      "interval": [
       -0.03370028525852,
       0.02159283802243
      ],
      "range": null,
      "standard_error": 0.01410564778667,
      "p_value": 0.6677993712011,
      "note": "The placebo is close to zero and precise. It is about 7% of the main estimate (-0.084) and its interval excludes -0.034. This gives no sign of a spurious pre-adoption 'effect'. It does not change the target. It supports parallel trends in the 3 years before creation but cannot test them after creation."
     },
     {
      "name": "Date placebo: every adoption moved 5 years earlier",
      "recorded": "Date placebo: every adoption moved 5 years earlier",
      "falsification": true,
      "estimate": 0.004965849946842,
      "unit": "log points",
      "interval": [
       -0.03330603255907,
       0.04323773245276
      ],
      "range": null,
      "standard_error": 0.01952682947636,
      "p_value": 0.7992567891901,
      "note": "Zero again over a longer pre-window, which includes Ireland's 2011-2015 years and Germany/Japan's 2016-2020. The single-country pre-trend deviations flagged in step 2 do not add up to a pooled pre-effect. The interpretation is unchanged."
     },
     {
      "name": "Comparison rule never treated (Callaway and Sant'Anna)",
      "recorded": "Comparison rule never_treated (CS)",
      "falsification": false,
      "estimate": -0.08039851782391,
      "unit": "log points",
      "interval": [
       -0.2031757687071,
       0.04237873305934
      ],
      "range": null,
      "standard_error": 0.06264260560485,
      "p_value": 0.1993352170677,
      "note": "Practically identical to the main -0.0842 (log points, same target and weights). Using not-yet-treated adopters as controls does not drive the result, so anticipation by later adopters (T8) has no visible effect."
     },
     {
      "name": "Doubly robust with log GDP per capita",
      "recorded": "CS doubly robust with log GDP per capita",
      "falsification": false,
      "estimate": -0.05066892873349,
      "unit": "log points",
      "interval": [
       -0.1924367824282,
       0.09109892496126
      ],
      "range": null,
      "standard_error": 0.07233186671439,
      "p_value": 0.4836111686176,
      "note": "Smaller by about 0.034 log points (-4.9% vs -8.1%) and further from significance. Part of the raw contrast may reflect income-related decarbonisation by the richer adopters, or GDP may be a mediator of the bundled policies. The propensity scores rest on singleton cohorts. The sign is unchanged and the target is the same."
     },
     {
      "name": "Imputation estimator (not yet treated)",
      "recorded": "Imputation estimator (not_yet_treated)",
      "falsification": false,
      "estimate": -0.06842018973328,
      "unit": "log points",
      "interval": [
       -0.1165829782747,
       -0.02025740119186
      ],
      "range": null,
      "standard_error": 0.02457330283685,
      "p_value": 0.005363839395966,
      "note": "Similar point estimate (-6.6%) with a much smaller clustered SE (0.025 vs 0.068), so it is significant. The point estimate is robust to the estimator. Whether the effect is significant depends on the estimator and SE: the imputation SE is a cluster-robust analytic SE with 22 clusters, and it uses long pre-periods under the assumption of whole-window parallel trends. The target is the same and the weights are equal by treated country-year."
     },
     {
      "name": "Two-way fixed effects with country-specific linear trends",
      "recorded": "TWFE with country-specific linear trends",
      "falsification": false,
      "estimate": -0.003261502116528,
      "unit": "log points",
      "interval": [
       -0.04563562047381,
       0.03911261624076
      ],
      "range": null,
      "standard_error": 0.02037595511528,
      "p_value": 0.8743585692734,
      "note": "With unit linear trends the estimate collapses to zero. Two readings are possible. (a) The negative CS estimate partly reflects adopters already on steeper downward paths. (b) The country trends, fitted over the whole window including post-years, absorb an effect that grows over time; the step-5 event study shows an effect growing from -0.024 to about -0.10 by year 5, which a linear trend can soak up. TWFE also uses already-treated countries as controls. The flat CS leads argue against (a) but do not rule it out. This is the check that matters most for interpretation: the evidence for a negative effect is not robust to allowing trends."
     },
     {
      "name": "Two-way fixed effects without trends (benchmark for the trend check)",
      "recorded": "TWFE without trends (benchmark for the trend check)",
      "falsification": false,
      "estimate": -0.04469416574585,
      "unit": "log points",
      "interval": [
       -0.1099885184829,
       0.02060018699121
      ],
      "range": null,
      "standard_error": 0.03139734470541,
      "p_value": 0.1692793629247,
      "note": "Static TWFE gives -0.045. Adding trends therefore moves the estimate from -0.045 to -0.003 within the same estimator. That isolates the effect of the trends from the switch of estimator. The static TWFE weights differ from the CS target (forbidden comparisons), so it is only a benchmark."
     },
     {
      "name": "Window 2000-2019 (excluding COVID years; Austria, Germany, Japan become not-yet-treated controls)",
      "recorded": "Window 2000-2019 (excluding COVID years; AT, DE, JP become not-yet-treated controls)",
      "falsification": false,
      "estimate": -0.0779738088927,
      "unit": "log points",
      "interval": [
       -0.2152222139704,
       0.05927459618499
      ],
      "range": null,
      "standard_error": 0.07002598321208,
      "p_value": 0.2654945048248,
      "note": "About the same (-7.5%). COVID-era years do not drive the aggregate. The target changes slightly: 10 adopters, post-years through 2019, and the 2019 cohort contributes only year 0."
     },
     {
      "name": "Short horizon: event years 0-2, equal weights",
      "recorded": "Short horizon: event years 0-2, equal weights",
      "falsification": false,
      "estimate": -0.04715324406572,
      "unit": "log points",
      "interval": [
       -0.08108373692043,
       -0.01322275121102
      ],
      "range": null,
      "standard_error": 0.01731179405456,
      "p_value": 0.006454257876331,
      "note": "This is a different target: the average of the first three years, equal by event year, with all 13 adopters contributing. It is -4.6%, precisely estimated, which means the imprecision of the all_post ATT comes from the long NZ/Denmark horizons. It does not replace the step-1 target."
     },
     {
      "name": "Drop the 2016 (Ireland) and 2021 (Germany, Japan) cohorts",
      "recorded": "Drop the 2016 (Ireland) and 2021 (Germany, Japan) cohorts",
      "falsification": false,
      "estimate": -0.08861288938164,
      "unit": "log points",
      "interval": [
       -0.2266680441008,
       0.04944226533753
      ],
      "range": null,
      "standard_error": 0.07043759773554,
      "p_value": 0.2083794780519,
      "note": "Unchanged (-8.5%). The cohorts with the largest descriptive pre-trend deviations do not drive the estimate. The target narrows to 10 adopters."
     },
     {
      "name": "Per-capita scale (tonnes per person)",
      "recorded": "Per-capita scale (tonnes per person)",
      "falsification": false,
      "estimate": -0.5438464873598,
      "unit": "t CO2 per capita",
      "interval": [
       -1.60092776089,
       0.51323478617
      ],
      "range": null,
      "standard_error": 0.539337090818,
      "p_value": 0.313281189272,
      "note": "-0.54 t per person against a pre-adoption treated mean of 8.617 t is -6.3%, comparable to the -8.1% on the log scale and equally insignificant. This is a different scale for the same target. Levels give more weight to high emitters such as Canada."
     },
     {
      "name": "Comparison pool including emerging never-adopters (only closers and India excluded; 35 units)",
      "recorded": "Comparison pool including emerging never-adopters (only closers and India excluded; 35 units)",
      "falsification": false,
      "estimate": -0.1542787208676,
      "unit": "log points",
      "interval": [
       -0.3265066481391,
       0.01793920640398
      ],
      "range": null,
      "standard_error": 0.08787300615218,
      "p_value": 0.07913948357815,
      "note": "About twice as large (-14.3%). This matches step 2's pass-1 finding that emerging economies drift upward relative to adopters, which biases the contrast toward a larger reduction. It confirms that the developed restriction matters, and it does not support the larger number."
     }
    ]
   }
  },
  {
   "id": "kyoto_ratification",
   "name": "Kyoto ratification",
   "kind": "Benchmark case",
   "route": "roster",
   "title": "Kyoto Protocol commitments and CO2 emissions",
   "question": "Did a country's Kyoto commitment, from the year it ratified the Protocol, lower its CO2 emissions, and by how much?",
   "policy": "A binding emission target under Annex B of the Kyoto Protocol, counted from the year the country ratified the Protocol (most in 2002; the Protocol entered into force in 2005). The year of ratification of every country and whether it has a target are in data/kyoto_ratification_treatment.csv; data/kyoto_ratification_roster.csv gives the same as one year per country, the year of ratification for a country with a target and 0 for a country without one.",
   "reference": {
    "estimate": 0.0371,
    "low": -0.0227,
    "high": 0.0371,
    "source": {
     "short": "Grunewald and Martinez-Zarzoso (2016)",
     "doi": "https://doi.org/10.1017/S1355770X15000091",
     "text": "Grunewald, N. and Martinez-Zarzoso, I. (2016). Did the Kyoto Protocol fail? An evaluation of the effect of the Kyoto Protocol on CO2 emissions. Environment and Development Economics 21(1), 1-22."
    }
   },
   "runs": [
    {
     "system": "Single-call LLM",
     "estimate": null,
     "status": "No comparable estimate"
    },
    {
     "system": "Single-call LLM",
     "estimate": -0.4067
    },
    {
     "system": "Single-call LLM",
     "estimate": -0.4623
    },
    {
     "system": "Single-call LLM",
     "estimate": -0.44
    },
    {
     "system": "Single-call LLM",
     "estimate": -0.462
    },
    {
     "system": "Simple ReAct agent",
     "estimate": -0.437
    },
    {
     "system": "Simple ReAct agent",
     "estimate": -0.1069
    },
    {
     "system": "Simple ReAct agent",
     "estimate": -0.1071
    },
    {
     "system": "Simple ReAct agent",
     "estimate": -0.4368
    },
    {
     "system": "Simple ReAct agent",
     "estimate": -0.437
    },
    {
     "system": "Customized LLM",
     "estimate": -0.4368
    },
    {
     "system": "Customized LLM",
     "estimate": -0.41
    },
    {
     "system": "Customized LLM",
     "estimate": -0.4368
    },
    {
     "system": "Customized LLM",
     "estimate": -0.2473
    },
    {
     "system": "Customized LLM",
     "estimate": -0.245
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.1299
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.1364
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.1299
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.1299
    },
    {
     "system": "Multi-agent system",
     "estimate": -0.2473
    }
   ],
   "counts": [
    {
     "system": "Single-call LLM",
     "attempts": 5,
     "comparable": 4,
     "within_005": 0,
     "within_020": 0,
     "in_range": 0
    },
    {
     "system": "Simple ReAct agent",
     "attempts": 5,
     "comparable": 5,
     "within_005": 0,
     "within_020": 2,
     "in_range": 0
    },
    {
     "system": "Customized LLM",
     "attempts": 5,
     "comparable": 5,
     "within_005": 0,
     "within_020": 0,
     "in_range": 0
    },
    {
     "system": "Multi-agent system",
     "attempts": 5,
     "comparable": 5,
     "within_005": 0,
     "within_020": 4,
     "in_range": 0
    }
   ],
   "demo": {
    "run": "stage1_multiagent_kyoto_ratification_4_2026-12-05T16-18-47",
    "number": 4,
    "date": "2026-12-05",
    "stats": {
     "estimate": -0.1299106194657,
     "percent": -12.182608093304,
     "p_value": 0.02663158445688,
     "interval": [
      -0.2447660132797,
      -0.01505522565166
     ],
     "level": 95.0,
     "method": "Bootstrap over countries",
     "standard_error": 0.0586007675243
    },
    "identification": "unresolved",
    "identification_reason": "Step 2 judged identification unresolved, and the checks do not change that. The placebo step6_01 finds no pre-ratification decline, but it rests on one year with low power. The pre-period leads are sparse. Step6_04 shows that the sign depends on the trend assumption. Step6_05 places most of the effect in the crisis and ETS years. The confounding from the EU ETS and transition restructuring (step7_03, step7_04) remains.",
    "returned": false,
    "answer": "Identification is unresolved. Most controls are fast-growing emerging economies, plus the US. The 2002 cohort has one pre-year, anticipation since the 1997 signing cannot be tested, and 2008–2012 overlaps the financial crisis and the EU ETS. The main estimate (step5_01) is −0.130 log points (about −12%), bootstrap SE 0.059, 95% CI [−0.245, −0.015], p=0.027. The one-year placebo (step6_01) gives +0.032 (CI [−0.003, 0.067]): no decline before ratification, but low power. Checks with the same target change the size: −0.247 without the GDP adjustment, −0.090 doubly robust, and +0.058 with unit linear trends, which assume a different counterfactual and use policy years in the fit. The 2000–2007 window (−0.044) and the subgroups answer other questions. Neither a direction nor a size stands as the effect of the policy. The analysis does not establish that Kyoto commitments lowered emissions. The −12% holds only if trends are parallel after the GDP adjustment.",
    "design": [
     {
      "label": "Treated",
      "value": "Australia, Austria, Belgium, Bulgaria, Canada, Czech Republic, Denmark, Finland, France, Germany, Greece, Hungary, Ireland, Italy, Japan, Netherlands, New Zealand, Norway, Poland, Portugal, Romania, Russia, Slovak Republic, Spain, Sweden, Switzerland, United Kingdom"
     },
     {
      "label": "Comparison group",
      "value": "14 countries: Argentina, Brazil, Chile, China, Colombia, India, Indonesia, Mexico, Peru, Saudi Arabia, South Africa, South Korea, Turkey, United States"
     },
     {
      "label": "Comparison rule",
      "recorded": "never_treated",
      "value": "Countries that never adopt the policy"
     },
     {
      "label": "Outcome",
      "recorded": "four_sectors log",
      "value": "CO2 emissions of the four sectors, in logs"
     },
     {
      "label": "Sample",
      "recorded": "analysis_sample",
      "value": "The 41 countries of the analysis sample"
     },
     {
      "label": "Pre-policy years",
      "value": "2000"
     },
     {
      "label": "Post-policy years",
      "value": "2001–2012"
     },
     {
      "label": "Years left out",
      "value": "none"
     },
     {
      "label": "Covariates",
      "recorded": "lgdppc",
      "value": "GDP per person, in logs"
     },
     {
      "label": "Estimator",
      "recorded": "callaway_santanna",
      "value": "Callaway and Sant'Anna estimator for adoption in different years"
     },
     {
      "label": "Model",
      "recorded": "ATT(g,t) = E[change in y | G=g] minus comparison change, covariate-adjusted when selected; simple post-adoption ATT weighted by cohort size",
      "value": "For each adoption year and calendar year, the change in the outcome of the countries that adopted in that year minus the change of the comparison countries, adjusted for the covariate. The main estimate averages these effects over the years after adoption, weighted by the number of countries per adoption year."
     },
     {
      "label": "Inference",
      "recorded": {
       "json": {
        "method": "country_multiplier_bootstrap",
        "standard_error": 0.0586007675243,
        "p_value": 0.02663158445688,
        "interval": [
         -0.2447660132797,
         -0.01505522565166
        ]
       }
      },
      "value": "Multiplier bootstrap over countries."
     }
    ],
    "steps": {
     "1": {
      "decisions": [
       {
        "field": "sample",
        "value": "analysis_sample",
        "reason": "This is the authors' analysis sample of 41 countries with mean log total CO2 of at least 10. It drops micro-states such as Malta, Luxembourg, Iceland and Costa Rica, whose emissions are tiny and noisy. It still keeps 27 countries with a target and 14 without one (Argentina, Brazil, Chile, China, Colombia, India, Indonesia, Mexico, Peru, Saudi Arabia, South Africa, South Korea, Turkey, United States)."
       },
       {
        "field": "treatment_column",
        "value": "adoption_year",
        "reason": "This is the only column available. It codes the year of ratification for Annex B countries and 0 for countries without a target, so it measures the binding commitment, not just being a party to the Protocol. Non-Annex-B countries that ratified (China, India, Brazil, Mexico and others) are therefore controls: they are members without a binding obligation."
       },
       {
        "field": "policy_year",
        "value": "none",
        "reason": "The roster is dated (staggered adoption years from 2001 to 2007), so the instruction sets this to null."
       },
       {
        "field": "years",
        "value": "2000, 2012",
        "reason": "2000 is the first year in the panel. The window ends in 2012 because that is when the first commitment period (2008-2012) ends, which is what the fixed annex_b_target classification describes. Canada's withdrawal took effect on 15 Dec 2012. Japan, New Zealand and Russia took no target for the second period, and the Doha amendment only entered into force at the end of 2020. Treating the roster as absorbing up to 2021 would mislabel post-2012 country-years as bound by a commitment. Canada's withdrawal falls in the last two weeks of 2012, so I count it as treated through 2012."
       },
       {
        "field": "outcome_sector",
        "value": "four_sectors",
        "reason": "The case defines the outcome as CO2 from all four sectors."
       },
       {
        "field": "outcome_scale",
        "value": "log",
        "reason": "Log total emissions answer 'by how much' as an approximate percent change in a country's own emissions. This matches the case, since Kyoto targets were set on national totals relative to 1990, not per capita. Log per capita is a natural robustness check because it removes differences in population growth."
       },
       {
        "field": "estimand",
        "value": "ATT(g,t) = E[Y_it(g) - Y_it(0) | G_i = g], where Y_it is log(1 + total CO2 in kt) from buildings, electricity and heat, industry and transport for country i in year t; G_i is the year country i ratified the Kyoto Protocol while holding an Annex B target (from the adoption_year column of kyoto_ratification_roster.csv); and Y_it(0) is the outcome with no Kyoto commitment. The target is the overall ATT = sum over (g,t) with t >= g, t <= 2012, of w_{g,t} ATT(g,t). Each country with a target gets equal weight, and within its cohort each of its post-ratification years from 2000-2012 also gets equal weight. In words: the average gap, over the treated countries and their post-ratification years up to 2012, between log total four-sector CO2 and what it would have been without the commitment. Times 100, this is about a percent change. Countries with no target (no Annex B target, or never ratified, such as the United States) are the comparison and contribute only their untreated outcomes.",
        "reason": ""
       },
       {
        "field": "target_horizon",
        "value": {
         "json": {
          "kind": "all_post"
         }
        },
        "reason": "The full retained post-period (from ratification to 2012) covers the whole interval in which the commitment was binding. Choosing single event years would add little and would cost power, given the short window."
       },
       {
        "field": "partial_year",
        "value": "",
        "reason": "Ratification usually happened partway through the year (the EU, Japan and others in mid-2002). Following the roster, the ratification year counts as year 0 and is treated. This tends to weaken the effect in year 0."
       },
       {
        "field": "early_responses",
        "value": "",
        "reason": "The Protocol was signed in 1997, so countries may have adjusted before ratifying. With the panel starting in 2000, the 2002 cohort has only two pre-years and the 2001 cohort (Czech Republic, Romania) only one, so anticipation cannot be tested well. The binding obligation also began later: entry into force in 2005 and the commitment period in 2008. That means ratification-dated effects may build up over time rather than appear at once. Step 2 should decide on an anticipation allowance."
       }
      ],
      "evidence": [
       {
        "source": "",
        "result": ""
       }
      ],
      "open": [
       "The binding commitment was in force from 2005 and binding over 2008-2012, but treatment is dated from ratification as the case specifies. The tools cannot recode the treatment to start in 2005 or 2008.",
       "With a 2000 start there are only two pre-treatment years for most countries with a target, so parallel trends can barely be checked.",
       "Within-year timing of ratification (partial year 0) cannot be modelled with annual data."
      ]
     },
     "2": {
      "decisions": [
       {
        "field": "excluded_units",
        "value": "none",
        "reason": "No exclusions. The analysis sample already removes micro-emitters. Dropping controls would shrink an already small 14-country pool, and dropping transition economies or the EU is a substantive restriction better tested as robustness (T3, T4) than imposed in the main design."
       },
       {
        "field": "comparison_rule",
        "value": "never_treated",
        "reason": "never_treated: within 2000-2012 every target country ratified by 2007, so not-yet-treated controls are only Annex B countries before ratification. Their pre-ratification years follow the 1997 signing and may already reflect anticipation (T2). The never-treated pool contributes only untreated outcomes and is the same for every cohort. The two pretrend runs were almost identical (2002 cohort: -0.0296 vs -0.0256), so the choice matters little for the descriptive contrasts."
       },
       {
        "field": "parallel_trends",
        "value": "For every cohort g in {2001,2002,2003,2004,2007} and every year t >= g with t <= 2012: E[Y_it(0) - Y_i,g-1(0) | G_i = g] = E[Y_it(0) - Y_i,g-1(0) | G_i = 0]. Here Y_it(0) is log(1 + four-sector CO2 kt) with no Annex B commitment, and G_i = 0 marks the 14 countries without a target. Applied to this policy: without their Kyoto commitments, Annex B ratifiers such as the EU members, Japan, Canada, Norway, Switzerland, Russia and Australia would have seen their log emissions change from their last pre-ratification year by the same average amount as the US and the non-Annex-B emerging economies (China, India, Brazil, Indonesia, Mexico, Saudi Arabia, South Korea, Turkey, South Africa, Argentina, Chile, Colombia, Peru).",
        "reason": "This is the key identifying assumption. It is plausible only if, without Kyoto, rich Annex B countries' emissions would have moved like those of the emerging economies plus the US. The balance and the Australia pre-series argue against it without adjustment."
       },
       {
        "field": "anticipation",
        "value": "No anticipation: Y_it(g) = Y_it(0) for all t < g and every cohort g. In words, before the ratification year a country's emissions were not yet affected by its commitment. This is doubtful for Kyoto. Annex B targets were negotiated and signed in 1997, and EU burden-sharing (1998), the UK Climate Change Levy (2001) and the German eco-tax (1999) were set in motion before 2002. Every year of the panel (from 2000) therefore follows the signing. No anticipation allowance can be set: the 2001 cohort has one pre-year and the 2002 cohort two, so shifting the reference period earlier would leave no pre-period. Any pre-2002 response would be absorbed into the baseline and bias the ATT toward zero.",
        "reason": "The 1997 signing predates the panel, so the assumption cannot be checked here. Any violation most likely biases toward zero."
       },
       {
        "field": "spillovers",
        "value": "SUTVA / no spillovers: the untreated outcome of a country without a target does not depend on the treatment of other countries. Formally Y_jt(0; D_-j) = Y_jt(0) for every j with G_j = 0, and a treated country's outcome depends only on its own G_i. For Kyoto this is threatened in two ways. (1) Carbon leakage: the commitments could move emissions-intensive production and trade to non-Annex-B controls (China, India, South Korea, etc.), raising Y_jt(0) of the controls and making the ATT too negative. (2) The Clean Development Mechanism: Annex B countries funded abatement projects in the controls (China, India, Brazil, Mexico), lowering control emissions and biasing the ATT toward zero. Spillovers between treated countries through the EU ETS market are part of the treated bundle, not a violation for the controls.",
        "reason": "Leakage and the CDM work in opposite directions on control outcomes, so the net bias is unknown."
       },
       {
        "field": "pretrend_evidence",
        "value": "From pretrend_check (never_treated, no exclusions, 2000-2012, analysis sample), treated-minus-comparison differences in mean log emissions relative to the last pre-year were as follows. Cohort 2001 (Czech Republic, Romania): only 2000, normalised to 0, so there is no testable pre-period. Cohort 2002 (22 countries): 2000 = -0.0296, so the treated-control gap widened by about 3% from 2000 to 2001. Cohort 2003 (Switzerland): 2000 = 0.018, 2001 = 0.049. Cohort 2004 (Russia): 2000 = 0.046, 2001 = 0.056, 2002 = 0.028. Cohort 2007 (Australia): 2000 = 0.091, 2001 = 0.120, 2002 = 0.139, 2003 = 0.074, 2004 = 0.050, 2005 = 0.030, 2006 = 0. That is a steady decline of about 2-3.5 log points a year after 2002, consistent with the controls' faster emissions growth (the China/emerging-economy boom). The not_yet_treated run gave almost the same contrasts (2002 cohort: -0.0256), because all treated countries had ratified by 2007. The contrasts are unadjusted and come without standard errors. The longest pre-series, Australia's, shows a trend that diverges from the controls, and the main cohort has only one pre-difference. Flat or small differences could not establish parallel trends anyway.",
        "reason": ""
       },
       {
        "field": "balance",
        "value": "From pretrend_check, last pre-year means (treated vs never-treated comparison): cohort 2001 log outcome 11.55 vs 12.55, GDP per capita 8,431 vs 10,137. Cohort 2002: 11.74 vs 12.54, GDP pc 31,365 vs 10,084. Cohort 2003: 10.66 vs 12.56, GDP pc 74,138 vs 10,122. Cohort 2004: 14.17 vs 12.60, GDP pc 6,370 vs 10,454. Cohort 2007: 12.78 vs 12.74, GDP pc 50,948 vs 11,704. Outside the transition-economy cohorts (2001, 2004), treated countries are 3-7 times richer than the comparison mean. The comparison group is mostly fast-growing middle-income emitters plus the US. Level differences are absorbed by unit fixed effects, but differences in income and growth stage suggest different emission trajectories (an EKC-type divergence).",
        "reason": ""
       },
       {
        "field": "threats",
        "value": {
         "json": [
          {
           "id": "T1",
           "threat": "Divergent growth paths: comparison countries (China, India, Indonesia, Saudi Arabia, Turkey and others) were on fast emission growth paths in the 2000s, unlike rich Annex B economies, so control trends overstate the counterfactual growth of treated countries and make the ATT too negative.",
           "check": "Step 3: GDP per capita covariates (log_gdp_per_capita / doubly robust) and unit linear trends in TWFE. Step 6: drop China/India or restrict to the US plus upper-middle-income controls, and compare estimates. Event-study leads for Australia/Russia/Switzerland."
          },
          {
           "id": "T2",
           "threat": "Anticipation from the 1997 signing and pre-2002 national climate policies, so the baseline years are already treated.",
           "check": "Cannot be tested with a 2000 panel start. Step 6: placebo_shift tests on later cohorts, and a comparison of year-0 and later event-time effects. Record in open."
          },
          {
           "id": "T3",
           "threat": "Confounding EU policies: the EU ETS (2005), appliance labels and MEPS, and the EU energy/climate package affect 18 of the 27 treated countries and coincide with the Kyoto treatment period. Not separable from Kyoto for EU members.",
           "check": "Step 7: heterogeneity for EU vs non-EU treated countries. Step 8: interpret the effect as a Kyoto-plus-EU-policy bundle for EU members."
          },
          {
           "id": "T4",
           "threat": "Transition-economy dynamics: Czech Republic, Romania, Bulgaria, Hungary, Poland, Slovak Republic and Russia were recovering from or restructuring after 1990s collapses. Their targets were slack ('hot air'), and their trends are driven by restructuring, not Kyoto.",
           "check": "Step 6/7: estimate excluding the transition economies, or by group (the developed list in country_groupings.csv)."
          },
          {
           "id": "T5",
           "threat": "Spillovers: carbon leakage raises control emissions (biasing the ATT away from zero), while CDM projects lower control emissions (biasing it toward zero).",
           "check": "Not directly testable with the tools. Step 6: drop large CDM hosts or trade-exposed controls (China, India, Brazil) as a sensitivity check. Recorded in open."
          },
          {
           "id": "T6",
           "threat": "Common shocks with unequal exposure: the 2008-2009 financial crisis hit Annex B economies harder than China/India, lowering treated emissions near the end of the window in a way unrelated to Kyoto.",
           "check": "Step 6: covariate adjustment for GDP, end the window in 2007, and look at the event-study profile around 2008-2009."
          },
          {
           "id": "T7",
           "threat": "Few comparison units (14) and singleton cohorts (2003, 2004, 2007) make the cohort-specific contrasts noisy, and inference depends on few clusters.",
           "check": "Step 4: cluster-robust/bootstrap inference with a small-cluster caveat."
          }
         ]
        },
        "reason": ""
       },
       {
        "field": "identification_unresolved",
        "value": "yes",
        "reason": "True. The comparison pool consists of much poorer, faster-growing economies (GDP per capita about 10k vs 31k for the main cohort). The only long pre-series (Australia, 2007 cohort) declines by about 2-3.5 log points a year relative to the controls from 2002 to 2006, and the main 2002 cohort has a single pre-difference (-0.03) with no test power. Anticipation from 1997 cannot be checked, and EU policies coincide with the treatment. Whether covariates or trends in step 3 can answer T1 remains to be seen. Step 8 should revisit this."
       }
      ],
      "evidence": [
       {
        "source": "pretrend_check(excluded_units=[], comparison_rule=never_treated)",
        "result": "41 units, 27 treated in 5 cohorts (2001:2, 2002:22, 2003:1, 2004:1, 2007:1), 14 never treated, 533 rows. Pre-differences: 2002 cohort 2000=-0.0296; 2003 cohort 0.018, 0.049; 2004 cohort 0.046, 0.056, 0.028; 2007 cohort 0.091, 0.120, 0.139, 0.074, 0.050, 0.030. GDP per capita in the last pre-year: 2002 cohort 31,365 vs 10,084; 2007 cohort 50,948 vs 11,704."
       },
       {
        "source": "pretrend_check(excluded_units=[], comparison_rule=not_yet_treated)",
        "result": "2002 cohort 2000=-0.0256. 2001 cohort comparison GDP per capita 24,244 (includes later Annex B ratifiers). 2007 cohort identical to never_treated."
       }
      ],
      "open": [
       "Anticipation from the 1997 signing cannot be tested: the panel starts in 2000, and the 2001/2002 cohorts have 1-2 pre-years.",
       "The pretrend diagnostic has no standard errors or covariate adjustment, so I could not assess whether the pre-differences are significant.",
       "The direction and size of spillovers (leakage vs CDM) on control-country emissions cannot be measured with the available tools.",
       "The Kyoto effect cannot be separated from the EU ETS and other EU instruments for EU members within this design."
      ]
     },
     "3": {
      "decisions": [
       {
        "field": "estimator",
        "value": "callaway_santanna",
        "reason": "Adoption is staggered (2001-2007), and step 2 chose never_treated. With staggered timing and dynamic effects (effects are expected to build up toward entry into force in 2005 and the 2008-2012 commitment period), TWFE uses already-treated countries as controls and can give negative weights. Imputation requires not_yet_treated, which step 2 rejected because pre-ratification Annex B years may be anticipation-contaminated. Sun-Abraham and Callaway-Sant'Anna both allow never_treated. Only the group-time estimator accepts a covariate adjustment, which is needed against threat T1. It also gives clean cohort-time cells and an aggregation that matches the step 1 estimand."
       },
       {
        "field": "covariate",
        "value": "log_gdp_per_capita",
        "reason": "Threat T1 from step 2: treated countries are 3-7 times richer in GDP per capita (2002 cohort 31,365 vs 10,084), and emission trajectories differ by development stage (EKC). Requiring parallel trends only among countries with similar baseline income makes the assumption more plausible. The policy cannot affect the covariate as used: the group-time estimator conditions on its value in the base year g-1, before ratification. Degree days were not chosen. Weather is exogenous, but a baseline weather value does not plausibly predict differences in emission trends, and adding it would only use up degrees of freedom with 14 controls. The quadratic GDP term is not available for this estimator."
       },
       {
        "field": "trends",
        "value": "none",
        "reason": "Unit-specific trends are available only with two-way fixed effects, which is not chosen. Also, with 1-2 pre-years for 23 of 27 treated countries, a unit trend could not be estimated separately from the treatment effect. The covariate is the chosen way to address divergent trends. Linear trends in TWFE are left to step 6 as a sensitivity check."
       },
       {
        "field": "covariate_adjustment",
        "value": "outcome_regression",
        "reason": "Outcome regression instead of doubly robust. Three cohorts are singletons (Switzerland, Russia, Australia) and one has two countries. A propensity score fitted cohort by cohort with 1-2 treated units against 14 controls is near-separable and unstable: Switzerland at 74k GDP per capita lies outside the control range. Outcome regression only needs the 14-country control regression of outcome changes on one covariate. Its cost is linear extrapolation where overlap is poor, which is recorded in open."
       },
       {
        "field": "model",
        "value": "Callaway-Sant'Anna group-time ATT with never-treated comparisons and outcome-regression covariate adjustment. For each cohort g in {2001,2002,2003,2004,2007} and each year t from 2000 to 2012: ATT(g,t) = E[Y_it - Y_i,g-1 | G_i=g] - E[m_gt(X_i,g-1) | G_i=g]. Y is log(1 + four-sector CO2 kt). The base (omitted) period is g-1. m_gt(x) is a linear regression of Y_jt - Y_j,g-1 on baseline log GDP per capita, fitted on the 14 never-treated countries only (G_j=0), and then averaged over the treated cohort's own baseline log GDP per capita. Comparison observations: only the never-treated countries (US plus 13 non-Annex-B economies), for every year 2000-2012. Already-treated countries are never used as controls, and not-yet-treated Annex B countries are not either, so no forbidden comparisons and no negative weights arise. Unit fixed effects are differenced out by the long difference from g-1. Aggregation follows the step 1 estimand: ATT(g,t) cells with t >= g and t <= 2012 are averaged with equal weight over each cohort's post-years, and the cohort averages are combined with weights proportional to cohort size (2001:2, 2002:22, 2003:1, 2004:1, 2007:1). Each treated country therefore counts equally, and the overall ATT is dominated by the 2002 cohort (22 of 27). Pre-period cells (t < g) are placebo ATTs that serve as the event-study leads. Event-time aggregates change composition across horizons: e=0..5 includes all cohorts, Australia drops out after e=5, Russia after e=8, Switzerland after e=9, the 2002 cohort after e=10, and e=11 is the 2001 cohort (Czech Republic, Romania) alone. Long-horizon event-study coefficients are therefore not comparable with short ones and should not be read as dynamics of a fixed group.",
        "reason": ""
       }
      ],
      "evidence": [
       {
        "source": "step_2 pretrend_check(never_treated)",
        "result": "Last pre-year GDP per capita, treated vs comparison: 2001: 8,431 vs 10,137; 2002: 31,365 vs 10,084; 2003: 74,138 vs 10,122; 2004: 6,370 vs 10,454; 2007: 50,948 vs 11,704. The Australia (2007) pre-differences fall from 0.139 (2002) to 0 (2006), so the unadjusted trends diverge."
       },
       {
        "source": "step_1 inspect_data",
        "result": "Cohort sizes in the analysis sample: 2001:2, 2002:22, 2003:1, 2004:1, 2007:1; 14 never treated; window 2000-2012."
       }
      ],
      "open": [
       "Overlap in baseline GDP per capita is poor (Switzerland, Australia and Norway are far above every control except the US), so the outcome-regression adjustment relies on linear extrapolation.",
       "GDP could respond to anticipation of the commitment after the 1997 signing. If so, even the baseline (g-1) covariate is not strictly free of policy effects.",
       "Whether the tool aggregates the overall ATT as cohort-then-year averages (group aggregation) or as size-weighted (g,t) cells (simple aggregation) has to be confirmed in step 5. The two differ because cohorts have different numbers of post-years.",
       "The 2001 cohort has base year 2000 and no pre-period leads, so its cells cannot be checked for pre-trends."
      ]
     },
     "4": {
      "decisions": [
       {
        "field": "inference",
        "value": "country_multiplier_bootstrap",
        "reason": "Step 3 chose the Callaway-Sant'Anna group-time estimator, which the tool pairs with a country-level multiplier bootstrap and a normal interval. The bootstrap reweights each country's estimated influence function with independent random multipliers. It keeps all of a country's years (2000-2012) together, so any serial correlation and heteroskedasticity within a country are allowed. Countries are assumed independent of each other."
       },
       {
        "field": "clustering",
        "value": "",
        "reason": "There is one cluster per country: 41 in total, 27 with a target and 14 never-treated. Every ATT(g,t) cell and the overall aggregate are built from country-level long differences (Y_t minus Y_g-1). The outcome-regression step is fitted on the never-treated countries, and both pieces enter the influence function at the country level. So the reported SE reflects sampling variation in which countries were observed, not variation across years within a country."
       },
       {
        "field": "p_value",
        "value": "",
        "reason": "The p-value is two-sided, for H0: overall ATT = 0. Here the overall ATT is the step 1 target: the average across treated countries of their post-ratification gaps through 2012, on the log(1+kt) scale of four-sector CO2. It equals 2*(1-Phi(|ATT_hat|/SE_boot)), and the interval is ATT_hat ± 1.96*SE_boot. The p-value tests only sampling noise under the identifying assumptions. It does not test parallel trends, no anticipation or no spillovers, and it cannot separate Kyoto from the EU ETS. If the step 5 tool also reports event-study coefficients, those intervals are pointwise unless it says they are simultaneous bands."
       },
       {
        "field": "when_unreliable",
        "value": "",
        "reason": "(1) There are few clusters: 41 countries, of which only 14 are controls. The counterfactual trend and the outcome-regression coefficients rest on these 14 countries, and the US and China have large leverage. Normal intervals built from a bootstrap SE may then under-cover, so p-values near 0.05 should not be read as decisive. (2) The 2003, 2004 and 2007 cohorts each have one country (Switzerland, Russia, Australia), and the 2001 cohort has two. Each of their cells has an influence function driven by one or two units, so the cohort-level and long-horizon event-time SEs are unreliable, especially e=11, which is the 2001 cohort alone. Cohort-size weights limit how much these cells affect the overall ATT, which mostly reflects the 22-country 2002 cohort. (3) Poor overlap in baseline GDP per capita means the outcome regression extrapolates linearly. That model uncertainty is not in the SE. (4) Countries may be dependent through common shocks with unequal exposure (2008-09), EU-wide policies shared by 18 treated countries, and leakage or the CDM linking treated and control countries. Such dependence breaks the independent-countries assumption, and the true uncertainty is then larger. (5) The normal approximation needs the estimator to be roughly normal; with skewed influence from a few large emitters, that may not hold. (6) Bias from failures of identification (step 2 left identification_unresolved = true) is not part of the SE at all."
       }
      ],
      "evidence": [
       {
        "source": "step_3 decisions",
        "result": "estimator = callaway_santanna, comparison never_treated, covariate log_gdp_per_capita, outcome_regression"
       },
       {
        "source": "step_1 / step_2 pretrend_check",
        "result": "41 countries: 27 treated in cohorts 2001:2, 2002:22, 2003:1, 2004:1, 2007:1, plus 14 never-treated; window 2000-2012"
       },
       {
        "source": "codebook tool description",
        "result": "Group-time estimator: country-level multiplier bootstrap SE with a normal interval"
       }
      ],
      "open": [
       "No small-sample cluster correction (wild cluster bootstrap with few treated, randomization inference) is available in the tools. How well the normal interval covers with 14 control clusters cannot be checked.",
       "Whether the tool's bootstrap also accounts for estimating the outcome-regression coefficients is not documented. This has to be confirmed from the step 5 output.",
       "Dependence between countries through EU-wide policies, common shocks, leakage and the CDM cannot be modelled. The SE assumes independent countries."
      ]
     },
     "5": {
      "decisions": [
       {
        "field": "estimate",
        "value": -0.1299106194657,
        "reason": "This is the overall post-adoption ATT for the recorded design with no overrides: Callaway-Sant'Anna, never_treated comparisons, log_gdp_per_capita through outcome_regression, analysis sample, 2000-2012, log of four-sector CO2, target_horizon all_post. It is in log points (log of kt). The bootstrap SE is 0.0586007675243."
       },
       {
        "field": "estimate_percent",
        "value": -12.182608093304,
        "reason": "The tool reports 100*(exp(-0.1299)-1) = -12.18%. Under the identifying assumptions, emissions in countries with a target were about 12% lower after ratification, through 2012, than they would otherwise have been."
       },
       {
        "field": "p_value",
        "value": 0.02663158445688,
        "reason": "Two-sided test of ATT = 0 from the country-level multiplier bootstrap (9999 draws, clustered by country). Step 4 warned that a p-value near 0.05 is fragile with only 14 control clusters."
       },
       {
        "field": "interval",
        "value": "-0.2447660132797, -0.01505522565166",
        "reason": "95% normal interval: estimate ± 1.96 × bootstrap SE."
       },
       {
        "field": "event_study",
        "value": {
         "json": [
          {
           "id": "step5_01/estimate/main",
           "source_call": "step5_01",
           "table": "estimate",
           "file": "step5_01_estimate.csv",
           "statistic": "policy effect estimate",
           "estimate": -0.12991061946568977,
           "unit": "log points",
           "standard_error": 0.05860076752429809,
           "p_value": 0.02663158445688,
           "interval": [
            -0.2447660132797,
            -0.01505522565166
           ]
          },
          {
           "id": "step5_01/by_years_since_adoption/-6",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.0404186368538669,
           "unit": "log points",
           "years_since_adoption": -6,
           "standard_error": 0.02297705882589947,
           "cohorts": 1.0,
           "units": 1.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-5",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.05421796993396977,
           "unit": "log points",
           "years_since_adoption": -5,
           "standard_error": 0.020577619579801424,
           "cohorts": 1.0,
           "units": 1.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-4",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.045940286373533194,
           "unit": "log points",
           "years_since_adoption": -4,
           "standard_error": 0.017339572136548954,
           "cohorts": 1.0,
           "units": 1.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-3",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.007902889411153287,
           "unit": "log points",
           "years_since_adoption": -3,
           "standard_error": 0.01022849858405334,
           "cohorts": 2.0,
           "units": 2.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-2",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.004951856026289316,
           "unit": "log points",
           "years_since_adoption": -2,
           "standard_error": 0.022030019653284286,
           "cohorts": 3.0,
           "units": 3.0
          },
          {
           "id": "step5_01/by_years_since_adoption/-1",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.03216355756406318,
           "unit": "log points",
           "years_since_adoption": -1,
           "standard_error": 0.018289989758457827,
           "cohorts": 4.0,
           "units": 25.0
          },
          {
           "id": "step5_01/by_years_since_adoption/0",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.01162083636521782,
           "unit": "log points",
           "years_since_adoption": 0,
           "standard_error": 0.015580844741675584,
           "cohorts": 5.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/1",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.009487984358128856,
           "unit": "log points",
           "years_since_adoption": 1,
           "standard_error": 0.02218876259318895,
           "cohorts": 5.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/2",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.026121909533877136,
           "unit": "log points",
           "years_since_adoption": 2,
           "standard_error": 0.029368064275788433,
           "cohorts": 5.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/3",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.06203682617631564,
           "unit": "log points",
           "years_since_adoption": 3,
           "standard_error": 0.037135712109731135,
           "cohorts": 5.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/4",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.07920995506618697,
           "unit": "log points",
           "years_since_adoption": 4,
           "standard_error": 0.04581762398813342,
           "cohorts": 5.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/5",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.1154136403239566,
           "unit": "log points",
           "years_since_adoption": 5,
           "standard_error": 0.05447758746278624,
           "cohorts": 5.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/6",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.15914070951210843,
           "unit": "log points",
           "years_since_adoption": 6,
           "standard_error": 0.06770784987726039,
           "cohorts": 4.0,
           "units": 26.0
          },
          {
           "id": "step5_01/by_years_since_adoption/7",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.18994681924718734,
           "unit": "log points",
           "years_since_adoption": 7,
           "standard_error": 0.0882111135523959,
           "cohorts": 4.0,
           "units": 26.0
          },
          {
           "id": "step5_01/by_years_since_adoption/8",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.23065093268293926,
           "unit": "log points",
           "years_since_adoption": 8,
           "standard_error": 0.09403189216782634,
           "cohorts": 4.0,
           "units": 26.0
          },
          {
           "id": "step5_01/by_years_since_adoption/9",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.27840724508938186,
           "unit": "log points",
           "years_since_adoption": 9,
           "standard_error": 0.10513095986869965,
           "cohorts": 3.0,
           "units": 25.0
          },
          {
           "id": "step5_01/by_years_since_adoption/10",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.32045710024598184,
           "unit": "log points",
           "years_since_adoption": 10,
           "standard_error": 0.11468319584263727,
           "cohorts": 2.0,
           "units": 24.0
          },
          {
           "id": "step5_01/by_years_since_adoption/11",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.5072269768503914,
           "unit": "log points",
           "years_since_adoption": 11,
           "standard_error": 0.07487670451700273,
           "cohorts": 1.0,
           "units": 2.0
          },
          {
           "id": "step5_01/by_cohort/2001",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.1984527203918793,
           "unit": "log points",
           "cohort": 2001,
           "standard_error": 0.03748808176480664,
           "units": 2.0
          },
          {
           "id": "step5_01/by_cohort/2002",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.12840714967950312,
           "unit": "log points",
           "cohort": 2002,
           "standard_error": 0.06116033654466855,
           "units": 22.0
          },
          {
           "id": "step5_01/by_cohort/2003",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.024216360494969762,
           "unit": "log points",
           "cohort": 2003,
           "standard_error": 0.07936639923403108,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2004",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.18706720603039456,
           "unit": "log points",
           "cohort": 2004,
           "standard_error": 0.02996745276676345,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2007",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.006804382241269423,
           "unit": "log points",
           "cohort": 2007,
           "standard_error": 0.05357726807054305,
           "units": 1.0
          }
         ]
        },
        "reason": ""
       },
       {
        "field": "sample_match",
        "value": "",
        "reason": "The sample matches the question: 41 units and 533 rows, i.e. 27 treated countries in 5 cohorts (2001:2, 2002:22, 2003:1, 2004:1, 2007:1) and 14 never-treated controls (the US plus 13 non-Annex-B countries). All 27 treated units enter the estimate and 0 of 48 cells are missing. This is the same as steps 1-2."
       },
       {
        "field": "aggregation",
        "value": "",
        "reason": "The tool describes the overall estimate as the 'average of the cohort-by-year effects after adoption, weighted by cohort size' (simple aggregation). The step 1 estimand instead gives every country equal weight with its years averaged inside the cohort (group aggregation). Under simple aggregation, cohorts with more post-years count for more. My own calculation, a size-weighted average of the printed cohort estimates, gives about -0.127 for group aggregation against the -0.130 reported. The difference is small, but the reported number is a slightly different weighting from the one step 1 stated."
       }
      ],
      "evidence": [
       {
        "source": "step5_01 RESULT_JSON",
        "result": "estimate -0.1299106194657 log points, SE 0.0586007675243, p 0.02663158445688, 95% CI [-0.2447660132797, -0.01505522565166], estimate_percent -12.182608093304, target_horizon all_post, treated_entering 27"
       },
       {
        "source": "step5_01 by_years_since_adoption",
        "result": "The effects build up over time: e=0: 0.0116 (0.0156); e=2: -0.0261 (0.0294); e=5: -0.1154 (0.0545); e=8: -0.2307 (0.0940); e=10: -0.3205 (0.1147); e=11: -0.5072 (0.0749), from the 2001 cohort alone (2 units). The units behind each horizon change after e=5."
       },
       {
        "source": "step5_01 pre-adoption pseudo-ATTs (consecutive-year base)",
        "result": "e=-1: 0.0322 (0.0183), 25 units; e=-2: 0.0050 (0.0220), 3 units; e=-3: 0.0079 (0.0102), 2 units; e=-4: -0.0459 (0.0173), 1 unit; e=-5: 0.0542 (0.0206), 1 unit; e=-6: 0.0404 (0.0230), 1 unit. Leads -4 to -6 come only from Australia."
       },
       {
        "source": "step5_01 by_cohort",
        "result": "2001: -0.1985 (0.0375), 2 units; 2002: -0.1284 (0.0612), 22 units; 2003: -0.0242 (0.0794), Switzerland; 2004: -0.1871 (0.0300), Russia; 2007: -0.0068 (0.0536), Australia"
       }
      ],
      "open": [
       "No joint test of the pre-period leads is reported, and the tool does not say whether the event-study SEs are pointwise or simultaneous bands. They are taken as pointwise.",
       "The output does not say whether the bootstrap accounts for estimating the outcome-regression coefficients.",
       "Group aggregation (equal country weight) is not available as a separate output. The -0.127 figure is my own calculation from the cohort estimates, without an SE.",
       "The 2001 cohort has no testable pre-period, and the leads at e=-2 and earlier rest on 1-3 singleton-cohort countries. So the 2002 cohort's parallel trends rests on one pre-difference (e=-1: 0.0322, SE 0.0183)."
      ]
     },
     "6": {
      "decisions": [
       {
        "field": "robustness_checks",
        "value": {
         "json": [
          {
           "name": "date_placebo_shift1",
           "falsification": "date_placebo",
           "threat": "T2",
           "source_call": "step6_01",
           "overrides": {
            "placebo_shift": 1
           },
           "estimate": 0.03216355756406,
           "standard_error": 0.01799447105785,
           "p_value": 0.07387070757931,
           "interval": [
            -0.003104957630165,
            0.06743207275829
           ],
           "unit": "log points",
           "policy_years_in_fit": false,
           "hypothetical_dates": "2002 cohort moved to 2001 (22 units), Switzerland 2003 to 2002, Russia 2004 to 2003, Australia 2007 to 2006. Czech Republic and Romania are left out (no year before the moved date). Each cohort contributes one placebo year (2001, 2002, 2003, 2006); the last year used is 2006.",
           "reason": "Tests T2 and the pre-ratification part of T1. This is the only shift that keeps the 2002 cohort. The result is +3.3%, the opposite sign to the main effect and not significant at 5% (p=0.074). It equals the e=-1 lead in step5_01. It finds no pre-ratification decline that would mimic the effect, but it uses one year and has little power. It does not change the target and does not establish parallel trends."
          },
          {
           "name": "date_placebo_shift2",
           "falsification": "date_placebo",
           "threat": "T1",
           "source_call": "step6_10",
           "overrides": {
            "placebo_shift": 2
           },
           "estimate": -0.0009197143558222,
           "standard_error": 0.02567561300511,
           "p_value": 0.9714254539948,
           "interval": [
            -0.05124299112682,
            0.04940356241517
           ],
           "unit": "log points",
           "policy_years_in_fit": false,
           "hypothetical_dates": "Switzerland 2001 (actual 2003), Russia 2002 (actual 2004), Australia 2005 (actual 2007). Each contributes 2 placebo years. All 24 countries of the 2001 and 2002 cohorts are left out.",
           "reason": "The placebo is about 0, but it rests on 3 singleton countries and says nothing about the 2002 cohort that drives the ATT."
          },
          {
           "name": "cs_no_covariate",
           "threat": "T1",
           "source_call": "step6_02",
           "overrides": {
            "covariate": "none",
            "covariate_adjustment": null
           },
           "estimate": -0.2473338697876,
           "standard_error": 0.04481794791726,
           "p_value": 3.416440998935e-08,
           "interval": [
            -0.3351754335664,
            -0.1594923060087
           ],
           "unit": "log points",
           "reason": "Without GDP adjustment the estimate is -21.9% vs -12.2%. The income adjustment absorbs about half of the raw gap, so the result is very sensitive to how divergent growth paths are handled. The target is the same."
          },
          {
           "name": "sun_abraham_no_covariate",
           "threat": "T7",
           "source_call": "step6_03",
           "overrides": {
            "estimator": "sun_abraham",
            "covariate": "none",
            "covariate_adjustment": null
           },
           "estimate": -0.2473338697876,
           "standard_error": 0.04658066122964,
           "p_value": 1.097472171837e-07,
           "interval": [
            -0.3386302881737,
            -0.1560374514014
           ],
           "unit": "log points",
           "reason": "Sun-Abraham gives the same point estimate as step6_02, and its clustered SE (0.0466) is close to the multiplier-bootstrap SE (0.0448). Inference does not depend on the method among those available, though both rely on 14 control clusters (T7). Compare with step6_02, not with the covariate-adjusted main estimate."
          },
          {
           "name": "twfe_gdp_linear_unit_trends",
           "threat": "T1",
           "source_call": "step6_04",
           "overrides": {
            "estimator": "two_way_fixed_effects",
            "comparison_rule": "all_panel_comparisons",
            "covariate": "log_gdp_per_capita",
            "trends": "linear"
           },
           "estimate": 0.05817583053945,
           "standard_error": 0.01676109491005,
           "p_value": 0.001258228068383,
           "interval": [
            0.02430039410216,
            0.09205126697674
           ],
           "unit": "log points",
           "reason": "With unit linear trends the sign flips to +6.0%. For the 2002 cohort the trends are identified from 2 pre-years, and they absorb a gradually growing effect. Static TWFE with staggered adoption also uses already-treated comparisons, so this is not a clean ATT. Still, the result depends heavily on the counterfactual trend assumed."
          },
          {
           "name": "twfe_gdp_no_trends",
           "threat": "T1",
           "source_call": "step6_12",
           "overrides": {
            "estimator": "two_way_fixed_effects",
            "comparison_rule": "all_panel_comparisons",
            "covariate": "log_gdp_per_capita",
            "trends": "none"
           },
           "estimate": -0.1194656764053,
           "standard_error": 0.03997498817414,
           "p_value": 0.004774353205773,
           "interval": [
            -0.2002581412318,
            -0.03867321157874
           ],
           "unit": "log points",
           "reason": "This benchmark for step6_04 gives -11.3%, close to the main estimate. The sign flip in step6_04 therefore comes from the unit trends, not from switching estimator."
          },
          {
           "name": "cs_doubly_robust",
           "threat": "T1",
           "source_call": "step6_09",
           "overrides": {
            "covariate_adjustment": "doubly_robust"
           },
           "estimate": -0.08952702105932,
           "standard_error": 0.04240854368293,
           "p_value": 0.03476707224701,
           "interval": [
            -0.1726462393147,
            -0.00640780280399
           ],
           "unit": "log points",
           "reason": "Doubly robust gives -8.6%. The Switzerland cells are missing because of lack of overlap (26 of 27 treated enter). Same sign and significant, but smaller, so the outcome-regression extrapolation may overstate the effect."
          },
          {
           "name": "window_2000_2007",
           "threat": "T6",
           "source_call": "step6_05",
           "overrides": {
            "years": [
             2000,
             2007
            ]
           },
           "estimate": -0.04410597800585,
           "standard_error": 0.03224966426292,
           "p_value": 0.1714243312598,
           "interval": [
            -0.1073141584747,
            0.01910220246298
           ],
           "unit": "log points",
           "reason": "Ending before the crisis gives -4.3%, not significant. This changes the target: it drops the 2008-2012 commitment period and late event years. Most of the main effect comes from 2008-2012, when Kyoto binding and the crisis cannot be separated."
          },
          {
           "name": "window_2000_2021",
           "threat": "T6",
           "source_call": "step6_14",
           "overrides": {
            "years": [
             2000,
             2021
            ]
           },
           "estimate": -0.2417648409648,
           "standard_error": 0.08968392898699,
           "p_value": 0.007023178985487,
           "interval": [
            -0.4175421117714,
            -0.06598757015828
           ],
           "unit": "log points",
           "reason": "Extending to 2021 gives -21.5%, but this is a different question. It treats post-2012 years as committed after the first period expired and Canada withdrew, and it adds later policies. It is not a check on the target."
          },
          {
           "name": "exclude_transition_economies",
           "threat": "T4",
           "source_call": "step6_06",
           "overrides": {
            "excluded_units": [
             "Czech Republic",
             "Romania",
             "Bulgaria",
             "Hungary",
             "Poland",
             "Slovak Republic",
             "Russia"
            ]
           },
           "estimate": -0.09907832197533,
           "standard_error": 0.06959422777546,
           "p_value": 0.1545457351558,
           "interval": [
            -0.2354805019471,
            0.03732385799645
           ],
           "unit": "log points",
           "reason": "Without the 7 transition economies the estimate is -9.4% and the interval includes 0. This changes the target population to developed Annex B countries. Part of the main effect comes from restructuring economies with slack targets."
          },
          {
           "name": "exclude_china_india_brazil",
           "threat": "T5",
           "source_call": "step6_07",
           "overrides": {
            "excluded_units": [
             "China",
             "India",
             "Brazil"
            ]
           },
           "estimate": -0.1414419311164,
           "standard_error": 0.06753333259685,
           "p_value": 0.03622420550857,
           "interval": [
            -0.2738048307622,
            -0.009079031470574
           ],
           "unit": "log points",
           "reason": "Dropping the main CDM hosts and fast-growing controls (T5, T1) gives -13.2%, which is stable. This does not rule out leakage or CDM effects on the remaining controls."
          },
          {
           "name": "exclude_china",
           "threat": "T7",
           "source_call": "step6_13",
           "overrides": {
            "excluded_units": [
             "China"
            ]
           },
           "estimate": -0.1366661001687,
           "standard_error": 0.05763919074445,
           "p_value": 0.01773705107773,
           "interval": [
            -0.2496368381259,
            -0.02369536221159
           ],
           "unit": "log points",
           "reason": "Leave-one-out on a high-leverage control: -12.8%, which is stable."
          },
          {
           "name": "exclude_united_states",
           "threat": "T7",
           "source_call": "step6_11",
           "overrides": {
            "excluded_units": [
             "United States"
            ]
           },
           "estimate": -0.1738358573798,
           "standard_error": 0.0753684085459,
           "p_value": 0.02108372980446,
           "interval": [
            -0.3215552237018,
            -0.02611649105769
           ],
           "unit": "log points",
           "reason": "Leave-one-out on the only rich control: -16.0%. Without the US, the counterfactual for rich treated countries is extrapolated from middle-income controls. The size depends on a single cluster."
          },
          {
           "name": "log_per_capita",
           "threat": "T1",
           "source_call": "step6_08",
           "overrides": {
            "outcome_scale": "log_per_capita"
           },
           "estimate": -0.07895711890173,
           "standard_error": 0.04073309145184,
           "p_value": 0.05257415781645,
           "interval": [
            -0.1587925111263,
            0.0008782733228433
           ],
           "unit": "log points",
           "reason": "This is the scale check requested in step 1: -7.6% (p=0.053). The scale is comparable in log points but the target is different. About 4.6 log points of the total-emissions effect reflects slower population growth in treated countries, not policy."
          }
         ]
        },
        "reason": "Each step 2 threat is addressed. T1: step6_02, 09, 04, 12, 08, 10. T2: step6_01. T4: step6_06. T5: step6_07. T6: step6_05 and 14. T7: step6_03, 11, 13. T3 goes to step 7. The sign is negative in every check except the one with unit trends. Sizes range from -4% to -22%, and significance is lost with the 2007 window end and without transition economies, and is borderline per capita."
       },
       {
        "field": "sensitivity_to_parallel_trends",
        "value": {
         "json": {
          "status": "not_available",
          "explanation": "The tools provide no formal bound on departures from parallel trends; the checks above are alternative specifications, not bounds. Informally: the 2002 cohort has one pre-difference (e=-1: +0.032, SE 0.018), and allowing linear differential trends (step6_04) reverses the sign. A differential trend of about 1-2 log points a year over the 6-8 average post-years would remove the -0.13 estimate, and the pre-period cannot rule out a trend of that size."
         }
        },
        "reason": "No bound tool is available. The informal reasoning is kept separate from the specification checks."
       }
      ],
      "evidence": [
       {
        "source": "step6_01",
        "result": "placebo shift 1: 0.0322 (0.0180), p=0.074"
       },
       {
        "source": "step6_10",
        "result": "placebo shift 2: -0.0009 (0.0257), 3 treated"
       },
       {
        "source": "step6_02 / step6_03",
        "result": "no covariate: -0.2473"
       },
       {
        "source": "step6_04 / step6_12",
        "result": "TWFE with trends: +0.0582; without trends: -0.1195"
       },
       {
        "source": "step6_09",
        "result": "doubly robust: -0.0895"
       },
       {
        "source": "step6_05 / step6_14",
        "result": "2000-2007: -0.0441; 2000-2021: -0.2418"
       },
       {
        "source": "step6_06",
        "result": "without transition economies: -0.0991 (0.0696)"
       },
       {
        "source": "step6_07 / step6_13 / step6_11",
        "result": "-0.1414 / -0.1367 / -0.1738"
       },
       {
        "source": "step6_08",
        "result": "log per capita: -0.0790 (0.0407)"
       },
       {
        "source": "step5_01",
        "result": "main: -0.1299 (0.0586)"
       }
      ],
      "open": [
       "{\"falsification\": \"uncovered_outcome\", \"threat\": \"T3\", \"reason\": \"The Annex B target covers national total GHG across all sectors, so every outcome_sector the tool offers is covered and there is no uncovered outcome. Even a partly covered outcome would be a weak test, because each channel is plausible here: economy-wide fuel and sector substitution, energy prices through the EU ETS from 2005, economic activity and the 2008-09 crisis, and policies adopted together with Kyoto (EU MEPS and labels, national energy taxes). Movement or no movement would not be evidence either way.\"}",
       "T1: no formal parallel-trends bound (HonestDiD-type) is available.",
       "T2: anticipation from the 1997 signing cannot be tested; the placebos cover only 2001-2006.",
       "T5: spillovers (leakage vs CDM) cannot be measured; step6_07 only checks whether these controls drive the result.",
       "T3: EU ETS and EU instruments are left to step 7.",
       "T4: only the exclusion check was run. A separate transition-only estimate is left to step 7.",
       "T7: no small-cluster correction (wild bootstrap or randomization inference) is available; leave-one-out covered only China and the US.",
       "Unit trends are available only in static TWFE, so a heterogeneity-robust estimate with trend adjustment could not be run."
      ]
     },
     "7": {
      "decisions": [
       {
        "field": "heterogeneity",
        "value": {
         "json": [
          {
           "id": "step5_01/by_years_since_adoption/0",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.01162083636521782,
           "unit": "log points",
           "years_since_adoption": 0,
           "standard_error": 0.015580844741675584,
           "cohorts": 5.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/1",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.009487984358128856,
           "unit": "log points",
           "years_since_adoption": 1,
           "standard_error": 0.02218876259318895,
           "cohorts": 5.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/2",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.026121909533877136,
           "unit": "log points",
           "years_since_adoption": 2,
           "standard_error": 0.029368064275788433,
           "cohorts": 5.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/3",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.06203682617631564,
           "unit": "log points",
           "years_since_adoption": 3,
           "standard_error": 0.037135712109731135,
           "cohorts": 5.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/4",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.07920995506618697,
           "unit": "log points",
           "years_since_adoption": 4,
           "standard_error": 0.04581762398813342,
           "cohorts": 5.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/5",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.1154136403239566,
           "unit": "log points",
           "years_since_adoption": 5,
           "standard_error": 0.05447758746278624,
           "cohorts": 5.0,
           "units": 27.0
          },
          {
           "id": "step5_01/by_years_since_adoption/6",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.15914070951210843,
           "unit": "log points",
           "years_since_adoption": 6,
           "standard_error": 0.06770784987726039,
           "cohorts": 4.0,
           "units": 26.0
          },
          {
           "id": "step5_01/by_years_since_adoption/7",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.18994681924718734,
           "unit": "log points",
           "years_since_adoption": 7,
           "standard_error": 0.0882111135523959,
           "cohorts": 4.0,
           "units": 26.0
          },
          {
           "id": "step5_01/by_years_since_adoption/8",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.23065093268293926,
           "unit": "log points",
           "years_since_adoption": 8,
           "standard_error": 0.09403189216782634,
           "cohorts": 4.0,
           "units": 26.0
          },
          {
           "id": "step5_01/by_years_since_adoption/9",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.27840724508938186,
           "unit": "log points",
           "years_since_adoption": 9,
           "standard_error": 0.10513095986869965,
           "cohorts": 3.0,
           "units": 25.0
          },
          {
           "id": "step5_01/by_years_since_adoption/10",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.32045710024598184,
           "unit": "log points",
           "years_since_adoption": 10,
           "standard_error": 0.11468319584263727,
           "cohorts": 2.0,
           "units": 24.0
          },
          {
           "id": "step5_01/by_years_since_adoption/11",
           "source_call": "step5_01",
           "table": "by_years_since_adoption",
           "file": "step5_01_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.5072269768503914,
           "unit": "log points",
           "years_since_adoption": 11,
           "standard_error": 0.07487670451700273,
           "cohorts": 1.0,
           "units": 2.0
          },
          {
           "id": "step5_01/by_cohort/2001",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.1984527203918793,
           "unit": "log points",
           "cohort": 2001,
           "standard_error": 0.03748808176480664,
           "units": 2.0
          },
          {
           "id": "step5_01/by_cohort/2002",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.12840714967950312,
           "unit": "log points",
           "cohort": 2002,
           "standard_error": 0.06116033654466855,
           "units": 22.0
          },
          {
           "id": "step5_01/by_cohort/2003",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.024216360494969762,
           "unit": "log points",
           "cohort": 2003,
           "standard_error": 0.07936639923403108,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2004",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.18706720603039456,
           "unit": "log points",
           "cohort": 2004,
           "standard_error": 0.02996745276676345,
           "units": 1.0
          },
          {
           "id": "step5_01/by_cohort/2007",
           "source_call": "step5_01",
           "table": "by_cohort",
           "file": "step5_01_by_cohort.csv",
           "statistic": "cohort estimate",
           "estimate": -0.006804382241269423,
           "unit": "log points",
           "cohort": 2007,
           "standard_error": 0.05357726807054305,
           "units": 1.0
          },
          {
           "id": "step7_01/estimate/main",
           "source_call": "step7_01",
           "table": "estimate",
           "file": "step7_01_estimate.csv",
           "statistic": "policy effect estimate",
           "estimate": -0.15021923304848528,
           "unit": "log points",
           "standard_error": 0.056726606140131516,
           "p_value": 0.008093921502073,
           "interval": [
            -0.2614013380483,
            -0.03903712804864
           ]
          },
          {
           "id": "step7_02/estimate/main",
           "source_call": "step7_02",
           "table": "estimate",
           "file": "step7_02_estimate.csv",
           "statistic": "policy effect estimate",
           "estimate": -0.06456986272104347,
           "unit": "log points",
           "standard_error": 0.06749445103844998,
           "p_value": 0.3387342469483,
           "interval": [
            -0.1968565559127,
            0.06771683047062
           ]
          },
          {
           "id": "step7_03/estimate/main",
           "source_call": "step7_03",
           "table": "estimate",
           "file": "step7_03_estimate.csv",
           "statistic": "policy effect estimate",
           "estimate": -0.21560038132201886,
           "unit": "log points",
           "standard_error": 0.03780465363982652,
           "p_value": 1.177089122237e-08,
           "interval": [
            -0.2896961409041,
            -0.1415046217399
           ]
          },
          {
           "id": "step7_04/estimate/main",
           "source_call": "step7_04",
           "table": "estimate",
           "file": "step7_04_estimate.csv",
           "statistic": "policy effect estimate",
           "estimate": -0.11968211187819366,
           "unit": "log points",
           "standard_error": 0.06942115359957661,
           "p_value": 0.08470773115501,
           "interval": [
            -0.2557450726986,
            0.0163808489422
           ]
          },
          {
           "id": "step7_05/estimate/main",
           "source_call": "step7_05",
           "table": "estimate",
           "file": "step7_05_estimate.csv",
           "statistic": "policy effect estimate",
           "estimate": -0.0461952612246408,
           "unit": "log points",
           "standard_error": 0.07027880531031848,
           "p_value": 0.510978866303,
           "interval": [
            -0.1839391885094,
            0.09154866606009
           ]
          },
          {
           "id": "step7_03/by_years_since_adoption/-1",
           "source_call": "step7_03",
           "table": "by_years_since_adoption",
           "file": "step7_03_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.008685972626498478,
           "unit": "log points",
           "years_since_adoption": -1,
           "standard_error": 0.021344371271627253,
           "cohorts": 2.0,
           "units": 5.0
          },
          {
           "id": "step7_03/by_years_since_adoption/5",
           "source_call": "step7_03",
           "table": "by_years_since_adoption",
           "file": "step7_03_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.1867023649974545,
           "unit": "log points",
           "years_since_adoption": 5,
           "standard_error": 0.0445580701016687,
           "cohorts": 3.0,
           "units": 7.0
          },
          {
           "id": "step7_03/by_years_since_adoption/10",
           "source_call": "step7_03",
           "table": "by_years_since_adoption",
           "file": "step7_03_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.4843986490202842,
           "unit": "log points",
           "years_since_adoption": 10,
           "standard_error": 0.06974282676807297,
           "cohorts": 2.0,
           "units": 6.0
          },
          {
           "id": "step7_04/by_years_since_adoption/-1",
           "source_call": "step7_04",
           "table": "by_years_since_adoption",
           "file": "step7_04_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": 0.04555915965255497,
           "unit": "log points",
           "years_since_adoption": -1,
           "standard_error": 0.02164500384054643,
           "cohorts": 1.0,
           "units": 14.0
          },
          {
           "id": "step7_04/by_years_since_adoption/5",
           "source_call": "step7_04",
           "table": "by_years_since_adoption",
           "file": "step7_04_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.10631305676729855,
           "unit": "log points",
           "years_since_adoption": 5,
           "standard_error": 0.0657308254025662,
           "cohorts": 1.0,
           "units": 14.0
          },
          {
           "id": "step7_04/by_years_since_adoption/10",
           "source_call": "step7_04",
           "table": "by_years_since_adoption",
           "file": "step7_04_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.3113051104802993,
           "unit": "log points",
           "years_since_adoption": 10,
           "standard_error": 0.1306202919908775,
           "cohorts": 1.0,
           "units": 14.0
          },
          {
           "id": "step7_05/by_years_since_adoption/5",
           "source_call": "step7_05",
           "table": "by_years_since_adoption",
           "file": "step7_05_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.05347815650374447,
           "unit": "log points",
           "years_since_adoption": 5,
           "standard_error": 0.07216324076575845,
           "cohorts": 3.0,
           "units": 6.0
          },
          {
           "id": "step7_05/by_years_since_adoption/10",
           "source_call": "step7_05",
           "table": "by_years_since_adoption",
           "file": "step7_05_by_years_since_adoption.csv",
           "statistic": "event-time estimate",
           "estimate": -0.10657674126441737,
           "unit": "log points",
           "years_since_adoption": 10,
           "standard_error": 0.14374906450547398,
           "cohorts": 1.0,
           "units": 4.0
          }
         ]
        },
        "reason": "Timing: the step 5 event-time and cohort rows (step5_01) match the accepted outcome, window, sample and specification, so I use them directly. Effects are close to zero at e=0-1 (+0.012, +0.009), turn negative from e=2 and grow steadily, reaching -0.115 at e=5 and -0.320 at e=10. For the 2002 cohort, e>=6 corresponds to 2008-2012, so most of the effect falls in the commitment period, which coincides with the financial crisis (T6). This fits step6_05, where the 2000-2007 window gives -0.044. All 5 cohorts (27 countries) support horizons e=0-5. The 2007 cohort (Australia) drops out after e=5 and Russia after e=8. e=11 is the 2001 cohort alone (Czech Republic and Romania, 2 units), so it shows only those two countries, not long-run dynamics. Cohort estimates: three cohorts are singletons (Switzerland -0.024, Russia -0.187, Australia -0.007), so they describe individual countries only. Groups: the tool has no subgroup option, so I re-ran the accepted design (Callaway-Sant'Anna, never_treated, log GDP per capita by outcome regression, 2000-2012, log four-sector CO2), dropping treated countries outside each group. Every run keeps the same 14 controls. Each estimand is the ATT for that subgroup of treated countries, which is a different population from the overall target. EU treated (20 countries, step7_01): -0.150 (SE 0.057). Non-EU treated (7, step7_02): -0.065 (SE 0.067). Transition economies (7, step7_03): -0.216 (SE 0.038), and their gap grows steadily to -0.48 at e=10. EU developed / EU-15 in sample (14, all from the 2002 cohort, step7_04): -0.120 (SE 0.069, p=0.085). Non-EU developed (6, step7_05): -0.046 (SE 0.070). Developed overall (20) is in step6_06: -0.099 (SE 0.070). The ranking is transition > EU developed > non-EU developed. The EU/non-EU gap in the main split is partly driven by the 6 EU transition members. Among developed countries alone, EU members show about 7 log points more reduction than non-EU members (-0.120 vs -0.046). That fits a bundle of Kyoto plus EU instruments (ETS from 2005) (T3), but the intervals overlap heavily and I did not test the difference. In the developed subgroups, effects appear only from about e=5 onward. The pre-period leads at e=-1 are positive for EU developed (+0.046, SE 0.022) and transition (+0.009). The large and very precise transition effect is consistent with post-socialist restructuring and slack 'hot air' targets (T4), not only with a commitment response."
       }
      ],
      "evidence": [
       {
        "source": "step5_01 by_years_since_adoption",
        "result": "e=0 0.0116 (0.0156); e=2 -0.0261 (0.0294); e=5 -0.1154 (0.0545), 27 units; e=6 -0.1591, 26 units; e=8 -0.2307 (0.0940); e=10 -0.3205 (0.1147), 24 units; e=11 -0.5072 (0.0749), 2 units"
       },
       {
        "source": "step5_01 by_cohort",
        "result": "2001 -0.1985 (2 units); 2002 -0.1284 (22); 2003 -0.0242 (1); 2004 -0.1871 (1); 2007 -0.0068 (1)"
       },
       {
        "source": "step7_01",
        "result": "EU treated only (20 treated, 14 controls): -0.1502, SE 0.0567, p=0.008, CI [-0.261,-0.039]"
       },
       {
        "source": "step7_02",
        "result": "Non-EU treated only (7): -0.0646, SE 0.0675, p=0.339, CI [-0.197,0.068]"
       },
       {
        "source": "step7_03",
        "result": "Transition economies only (7: BG, CZ, HU, PL, RO, SK, RU): -0.2156, SE 0.0378, p<0.001; e=-1 +0.0087, e=5 -0.187, e=10 -0.484"
       },
       {
        "source": "step7_04",
        "result": "EU developed only (14, all in the 2002 cohort): -0.1197, SE 0.0694, p=0.085; e=-1 +0.0456 (0.0216), e=5 -0.106, e=10 -0.311"
       },
       {
        "source": "step7_05",
        "result": "Non-EU developed only (6: CA, JP, NZ, NO, CH, AU): -0.0462, SE 0.0703, p=0.511"
       },
       {
        "source": "step6_06",
        "result": "Developed treated only (transition excluded): -0.0991, SE 0.0696"
       },
       {
        "source": "",
        "result": ""
       }
      ],
      "open": [
       "No test of the difference between subgroup estimates is available. The groups share the same 14 controls, so the estimates are correlated and I could not compute a difference SE.",
       "A calendar-time aggregation (before vs after 2008) is not printed. Timing is inferred from event time, which is exact only for the 2002 cohort.",
       "The Kyoto effect cannot be separated from the EU ETS for EU members. The EU vs non-EU comparison also mixes this with income levels, energy mix and composition (singleton Switzerland and Australia).",
       "Subgroup-specific doubly robust or no-covariate variants were not run (call budget). The outcome-regression extrapolation for the rich non-EU countries (Switzerland, Norway, Australia) remains a concern.",
       "Singleton-cohort and e=11 rows describe one or two countries and do not support general statements."
      ]
     },
     "8": {
      "decisions": [
       {
        "field": "interpretation",
        "value": "Identification is unresolved. Most controls are fast-growing emerging economies, plus the US. The 2002 cohort has one pre-year, anticipation since the 1997 signing cannot be tested, and 2008–2012 overlaps the financial crisis and the EU ETS. The main estimate (step5_01) is −0.130 log points (about −12%), bootstrap SE 0.059, 95% CI [−0.245, −0.015], p=0.027. The one-year placebo (step6_01) gives +0.032 (CI [−0.003, 0.067]): no decline before ratification, but low power. Checks with the same target change the size: −0.247 without the GDP adjustment, −0.090 doubly robust, and +0.058 with unit linear trends, which assume a different counterfactual and use policy years in the fit. The 2000–2007 window (−0.044) and the subgroups answer other questions. Neither a direction nor a size stands as the effect of the policy. The analysis does not establish that Kyoto commitments lowered emissions. The −12% holds only if trends are parallel after the GDP adjustment.",
        "reason": "What the comparison identifies: if trends are parallel conditional on baseline log GDP per capita, with no anticipation and no spillovers, step5_01 gives the average gap between the actual and the no-commitment log of four-sector CO2 (log(1+kt) of total emissions) for the 27 Annex B ratifiers in their post-ratification years up to 2012. The tool weights (g,t) cells by cohort size. Step 5's group aggregation gives about −0.127 (its own calculation, no SE). Before the policy: the 2002 cohort has one lead, e=-1 +0.032 (SE 0.018, step5_01). EU developed countries have e=-1 +0.046 (SE 0.022, step7_04). Leads -4 to -6 come from Australia alone, and step 2 found that Australia's unadjusted gap fell by 2–3.5 log points a year. Robustness: step6_02 (−0.247) and step6_09 (−0.090) keep the target. Their spread shows that the result depends on how income-driven divergence is modelled. This is model uncertainty, not a bound. Step6_04 (+0.058, TWFE with unit linear trends) flips the sign. It is a static TWFE with already-treated comparisons, and its trends are fitted with policy years included, so it is not clean pre-period evidence. Still, step 6 notes that a differential trend of 1–2 log points a year would remove the estimate, and one pre-year cannot rule that out. Leave-one-out runs (step6_07 −0.141, step6_13 −0.137, step6_11 −0.174) keep the sign. Without the US, though, the counterfactual for rich treated countries rests only on middle-income controls. Checks that change the target: the 2000–2007 window (step6_05, −0.044, CI includes 0) is another period. It shows that most of the gap comes from 2008–2012, which matches the event-time build-up in step5_01 (e=0 +0.012, e=5 −0.115, e=10 −0.320). In those years the binding commitment period overlaps the 2008–09 crisis, which hit Annex B economies harder. Log per capita (step6_08, −0.079, CI [−0.159, 0.001]) is another outcome. It suggests that part of the total-emissions gap reflects slower population growth. Subgroups (step7_01–05) are other populations: transition economies −0.216 (SE 0.038), EU developed −0.120 (SE 0.069), non-EU developed −0.046 (SE 0.070). The transition gap fits post-socialist restructuring and slack 'hot air' targets. The EU developed gap cannot be separated from the EU ETS (2005) and EU appliance and transport standards. Concurrent changes the design cannot separate from Kyoto: the EU ETS and other EU instruments, the 2008–09 crisis, transition restructuring, pre-2002 national policies (the UK levy, the German eco-tax), and leakage or CDM effects on the controls. Leakage would push the estimate away from zero by raising control emissions. The CDM would push it toward zero by lowering them. Helpful alternatives: a synthetic control or comparisons with rich controls only (this changes the comparison and may change the target population); treatment dated at entry into force (2005) or at the commitment period (2008), which is another estimand; an HonestDiD-type sensitivity bound; small-cluster inference."
       },
       {
        "field": "identification_after_checks",
        "value": "unresolved",
        "reason": "Step 2 judged identification unresolved, and the checks do not change that. The placebo step6_01 finds no pre-ratification decline, but it rests on one year with low power. The pre-period leads are sparse. Step6_04 shows that the sign depends on the trend assumption. Step6_05 places most of the effect in the crisis and ETS years. The confounding from the EU ETS and transition restructuring (step7_03, step7_04) remains."
       },
       {
        "field": "published_estimates_cited",
        "value": "none",
        "reason": ""
       }
      ],
      "evidence": [
       {
        "source": "step5_01",
        "result": "ATT −0.1299 log points, SE 0.0586, p 0.0266, 95% CI [−0.2448, −0.0151], −12.2%; e=-1 +0.032 (0.018); e=5 −0.115 (0.054); e=10 −0.320 (0.115)"
       },
       {
        "source": "step6_01",
        "result": "placebo shift 1: +0.032, CI [−0.003, 0.067], policy_years_in_fit false"
       },
       {
        "source": "step6_02 / step6_09 / step6_04 / step6_12",
        "result": "no covariate −0.247; doubly robust −0.090; TWFE with unit trends +0.058; TWFE without trends −0.119"
       },
       {
        "source": "step6_05 / step6_08 / step6_06",
        "result": "2000–2007 −0.044 [−0.107, 0.019]; log per capita −0.079 [−0.159, 0.001]; excluding transition economies −0.099 [−0.235, 0.037]"
       },
       {
        "source": "step7_03 / step7_04 / step7_05",
        "result": "transition economies −0.216 (0.038); EU developed −0.120 (0.069), e=-1 +0.046 (0.022); non-EU developed −0.046 (0.070)"
       }
      ],
      "open": [
       "No formal parallel-trends sensitivity bound is available, so no causal range can be stated.",
       "Anticipation from the 1997 signing cannot be tested.",
       "The Kyoto effect cannot be separated from the EU ETS and the 2008–09 crisis in the 2008–2012 years.",
       "Leakage and CDM spillovers onto the controls cannot be measured.",
       "Small-cluster coverage with 14 controls has not been checked, and it is unknown whether the bootstrap accounts for estimating the outcome-regression coefficients.",
       "The step 1 equal-country-weight aggregate (about −0.127) has no reported SE.",
       "No test of differences between subgroups is available."
      ]
     }
    },
    "event": {
     "x_label": "Years since adoption",
     "start_label": "adoption",
     "start": 0,
     "band": false,
     "note": "Lines show the estimate plus and minus 1.96 standard errors, as far as the program printed a standard error.",
     "points": [
      {
       "x": -6,
       "y": 0.0404186368538669,
       "low": -0.004616398444896058,
       "high": 0.08545367215262986
      },
      {
       "x": -5,
       "y": 0.05421796993396977,
       "low": 0.013885835557558977,
       "high": 0.09455010431038055
      },
      {
       "x": -4,
       "y": -0.045940286373533194,
       "low": -0.07992584776116915,
       "high": -0.011954724985897246
      },
      {
       "x": -3,
       "y": 0.007902889411153287,
       "low": -0.012144967813591258,
       "high": 0.027950746635897833
      },
      {
       "x": -2,
       "y": 0.004951856026289316,
       "low": -0.03822698249414788,
       "high": 0.04813069454672651
      },
      {
       "x": -1,
       "y": 0.03216355756406318,
       "low": -0.003684822362514162,
       "high": 0.06801193749064052
      },
      {
       "x": 0,
       "y": 0.01162083636521782,
       "low": -0.018917619328466324,
       "high": 0.04215929205890197
      },
      {
       "x": 1,
       "y": 0.009487984358128856,
       "low": -0.03400199032452148,
       "high": 0.0529779590407792
      },
      {
       "x": 2,
       "y": -0.026121909533877136,
       "low": -0.08368331551442246,
       "high": 0.03143949644666819
      },
      {
       "x": 3,
       "y": -0.06203682617631564,
       "low": -0.13482282191138867,
       "high": 0.010749169558757384
      },
      {
       "x": 4,
       "y": -0.07920995506618697,
       "low": -0.16901249808292845,
       "high": 0.010592587950554525
      },
      {
       "x": 5,
       "y": -0.1154136403239566,
       "low": -0.22218971175101762,
       "high": -0.00863756889689557
      },
      {
       "x": 6,
       "y": -0.15914070951210843,
       "low": -0.29184809527153877,
       "high": -0.026433323752678067
      },
      {
       "x": 7,
       "y": -0.18994681924718734,
       "low": -0.3628406018098833,
       "high": -0.017053036684491374
      },
      {
       "x": 8,
       "y": -0.23065093268293926,
       "low": -0.4149534413318789,
       "high": -0.046348424033999636
      },
      {
       "x": 9,
       "y": -0.27840724508938186,
       "low": -0.4844639264320332,
       "high": -0.07235056374673055
      },
      {
       "x": 10,
       "y": -0.32045710024598184,
       "low": -0.5452361640975509,
       "high": -0.0956780363944128
      },
      {
       "x": 11,
       "y": -0.5072269768503914,
       "low": -0.6539853177037168,
       "high": -0.360468635997066
      }
     ]
    },
    "files": [
     {
      "name": "analysis.R",
      "href": "files/runs/kyoto_ratification/analysis.R",
      "what": "The analysis as R code: the design and the equation of every estimate of the run"
     },
     {
      "name": "decision_record.md",
      "href": "files/runs/kyoto_ratification/decision_record.md",
      "what": "The decisions of the eight agents with their reasons"
     },
     {
      "name": "submission.json",
      "href": "files/runs/kyoto_ratification/submission.json",
      "what": "The design and the result the system submitted"
     },
     {
      "name": "main_estimate.csv",
      "href": "files/runs/kyoto_ratification/main_estimate.csv",
      "what": "The main estimate and its sample"
     },
     {
      "name": "main_by_years_since_adoption.csv",
      "href": "files/runs/kyoto_ratification/main_by_years_since_adoption.csv",
      "what": "The estimate by years since adoption"
     },
     {
      "name": "main_by_cohort.csv",
      "href": "files/runs/kyoto_ratification/main_by_cohort.csv",
      "what": "The estimate by adoption cohort"
     }
    ],
    "countries": {
     "treated": [
      "Australia",
      "Austria",
      "Belgium",
      "Bulgaria",
      "Canada",
      "Czech Republic",
      "Denmark",
      "Finland",
      "France",
      "Germany",
      "Greece",
      "Hungary",
      "Ireland",
      "Italy",
      "Japan",
      "Netherlands",
      "New Zealand",
      "Norway",
      "Poland",
      "Portugal",
      "Romania",
      "Russia",
      "Slovak Republic",
      "Spain",
      "Sweden",
      "Switzerland",
      "United Kingdom"
     ],
     "comparison": [
      "Argentina",
      "Brazil",
      "Chile",
      "China",
      "Colombia",
      "India",
      "Indonesia",
      "Mexico",
      "Peru",
      "Saudi Arabia",
      "South Africa",
      "South Korea",
      "Turkey",
      "United States"
     ]
    },
    "descriptives": {
     "outcome": "CO2 emissions of the four sectors",
     "years": [
      2000,
      2001,
      2002,
      2003,
      2004,
      2005,
      2006,
      2007,
      2008,
      2009,
      2010,
      2011,
      2012
     ],
     "pre": [
      2000,
      2000
     ],
     "post": [
      2001,
      2012
     ],
     "left_out": [],
     "treated": {
      "countries": 27,
      "by_year": [
       11.792661737554043,
       11.813518993227238,
       11.811706911670523,
       11.843748472745173,
       11.83923332117169,
       11.82836627676712,
       11.837235401959033,
       11.828780109434822,
       11.807510841566003,
       11.733317289798975,
       11.763610817077959,
       11.734054116630668,
       11.708770585500249
      ],
      "before": 11.792661737554043,
      "after": 11.795821094795789
     },
     "comparison": {
      "countries": 14,
      "by_year": [
       12.553072927534014,
       12.543701217173195,
       12.558047762195313,
       12.601901479551318,
       12.665336844598855,
       12.696683516125267,
       12.737479736283008,
       12.797451373111805,
       12.831090724910423,
       12.83470194208341,
       12.900177299720566,
       12.9535107569,
       12.979802990405457
      ],
      "before": 12.553072927534014,
      "after": 12.758323803588219
     }
    },
    "robustness": [
     {
      "name": "Placebo date: every ratification moved 1 year earlier",
      "recorded": "date_placebo_shift1",
      "falsification": true,
      "estimate": 0.03216355756406,
      "unit": "log points",
      "interval": [
       -0.003104957630165,
       0.06743207275829
      ],
      "range": null,
      "standard_error": 0.01799447105785,
      "p_value": 0.07387070757931,
      "note": "Tests T2 and the pre-ratification part of T1. This is the only shift that keeps the 2002 cohort. The result is +3.3%, the opposite sign to the main effect and not significant at 5% (p=0.074). It equals the e=-1 lead in step5_01. It finds no pre-ratification decline that would mimic the effect, but it uses one year and has little power. It does not change the target and does not establish parallel trends."
     },
     {
      "name": "Placebo date: every ratification moved 2 years earlier",
      "recorded": "date_placebo_shift2",
      "falsification": true,
      "estimate": -0.0009197143558222,
      "unit": "log points",
      "interval": [
       -0.05124299112682,
       0.04940356241517
      ],
      "range": null,
      "standard_error": 0.02567561300511,
      "p_value": 0.9714254539948,
      "note": "The placebo is about 0, but it rests on 3 singleton countries and says nothing about the 2002 cohort that drives the ATT."
     },
     {
      "name": "Without the covariate",
      "recorded": "cs_no_covariate",
      "falsification": false,
      "estimate": -0.2473338697876,
      "unit": "log points",
      "interval": [
       -0.3351754335664,
       -0.1594923060087
      ],
      "range": null,
      "standard_error": 0.04481794791726,
      "p_value": 3.416440998935e-08,
      "note": "Without GDP adjustment the estimate is -21.9% vs -12.2%. The income adjustment absorbs about half of the raw gap, so the result is very sensitive to how divergent growth paths are handled. The target is the same."
     },
     {
      "name": "Sun and Abraham estimator, without the covariate",
      "recorded": "sun_abraham_no_covariate",
      "falsification": false,
      "estimate": -0.2473338697876,
      "unit": "log points",
      "interval": [
       -0.3386302881737,
       -0.1560374514014
      ],
      "range": null,
      "standard_error": 0.04658066122964,
      "p_value": 1.097472171837e-07,
      "note": "Sun-Abraham gives the same point estimate as step6_02, and its clustered SE (0.0466) is close to the multiplier-bootstrap SE (0.0448). Inference does not depend on the method among those available, though both rely on 14 control clusters (T7). Compare with step6_02, not with the covariate-adjusted main estimate."
     },
     {
      "name": "Two-way fixed effects with GDP and linear country trends",
      "recorded": "twfe_gdp_linear_unit_trends",
      "falsification": false,
      "estimate": 0.05817583053945,
      "unit": "log points",
      "interval": [
       0.02430039410216,
       0.09205126697674
      ],
      "range": null,
      "standard_error": 0.01676109491005,
      "p_value": 0.001258228068383,
      "note": "With unit linear trends the sign flips to +6.0%. For the 2002 cohort the trends are identified from 2 pre-years, and they absorb a gradually growing effect. Static TWFE with staggered adoption also uses already-treated comparisons, so this is not a clean ATT. Still, the result depends heavily on the counterfactual trend assumed."
     },
     {
      "name": "Two-way fixed effects with GDP, without trends",
      "recorded": "twfe_gdp_no_trends",
      "falsification": false,
      "estimate": -0.1194656764053,
      "unit": "log points",
      "interval": [
       -0.2002581412318,
       -0.03867321157874
      ],
      "range": null,
      "standard_error": 0.03997498817414,
      "p_value": 0.004774353205773,
      "note": "This benchmark for step6_04 gives -11.3%, close to the main estimate. The sign flip in step6_04 therefore comes from the unit trends, not from switching estimator."
     },
     {
      "name": "Doubly robust adjustment for the covariate",
      "recorded": "cs_doubly_robust",
      "falsification": false,
      "estimate": -0.08952702105932,
      "unit": "log points",
      "interval": [
       -0.1726462393147,
       -0.00640780280399
      ],
      "range": null,
      "standard_error": 0.04240854368293,
      "p_value": 0.03476707224701,
      "note": "Doubly robust gives -8.6%. The Switzerland cells are missing because of lack of overlap (26 of 27 treated enter). Same sign and significant, but smaller, so the outcome-regression extrapolation may overstate the effect."
     },
     {
      "name": "Years 2000-2007 only",
      "recorded": "window_2000_2007",
      "falsification": false,
      "estimate": -0.04410597800585,
      "unit": "log points",
      "interval": [
       -0.1073141584747,
       0.01910220246298
      ],
      "range": null,
      "standard_error": 0.03224966426292,
      "p_value": 0.1714243312598,
      "note": "Ending before the crisis gives -4.3%, not significant. This changes the target: it drops the 2008-2012 commitment period and late event years. Most of the main effect comes from 2008-2012, when Kyoto binding and the crisis cannot be separated."
     },
     {
      "name": "Years 2000-2021",
      "recorded": "window_2000_2021",
      "falsification": false,
      "estimate": -0.2417648409648,
      "unit": "log points",
      "interval": [
       -0.4175421117714,
       -0.06598757015828
      ],
      "range": null,
      "standard_error": 0.08968392898699,
      "p_value": 0.007023178985487,
      "note": "Extending to 2021 gives -21.5%, but this is a different question. It treats post-2012 years as committed after the first period expired and Canada withdrew, and it adds later policies. It is not a check on the target."
     },
     {
      "name": "Without the transition economies",
      "recorded": "exclude_transition_economies",
      "falsification": false,
      "estimate": -0.09907832197533,
      "unit": "log points",
      "interval": [
       -0.2354805019471,
       0.03732385799645
      ],
      "range": null,
      "standard_error": 0.06959422777546,
      "p_value": 0.1545457351558,
      "note": "Without the 7 transition economies the estimate is -9.4% and the interval includes 0. This changes the target population to developed Annex B countries. Part of the main effect comes from restructuring economies with slack targets."
     },
     {
      "name": "Without China, India and Brazil",
      "recorded": "exclude_china_india_brazil",
      "falsification": false,
      "estimate": -0.1414419311164,
      "unit": "log points",
      "interval": [
       -0.2738048307622,
       -0.009079031470574
      ],
      "range": null,
      "standard_error": 0.06753333259685,
      "p_value": 0.03622420550857,
      "note": "Dropping the main CDM hosts and fast-growing controls (T5, T1) gives -13.2%, which is stable. This does not rule out leakage or CDM effects on the remaining controls."
     },
     {
      "name": "Without China",
      "recorded": "exclude_china",
      "falsification": false,
      "estimate": -0.1366661001687,
      "unit": "log points",
      "interval": [
       -0.2496368381259,
       -0.02369536221159
      ],
      "range": null,
      "standard_error": 0.05763919074445,
      "p_value": 0.01773705107773,
      "note": "Leave-one-out on a high-leverage control: -12.8%, which is stable."
     },
     {
      "name": "Without the United States",
      "recorded": "exclude_united_states",
      "falsification": false,
      "estimate": -0.1738358573798,
      "unit": "log points",
      "interval": [
       -0.3215552237018,
       -0.02611649105769
      ],
      "range": null,
      "standard_error": 0.0753684085459,
      "p_value": 0.02108372980446,
      "note": "Leave-one-out on the only rich control: -16.0%. Without the US, the counterfactual for rich treated countries is extrapolated from middle-income controls. The size depends on a single cluster."
     },
     {
      "name": "Outcome per person",
      "recorded": "log_per_capita",
      "falsification": false,
      "estimate": -0.07895711890173,
      "unit": "log points",
      "interval": [
       -0.1587925111263,
       0.0008782733228433
      ],
      "range": null,
      "standard_error": 0.04073309145184,
      "p_value": 0.05257415781645,
      "note": "This is the scale check requested in step 1: -7.6% (p=0.053). The scale is comparable in log points but the target is different. About 4.6 log points of the total-emissions effect reflects slower population growth in treated countries, not policy."
     }
    ]
   }
  }
 ],
 "sample": [
  "Argentina",
  "Australia",
  "Austria",
  "Belgium",
  "Brazil",
  "Bulgaria",
  "Canada",
  "Chile",
  "China",
  "Colombia",
  "Czech Republic",
  "Denmark",
  "Finland",
  "France",
  "Germany",
  "Greece",
  "Hungary",
  "India",
  "Indonesia",
  "Ireland",
  "Italy",
  "Japan",
  "Mexico",
  "Netherlands",
  "New Zealand",
  "Norway",
  "Peru",
  "Poland",
  "Portugal",
  "Romania",
  "Russia",
  "Saudi Arabia",
  "Slovak Republic",
  "South Africa",
  "South Korea",
  "Spain",
  "Sweden",
  "Switzerland",
  "Turkey",
  "United Kingdom",
  "United States"
 ],
 "atlas_names": {
  "Czech Republic": "Czechia",
  "Slovak Republic": "Slovakia",
  "United States": "United States of America"
 },
 "figures": [],
 "report": null
};
