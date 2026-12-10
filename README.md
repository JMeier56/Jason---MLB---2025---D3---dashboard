# N328 Final Project by Jason Meier

**Live Interactive Dashboard:** https://jmeier56.github.io/Jason---MLB---2025---D3---dashboard/  
**Project Documentation Page:** https://jmeier56.github.io/Jason---MLB---2025---D3---dashboard/documentation.html

---

## Design Process:

### 10/29/26
After reviewing the assignment instructions and rubric, I decided I can build a strong final project around Major League Baseball and the 2025 season. Since I've already been working with MLB statistics in Tableau, I have a good understanding of the data and the relationships between different statistics. That gives me an advantage because I can spend more time learning D3 rather than trying to understand an entirely new dataset. One important difference will be that my final project is built using D3 and JavaScript rather than Tableau. I'll be creating an interactive website that allows someone to explore the statistics themselves. I will be keeping my project manageable while making sure it meets all the requirements for full credit.

### 11/3/26
**Project Title:** What Makes a Winning MLB Team? An Interactive Analysis of the 2025 Season

**Main Research Question:**
What offensive and pitching statistics were most strongly associated with team success during the 2025 MLB season?

**Supporting Questions**
1. How does a team's run differential relate to its winning percentage?
2. Do teams that hit more home runs tend to score more runs?
3. How does a team's pitching ERA relate to its winning percentage?
4. Which teams performed better or worse than their statistics might suggest?

### 11/5/26
#### Dataset
I am using the 2025 MLB team statistics from the Lahman Baseball Database, which I previously used in Tableau. I will create a smaller CSV file containing just the 9 attributes I need for this project (dataset that has about 5-10 attributes).

| Attribute | Description |
| :--- | :--- |
| Team | Team name |
| Wins | Total wins |
| Losses | Total losses |
| Winning Percentage | Wins divided by games played |
| Runs Scored | Total runs scored |
| Runs Allowed | Total runs allowed |
| Run Differential | Runs scored minus runs allowed |
| Home Runs | Total home runs |
| ERA | Team earned run average |

#### Visualization Design:
Rather than creating several unrelated charts, I would like to build an interactive MLB statistics dashboard. The dashboard will have three main visualizations that are interactive.

#### Hand Sketches
![Hand Sketch 1](PNG1.png)

![Hand Sketch 2](PNG2.png)

![Hand Sketch 3](PNG3.png)

1. **Run Differential vs. Winning Percentage**
   * Chart type: Scatterplot
   * X-axis: Run differential
   * Y-axis: Winning percentage
   * Each dot represents one MLB team.
   * Hovering over a dot displays the team's name and statistics.
   * Interactive feature: Users can select a team from a dropdown menu, highlighting that team's position. This chart would help answer whether teams that outscore their opponents by larger margins tend to win more games.

2. **Home Runs vs. Runs Scored**
   * Chart type: Scatterplot
   * X-axis: Home runs
   * Y-axis: Runs scored
   * Each dot represents a team.
   * Interactive feature: Hovering over a team displays its home runs, total runs scored, and winning percentage.
   * This allows users to investigate whether hitting more home runs necessarily results in greater offensive production.

3. **Team ERA vs. Winning Percentage**
   * Chart type: Scatterplot
   * X-axis: Team ERA
   * Y-axis: Winning percentage
   * Each dot represents a team.
   * Interactive feature: Selecting a team highlights that team across all three visualizations. This would allow users to compare offensive and pitching performance.

Note: Since 9 of the 30 graded points are for design and interactivity, making it the largest individual category, I will try to make this one of the strongest parts of my project in order to maximize my points in this area. My goal is to have someone be able to select a team from a dropdown menu opening all three charts for that team, making it easy to see how their statistics compare with the rest of MLB.

Some additional considerations I will be looking into include:
- Tooltips displaying team statistics when you hover over a team dot
- League filter displaying if the team is in the National or American league
- Reset button returning all charts to their original appearance

### 11/10/26
#### Building the Project
My plan is to divide the work into five stages:

**Stage 1: Prepare the data**
I will take my MLB CSV file, select the relevant columns, check for missing values, and make sure the statistics are accurate.

**Stage 2: Create the first D3 chart**
I will start with the run differential versus winning percentage.
- Load CSV data with JavaScript.
- Convert data into numbers.
- Create SVG elements.
- Set up scales and axes.
- Display individual teams as circles.
The official D3 documentation provides examples of these techniques.

**Stage 3: Add interactivity**
Once I have the first chart working I will add tooltips and team selection. Then I will create the other charts using a similar code.

**Stage 4: Create the documentation page**
I will document my original design, explain why I chose each chart, and use screenshots to support the conclusions I discover.

**Stage 5: Record the video and publish the website**
I will prepare a 2–4 minute demonstration showing how to interact with the dashboard and what the visualizations reveal.
### Project Demonstration Video
[![Watch the N328 Final Project Demo Video](https://img.youtube.com/vi/Bzt7NAU0wB4/maxresdefault.jpg)](https://www.youtube.com/watch?v=Bzt7NAU0wB4)

*Click the preview image above to watch the 2–4 minute walkthrough on YouTube.*

My final website will have two public pages: the interactive dashboard and its documentation.
