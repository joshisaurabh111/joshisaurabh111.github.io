// [name, lon, lat, hover text]
const places = [
  ["Pune", 73.86, 18.52, "<b>India</b><br>University of Pune, Bachelor's<br>Bitwise: 1.5 yrs<br>Financial Services"],
  ["Binghamton", -75.91, 42.10, "<b>New York, United States</b><br>State university of New York at Binghamton<br>Master’s"],
  ["Hartford", -72.68, 41.76, "<b>United States</b><br>Cigna: 2.8 yrs<br>Healthcare, Insurance"],
  ["Atlanta", -84.38, 33.74, "<b>United States</b><br>The Home Depot: 4 mo<br>Retail, Supply Chain"],
  ["Virginia", -77.49, 37.54, "<b>United States</b><br>FINRA: 7 mo<br>Financial Regulation"],
  ["Mountain View", -122.08, 37.39, "<b>United States</b><br>Intuit: 1.3 yrs<br>Go-to-market analytics, Fintech"],
  ["NRW", 7.0, 51.4, "<b>Germany</b><br>ALDI DX: since Sep 2024<br>Retail, Sustainability, Supply Chain"]
];
// Curved path through the places in time order
const lon = [], lat = [], arrows = [];
for (let i = 1; i < places.length; i++) {
  const [, x1, y1] = places[i - 1], [, x2, y2] = places[i];
  const bend = Math.min(25, Math.hypot(x2 - x1, y2 - y1) * 0.25);
  for (let t = 0; t <= 1.001; t += 0.04) {
    // arrowhead 60% along each leg; skipped on very short legs
    arrows.push(Math.abs(t - 0.6) < 0.01 && Math.hypot(x2 - x1, y2 - y1) > 6 ? 11 : 0);
    lon.push((1 - t) * x1 + t * x2);
    lat.push((1 - t) * y1 + t * y2 + 2 * t * (1 - t) * bend);
  }
}
const at = (k) => places.map((p) => p[k]);
const dots = (size, color, extra) => ({ type: "scattergeo", mode: "markers", lon: at(1), lat: at(2), marker: { size, color }, ...extra });
Plotly.newPlot("map", [
  { type: "scattergeo", mode: "lines+markers", lon, lat, marker: { symbol: "arrow", angleref: "previous", size: arrows, color: "#8a4b2a", opacity: 1 }, line: { color: "#8a4b2a", width: 1.5, dash: "dot" }, hoverinfo: "skip" },
  dots(24, "rgba(214,140,40,0.3)", { hoverinfo: "skip" }),
  dots(10, "#1f3a5f", { text: at(3), hovertemplate: "%{text}<extra></extra>" }),
  { type: "scattergeo", mode: "text", lon: [places[0][1], places.at(-1)[1]], lat: [places[0][2], places.at(-1)[2]],
    text: ["<b>Start</b>", "<b>Now</b>"], textposition: ["bottom center", "top center"], hoverinfo: "skip" }
], {
  showlegend: false, margin: { l: 0, r: 0, t: 0, b: 0 }, paper_bgcolor: "rgba(0,0,0,0)",
  font: { family: "Ubuntu, sans-serif" }, dragmode: false,
  geo: { projection: { type: "natural earth" }, showland: true, landcolor: "#e8dcc4", showcountries: true, countrycolor: "#fdfbf5",
         coastlinecolor: "#c9b994", bgcolor: "rgba(0,0,0,0)", showframe: false, lataxis: { range: [-10, 75] }, lonaxis: { range: [-135, 95] } }
}, { responsive: true, displayModeBar: false, scrollZoom: false });