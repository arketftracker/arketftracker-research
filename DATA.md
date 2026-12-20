---
license: cc-by-4.0
pretty_name: ARKETFTRACKER ETF Research Methods
language: [en]
size_categories: [n<1K]
tags: [finance, etf, synthetic, portfolio-concentration, educational]
configs:
- config_name: default
  data_files:
  - split: examples
    path: synthetic_holdings.csv
---
# ARKETFTRACKER ETF Research Methods

A deterministic synthetic dataset for testing portfolio concentration and cross-fund aggregation. It contains 156 rows covering four fictional observation dates, three fictional funds, twelve fictional securities, and a synthetic cash line. It contains no ARK Invest positions, issuer records, market quotes, personal data, or derived statistics from any real portfolio.

## Data structure

One row describes a single date, fund and security. The combination of these fields is unique. Values are synthetic demo units, not trading prices, USD, returns or net asset value.

| Field | Meaning |
| --- | --- |
| `as_of_date` | ISO-formatted scenario label. Dates do not identify actual filings. |
| `fund_id` | Fictional fund label, DEMO-A through DEMO-C. |
| `security_id` | Fictional security key. The same key across funds represents the same synthetic exposure. |
| `market_value_demo_units` | Nonnegative artificial value. Blank means unknown. A recorded 0 is a known zero. |
| `valuation_status` | `known` or `missing`. |
| `universe_status` | `included`, or `excluded_cash` for explicitly out-of-scope synthetic cash. |
| `is_synthetic` | Always true. |

## Calculation

For each selected date, require the expected funds and all eligible values. Aggregate eligible rows by security across the selected funds. Divide each aggregated position by the sum of eligible values. Top 5 and Top 10 are sums of the largest five and ten positions. HHI is the sum of squared fractional weights on a 0–1 scale. For fund-to-fund comparisons, calculate each fund with its own eligible denominator. Do not average individual fund weights to calculate pooled weights.

The example dated 2025-02-05 intentionally omits one eligible DEMO-B value. Both DEMO-B and a pool including it have unavailable concentration metrics that date. DEMO-A and DEMO-C remain independently calculable. On 2025-02-06, a known zero for SYN-QUARTZ in DEMO-B is valid and must not block aggregation. Excluded cash is never part of the concentration denominator.

## Provenance, limits and reuse

The rows were hand-authored as scenarios. Use them for examples and tests, not investing, backtesting, estimating ARK activity, or inferring actual data completeness. The accompanying publication is a methodological reference, not the source of the example rows.

**License.** Jeff licenses this original synthetic dataset and Dataset Card under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit Jeff, link to the license and indicate changes. Branding, logos, trademarks and third-party content are excluded. Linked works retain their own licenses.

## Citation

For this dataset cite Jeff, *ARKETFTRACKER ETF Research Methods*, version 1.0, Hugging Face, https://huggingface.co/datasets/ARKETFTracker/arketftracker-etf-research-methods and the revision used. Do not use the report DOI as the dataset identifier.

Methods reference: Jeff. (2026). *Reading ARK Invest ETF Disclosures: A Guide to Data Quality and Portfolio Concentration* (Version 1.0). Zenodo. https://doi.org/10.5281/zenodo.25440038

[ARKETFTRACKER](https://arketftracker.com/) · [ORCID 0009-0004-4782-8312](https://orcid.org/0009-0004-4782-8312)
