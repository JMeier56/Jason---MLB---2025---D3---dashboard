// Global state for interactivity
let allTeams2025 = [];
let selectedLeague = "ALL";
let selectedTeamID = null;

// Color palette by League
const leagueColor = d3.scaleOrdinal()
  .domain(["AL", "NL"])
  .range(["#2563eb", "#dc2626"]); // Blue for AL, Red for NL

const tooltip = d3.select("#tooltip");

// 1. Load and parse Lahman Teams.csv
d3.csv("Teams.csv").then(rawData => {
  allTeams2025 = rawData
    .filter(d => d.yearID === "2025")
    .map(d => {
      const W = +d.W;
      const L = +d.L;
      const R = +d.R;
      const RA = +d.RA;
      return {
        teamID: d.teamID,
        name: d.name || d.teamID,
        lgID: d.lgID,
        W: W,
        L: L,
        winPct: W / (W + L),
        R: R,
        RA: RA,
        runDiff: R - RA,
        HR: +d.HR,
        ERA: +d.ERA
      };
    });

  if (allTeams2025.length === 0) {
    const latestYear = d3.max(rawData, d => +d.yearID);
    alert(`No rows found for yearID 2025 in Teams.csv. Latest year in file is ${latestYear}.`);
    return;
  }

  setupControls();
  renderDashboard();
}).catch(err => {
  console.error("Error loading Teams.csv:", err);
  alert("Could not load Teams.csv. Make sure Teams.csv is in the exact same folder as index.html.");
});

// 2. Wire up League Filter & Reset Button
function setupControls() {
  d3.select("#league-filter").on("change", function () {
    selectedLeague = this.value;
    renderDashboard();
  });

  d3.select("#reset-btn").on("click", () => {
    selectedLeague = "ALL";
    selectedTeamID = null;
    d3.select("#league-filter").property("value", "ALL");
    renderDashboard();
  });
}

// 3. Master render function
function renderDashboard() {
  const filteredData = selectedLeague === "ALL"
    ? allTeams2025
    : allTeams2025.filter(d => d.lgID === selectedLeague);

  renderScatterplot({
    container: "#chart-run-diff",
    data: filteredData,
    xKey: "runDiff",
    yKey: "winPct",
    title: "Run Differential vs. Winning Percentage",
    xLabel: "Run Differential (R - RA)",
    yLabel: "Winning Percentage",
    xFormat: d => (d > 0 ? `+${d}` : d),
    yFormat: d3.format(".3f"),
    showZeroLine: true
  });

  renderScatterplot({
    container: "#chart-hr-runs",
    data: filteredData,
    xKey: "HR",
    yKey: "R",
    title: "Home Runs vs. Runs Scored",
    xLabel: "Team Home Runs (HR)",
    yLabel: "Total Runs Scored (R)",
    xFormat: d3.format("d"),
    yFormat: d3.format("d"),
    showZeroLine: false
  });

  renderEraBarChart("#chart-era", filteredData);
}

// Helper: Ordinary Least Squares (OLS) Linear Regression & R-squared
function calculateRegression(data, xKey, yKey) {
  const n = data.length;
  const meanX = d3.mean(data, d => d[xKey]);
  const meanY = d3.mean(data, d => d[yKey]);

  let num = 0;
  let denX = 0;
  let denY = 0;

  for (const d of data) {
    const dx = d[xKey] - meanX;
    const dy = d[yKey] - meanY;
    num += dx * dy;
    denX += dx * dx;
    denY += dy * dy;
  }

  const slope = denX === 0 ? 0 : num / denX;
  const intercept = meanY - slope * meanX;
  const rSquared = (denX === 0 || denY === 0) ? 0 : (num * num) / (denX * denY);

  return { slope, intercept, rSquared };
}

