/* Economics & Business desk. Every company, city, author and number is fictional. */
PAPERS.push(
{
  id: 'econ-1', cat: 'econ', verdict: 'reject',
  title: 'Coffee shops as engines of growth: café density predicts national GDP',
  authors: 'M. Albrecht, R. Oyelaran',
  keywords: 'economic growth; service sector; urban amenities',
  abstract: 'Using 12 years of national data for the Republic of Veland, we find a striking relationship between the number of coffee shops and gross domestic product (r = 0.97, p < 0.001). Each additional thousand coffee shops is associated with about $80 billion in extra GDP. We recommend tax incentives for new cafés as a growth strategy.',
  methods: 'Annual counts of licensed coffee shops and real GDP, 2013–2024. Pearson correlation and simple linear regression of GDP on café count.',
  figures: [
    { type: 'line', title: 'Coffee shops and GDP move together', x: [2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
      series: [
        { name: 'Coffee shops (thousands, left axis)', values: [4.1, 4.5, 5.0, 5.4, 5.9, 6.3, 6.8, 7.0, 7.6, 8.4, 9.1, 9.8] },
        { name: 'GDP ($ trillion, right axis)', values: [1.52, 1.57, 1.61, 1.66, 1.72, 1.77, 1.81, 1.74, 1.86, 1.93, 1.98, 2.04], axis: 2 }
      ], yLabel: 'Coffee shops (thousands)', y2: { label: 'GDP ($ trillion)', min: 1.4, max: 2.1 }, yMin: 3, yMax: 10 },
    { type: 'table', title: 'Correlation analyses', head: ['Analysis', 'r', 'p'],
      rows: [['Levels (as in abstract)', '0.97', '< 0.001'], ['Year-to-year changes (supplement)', '0.08', '0.82']] }
  ],
  results: 'The two series track each other closely, apart from a GDP dip in 2020.',
  conclusion: 'Expanding the café sector will raise national output.',
  flaw: 'Spurious correlation between two trends (with a dual-axis chart)',
  explain: 'Almost anything that grows over time correlates with GDP: population, phone ownership, the age of the authors. Two upward trends give a high r without any link between them. The supplement shows the real test: when you look at year-to-year changes, the correlation vanishes (r = 0.08). The dual-axis chart helps the illusion, because each axis was scaled so the lines sit on top of each other. And the causation could easily run the other way: a richer economy supports more cafés.'
},
{
  id: 'econ-2', cat: 'econ', verdict: 'reject',
  title: 'Dropping out pays: college dropouts are overrepresented among billion-dollar founders',
  authors: 'J. Whitfield, A. Basu',
  keywords: 'entrepreneurship; education; venture capital',
  abstract: 'We examined the education of founders of 50 privately held start-ups valued above $1 billion. 34% of these founders left university without a degree, compared with 8% of the general working-age population. Leaving university appears to foster the risk-taking needed for extraordinary success. Ambitious students should consider dropping out.',
  methods: 'Founders identified from public company profiles of 50 "unicorn" companies. Education coded from biographies.',
  figures: [
    { type: 'bar', title: 'Share of people who left university without a degree', labels: ['Working-age population', 'Unicorn founders'],
      series: [{ name: '%', values: [8, 34] }], yMin: 0, yMax: 40, unit: '%', valueLabels: true, yLabel: '%' },
    { type: 'table', title: 'Sample', head: ['Group', 'Included?'],
      rows: [['Founders of companies worth > $1 billion', 'Yes (n = 50 companies)'], ['Founders whose companies failed', 'No'], ['Founders of small or medium firms', 'No'], ['Dropouts who never founded a company', 'No']] }
  ],
  results: 'The overrepresentation of dropouts was consistent across technology and consumer sectors.',
  conclusion: 'Dropping out of university increases the chance of founding a highly successful company.',
  flaw: 'Survivorship bias',
  explain: 'The study only looks at the winners. To know whether dropping out helps, you would need to compare all dropouts who started companies (most of which failed) with all graduates who did. Risk-takers are over-represented among both the biggest successes and the biggest failures, so a sample of only the survivors tells you nothing about the odds. The comparison group (all working-age adults) is also not a fair one.'
},
{
  id: 'econ-3', cat: 'econ', verdict: 'publish',
  title: 'Minimum wage increases and restaurant employment: evidence from a border-county comparison',
  authors: 'E. Fontaine, K. Haruna, L. Bauer',
  keywords: 'minimum wage; labour markets; difference-in-differences',
  abstract: 'In January 2022, the province of Eastmoor raised its minimum wage by 15% while neighbouring Westmoor did not. Comparing restaurant employment in 64 border counties on either side, we estimate the effect on employment at −0.4% (95% CI −1.9% to +1.1%). Employment trends were parallel for eight quarters before the change. We find no evidence of a large employment loss, though effects smaller than about 2% cannot be ruled out.',
  methods: 'Difference-in-differences with county and quarter fixed effects; standard errors clustered by county. Pre-trends tested formally. Data from payroll tax records.',
  figures: [
    { type: 'line', title: 'Restaurant employment index (2021 Q4 = 100)',
      x: ['20Q1', '20Q3', '21Q1', '21Q3', '21Q4', '22Q1', '22Q3', '23Q1', '23Q3'],
      series: [
        { name: 'Eastmoor (raised wage)', values: [98.1, 98.6, 99.0, 99.6, 100, 100.3, 100.9, 101.2, 101.8] },
        { name: 'Westmoor (no change)', values: [98.0, 98.7, 99.1, 99.5, 100, 100.5, 101.0, 101.5, 102.1] }
      ], vline: { at: 4, label: 'Wage increase' }, yLabel: 'Index', yMin: 96, yMax: 104 },
    { type: 'table', title: 'Estimates', head: ['Model', 'Effect on employment', '95% CI'],
      rows: [['Main specification', '−0.4%', '−1.9% to +1.1%'], ['Excluding largest county', '−0.3%', '−1.9% to +1.3%'], ['Hours worked instead of jobs', '−0.7%', '−2.4% to +1.0%'], ['Placebo: fake change in 2021 Q1', '+0.1%', '−1.4% to +1.6%']] }
  ],
  results: 'Average restaurant wages rose 9.8% in Eastmoor relative to Westmoor. Results were similar across robustness checks, and the placebo test found no effect.',
  conclusion: 'The 15% increase raised pay without a detectable large fall in restaurant employment. Small effects cannot be excluded, and results may not generalise to larger increases.',
  flaw: 'Sound paper',
  explain: 'This design compares similar neighbouring areas, shows the trends were parallel before the policy (the key assumption), runs a placebo test, checks robustness, and reports a confidence interval rather than just "no effect". The conclusion is carefully worded: "no detectable large loss", not "minimum wages never cost jobs". Publish.'
},
{
  id: 'econ-4', cat: 'econ', verdict: 'reject',
  title: 'The Apex Growth Fund consistently outperforms the market',
  authors: 'Apex Research Division: T. Calloway, S. Imre',
  keywords: 'asset management; active investing; fund performance',
  abstract: 'Active fund managers are often said to underperform passive index funds. We show the opposite for the Apex Growth Fund: over 2021–2022, $100 invested in the fund grew to $127, while the same amount in the broad market index grew to only $102. Apex\'s disciplined approach consistently beats the market.',
  methods: 'Total returns from fund reports. Benchmark: national broad-market index with dividends reinvested. Two authors are employees of Apex.',
  figures: [
    { type: 'line', title: 'Growth of $100, January 2021 to December 2022', x: ['Jan 21', 'Jun 21', 'Dec 21', 'Jun 22', 'Dec 22'],
      series: [{ name: 'Apex Growth Fund', values: [100, 114, 131.5, 124, 127.4] }, { name: 'Market index', values: [100, 112, 125.4, 108, 102.1] }],
      yLabel: '$', yMin: 95, yMax: 135 },
    { type: 'table', title: 'Annual returns, 2015–2024 (appendix)', head: ['Year', 'Apex (%)', 'Index (%)'],
      rows: [['2015', '1.2', '0.5'], ['2016', '6.5', '11.2'], ['2017', '14.0', '20.1'], ['2018', '−9.8', '−5.2'], ['2019', '18.1', '28.3'], ['2020', '10.2', '17.1'], ['2021', '31.5', '25.4'], ['2022', '−3.1', '−18.6'], ['2023', '12.0', '24.2'], ['2024', '8.0', '23.0'],
        { bold: true, cells: ['$100 → (10 yrs)', '$222', '$298'] }] }
  ],
  results: 'Apex outperformed the index by 25 percentage points over the study window.',
  conclusion: 'Investors should prefer the Apex Growth Fund over passive index funds.',
  flaw: 'Cherry-picked time window (and a conflict of interest)',
  explain: 'The headline uses only 2021–2022, the two years that flatter Apex. The paper\'s own appendix shows that over ten years Apex beat the index in only 3 of 10 years, and $100 grew to $222 versus $298 in the index (about 8.3% vs 11.5% a year). "Consistently" is the opposite of what the data show. The authors also work for the fund, which should be disclosed prominently and makes cherry-picking even more of a concern.'
},
{
  id: 'econ-5', cat: 'econ', verdict: 'reject',
  title: 'Brand Lumo dominates customer satisfaction in the home-appliance market',
  authors: 'F. Oduya, C. Brandt',
  keywords: 'marketing; customer satisfaction; consumer surveys',
  abstract: 'We surveyed 450 customers (150 per brand) of three leading appliance brands on a 0–10 satisfaction scale. Lumo achieved the highest score (8.21), clearly ahead of Novex (8.12) and Kaldor (8.07). Lumo\'s dominance in customer satisfaction suggests a durable competitive advantage.',
  methods: 'Online survey, 150 recent buyers per brand. Satisfaction on 0–10 scale; standard deviation 1.4 in each group. One-way ANOVA.',
  figures: [
    { type: 'bar', title: 'Average satisfaction score', labels: ['Lumo', 'Novex', 'Kaldor'],
      series: [{ name: 'Score', values: [8.21, 8.12, 8.07] }], yMin: 8.0, yMax: 8.25, yLabel: 'Satisfaction (0–10)', valueLabels: true },
    { type: 'table', title: 'Statistical test', head: ['Test', 'Result'],
      rows: [['One-way ANOVA across brands', 'F = 0.39, p = 0.68'], ['Standard error of each mean', '≈ 0.11']] }
  ],
  results: 'Lumo\'s bar is roughly three times taller than Kaldor\'s.',
  conclusion: 'Lumo is the clear market leader in satisfaction.',
  flaw: 'Truncated y-axis and a non-significant difference',
  explain: 'The y-axis runs from 8.00 to 8.25, so a 0.14-point gap on a 10-point scale looks like a tripling. Each mean has a standard error of about 0.11 (1.4 / √150), so the differences are smaller than the noise, and the paper\'s own ANOVA gives p = 0.68. All three brands are statistically tied. Drawn with an axis starting at 0, the bars would look identical.'
},
{
  id: 'econ-6', cat: 'econ', verdict: 'publish',
  title: 'Adding a premium "decoy" plan modestly increases mid-tier subscriptions: a randomized field experiment',
  authors: 'Y. Sato, M. Delgado, P. Kerr',
  keywords: 'behavioural economics; decoy effect; field experiment; pricing',
  abstract: 'We randomly assigned 60,000 visitors of a fictional music-streaming site to see either two plans (Basic, Standard) or three (Basic, Standard, Premium). The preregistered primary outcome was purchase of the Standard plan. Standard purchases were 3.1% with the premium option versus 2.8% without (difference 0.30 points, 95% CI 0.03 to 0.57). Total revenue per visitor did not differ significantly.',
  methods: 'Visitor-level randomization (30,000 per arm), preregistered hypothesis and analysis plan, one primary outcome, 4-week run fixed in advance.',
  figures: [
    { type: 'bar', title: 'Standard-plan purchase rate', labels: ['Two plans', 'Three plans (with Premium)'],
      series: [{ name: '%', values: [2.8, 3.1] }], yMin: 0, yMax: 4, unit: '%', valueLabels: true, yLabel: 'Purchased Standard (%)' },
    { type: 'table', title: 'Outcomes', head: ['', 'Two plans', 'Three plans', 'Difference (95% CI)'],
      rows: [['Standard purchases', '840 / 30,000', '930 / 30,000', '+0.30 pts (0.03 to 0.57)'], ['Premium purchases', '—', '96', '—'], ['Revenue per visitor', '$0.41', '$0.44', '+$0.03 (−0.01 to +0.07)']] }
  ],
  results: 'The effect is statistically significant but small; the lower bound of the interval is close to zero.',
  conclusion: 'A premium option slightly increases Standard-plan purchases on this site. The size of the effect is uncertain and may differ in other markets.',
  flaw: 'Sound paper',
  explain: 'Randomized, large, preregistered, one primary outcome, fixed duration (no stopping when the result looks good), the axis starts at zero, and the authors honestly say the effect is small and uncertain, including that revenue did not change significantly. That is good reporting. Publish.'
},
{
  id: 'econ-7', cat: 'econ', verdict: 'reject',
  title: 'Play to grow: office ping-pong tables boost start-up revenue growth',
  authors: 'D. Marchetti, H. Kwon',
  keywords: 'workplace culture; start-ups; productivity',
  abstract: 'Among 120 start-ups, firms with a ping-pong table grew revenue by 48% per year versus 19% for firms without one (p < 0.001). Play spaces appear to spark creativity and collaboration. Founders should invest in recreational facilities to accelerate growth.',
  methods: 'Cross-sectional survey of 120 start-ups. Ping-pong ownership and revenue growth self-reported. Date of table purchase also recorded.',
  figures: [
    { type: 'bar', title: 'Annual revenue growth', labels: ['No table (n=74)', 'Ping-pong table (n=46)'],
      series: [{ name: '%', values: [19, 48] }], yMin: 0, unit: '%', valueLabels: true, yLabel: 'Revenue growth (%)' },
    { type: 'table', title: 'When were the tables bought?', head: ['Timing of purchase', 'Firms'],
      rows: [['Within 6 months after a large funding round', '36 (78%)'], ['Before any funding', '4 (9%)'], ['Other / unknown', '6 (13%)']] }
  ],
  results: 'The association held after adjusting for firm age.',
  conclusion: 'Ping-pong tables cause faster growth.',
  flaw: 'Reverse causation / confounding',
  explain: 'Look at when the tables were bought: 78% right after a big funding round. Money and growth buy ping-pong tables, not the other way round. Funding is a confounder that drives both table purchases and revenue growth. A cross-sectional survey cannot establish that the table caused anything.'
},
{
  id: 'econ-8', cat: 'econ', verdict: 'reject',
  title: 'A decade of prosperity: wages in Corvania rose 25% between 2014 and 2024',
  authors: 'B. Lindahl, R. Mwale',
  keywords: 'wages; living standards; labour economics',
  abstract: 'Using national payroll data, we show that average weekly wages in Corvania rose from 800 to 1,000 crowns between 2014 and 2024, an increase of 25%. Workers are substantially better off than a decade ago, and concerns about stagnating living standards are unfounded.',
  methods: 'Average nominal weekly earnings from payroll tax records. Consumer Price Index (CPI) reported in the appendix.',
  figures: [
    { type: 'line', title: 'Average weekly wage (crowns)', x: [2014, 2016, 2018, 2020, 2022, 2024],
      series: [{ name: 'Wage', values: [800, 838, 880, 915, 955, 1000] }], yLabel: 'Crowns per week', yMin: 750, yMax: 1050 },
    { type: 'table', title: 'Appendix: prices', head: ['Year', 'CPI (2014 = 100)'],
      rows: [['2014', '100'], ['2016', '106'], ['2018', '112'], ['2020', '117'], ['2022', '126'], ['2024', '131']] }
  ],
  results: 'Wages grew in every period measured.',
  conclusion: 'Workers\' living standards have improved substantially.',
  flaw: 'Nominal vs real: inflation ignored',
  explain: 'Prices rose 31% over the same period (CPI 100 → 131), faster than wages (25%). In real terms, 1,000 crowns in 2024 buys what about 763 crowns bought in 2014, so real wages fell by about 4.6%. The data in the paper\'s own appendix contradict its conclusion. Always ask whether money figures are adjusted for inflation.'
},
{
  id: 'econ-9', cat: 'econ', verdict: 'publish',
  title: 'Effects of a housing voucher lottery on adult earnings: five-year follow-up',
  authors: 'A. Kovač, N. Gutierrez, S. Iwu',
  keywords: 'housing policy; natural experiment; lottery; earnings',
  abstract: 'Because demand exceeded supply, the city of Harlow allocated housing vouchers by lottery among 4,000 applicants. Comparing lottery winners and losers, we find no detectable effect on adult earnings after five years (+$310, 95% CI −$420 to +$1,040). Winners reported less housing insecurity. Effects on children are a priority for future work.',
  methods: 'Random lottery (2,000 winners, 2,000 non-winners). Intention-to-treat comparisons using tax records (98% matched). Baseline characteristics compared to check balance.',
  figures: [
    { type: 'table', title: 'Baseline balance', head: ['', 'Winners', 'Non-winners'],
      rows: [['Age', '34.2', '34.5'], ['Earnings before lottery', '$18,950', '$19,080'], ['Children in household', '1.8', '1.8'], ['Employed', '61%', '60%']] },
    { type: 'forest', title: 'Effect of winning the lottery (year 5)', ref: 0, xMin: -1500, xMax: 1500, ticks: [-1000, 0, 1000], estLabel: '$ [95% CI]', xLabel: 'Difference in annual earnings ($)',
      rows: [{ label: 'All adults', est: 310, lo: -420, hi: 1040 }, { label: 'Women', est: 380, lo: -490, hi: 1250 }, { label: 'Men', est: 150, lo: -1180, hi: 1480 }] }
  ],
  results: 'Housing insecurity was lower among winners (11% vs 24% reporting a missed rent payment). Earnings effects were small and not statistically significant.',
  conclusion: 'Housing vouchers improved housing stability but did not detectably change adult earnings within five years.',
  flaw: 'Sound paper',
  explain: 'A lottery is as good as a randomized experiment, and the baseline table confirms the groups were similar. Analysis is intention-to-treat, data come from tax records rather than self-report, and the authors honestly report a null earnings result with its confidence interval. Null findings from strong designs are valuable. Publish.'
},
{
  id: 'econ-10', cat: 'econ', verdict: 'reject',
  title: 'Pinehaven overtakes Larkport as the nation\'s leading start-up hub',
  authors: 'O. Sandoval, T. Reiter',
  keywords: 'innovation; regional economics; entrepreneurship',
  abstract: 'Between 2022 and 2024, the number of venture-backed start-ups in Pinehaven grew by 400%, compared with just 30% in Larkport, the traditional centre of the industry. Pinehaven is now the fastest-growing and leading start-up hub in the country.',
  methods: 'Counts of venture-backed start-ups registered in each city, 2022 and 2024.',
  figures: [
    { type: 'bar', title: 'Start-up growth, 2022–2024', labels: ['Larkport', 'Pinehaven'],
      series: [{ name: '% growth', values: [30, 400] }], yMin: 0, unit: '%', valueLabels: true, yLabel: 'Growth (%)' },
    { type: 'table', title: 'Raw counts', head: ['City', '2022', '2024'], rows: [['Larkport', '500', '650'], ['Pinehaven', '2', '10']] }
  ],
  results: 'Pinehaven\'s growth rate was more than 13 times Larkport\'s.',
  conclusion: 'Pinehaven has become the country\'s leading start-up hub.',
  flaw: 'Percentages on a tiny base',
  explain: 'Pinehaven went from 2 start-ups to 10. Larkport added 150 new start-ups, almost 19 times more than Pinehaven\'s entire total. Percentage growth from a very small base is easy to make huge, and "fastest-growing" is not the same as "leading". The raw counts in the table tell the real story.'
}
);
