// [name, lon, lat, hover text]
const places = [
  ["Pune", 73.86, 18.52, "<b>India</b><br>University of Pune: 4 years<br>Computer engineering<br>Bitwise: 1 yr 5 mo<br>ETL, SQL, financial data"],
  ["Binghamton", -75.91, 42.10, "<b>United States</b><br>Binghamton University<br>Master’s, computer science: to Jun 2018<br>Data engineering internship: 7 mo<br>Python, visualisation"],
  ["Hartford", -72.68, 41.76, "<b>United States</b><br>Cigna: 2 yrs 8 mo<br>Data analysis, insurance"],
  ["US (city not listed)", -98.5, 39.5, "<b>United States</b><br>The Home Depot: 4 mo<br>Data engineering, retail<br>FINRA: 7 mo<br>BI, financial regulation"],
  ["Mountain View", -122.08, 37.39, "<b>United States</b><br>Intuit: 1 yr 3 mo<br>Go-to-market analytics, fintech"],
  ["NRW", 7.0, 51.4, "<b>Germany</b><br>ALDI DX: since Sep 2024<br>Retail, sustainability, analytics"]
];
// Curved path through the places in time order
const lon = [], lat = [];
for (let i = 1; i < places.length; i++) {
  const [, x1, y1] = places[i - 1], [, x2, y2] = places[i];
  const bend = Math.min(25, Math.hypot(x2 - x1, y2 - y1) * 0.25);
  for (let t = 0; t <= 1.001; t += 0.04) {
    lon.push((1 - t) * x1 + t * x2);
    lat.push((1 - t) * y1 + t * y2 + 2 * t * (1 - t) * bend);
  }
}
const at = (k) => places.map((p) => p[k]);
const dots = (size, color, extra) => ({ type: "scattergeo", mode: "markers", lon: at(1), lat: at(2), marker: { size, color }, ...extra });
Plotly.newPlot("map", [
  { type: "scattergeo", mode: "lines", lon, lat, line: { color: "#8a4b2a", width: 1.5, dash: "dot" }, hoverinfo: "skip" },
  dots(24, "rgba(214,140,40,0.3)", { hoverinfo: "skip" }),
  dots(10, "#1f3a5f", { text: at(3), hovertemplate: "%{text}<extra></extra>" })
], {
  showlegend: false, margin: { l: 0, r: 0, t: 0, b: 0 }, paper_bgcolor: "rgba(0,0,0,0)",
  font: { family: "Ubuntu, sans-serif" }, dragmode: false,
  geo: { projection: { type: "natural earth" }, showland: true, landcolor: "#e8dcc4", showcountries: true, countrycolor: "#fdfbf5",
         coastlinecolor: "#c9b994", bgcolor: "rgba(0,0,0,0)", showframe: false, lataxis: { range: [-10, 75] }, lonaxis: { range: [-135, 95] } }
}, { responsive: true, displayModeBar: false, scrollZoom: false });
