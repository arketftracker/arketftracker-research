"use strict";

function concentration(rows, expectedFunds, expectedIssues) {
  const keys = new Set();
  const included = rows.filter(row => row.universe_status === "included");
  for (const row of included) {
    const key = row.fund_id + "/" + row.security_id;
    if (keys.has(key)) return { error: "Duplicate holdings evidence." };
    keys.add(key);
  }
  for (const fund of expectedFunds) {
    for (const issue of expectedIssues) {
      if (!keys.has(fund + "/" + issue)) {
        return { error: "Expected holding observation is missing." };
      }
    }
  }
  const values = new Map();
  for (const row of included) {
    const value = row.market_value_demo_units;
    if (row.valuation_status !== "known" || !Number.isFinite(value) || value < 0) {
      return { error: "An eligible valuation is unknown." };
    }
    values.set(row.security_id, (values.get(row.security_id) ?? 0) + value);
  }
  const total = [...values.values()].reduce((sum, value) => sum + value, 0);
  if (total <= 0) return { error: "Eligible market value is zero." };
  const holdings = [...values].map(([security, value]) => ({ security, value, weight: value / total }))
    .sort((a, b) => b.value - a.value || a.security.localeCompare(b.security));
  const top = n => holdings.slice(0, n).reduce((sum, holding) => sum + holding.weight, 0);
  const hhi = holdings.reduce((sum, holding) => sum + holding.weight ** 2, 0);
  return { total, holdings, top5: top(5), top10: top(10), hhi };
}
