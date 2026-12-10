# Climate Policy Agents

The page of my project on a multi-agent system for the causal evaluation of climate policy: eight
agents and three fixed R programs estimate the effect of a climate policy on emissions.

Open the page: https://climatepolicyagent.com/

For six policies the page shows the treated countries and the comparison group on a globe, one
stored run of the multi-agent system with its main result, design and answer, descriptives (the
outcome by year for the treated countries and the comparison group), the robustness checks of the
run, and every attempt of the four systems (single-call LLM, simple ReAct agent, customized LLM,
multi-agent system).

This is a research prototype and working material of a study that is not yet published. The
records shown on the page were written by language models and by fixed R programs. They may
contain errors: check an estimate against the output files before using it.

## What is here

- `index.html`, `style.css`, `app.js`: the page.
- `data.js`: the stored runs and the attempts of the four systems, as the page reads them.
- `world.js`: the country outlines of the globe, from Natural Earth.
- `files/runs/`: the output files of the six stored runs.

The systems use the country panel of Stechemesser et al. (2024). The reference estimates are
adapted from published studies to this panel and were fixed before the runs.
