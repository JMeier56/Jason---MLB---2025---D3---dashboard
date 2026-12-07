# 2025 MLB Team Performance Dashboard (D3.js)

**Live Interactive Dashboard:** https://your-username.github.io/mlb-2025-d3-dashboard/

## Overview
An interactive data visualization dashboard built with **D3.js (v7)** analyzing 2025 Major League Baseball team performance using the Lahman Baseball Database (`Teams.csv`).

## Visualizations
1. **Run Differential vs. Winning Percentage (Scatterplot):** Compares team run differential (`R - RA`) against winning percentage (`W / (W + L)`), featuring `.500` / `0` reference lines and an OLS linear regression trendline with $R^2$.
2. **Home Runs vs. Runs Scored (Scatterplot):** Evaluates offensive power production against total runs scored across all 30 MLB clubs with a fitted regression trendline.
3. **Team ERA Ranking (Bar Chart):** Ranks all 30 teams from lowest (best) to highest Earned Run Average (`ERA`) relative to the league-average ERA benchmark.

## Interactive Features
* **League Filter:** Dynamically filters all three visualizations between All Teams (30), American League (AL), and National League (NL), recalculating trendlines and league-average benchmarks on the fly.
* **Cross-Chart Highlighting:** Clicking any team point or bar highlights that franchise in gold across all three views simultaneously.
* **Hover Tooltips:** Displays full franchise name, league, win-loss record, winning percentage, run differential, home runs, and team ERA.
* **Reset Selection:** Restores default filters and clears active team highlights.
