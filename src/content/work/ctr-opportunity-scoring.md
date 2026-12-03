---
title: "Which pages should an editor fix first?"
summary: "My FlyRank AI internship capstone: ranking search pages that get fewer clicks than their Google position should earn, then testing it once on a sealed, pre-registered month."
role: "Machine Learning Intern, FlyRank AI"
period: "Jul–Dec 2026"
order: 3
stack: [Python, scikit-learn, DuckDB, Pandas, Jupyter, Matplotlib]
metrics:
  - value: "0.764"
    label: "ROC AUC on the sealed month, vs 0.727 for the frozen rule"
  - value: "94%"
    label: "of the rule's at-stake clicks kept by the routed playbook"
  - value: "135 → 0"
    label: "weak picks in the top 1,000"
  - value: "4 of 4"
    label: "pre-registered hypotheses passed"
links:
  - label: "GitHub"
    href: "https://github.com/amanparganiha/flyrank-ml-internship"
  - label: "Paper"
    href: "https://amanparganiha.github.io/flyrank-ml-internship/"
  - label: "Capstone report"
    href: "https://github.com/amanparganiha/flyrank-ml-internship/blob/main/work/capstone_report.md"
---

## The decision

An SEO editor has more pages than time. Some pages show up in Google often but get fewer clicks than their position normally earns, which usually means the title or description isn't doing its job. The question: which pages should the editor open first, and what should they do with each one?

I framed it as a decision made on the 15th of each month. Features come from days 1 to 15, and the label from the rest of the month: is the page's click-through rate below the median for its position tier? The output is a probability per page, a ranked queue, and one action plus a reason code per page.

## Keeping the data honest

The data is pseudonymized Google Search Console data from FlyRank's warehouse, queried with DuckDB: March 2026 for development and June 2026 as a sealed test month. I left out anything that could leak the future, including every second-half number, snapshot fields built after the decision date, and a sample table from the same month as the test.

The leakage checks are asserted in the notebooks, not just described:

- the timeline holds: features end on day 15 and the label starts on day 16;
- no input is derived from the label;
- a planted label-derived column pushes AUC to 1.000, which proves the harness would catch a real leak;
- scrambling every second-half column changes no prediction.

## A baseline worth beating

Before any model existed, I froze a transparent rule: flag a page whose CTR is below its tier's median, and rank by missing clicks. It reads the same three inputs as the final model and is scored on the same pages, labels and metrics, so the comparison is fair.

Model choice used 5-fold grouped cross-validation over the training clients, with a selection rule written before seeing any test number: the simplest candidate within 0.01 AUC of the best. The candidates were Logistic Regression, a depth-3 tree, two Random Forests and Gradient Boosting. The winner was a Random Forest on the rule's own three inputs. Boosting added nothing over the forest, and page age and active days added nothing either.

## The sealed test

The model, thresholds, routing and hypotheses all went into a pre-registration file before June was read, and the metrics file stores that file's SHA-256 so the order can be checked.

| June 2026 (sealed) | Rule | Model | Playbook |
|---|---:|---:|---:|
| Precision@1,000 | 0.988 | 0.986 | 0.989 |
| ROC AUC | 0.727 | 0.764 | queue only |
| Weak picks in the top 1,000 | 135 | 2 | 0 |

The base rate in June was 0.608. The model ranked the whole list better (client-bootstrap AUC gain +0.037 [+0.027, +0.053]) but tied the rule at the top of the queue, which is where an editor actually starts. All four pre-registered hypotheses passed.

![June 2026, top 1,000 pages of each queue: click shortfall (rule 50,880, model 18,980, playbook 47,789) and weak picks (rule 135, model 2, playbook 0)](/work/ctr-opportunity-scoring/queues.png)

## Routing beats raw ranking

The most useful output wasn't a better ranking; it was routing. Among the pages the rule flags:

- near-zero clicks on very high impressions → verify the measurement before touching anything;
- position worse than 10 → improve ranking first, because a rewrite is the wrong lever;
- probability of at least 0.7 → rewrite the title and meta description;
- everything else → monitor.

That playbook kept 94% of the rule's at-stake clicks while removing all 135 weak picks from the top 1,000.

## What didn't work

- The model doesn't beat the rule at the top of the queue.
- Its edge shrank from +0.063 to +0.037 AUC as CTR levels rose between March and June. The rule re-baselines every month, while the model learned March's absolute CTRs. That explanation is plausible, not tested.
- On the smallest pages AUC falls to 0.61, because two-thirds of their labels are one click away from flipping.

## Guardrails

This is decision support, not a causal claim that rewrites add clicks. The recommendation comes with a no-go list: never auto-publish, skip pages edited in the last 30 days, never read the probability as a promise of clicks, and never use the queue to judge a client or a writer. Its retrain triggers include top-1,000 precision falling below the base rate plus 0.15, calibration drifting by more than 0.05, and a new client appearing.