// 4. Reusable Scatterplot Builder (with Trendline & R²)
function renderScatterplot({ container, data, xKey, yKey, title, xLabel, yLabel, xFormat, yFormat, showZeroLine }) {
  const wrapper = d3.select(container);
  wrapper.html("");

  const margin = { top: 44, right: 28, bottom: 50, left: 60 };
  const width = 540 - margin.left - margin.right;
  const height = 340 - margin.top - margin.bottom;

  const svg = wrapper.append("svg")
    .attr("viewBox", `0 0 ${width + margin.left + margin.right} ${height + margin.top + margin.bottom}`)
    .style("width", "100%")
    .style("height", "auto");

  const g = svg.append("g")
    .attr("transform", `translate(${margin.left},${margin.top})`);

  // Compute regression
  const reg = calculateRegression(data, xKey, yKey);

  // Chart Title
  svg.append("text")
    .attr("x", margin.left)
    .attr("y", 24)
    .style("font-size", "15px")
    .style("font-weight", "700")
    .style("fill", "#0f172a")
    .text(title);

  // R² Badge in top-right of chart
  svg.append("text")
    .attr("x", margin.left + width)
    .attr("y", 24)
    .style("text-anchor", "end")
    .style("font-size", "12px")
    .style("font-weight", "600")
    .style("fill", "#475569")
    .text(`Trendline R² = ${reg.rSquared.toFixed(3)}`);

  // Scales with 8% padding
  const xExtent = d3.extent(data, d => d[xKey]);
  const xPad = (xExtent[1] - xExtent[0]) * 0.08 || 10;
  const xScale = d3.scaleLinear()
    .domain([xExtent[0] - xPad, xExtent[1] + xPad])
    .range([0, width]);

  const yExtent = d3.extent(data, d => d[yKey]);
  const yPad = (yExtent[1] - yExtent[0]) * 0.08 || 0.05;
  const yScale = d3.scaleLinear()
    .domain([yExtent[0] - yPad, yExtent[1] + yPad])
    .range([height, 0]);

  // Gridlines
  g.append("g")
    .attr("class", "grid")
    .call(d3.axisLeft(yScale).ticks(6).tickSize(-width).tickFormat(""))
    .selectAll("line")
    .style("stroke", "#e2e8f0")
    .style("stroke-dasharray", "3,3");
  g.selectAll(".grid .domain").remove();

  // Reference lines for Run Differential (0) and .500 Win %
  if (showZeroLine) {
    if (xScale.domain()[0] < 0 && xScale.domain()[1] > 0) {
      g.append("line")
        .attr("x1", xScale(0)).attr("x2", xScale(0))
        .attr("y1", 0).attr("y2", height)
        .style("stroke", "#cbd5e1")
        .style("stroke-dasharray", "4,4");
    }
    if (yScale.domain()[0] < 0.5 && yScale.domain()[1] > 0.5) {
      g.append("line")
        .attr("x1", 0).attr("x2", width)
        .attr("y1", yScale(0.5)).attr("y2", yScale(0.5))
        .style("stroke", "#cbd5e1")
        .style("stroke-dasharray", "4,4");
    }
  }

  // Linear Regression Trendline (drawn across the data's min-to-max X range)
  const xMin = xExtent[0];
  const xMax = xExtent[1];
  g.append("line")
    .attr("x1", xScale(xMin))
    .attr("y1", yScale(reg.slope * xMin + reg.intercept))
    .attr("x2", xScale(xMax))
    .attr("y2", yScale(reg.slope * xMax + reg.intercept))
    .style("stroke", "#0f172a")
    .style("stroke-width", 1.8)
    .style("stroke-dasharray", "6,4")
    .style("opacity", 0.65);

  // Axes
  g.append("g")
    .attr("transform", `translate(0,${height})`)
    .call(d3.axisBottom(xScale).ticks(6).tickFormat(xFormat));

  g.append("g")
    .call(d3.axisLeft(yScale).ticks(6).tickFormat(yFormat));

  // Axis Labels
  svg.append("text")
    .attr("x", margin.left + width / 2)
    .attr("y", height + margin.top + 40)
    .style("text-anchor", "middle")
    .style("font-size", "12px")
    .style("fill", "#475569")
    .text(xLabel);

  svg.append("text")
    .attr("transform", "rotate(-90)")
    .attr("x", -(margin.top + height / 2))
    .attr("y", 16)
    .style("text-anchor", "middle")
    .style("font-size", "12px")
    .style("fill", "#475569")
    .text(yLabel);

  // Scatter Points
  g.selectAll("circle")
    .data(data, d => d.teamID)
    .join("circle")
    .attr("cx", d => xScale(d[xKey]))
    .attr("cy", d => yScale(d[yKey]))
    .attr("r", d => (selectedTeamID === d.teamID ? 8.5 : 6))
    .style("fill", d => (selectedTeamID === d.teamID ? "#f59e0b" : leagueColor(d.lgID)))
    .style("stroke", d => (selectedTeamID === d.teamID ? "#0f172a" : "#ffffff"))
    .style("stroke-width", d => (selectedTeamID === d.teamID ? 2 : 1.2))
    .style("opacity", d => (!selectedTeamID || selectedTeamID === d.teamID ? 0.92 : 0.25))
    .style("cursor", "pointer")
    .on("mouseover", (event, d) => showTooltip(event, d))
    .on("mousemove", event => moveTooltip(event))
    .on("mouseout", hideTooltip)
    .on("click", (event, d) => {
      selectedTeamID = selectedTeamID === d.teamID ? null : d.teamID;
      renderDashboard();
    });

  // Team ID text labels next to dots
  g.selectAll(".dot-label")
    .data(data, d => d.teamID)
    .join("text")
    .attr("class", "dot-label")
    .attr("x", d => xScale(d[xKey]) + 8)
    .attr("y", d => yScale(d[yKey]) + 3)
    .style("font-size", "10px")
    .style("font-weight", d => (selectedTeamID === d.teamID ? "700" : "500"))
    .style("fill", "#334155")
    .style("opacity", d => (!selectedTeamID || selectedTeamID === d.teamID ? 1 : 0.25))
    .text(d => d.teamID);
}

