<img src="brand.png" width="64" alt="ARKETFTRACKER">

# ARKETFTRACKER · ETF Research Methods

**Jeff** · [ORCID 0009-0004-4782-8312](https://orcid.org/0009-0004-4782-8312) · [ARKETFTRACKER](https://arketftracker.com/) · [Research library](https://arketftracker.com/insights)

How concentrated is a group of funds when several own the same security? This independent research companion shows how to pool positions and how one missing valuation changes what you can calculate. All 156 observations are synthetic. No actual holdings, trades or prices are included.

[Open the interactive lab](https://huggingface.co/spaces/ARKETFTracker/arketftracker-etf-portfolio-research-lab) · [Explore the dataset](https://huggingface.co/datasets/ARKETFTracker/arketftracker-etf-research-methods) · [Read the methods report](https://doi.org/10.5281/zenodo.25440038)

## Reproduce the results

Open the lab above or download this repository with **Code → Download ZIP**, extract it and open `index.html` in a browser. No install or API key is required. Select the date and check the listed funds. Expand the security weights to see the denominator.

| Scenario date | Funds | Eligible units | Top 5 | Top 10 | HHI |
| --- | --- | ---: | ---: | ---: | ---: |
| 2025-02-03 | A, B, C | 3,000,000 | 68.33% | 92.67% | 0.1223 |
| 2025-02-05 | A, B, C | Unknown | Unavailable | Unavailable | Unavailable |
| 2025-02-05 | A | 1,000,000 | 81% | 97% | 0.1820 |
| 2025-02-06 | B | 1,000,000 | 66% | 96% | 0.1184 |

On February 5, DEMO-B has no valuation for SYN-QUARTZ. Removing B restores a calculable portfolio. On February 6 the same position has a known value of zero, so B can be included.

## Method and limits

Exclude synthetic cash and check that each selected fund has one known value per expected security. Sum values by security across funds, then divide each sum by total eligible value. Top 5 and Top 10 sum the largest weights. HHI sums all squared fractional weights. A security held by two funds enters the ranking once.

The examples give each fund the same eligible total. With unequal totals, averaging fund weights would give smaller funds too much influence. These scenarios demonstrate arithmetic and data quality checks only. They do not measure actual portfolio risk or support investment decisions.

See the [field guide](DATA.md), [CSV](synthetic_holdings.csv) and [calculation code](analysis.js). The offline lab reads the same rows from `example-data.js`. Editing the CSV alone will not change the lab.

## Citation and reuse

Cite Jeff, *ARKETFTRACKER ETF Research Methods*, v1.0, [GitHub](https://github.com/arketftracker/arketftracker-research), with the commit used. See [CITATION.cff](CITATION.cff).

Related report — Jeff (2026). *Reading ARK Invest ETF Disclosures: A Guide to Data Quality and Portfolio Concentration*, version 1.0. [Zenodo](https://doi.org/10.5281/zenodo.25440038) · [Community](https://zenodo.org/communities/arketftracker/). The DOI identifies the report only.

Original documentation and synthetic data are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit Jeff, link to the license and identify changes. [MIT](LICENSE) covers the application code in `index.html`, `analysis.js` and `app.js`. Branding, including `brand.png`, trademarks and third-party materials are excluded from both grants.


[Research Center](https://arketftracker.com/research) · [Guide to the repository](https://arketftracker.com/research/methods-repository)
