# What Makes a Winning MLB Team? An Interactive Analysis of the 2025 Season

**Live Interactive Dashboard:** https://jmeier56.github.io/Jason---MLB---2025---D3---dashboard/

---

## Project Overview & Research Questions

### Main Research Question
What offensive and pitching statistics were most strongly associated with team success during the 2025 MLB season?

### Supporting Questions
1. How does a team's run differential relate to its winning percentage?
2. Do teams that hit more home runs tend to score more runs?
3. How does a team's pitching ERA relate to its winning percentage?
4. Which teams performed better or worse than their statistics might suggest?

---

## Dataset & Preparation
This dashboard uses **2025 Major League Baseball regular-season team statistics** from the Sean Lahman Baseball Database (`Teams.csv`, covering 3,614 team-season records from 1871–2025). Rather than combining multiple large player-level files (`Batting.csv`, `Pitching.csv`, `Fielding.csv`), `Teams.csv` provides a single unified source covering all 30 MLB franchises (15 American League, 15 National League) across their 162-game schedules.

### Selected Attributes & Derived Metrics
| Attribute | Field / Formula | Description |
| :--- | :--- | :--- |
| **Team & League** | `name` / `teamID` / `lgID` | Franchise name, 3-letter code, and league (`AL` or `NL`) |
| **Wins** | `W` | Total regular-season wins |
| **Losses** | `L` | Total regular-season losses |
| **Winning Percentage** | `W / (W + L)` | Proportion of games won |
| **Runs Scored** | `R` | Total runs scored |
| **Runs Allowed** | `RA` | Total runs allowed |
| **Run Differential** | `R - RA` | Net margin of runs scored minus runs allowed |
| **Home Runs** | `HR` | Total team home runs |
| **ERA** | `ERA` | Team Earned Run Average |

---

## Key Statistical Findings (2025 Season)
Exploratory correlation analysis across all 30 MLB teams during the 2025 season revealed clear differences in how offensive and pitching metrics relate to winning:

* **Run Differential vs. Winning Percentage ($r = +0.927$):** Run differential shows by far the strongest linear relationship with team success, confirming that the combined balance of scoring and run prevention drives regular-season wins far more reliably than any single batting metric.
* **ERA vs. Winning Percentage ($r = -0.775$):** Team pitching ERA displays a strong negative correlation with winning percentage—clubs that prevent runs consistently win at significantly higher rates.
* **Home Runs vs. Runs Scored ($r = +0.716$):** Power hitting contributes strongly to overall run production, though teams still rely on on-base efficiency and situational hitting to convert power into runs.
* **Home Runs vs. Winning Percentage ($r = +0.393$):** Hitting home runs alone has only a weak-to-moderate direct correlation with winning games, reinforcing why a balanced run differential outperforms one-dimensional power.

*(Note: Correlation demonstrates statistical association across the 2025 season rather than direct causation, allowing users to explore both trend-following clubs and statistical outliers interactively.)*

---

## Design Process & Visualization Architecture

### Chronological Progression
* **10/29/26 – Concept & Tool Transition:** Built on prior exploratory analysis of the 2025 MLB season in Tableau, transitioning to a custom interactive web application built with **D3.js (v7)**, HTML, CSS, and JavaScript so users can actively filter and compare clubs themselves.
* **11/03/26 – Research Framing:** Defined the central question (*What Makes a Winning MLB Team?*) and four supporting analytical questions targeting run differential, power hitting, pitching prevention, and over/under-performing outliers.
* **11/05/26 – Dataset Scoping:** Narrowed the multi-decade Lahman `Teams.csv` schema down to the core 2025 team performance attributes needed for clean browser parsing.
* **11/10/26 – Design Refinement (2 Scatterplots + 1 Ranked Bar Chart):** Originally planned as three scatterplots, the third view (**Team ERA**) was redesigned as a **30-team ranked bar chart** sorted from lowest (best) to highest ERA. Introducing a bar chart adds visual encoding variety, avoids three repetitive scatterplots, and makes pitching rankings immediately readable against a league-average ERA benchmark.

### Visual Encodings & Interactive Features
1. **Run Differential vs. Winning Percentage (Scatterplot):** Maps `Run Differential` on the X-axis against `Winning Percentage` on the Y-axis, anchored by `.500` winning percentage and `0` run differential quadrant lines plus a dynamic OLS linear regression trendline ($R^2$).
2. **Home Runs vs. Runs Scored (Scatterplot):** Maps `Home Runs` on the X-axis against `Runs Scored` on the Y-axis with a fitted regression trendline to evaluate how power translates into total offense.
3. **Team ERA Ranking (Sorted Bar Chart):** Orders all 30 teams from lowest to highest ERA with direct bar value labels and a dashed league-average ERA reference line.
4. **Coordinated Interactivity:**
   * **League Filter (`ALL`, `AL`, `NL`):** Dynamically subsets all three charts and recalculates regression trendlines ($R^2$) and average ERA benchmarks automatically.
   * **Linked Team Highlighting:** Clicking any team point or bar highlights that franchise in gold (`#f59e0b`) and dims other teams across all three visualizations simultaneously.
   * **Hover Tooltips:** Displays full franchise name, league, win-loss record, winning percentage, run differential, runs scored/allowed, home runs, and team ERA.
   * **Reset Selection:** Restores the full 30-team view and clears active team selections.
