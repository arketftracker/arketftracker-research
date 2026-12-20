"use strict";

const dates = [...new Set(EXAMPLE_HOLDINGS.map(row => row.as_of_date))];
const allFunds = [...new Set(EXAMPLE_HOLDINGS.map(row => row.fund_id))];
const expectedIssues = [...new Set(EXAMPLE_HOLDINGS.filter(row => row.universe_status === "included").map(row => row.security_id))];
const date = document.querySelector("#date");
const funds = document.querySelector("#funds");
const percent = new Intl.NumberFormat("en", { style: "percent", maximumFractionDigits: 2 });
const numbers = new Intl.NumberFormat("en");
const formatPercent = value => percent.format(value);

for (const day of dates) date.add(new Option(day, day));
for (const fund of allFunds) {
  const label = document.createElement("label");
  const input = document.createElement("input");
  input.type = "checkbox";
  input.value = fund;
  input.checked = true;
  label.append(input, " " + fund);
  funds.append(label);
}

function render() {
  const selected = [...funds.querySelectorAll("input:checked")].map(input => input.value);
  const rows = EXAMPLE_HOLDINGS.filter(row => row.as_of_date === date.value);
  const selectedRows = rows.filter(row => selected.includes(row.fund_id));
  const pooled = concentration(selectedRows, selected, expectedIssues);
  const output = document.querySelector("#results");
  if (!selected.length || pooled.error) {
    output.textContent = !selected.length ? "Select at least one fund." : "Unavailable: " + pooled.error;
  } else {
    const cards = [
      ["Eligible value (demo units)", numbers.format(pooled.total)],
      ["Top 5", formatPercent(pooled.top5)],
      ["Top 10", formatPercent(pooled.top10)],
      ["HHI (0–1)", pooled.hhi.toFixed(4)]
    ];
    output.innerHTML = '<dl class="metrics">' + cards.map(([label, value]) => '<div><dt>' + label + '</dt><dd>' + value + '</dd></div>').join("") +
      '</dl><details><summary>See security weights and denominators</summary><div class="scroll"><table><thead><tr><th scope="col">Synthetic security</th><th scope="col">Demo units</th><th scope="col">Weight</th></tr></thead><tbody>' +
      pooled.holdings.map(x => '<tr><th scope="row">' + x.security + '</th><td>' + numbers.format(x.value) + '</td><td>' + formatPercent(x.weight) +
      '<div class="bar" aria-hidden="true" style="width:' + (100 * x.weight) + '%"></div></td></tr>').join("") + '</tbody></table></div></details>';
  }
  const comparisonRows = allFunds.map(fund => {
    const x = concentration(rows.filter(row => row.fund_id === fund), [fund], expectedIssues);
    const cells = x.error ? '<td colspan="4">Unavailable: ' + x.error + '</td>' :
      '<td>' + numbers.format(x.total) + '</td><td>' + formatPercent(x.top5) + '</td><td>' + formatPercent(x.top10) + '</td><td>' + x.hhi.toFixed(4) + '</td>';
    return '<tr><th scope="row">' + fund + '</th>' + cells + '</tr>';
  });
  document.querySelector("#comparison").innerHTML = '<table><thead><tr><th scope="col">Fund</th><th scope="col">Eligible value</th><th scope="col">Top 5</th><th scope="col">Top 10</th><th scope="col">HHI</th></tr></thead><tbody>' +
    comparisonRows.join("") + '</tbody></table>';
}

document.querySelector("form").addEventListener("change", render);
document.querySelector("form").addEventListener("submit", event => event.preventDefault());
render();
