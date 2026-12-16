/* Statistics desk: the boss level. Every author, place and number is fictional. */
PAPERS.push(
{
  id: 'stat-1', cat: 'stats', verdict: 'reject',
  title: 'Shockwave therapy outperforms keyhole surgery for kidney stones',
  authors: 'L. Carver, D. Ananda',
  keywords: 'urology; observational data; treatment comparison',
  abstract: 'We compared 700 patients treated for kidney stones with either keyhole surgery (Treatment A) or shockwave therapy (Treatment B). Success rates were 80.3% for shockwave therapy versus 76.0% for surgery. Shockwave therapy is the more effective treatment and should be preferred.',
  methods: 'Retrospective records, 350 patients per treatment. Doctors chose the treatment. Results by stone size in the appendix.',
  figures: [
    { type: 'bar', title: 'Overall success rate', labels: ['A: Keyhole surgery', 'B: Shockwave'],
      series: [{ name: '%', values: [76.0, 80.3] }], yMin: 0, yMax: 100, unit: '%', valueLabels: true, yLabel: 'Success (%)' },
    { type: 'table', title: 'Appendix: success by stone size', head: ['Stone size', 'A: Surgery', 'B: Shockwave'],
      rows: [['Small stones', '76/82 (92.7%)', '220/255 (86.3%)'], ['Large stones', '190/268 (70.9%)', '61/95 (64.2%)'], { bold: true, cells: ['All', '266/350 (76.0%)', '281/350 (80.3%)'] }] }
  ],
  results: 'Shockwave therapy had the higher overall success rate.',
  conclusion: 'Shockwave therapy is more effective than surgery.',
  flaw: 'Simpson\'s paradox (confounding by stone size)',
  explain: 'Surgery wins for small stones (92.7% vs 86.3%) and for large stones (70.9% vs 64.2%), yet loses overall. How? Doctors sent most difficult large stones to surgery (268 of 350) and most easy small stones to shockwave (255 of 350). Shockwave\'s overall rate is flattered by getting the easy cases. When a third factor (stone size) affects both the treatment choice and the outcome, pooled numbers can point the wrong way.'
},
{
  id: 'stat-2', cat: 'stats', verdict: 'reject',
  title: 'A 99%-accurate screening test for Varn disease: positive results should lead directly to surgery',
  authors: 'M. Hollis, R. Tanaka',
  keywords: 'screening; diagnostic tests; decision-making',
  abstract: 'Our new blood test detects the rare Varn disease with 99% sensitivity and 99% specificity. A patient who tests positive therefore has a 99% chance of having the disease. Because untreated Varn disease is serious, we recommend that all positive patients proceed directly to surgery without further testing.',
  methods: 'Accuracy established in 2,000 known cases and controls. Population prevalence of Varn disease: 1 in 1,000. Surgery carries a 2% risk of serious complications.',
  figures: [
    { type: 'table', title: 'What happens when 100,000 people are screened', head: ['', 'Test positive', 'Test negative', 'Total'],
      rows: [['Have Varn disease', '99', '1', '100'], ['Do not have it', '999', '98,901', '99,900'], { bold: true, cells: ['Total', '1,098', '98,902', '100,000'] }] },
    { type: 'bar', title: 'Who tests positive (out of 100,000 screened)', labels: ['True positives', 'False positives'],
      series: [{ name: 'People', values: [99, 999] }], yMin: 0, yLabel: 'People', valueLabels: true }
  ],
  results: 'Sensitivity and specificity were both 99%.',
  conclusion: 'A positive result means a 99% chance of disease; proceed to surgery.',
  flaw: 'Base-rate neglect',
  explain: 'The paper\'s own table shows it: of 1,098 people who test positive, only 99 actually have the disease, about 9%. Because the disease is rare (1 in 1,000), the 1% false-positive rate applied to 99,900 healthy people produces ten times more false alarms than true cases. Sending all positives to surgery would put about 1,000 healthy people through an operation with a 2% complication risk for every 99 real cases. A confirmatory test is essential.'
},
{
  id: 'stat-3', cat: 'stats', verdict: 'publish',
  title: 'How well do bootstrap confidence intervals cover the median of skewed income data? A simulation study',
  authors: 'A. Petrovic, K. Ndiaye, J. Olsen',
  keywords: 'bootstrap; confidence intervals; simulation; robust statistics',
  abstract: 'We simulated 5,000 datasets from right-skewed income distributions at sample sizes of 50, 100 and 500 and computed nominal 95% confidence intervals for the median using three methods. The BCa bootstrap achieved coverage of 93.9%, 94.6% and 95.0%; the simple percentile bootstrap 92.1%, 94.0% and 94.8%; a normal approximation under-covered at small n (89.5%). We recommend BCa intervals, with caution below n = 100.',
  methods: 'Three skewed distributions (log-normal, gamma, a mixture). 2,000 bootstrap resamples per dataset. Monte Carlo standard error of each coverage estimate about 0.3 points. Code published.',
  figures: [
    { type: 'line', title: 'Actual coverage of nominal 95% intervals', x: ['n = 50', 'n = 100', 'n = 500'],
      series: [
        { name: 'BCa bootstrap', values: [93.9, 94.6, 95.0] },
        { name: 'Percentile bootstrap', values: [92.1, 94.0, 94.8] },
        { name: 'Normal approximation', values: [89.5, 91.8, 94.1] },
        { name: 'Target (95%)', values: [95, 95, 95], dashed: true, noDots: true }
      ], yLabel: 'Coverage (%)', yMin: 88, yMax: 96 }
  ],
  results: 'All methods improve with sample size; BCa is closest to nominal throughout.',
  conclusion: 'For medians of skewed data, BCa bootstrap intervals are preferable; no method is fully reliable at n = 50.',
  flaw: 'Sound paper',
  explain: 'A methods paper done properly: several realistic distributions, enough simulations that the Monte Carlo error is small (about 0.3 points), a fair comparison of methods, code shared, and the authors honestly flag where their recommended method still falls short. The narrow y-axis is fine here because the differences of interest are a few points of coverage and the values are labelled. Publish.'
},
{
  id: 'stat-4', cat: 'stats', verdict: 'reject',
  title: 'Playtime strongly predicts in-game spending in mobile games (r = 0.82)',
  authors: 'T. Brandt, S. Kaur',
  keywords: 'game analytics; correlation; consumer behaviour',
  abstract: 'Among 20 players of a fictional mobile game, weekly playtime was strongly correlated with spending on in-app purchases (r = 0.82, p < 0.001). Increasing playtime is the key lever for increasing revenue from every player.',
  methods: 'Weekly playtime and spending for 20 randomly selected players. Pearson correlation. One player\'s values are noted in the appendix.',
  figures: [
    { type: 'scatter', title: 'Playtime vs spending (20 players)',
      groups: [{ name: 'Player', points: [[12.3, 29], [12.4, 16], [16.6, 50], [13.8, 14], [11.4, 23], [6.5, 57], [19.9, 7], [17.5, 38], [8.9, 21], [14.1, 30], [14.3, 41], [4.4, 47], [19.7, 58], [13.0, 7], [2.1, 12], [18.9, 22], [8.6, 54], [7.7, 35], [9.8, 9], [60, 200, 'Player #20']] }],
      fit: 'all', xLabel: 'Hours played per week', yLabel: 'Spending per week ($)', xMin: 0, xMax: 65, yMin: 0, yMax: 220 },
    { type: 'table', title: 'Appendix', head: ['Analysis', 'r'],
      rows: [['All 20 players', '0.82'], ['Excluding player #20 (60 h/week, $200/week)', '−0.03']] }
  ],
  results: 'The correlation was strong and statistically significant.',
  conclusion: 'More playtime leads to more spending for all players.',
  flaw: 'One outlier creates the whole correlation',
  explain: 'Look at the scatter plot: 19 players form a shapeless cloud, and one extreme player (60 hours, $200) sits far away. That single point creates the entire correlation; without it, r = −0.03. A correlation coefficient summarises a whole dataset in one number and can be completely driven by one point. Always plot the data. Also, even a real correlation would not show that more playtime causes spending.'
},
{
  id: 'stat-5', cat: 'stats', verdict: 'publish',
  title: 'A one-page checkout increases completed purchases: a preregistered group-sequential A/B test',
  authors: 'N. Fischer, O. Adeyemi',
  keywords: 'A/B testing; sequential analysis; e-commerce',
  abstract: 'We randomized visitors of a fictional online store to a one-page or the existing three-page checkout. The test was designed with three planned interim analyses and O\'Brien–Fleming stopping boundaries to keep the overall false-positive rate at 5%. At the second planned look (84,000 visitors), the result crossed the boundary (z = 2.96 vs boundary 2.80): purchase completion was 4.2% versus 3.8% (relative increase 10.5%, 95% CI 3.4–18.1%).',
  methods: 'Sample size, number of looks, boundaries and primary metric registered before launch. Randomization by visitor ID. Interim analyses done only at the planned points.',
  figures: [
    { type: 'line', title: 'Test statistic at each planned look vs stopping boundary', x: ['Look 1 (42k)', 'Look 2 (84k)', 'Look 3 (126k, planned)'],
      series: [{ name: 'Observed z', values: [1.71, 2.96, null] }, { name: 'O\'Brien–Fleming boundary', values: [3.47, 2.80, 2.29], dashed: true }],
      yLabel: 'z statistic', yMin: 0, yMax: 4 },
    { type: 'table', title: 'Result at stopping', head: ['', 'Three-page (control)', 'One-page'],
      rows: [['Visitors', '42,000', '42,000'], ['Purchases', '1,596 (3.8%)', '1,764 (4.2%)'], ['Average order value', '$54.10', '$53.80']] }
  ],
  results: 'Order value did not change. No technical errors increased.',
  conclusion: 'The one-page checkout increases purchase completion by roughly 10% relative.',
  flaw: 'Sound paper',
  explain: 'Compare this with the "background music" paper that peeked until p < 0.05. Here, the looks were planned in advance with stricter boundaries early on (3.47 at look 1), which keeps the overall false-positive rate at 5%. The test stopped exactly as the plan allowed. Sequential testing done properly is efficient and valid. Publish.'
},
{
  id: 'stat-6', cat: 'stats', verdict: 'reject',
  title: 'The rookie award curse: winning Rookie of the Year causes complacency',
  authors: 'B. Fairweather, C. Ito',
  keywords: 'sports analytics; performance; psychology',
  abstract: 'Over 30 seasons of a fictional basketball league, 85% of Rookie of the Year winners performed worse in their second season. Winning the award appears to cause complacency, and teams should consider downplaying individual awards.',
  methods: 'Comparison of each winner\'s first- and second-season scoring. Comparison group (top-10 rookies who did not win) in the appendix.',
  figures: [
    { type: 'bar', title: 'Share whose scoring dropped in season 2', labels: ['Award winners', 'Top-10 rookies who did not win'],
      series: [{ name: '%', values: [85, 82] }], yMin: 0, yMax: 100, unit: '%', valueLabels: true, yLabel: 'Declined in season 2 (%)' },
    { type: 'table', title: 'Average points per game', head: ['Group', 'Season 1', 'Season 2'],
      rows: [['Award winners', '21.4', '18.9'], ['Top-10 non-winners', '16.8', '14.9'], ['All rookies', '8.2', '8.6']] }
  ],
  results: 'The decline was consistent across decades.',
  conclusion: 'The award causes worse performance.',
  flaw: 'Regression to the mean',
  explain: 'An outstanding first season usually includes some luck (good health, hot shooting), and luck does not repeat reliably, so top performers tend to drift back toward their average. The appendix confirms it: top rookies who did not win the award declined almost as often (82%). Meanwhile, rookies overall improved slightly. The "curse" is just regression to the mean, not the award.'
},
{
  id: 'stat-7', cat: 'stats', verdict: 'reject',
  title: 'Reading tutoring has no effect on children\'s reading scores',
  authors: 'E. Morrow, T. Owusu',
  keywords: 'education; null results; statistical inference',
  abstract: 'We randomized 60 struggling readers to weekly tutoring or usual teaching for one term. Tutored children gained 11 points more on a reading test, but the difference was not statistically significant (p = 0.12). This study proves that tutoring has no effect, and schools should stop funding it.',
  methods: '30 children per group. Reading test with SD of about 27 points. No power calculation.',
  figures: [
    { type: 'forest', title: 'Effect of tutoring on reading score', ref: 0, xMin: -10, xMax: 30, ticks: [-10, 0, 10, 20, 30], estLabel: 'Points [95% CI]',
      rows: [{ label: 'Tutoring vs usual teaching', est: 11, lo: -3, hi: 25 }] },
    { type: 'table', title: 'Context', head: ['Item', 'Value'],
      rows: [['Smallest effect educators consider worthwhile', '5 points'], ['Effect needed for 80% power with n = 30 per group', 'about 20 points']] }
  ],
  results: 'The difference was not significant.',
  conclusion: 'Tutoring does not work.',
  flaw: '"Not significant" treated as "proven no effect"',
  explain: 'p = 0.12 means the study could not rule out zero, not that it proved zero. The confidence interval runs from −3 to +25 points: the data are compatible with no effect, but also with a large benefit far above the 5-point threshold educators care about. The study was simply too small to detect anything less than about 20 points. "Absence of evidence is not evidence of absence." The honest conclusion: inconclusive, needs a larger trial.'
},
{
  id: 'stat-8', cat: 'stats', verdict: 'publish',
  title: 'Supervised exercise for knee osteoarthritis pain: a meta-analysis of nine randomized trials',
  authors: 'R. Lindqvist, P. Mahlangu, S. Weber',
  keywords: 'meta-analysis; osteoarthritis; exercise therapy',
  abstract: 'We searched databases and trial registries for randomized trials of supervised exercise for knee osteoarthritis (protocol registered in advance). Nine trials (1,840 patients) met the criteria. Exercise reduced pain by a standardised mean difference of −0.35 (95% CI −0.47 to −0.23), a small-to-moderate effect. Heterogeneity was low (I² = 12%) and there was no sign of publication bias. Restricting to trials at low risk of bias gave a similar result (−0.31).',
  methods: 'Two reviewers independently screened studies and assessed risk of bias. Random-effects model. Funnel-plot asymmetry test (Egger p = 0.64). Unpublished registered trials included where results were available.',
  figures: [
    { type: 'forest', title: 'Effect on pain (standardised mean difference)', ref: 0, xMin: -1.2, xMax: 0.5, ticks: [-1, -0.5, 0, 0.5], estLabel: 'SMD [95% CI]', xLabel: '← favours exercise · SMD · favours control →',
      rows: [
        { label: 'Trial 1 (n=120)', est: -0.42, lo: -0.78, hi: -0.06 }, { label: 'Trial 2 (n=310)', est: -0.31, lo: -0.53, hi: -0.09 },
        { label: 'Trial 3 (n=88)', est: -0.55, lo: -0.98, hi: -0.12 }, { label: 'Trial 4 (n=240)', est: -0.22, lo: -0.47, hi: 0.03 },
        { label: 'Trial 5 (n=150)', est: -0.48, lo: -0.80, hi: -0.16 }, { label: 'Trial 6 (n=402)', est: -0.29, lo: -0.49, hi: -0.09 },
        { label: 'Trial 7 (n=96)', est: -0.12, lo: -0.52, hi: 0.28 }, { label: 'Trial 8 (n=210)', est: -0.40, lo: -0.67, hi: -0.13 },
        { label: 'Trial 9 (n=224)', est: -0.38, lo: -0.64, hi: -0.12 },
        { label: 'Pooled (random effects)', est: -0.35, lo: -0.47, hi: -0.23, overall: true }
      ] }
  ],
  results: 'All trials pointed in the same direction; two smaller ones were individually non-significant.',
  conclusion: 'Supervised exercise produces a small-to-moderate reduction in knee osteoarthritis pain.',
  flaw: 'Sound paper',
  explain: 'A good meta-analysis: preregistered protocol, comprehensive search including registries (which reduces publication bias), duplicate screening, risk-of-bias assessment, low heterogeneity, a bias test, and a sensitivity analysis. The effect size is described honestly as "small-to-moderate". Publish.'
},
{
  id: 'stat-9', cat: 'stats', verdict: 'reject',
  title: 'Diabetes protects against gallbladder disease: evidence from hospital patients',
  authors: 'F. Okafor, J. Delgado',
  keywords: 'epidemiology; hospital data; selection bias',
  abstract: 'Among 12,000 hospital inpatients, those with diabetes were 40% less likely to have gallbladder disease than those without (odds ratio 0.60, p < 0.001). Diabetes, or its treatment, may protect against gallbladder disease.',
  methods: 'All inpatients at three hospitals in 2023. Each patient was admitted because of at least one condition. Population-based comparison in the appendix.',
  figures: [
    { type: 'bar', title: 'Gallbladder disease among inpatients', labels: ['No diabetes', 'Diabetes'],
      series: [{ name: '%', values: [18, 11.6] }], yMin: 0, yMax: 25, unit: '%', valueLabels: true, yLabel: 'With gallbladder disease (%)' },
    { type: 'table', title: 'Appendix: population survey (not hospitalised)', head: ['Group', 'Gallbladder disease', 'Odds ratio'],
      rows: [['No diabetes', '4.1%', '1.0 (reference)'], ['Diabetes', '4.3%', '1.05 (0.88–1.25)']] }
  ],
  results: 'The inverse association was robust to adjustment for age and sex.',
  conclusion: 'Diabetes protects against gallbladder disease.',
  flaw: 'Berkson\'s paradox (selection bias)',
  explain: 'People end up in hospital because they have some condition. If a patient does not have diabetes, something else (such as gallbladder disease) likely put them there; if they do have diabetes, that alone can explain the admission. Selecting only hospitalised people therefore creates a negative link between two conditions that are unrelated in the population. The appendix confirms it: in the general population there is no association (odds ratio 1.05).'
},
{
  id: 'stat-10', cat: 'stats', verdict: 'reject',
  title: 'The typical household in Glimmerton earns $142,000 a year',
  authors: 'Glimmerton Development Board',
  keywords: 'income; descriptive statistics; housing policy',
  abstract: 'Based on tax records for all 2,000 households, average household income in the town of Glimmerton is $142,000. The typical resident is therefore affluent, and affordable-housing programmes are not needed.',
  methods: 'Arithmetic mean of household income. Distribution summary in the appendix.',
  figures: [
    { type: 'bar', title: 'Households by annual income', labels: ['< $30k', '$30–60k', '$60–90k', '$90–150k', '$150k–1M', '> $1M'],
      series: [{ name: 'Households', values: [420, 760, 450, 260, 107, 3] }], yMin: 0, yLabel: 'Households' },
    { type: 'table', title: 'Appendix: summary statistics', head: ['Statistic', 'Value'],
      rows: [['Mean (reported)', '$142,000'], ['Median', '$54,000'], ['Households earning more than the mean', '6%'], ['Combined income of the 3 richest households', '$170 million']] }
  ],
  results: 'Mean income is well above the national average.',
  conclusion: 'Glimmerton residents are affluent; affordable housing is unnecessary.',
  flaw: 'Mean distorted by extreme values; median ignored',
  explain: 'Three extremely rich households earn $170 million between them, which alone adds about $85,000 to the average of 2,000 households. The median, the income of the household in the middle, is $54,000, and 94% of households earn less than the "typical" figure. For skewed data like income, the median describes a typical household far better than the mean.'
}
);