// 5. Team ERA Bar Chart Builder
function renderEraBarChart(container, data) {
  const wrapper = d3.select(container);
  wrapper.html("");

  const sortedData = [...data].sort((a, b) => a.ERA - b.ERA);

  const margin = { top: 45, right: 30, bottom: 55, left: 60 };
  const width = 1120 - margin.left - margin.right;
  const height = 310 - margin.top - margin.bottom;

  const svg = wrapper.append("svg")
    .attr("viewBox", `0 0 ${width + margin.left + margin.right} ${height + margin.top + margin.bottom}`)
    .style("width", "100%")
    .style("height", "auto");

  const g = svg.append("g")
    .attr("transform", `translate(${margin.left},${margin.top})`);

  svg.append("text")
    .attr("x", margin.left)
    .attr("y", 24)
    .style("font-size", "15px")
    .style("font-weight", "700")
    .style("fill", "#0f172a")
    .text("Team Earned Run Average (ERA) — Ranked Lowest to Highest");

  const xScale = d3.scaleBand()
    .domain(sortedData.map(d => d.teamID))
    .range([0, width])
    .padding(0.22);

  const maxEra = d3.max(sortedData, d => d.ERA) || 5.5;
  const yScale = d3.scaleLinear()
    .domain([0, maxEra * 1.1])
    .range([height, 0]);

  // Axes
  g.append("g")
    .attr("transform", `translate(0,${height})`)
    .call(d3.axisBottom(xScale));

  g.append("g")
    .call(d3.axisLeft(yScale).ticks(6).tickFormat(d3.format(".2f")));

  // Y-Axis Label
  svg.append("text")
    .attr("transform", "rotate(-90)")
    .attr("x", -(margin.top + height / 2))
    .attr("y", 16)
    .style("text-anchor", "middle")
    .style("font-size", "12px")
    .style("fill", "#475569")
    .text("Team ERA");

  // Bars
  g.selectAll("rect")
    .data(sortedData, d => d.teamID)
    .join("rect")
    .attr("x", d => xScale(d.teamID))
    .attr("y", d => yScale(d.ERA))
    .attr("width", xScale.bandwidth())
    .attr("height", d => height - yScale(d.ERA))
    .attr("rx", 3)
    .style("fill", d => (selectedTeamID === d.teamID ? "#f59e0b" : leagueColor(d.lgID)))
    .style("stroke", d => (selectedTeamID === d.teamID ? "#0f172a" : "none"))
    .style("stroke-width", 1.5)
    .style("opacity", d => (!selectedTeamID || selectedTeamID === d.teamID ? 0.92 : 0.25))
    .style("cursor", "pointer")
    .on("mouseover", (event, d) => showTooltip(event, d))
    .on("mousemove", event => moveTooltip(event))
    .on("mouseout", hideTooltip)
    .on("click", (event, d) => {
      selectedTeamID = selectedTeamID === d.teamID ? null : d.teamID;
      renderDashboard();
    });

  // Value labels on top of bars
  g.selectAll(".bar-label")
    .data(sortedData, d => d.teamID)
    .join("text")
    .attr("class", "bar-label")
    .attr("x", d => xScale(d.teamID) + xScale.bandwidth() / 2)
    .attr("y", d => yScale(d.ERA) - 5)
    .style("text-anchor", "middle")
    .style("font-size", "10px")
    .style("fill", "#334155")
    .text(d => d.ERA.toFixed(2));

  // League Average ERA dashed line
  const avgEra = d3.mean(sortedData, d => d.ERA);
  if (avgEra) {
    g.append("line")
      .attr("x1", 0).attr("x2", width)
      .attr("y1", yScale(avgEra)).attr("y2", yScale(avgEra))
      .style("stroke", "#0f172a")
      .style("stroke-dasharray", "5,4")
      .style("stroke-width", 1.5);

    g.append("text")
      .attr("x", width - 4)
      .attr("y", yScale(avgEra) - 6)
      .style("text-anchor", "end")
      .style("font-size", "11px")
      .style("font-weight", "600")
      .style("fill", "#0f172a")
      .text(`Avg ERA: ${avgEra.toFixed(2)}`);
  }
}

// 6. Tooltip Helpers
function showTooltip(event, d) {
  const diffStr = d.runDiff > 0 ? `+${d.runDiff}` : d.runDiff;
  tooltip
    .style("opacity", 1)
    .html(`
      <strong>${d.name} (${d.teamID})</strong> — ${d.lgID}<br/>
      Record: ${d.W}-${d.L} (${d.winPct.toFixed(3)})<br/>
      Run Diff: ${diffStr} (${d.R} R / ${d.RA} RA)<br/>
      Home Runs: ${d.HR} | Team ERA: ${d.ERA.toFixed(2)}
    `);
  moveTooltip(event);
}

function moveTooltip(event) {
  tooltip
    .style("left", `${event.pageX + 14}px`)
    .style("top", `${event.pageY - 28}px`);
}

function hideTooltip() {
  tooltip.style("opacity", 0);
}