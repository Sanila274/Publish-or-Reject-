/* Economics & Business desk: HARD papers. Fictional. */
PAPERS.push(
{
  id: 'econ-h1', cat: 'econ', verdict: 'reject', level: 'hard',
  title: 'Enterprise zones and local employment: an event-study analysis of 84 counties',
  authors: 'A. Kovač, M. Delgado, R. Whitfield',
  keywords: 'place-based policy; event study; difference-in-differences; employment',
  abstract: 'Enterprise zones offer tax breaks to firms that locate in designated areas. Using county-level payroll data from 2010 to 2023, we compare 42 counties that received enterprise-zone status in different years with 42 counties that applied but were not selected. Our event-study estimates show that employment in zone counties was 4.1% higher four years after designation (95% CI 2.6–5.6%). The effect grows steadily over time, consistent with firms gradually relocating. Our findings suggest enterprise zones are an effective tool for local job creation and support their expansion.',
  methods: 'Staggered adoption event study with county and year fixed effects; event time −4 to +4, year −1 as reference. Standard errors clustered by county. Counties were selected for zone status by a state committee that reviewed "recent economic momentum and investment readiness".',
  figures: [
    { type: 'line', title: 'Employment relative to comparison counties, by years since designation', x: [-4, -3, -2, -1, 0, 1, 2, 3, 4],
      series: [{ name: 'Estimate (%)', values: [-2.9, -2.2, -1.3, 0, 0.8, 1.7, 2.6, 3.3, 4.1], err: [0.6, 0.6, 0.55, 0, 0.6, 0.65, 0.7, 0.75, 0.75] },
        { name: 'Zero', values: [0, 0, 0, 0, 0, 0, 0, 0, 0], dashed: true, noDots: true }],
      vline: { at: 4, label: 'Designation' }, xLabel: 'Years relative to designation', yLabel: 'Employment difference (%)', yMin: -4, yMax: 5 },
    { type: 'table', title: 'Selected robustness checks', head: ['Specification', 'Effect at +4 years'],
      rows: [['Main', '+4.1% (2.6 to 5.6)'], ['Excluding largest county', '+3.9% (2.3 to 5.5)'], ['Adding county-specific linear trends (appendix)', '+0.3% (−1.4 to 2.0)'], ['Test of pre-period coefficients = 0', 'p < 0.001']] }
  ],
  results: 'Employment in zone counties increased steadily after designation relative to comparison counties. Results were robust to excluding the largest county.',
  conclusion: 'Enterprise zones create jobs and should be expanded.',
  flaw: 'Pre-existing trend: treated counties were already rising',
  explain: 'An event study is only convincing if treated and comparison areas were on similar paths before the policy. Look at the points left of the line: zone counties were already gaining relative to controls every year before designation (−2.9, −2.2, −1.3, 0), and the authors\' own test rejects flat pre-trends (p < 0.001). The post-designation line just continues the same slope. That fits the selection rule ("recent economic momentum"): the committee picked counties that were already growing. When county trends are allowed for, the effect disappears (+0.3%). The robustness check mentioned in the abstract was a weak one; the decisive one is buried in the appendix.'
},
{
  id: 'econ-h2', cat: 'econ', verdict: 'publish', level: 'hard',
  title: 'Paid sick leave mandates and the spread of influenza-like illness: evidence from staggered city adoption',
  authors: 'N. Gutierrez, K. Haruna, L. Fontaine, S. Iwu',
  keywords: 'labour policy; public health; event study; staggered adoption',
  abstract: 'Workers without paid sick leave may go to work while contagious. Between 2015 and 2022, 18 cities introduced paid sick leave mandates at different times. Using a staggered-adoption estimator that avoids known biases of two-way fixed effects, and 36 not-yet-treated cities as comparisons, we find that weekly doctor visits for influenza-like illness fell by about 8% in the flu seasons after adoption (95% CI −13% to −3%). Pre-adoption estimates are small and statistically indistinguishable from zero. The size of the effect is uncertain and may differ in cities with different industry structures.',
  methods: 'Callaway–Sant\'Anna-type estimator with not-yet-treated controls; outcome from a sentinel surveillance network; flu-season fixed effects; standard errors clustered by city. Placebo outcome: visits for injuries (should not be affected).',
  figures: [
    { type: 'line', title: 'Influenza-like illness visits relative to comparison cities', x: [-4, -3, -2, -1, 0, 1, 2, 3],
      series: [{ name: 'Estimate (%)', values: [0.6, -0.8, 0.4, 0, -6.2, -8.4, -7.9, -9.1], err: [2.6, 2.4, 2.3, 0, 2.6, 2.8, 3.1, 3.6] },
        { name: 'Zero', values: [0, 0, 0, 0, 0, 0, 0, 0], dashed: true, noDots: true }],
      vline: { at: 4, label: 'Mandate' }, xLabel: 'Flu seasons relative to adoption', yLabel: 'Difference in visits (%)', yMin: -15, yMax: 6 },
    { type: 'heatmap', title: 'Adoption timing: which cities were treated when (1 = mandate in force)', rows: ['City A', 'City B', 'City C', 'City D', 'City E', 'City F', 'Others (12 cities)'], cols: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022'],
      values: [[0, 1, 1, 1, 1, 1, 1, 1], [0, 0, 1, 1, 1, 1, 1, 1], [0, 0, 0, 1, 1, 1, 1, 1], [0, 0, 0, 0, 1, 1, 1, 1], [0, 0, 0, 0, 0, 1, 1, 1], [0, 0, 0, 0, 0, 0, 1, 1], [0, 0.1, 0.2, 0.35, 0.5, 0.7, 0.85, 1]], min: 0, max: 1, showValues: true, digits: 2, scaleLabel: 'Share with mandate' },
    { type: 'table', title: 'Checks', head: ['Check', 'Result'],
      rows: [['Joint test: pre-period estimates = 0', 'p = 0.81'], ['Placebo outcome (injury visits)', '+0.7% (−3.1 to 4.5)'], ['Excluding 2020–2021 (pandemic years)', '−7.1% (−12.6 to −1.6)']] }
  ],
  results: 'Effects appear in the first flu season after adoption and remain similar afterwards. The placebo outcome shows no change.',
  conclusion: 'Paid sick leave mandates were followed by a modest reduction in influenza-like illness visits. The evidence supports a protective effect of plausible size, though precise magnitudes remain uncertain.',
  flaw: 'Sound paper',
  explain: 'Compare this with the enterprise-zone paper. Here the pre-period points sit around zero (joint test p = 0.81), the estimator is designed for staggered timing, a placebo outcome that should not move does not move, and the pandemic years are checked separately. The heatmap shows adoption really was staggered, which gives the design its power. The conclusion is cautious ("modest", "uncertain") while still saying something clear. Publish.'
},
{
  id: 'econ-h3', cat: 'econ', verdict: 'reject', level: 'hard',
  title: 'An earnings-surprise strategy earns 31% a year with a Sharpe ratio of 3.1: twenty years of out-of-sample evidence',
  authors: 'D. Calloway, P. Imre, J. Wong',
  keywords: 'asset pricing; trading strategies; earnings announcements; backtesting',
  abstract: 'Markets are thought to quickly incorporate public information. We construct a long–short portfolio that, at the end of each calendar quarter, buys the 10% of stocks with the largest positive earnings surprise for that quarter and sells the 10% with the largest negative surprise. From 2004 to 2023, the strategy earned 31% per year with a Sharpe ratio of 3.1 and positive returns in 19 of 20 years. Because the strategy uses only publicly reported accounting data, the results represent a striking market inefficiency that investors can readily exploit.',
  methods: 'Portfolio formed on the last trading day of each quarter (e.g. 31 March) using that quarter\'s reported earnings from a standard accounting database. Returns measured over the following quarter. The database records each firm\'s quarterly figure under the quarter it describes. Typical reporting dates are listed in the appendix.',
  figures: [
    { type: 'line', title: 'Growth of $1 invested', x: [2004, 2006, 2008, 2010, 2012, 2014, 2016, 2018, 2020, 2022, 2023],
      series: [{ name: 'Earnings-surprise strategy', values: [1, 1.7, 2.9, 5.0, 8.6, 14.7, 25, 43, 74, 127, 166] }, { name: 'Market index', values: [1, 1.2, 1.1, 1.0, 1.25, 1.6, 1.8, 2.2, 2.5, 2.6, 3.2] }],
      yLabel: 'Value of $1', yMin: 0, yMax: 180 },
    { type: 'heatmap', title: 'Annual return of the strategy (%) by year and stock-size group', rows: ['Small caps', 'Mid caps', 'Large caps'], cols: ['2004', '2007', '2010', '2013', '2016', '2019', '2022'],
      values: [[38, 41, 35, 33, 30, 36, 31], [31, 33, 29, 30, 27, 31, 28], [24, 26, 23, 22, 20, 25, 21]], min: 0, max: 45, showValues: true, digits: 0, scaleLabel: 'Annual return (%)' },
    { type: 'table', title: 'Appendix: when is quarterly earnings information public?', head: ['Quarter ends', 'Portfolio formed', 'Median earnings announcement date'],
      rows: [['31 March', '31 March', '28 April'], ['30 June', '30 June', '29 July'], ['30 September', '30 September', '28 October'], ['31 December', '31 December', '12 February']] }
  ],
  results: 'Returns were remarkably stable across years and firm sizes, including large, liquid stocks.',
  conclusion: 'Public accounting information can be exploited for large, consistent profits.',
  flaw: 'Look-ahead bias: trades use earnings not yet announced',
  explain: 'The portfolio is formed on the last day of the quarter using that quarter\'s earnings, but the appendix shows those earnings are typically announced four to six weeks later. The backtest is trading on information nobody had yet, and the stock-price jump at the announcement falls inside the "holding period". That explains the impossibly smooth results: a Sharpe ratio of 3.1, profits in 19 of 20 years and big gains even in large, efficiently traded stocks. "Out-of-sample" in the title does not cure look-ahead bias. The strategy must be rebuilt using only information available on each trade date.'
},
{
  id: 'econ-h4', cat: 'econ', verdict: 'reject', level: 'hard',
  title: 'The 2021 R&D tax credit boosted business innovation spending by 38%',
  authors: 'H. Abara, C. Holloway',
  keywords: 'innovation policy; tax credits; R&D; firm behaviour',
  abstract: 'In 2021, Veland introduced a generous tax credit for research and development (R&D). Using tax filings from 3,200 manufacturing firms, we show that reported R&D spending rose by 38% within two years, compared with 3% in the two years before the reform. The increase was concentrated among firms that had previously reported little R&D. Our results imply that R&D tax credits are a highly cost-effective way to stimulate innovation.',
  methods: 'Before–after comparison of reported R&D expenditure from tax returns, 2019–2023. Other cost categories and innovation outputs from the same firms are reported in the appendix.',
  figures: [
    { type: 'bar', title: 'Composition of total operating costs (average firm, $ thousands)', labels: ['2019', '2020', '2021', '2022', '2023'], stacked: true,
      series: [{ name: 'Reported R&D', values: [410, 422, 505, 560, 583] }, { name: 'Engineering & quality control', values: [380, 386, 322, 270, 252] }, { name: 'Other operating costs', values: [2900, 2950, 2985, 3010, 3050] }],
      yMin: 0, yLabel: '$ thousands per firm' },
    { type: 'table', title: 'Appendix: innovation outputs', head: ['Outcome', '2019–2020 average', '2022–2023 average'],
      rows: [['Patent applications per 100 firms', '14.1', '14.4'], ['New product launches per 100 firms', '22', '21'], ['Scientists & engineers employed (per firm)', '6.8', '6.9'], ['R&D + engineering & QC combined', '$799k', '$833k']] }
  ],
  results: 'Reported R&D rose sharply after 2021, especially among firms that had previously reported none.',
  conclusion: 'The tax credit substantially increased business innovation.',
  flaw: 'Relabelling, not new spending',
  explain: 'Look at the stacked bars: as "R&D" grows, "engineering & quality control" shrinks by almost the same amount, and total costs barely move. Firms appear to have re-classified existing activities as R&D to claim the credit, which is a well-known response to such incentives. The real innovation measures in the appendix (patents, product launches, scientific staff) did not change. A simple before–after comparison also has no control group. The evidence shows a change in reporting, not in innovation.'
},
{
  id: 'econ-h5', cat: 'econ', verdict: 'publish', level: 'hard',
  title: 'How price-sensitive is demand for public transport passes? A randomized pricing experiment in six cities',
  authors: 'Y. Sato, E. Kariuki, P. Kerr, A. Mendes',
  keywords: 'demand elasticity; transport policy; field experiment; pricing',
  abstract: 'Cities debating fare cuts need to know how strongly demand responds to price. A regional transit authority randomly assigned 24,000 residents who requested information about monthly passes to one of four discount levels (0%, 15%, 30% or 45% off). Purchase rates rose from 11.8% at full price to 19.6% at 45% off. The implied price elasticity of demand is about −1.1 (95% CI −1.4 to −0.8). Larger discounts reached more low-income residents but reduced revenue per resident contacted. Effects on car use were not measured, and longer-run responses may differ.',
  methods: 'Individual-level randomization stratified by city; preregistered primary outcome (purchase within 30 days, from ticketing records). Elasticity estimated by regression of log purchase rate on log price with city fixed effects.',
  figures: [
    { type: 'bar', title: 'Purchase rate by discount level', labels: ['Full price', '15% off', '30% off', '45% off'],
      series: [{ name: 'Purchased a pass (%)', values: [11.8, 13.9, 16.4, 19.6], err: [0.6, 0.6, 0.7, 0.7] }], yMin: 0, yMax: 25, yLabel: 'Purchased (%)' },
    { type: 'bar', title: 'Who bought: buyers by household income band (%)', labels: ['Full price', '15% off', '30% off', '45% off'], stacked: true,
      series: [{ name: 'Low income', values: [24, 27, 31, 36] }, { name: 'Middle income', values: [46, 45, 44, 42] }, { name: 'High income', values: [30, 28, 25, 22] }], yMin: 0, yMax: 100, yLabel: 'Share of buyers (%)' },
    { type: 'box', title: 'City-level purchase rates at full price vs 45% off', yLabel: 'Purchase rate (%)', style: 'strip',
      groups: [{ name: 'Full price (6 cities)', points: [10.1, 11.2, 11.9, 12.4, 12.6, 12.5] }, { name: '45% off (6 cities)', points: [17.5, 18.8, 19.4, 20.3, 20.9, 20.7] }], yMin: 0, yMax: 25 }
  ],
  results: 'The response was similar in all six cities. Revenue per resident contacted was highest at the 15% discount.',
  conclusion: 'Demand for monthly passes is moderately price-sensitive in this population, and discounts shift buyers toward lower-income households.',
  flaw: 'Sound paper',
  explain: 'Randomized prices, a preregistered outcome from ticketing records (not self-report), a sensible elasticity estimate with an interval, and consistent results across cities. The authors state the trade-off (more buyers, less revenue) and limits (no data on car use, short run). Note the sample is people who asked about passes, and the conclusion says "in this population". Appropriately careful. Publish.'
}
);
