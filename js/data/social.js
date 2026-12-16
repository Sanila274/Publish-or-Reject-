/* Literature, Politics & Sociology desk. Every place, novel, author and number is fictional. */
PAPERS.push(
{
  id: 'soc-1', cat: 'social', verdict: 'reject',
  title: 'Reading prevents crime: regions with more libraries have less violent crime',
  authors: 'H. Abernethy, L. Moretti',
  keywords: 'criminology; public libraries; literacy',
  abstract: 'Across 25 regions of the fictional country of Ostria, the number of public libraries per 100,000 people is strongly and negatively correlated with violent crime (r = −0.87, p < 0.001). People who read are therefore much less likely to commit violent crimes. Building libraries is an effective crime-prevention policy.',
  methods: 'Region-level averages only; no data on individual people. Library counts from the culture ministry, crime rates from police statistics.',
  figures: [
    { type: 'scatter', title: 'Libraries and violent crime across 25 regions',
      groups: [{ name: 'Region', points: [[5.9, 48.8], [2.9, 60.1], [8.4, 34.6], [8.1, 38.4], [2.4, 52.5], [3.1, 53.3], [7.1, 41.4], [4.7, 44.7], [9.5, 40.0], [6.8, 38.4], [13.7, 30.9], [5.5, 48.4], [3.7, 54.3], [11.8, 28.9], [4.2, 41.5], [6.5, 37.6], [8.6, 37.3], [4.5, 48.9], [10.2, 25.7], [9.0, 36.4], [7.4, 35.8], [10.4, 39.9], [4.9, 40.3], [12.5, 19.9], [10.8, 24.6]] }],
      fit: 'all', xLabel: 'Libraries per 100,000 people', yLabel: 'Violent crimes per 10,000', xMin: 0, yMin: 0 },
    { type: 'table', title: 'Other regional differences (appendix)', head: ['', 'Regions with most libraries (top 5)', 'Regions with fewest (bottom 5)'],
      rows: [['Median household income', '$61,000', '$34,000'], ['Unemployment', '4%', '13%'], ['Urban share', '38%', '81%']] }
  ],
  results: 'The relationship was strong and approximately linear.',
  conclusion: 'Individuals who read are less likely to commit violent crime; libraries reduce crime.',
  flaw: 'Ecological fallacy plus confounding',
  explain: 'The data are about regions, but the conclusion is about individual readers. Nobody\'s reading habits were measured, and a region-level pattern cannot tell you whether readers or non-readers commit the crimes (this jump is called the ecological fallacy). The appendix also shows library-rich regions are wealthier, less urban and have far lower unemployment, all strongly linked to crime. Any of those could explain the pattern.'
},
{
  id: 'soc-2', cat: 'social', verdict: 'publish',
  title: 'Sentences got shorter: a computational analysis of 1,200 English-language novels, 1800–1919',
  authors: 'C. Whitlock, Y. Abe, R. Oduya',
  keywords: 'digital humanities; stylometry; literary history',
  abstract: 'Using a digitised corpus of 1,200 novels, we measured average sentence length by decade. Mean length fell from 31.2 words in the 1800s to 20.4 words in the 1910s. The decline holds when each author is limited to one novel and when two different sentence-splitting tools are used. We discuss possible causes (serial publication, journalism, changing readership) but do not test them.',
  methods: 'Corpus assembled from library catalogues before analysis; decade groups balanced at 100 novels each. Bootstrap confidence intervals. Code and novel list published.',
  figures: [
    { type: 'line', title: 'Average sentence length by decade', x: ['1800s', '1810s', '1820s', '1830s', '1840s', '1850s', '1860s', '1870s', '1880s', '1890s', '1900s', '1910s'],
      series: [{ name: 'Words per sentence', values: [31.2, 30.5, 29.8, 28.6, 27.9, 26.7, 25.8, 24.6, 23.5, 22.4, 21.3, 20.4], err: [1.4, 1.3, 1.3, 1.2, 1.2, 1.1, 1.1, 1.0, 1.0, 0.9, 0.9, 0.9] }],
      yLabel: 'Words per sentence', yMin: 0, yMax: 35 },
    { type: 'table', title: 'Robustness checks: change from 1800s to 1910s', head: ['Analysis', 'Change (words)'],
      rows: [['Main analysis', '−10.8'], ['One novel per author', '−10.1'], ['Alternative sentence splitter', '−11.3'], ['Excluding the 10 most prolific authors', '−10.5']] }
  ],
  results: 'The decline was gradual and steady rather than a sudden break.',
  conclusion: 'Average sentence length in this corpus declined by about a third over the 19th century. The causes remain open.',
  flaw: 'Sound paper',
  explain: 'A clear question, a large balanced corpus chosen before the analysis, uncertainty shown, multiple robustness checks that agree, code shared, and the authors explicitly avoid claiming causes they did not test. The axis starts at zero, so the decline is shown honestly. Publish.'
},
{
  id: 'soc-3', cat: 'social', verdict: 'reject',
  title: 'Candidate Arden leads the national race with 78% support',
  authors: 'Arden Campaign Research Office: P. Quill, D. Sato',
  keywords: 'elections; polling; public opinion',
  abstract: 'With 12,000 respondents, our poll is one of the largest of the election season. Candidate Arden is supported by 78% of respondents, an overwhelming lead. Such a large sample makes the result highly precise (margin of error ±0.7%).',
  methods: 'Online poll open to anyone, hosted on the Arden campaign website and shared on the campaign\'s social media. Respondents could answer more than once.',
  figures: [
    { type: 'bar', title: 'Support by candidate', labels: ['Arden', 'Bellweather', 'Undecided'],
      series: [{ name: '%', values: [78, 15, 7] }], yMin: 0, yMax: 100, unit: '%', valueLabels: true, yLabel: 'Support (%)' },
    { type: 'table', title: 'How respondents found the poll', head: ['Source', 'Share'],
      rows: [['Arden campaign website', '61%'], ['Arden campaign social media', '33%'], ['Other', '6%'], ['Independent random-sample poll, same week (for comparison)', 'Arden 46%, Bellweather 44%']] }
  ],
  results: 'Arden led in every age group.',
  conclusion: 'Arden is on track for a landslide victory.',
  flaw: 'Self-selected, biased sample',
  explain: 'A big sample does not fix a biased one. 94% of respondents came from Arden\'s own website and social media, so they are mostly existing supporters, and people could vote several times. The ±0.7% margin of error only applies to random samples, so it is meaningless here. An independent random poll the same week found a near tie (46% vs 44%). Also, the authors work for the campaign.'
},
{
  id: 'soc-4', cat: 'social', verdict: 'reject',
  title: 'Every faculty at Westbrook University discriminates against women in admissions',
  authors: 'R. Fenwick, A. Mbeki',
  keywords: 'higher education; gender; discrimination',
  abstract: 'In 2024, Westbrook University admitted 42.7% of men but only 30.5% of women who applied. This 12-point gap reveals systematic discrimination against women. We call on every faculty to review its admissions practices.',
  methods: 'Admissions records for three graduate faculties. Admission rates computed overall and by faculty (appendix).',
  figures: [
    { type: 'bar', title: 'Overall admission rate', labels: ['Men', 'Women'],
      series: [{ name: '%', values: [42.7, 30.5] }], yMin: 0, yMax: 50, unit: '%', valueLabels: true, yLabel: 'Admitted (%)' },
    { type: 'table', title: 'Appendix: admissions by faculty', head: ['Faculty', 'Men applied', 'Men admitted', 'Women applied', 'Women admitted'],
      rows: [['Engineering', '800', '480 (60%)', '200', '130 (65%)'], ['Medicine', '300', '60 (20%)', '600', '132 (22%)'], ['Law', '400', '100 (25%)', '500', '135 (27%)'], { bold: true, cells: ['Total', '1,500', '640 (42.7%)', '1,300', '397 (30.5%)'] }] }
  ],
  results: 'Women were admitted at a much lower rate overall.',
  conclusion: 'Each faculty discriminates against female applicants.',
  flaw: 'Simpson\'s paradox',
  explain: 'Look at the appendix: in every single faculty, women were admitted at a slightly higher rate than men (65% vs 60%, 22% vs 20%, 27% vs 25%). The overall gap appears because most women applied to Medicine and Law, which reject most applicants, while most men applied to Engineering, which admits most. Pooled numbers reverse the pattern inside each group. The claim that "every faculty discriminates against women" is contradicted by the authors\' own table. (There may be other questions worth asking, such as why the competitive faculties are so small, but that is a different paper.)'
},
{
  id: 'soc-5', cat: 'social', verdict: 'publish',
  title: 'Gain versus loss framing shifts support for a job-retraining programme: a preregistered survey experiment',
  authors: 'I. Kovacs, T. Achterberg, M. Lin',
  keywords: 'political psychology; framing; survey experiment',
  abstract: 'We randomly assigned 3,000 adults in a national online panel to read the same policy described in gain terms ("saves 200 of 600 jobs") or loss terms ("400 of 600 jobs will still be lost"). Support was 58% in the gain frame versus 52% in the loss frame (difference 6 points, 95% CI 2.5–9.5). The effect was similar across political affiliations.',
  methods: 'Preregistered hypothesis, sample size and analysis. Panel weighted to national census targets. Randomization within the survey software. Attention check failures (4%) excluded as specified in advance.',
  figures: [
    { type: 'bar', title: 'Support for the programme', labels: ['Loss frame', 'Gain frame'],
      series: [{ name: '%', values: [52, 58] }], yMin: 0, yMax: 100, unit: '%', valueLabels: true, yLabel: 'Support (%)' },
    { type: 'forest', title: 'Framing effect by group (percentage points)', ref: 0, xMin: -5, xMax: 15, ticks: [0, 5, 10], estLabel: 'Effect [95% CI]',
      rows: [{ label: 'Left-leaning', est: 6.4, lo: 0.6, hi: 12.2 }, { label: 'Centre', est: 5.1, lo: -1.0, hi: 11.2 }, { label: 'Right-leaning', est: 6.6, lo: 0.4, hi: 12.8 }, { label: 'All', est: 6.0, lo: 2.5, hi: 9.5, overall: true }] }
  ],
  results: 'The effect held with and without survey weights.',
  conclusion: 'Describing the same policy in terms of gains rather than losses increases support by about 6 points in this sample.',
  flaw: 'Sound paper',
  explain: 'Randomization guarantees the groups differ only in wording, everything was preregistered, the sample is large and weighted, and the effect is reported with a confidence interval. Subgroup results are shown but not over-interpreted (the "Centre" interval crosses zero simply because it is smaller). The conclusion stays within the sample. Publish.'
},
{
  id: 'soc-6', cat: 'social', verdict: 'reject',
  title: 'Residents overwhelmingly reject council spending: 82% want cuts',
  authors: 'Taxpayers\' Alliance of Millbrook Research Unit',
  keywords: 'local government; public opinion; fiscal policy',
  abstract: 'A random telephone survey of 1,000 Millbrook residents found that 82% support cutting council spending. This mandate should guide next year\'s budget.',
  methods: 'Random-digit-dial phone survey, 1,000 adults. Exact question wording given in the table.',
  figures: [
    { type: 'table', title: 'Question wording', head: ['Survey', 'Question', 'Agree'],
      rows: [['This study', '"Do you agree that the wasteful and out-of-touch council should stop squandering your hard-earned money?"', '82%'], ['Independent survey, same month', '"Should the council spend more, the same, or less next year?" (answer: less)', '29%']] },
    { type: 'bar', title: 'Support for cuts', labels: ['This study', 'Independent, neutral wording'],
      series: [{ name: '%', values: [82, 29] }], yMin: 0, yMax: 100, unit: '%', valueLabels: true, yLabel: '%' }
  ],
  results: 'Support for cuts was high across all neighbourhoods.',
  conclusion: 'Millbrook residents demand spending cuts.',
  flaw: 'Leading (loaded) question wording',
  explain: 'The sample is fine, but the question is not. "Wasteful", "out-of-touch", "squandering" and "hard-earned" push people toward one answer; few people will defend squandering money. A neutral question in an independent survey the same month found only 29% wanted less spending. How you ask determines what you get. Also note who funded the study.'
},
{
  id: 'soc-7', cat: 'social', verdict: 'reject',
  title: 'The anonymous 1874 novel "The Grey Orchard" was written by Edith Marlowe',
  authors: 'G. Penhaligon',
  keywords: 'stylometry; authorship attribution; Victorian fiction',
  abstract: '"The Grey Orchard" (1874) was published anonymously. Comparing the frequencies of the words "the", "and" and "of" with Edith Marlowe\'s known novels, we find a similarity score of 0.91. We conclude that Marlowe is the author, resolving a 150-year-old mystery.',
  methods: 'Frequencies of three common words. Cosine similarity with Marlowe\'s novels. Other candidate authors were not considered in the main analysis but are listed in the appendix.',
  figures: [
    { type: 'bar', title: 'Similarity to "The Grey Orchard" (appendix)', labels: ['Marlowe', 'Author B', 'Author C', 'Author D', 'Author E'],
      series: [{ name: 'Similarity', values: [0.91, 0.93, 0.89, 0.92, 0.90] }], yMin: 0, yMax: 1, yLabel: 'Similarity (0–1)', valueLabels: true },
    { type: 'table', title: 'Method summary', head: ['Item', 'This study', 'Typical standard'],
      rows: [['Features used', '3 words', '100–500 words or more'], ['Candidate authors compared', '1 (in main analysis)', 'All plausible candidates'], ['Validation on books of known authorship', 'None', 'Required']] }
  ],
  results: 'Marlowe\'s style closely matches the anonymous novel.',
  conclusion: 'Edith Marlowe wrote "The Grey Orchard".',
  flaw: 'No comparison with other candidates; weak method',
  explain: 'A similarity of 0.91 means nothing on its own; you need to know what other authors score. In the appendix, four other writers of the period score about the same, and Author B even scores higher (0.93). Three very common words cannot tell authors apart, and the method was never tested on books whose authors are known. The evidence does not single out Marlowe at all.'
},
{
  id: 'soc-8', cat: 'social', verdict: 'publish',
  title: 'The incumbency advantage in district elections: evidence from 6,400 close races',
  authors: 'S. Rahman, J. Calder, E. Novak',
  keywords: 'political science; elections; regression discontinuity',
  abstract: 'Does winning an election help a party win the next one? We compare parties that barely won with parties that barely lost (by less than 2 points) in 6,400 district elections. Barely winning increased the party\'s vote share in the next election by 4.2 points (95% CI 2.1–6.3). The estimate is stable across different margins.',
  methods: 'Regression discontinuity design: races decided by very small margins are close to random. We tested that the number of races just above and below 50% is similar (no sign of manipulation) and that past vote shares do not jump at the threshold.',
  figures: [
    { type: 'scatter', title: 'Next-election vote share vs margin this election',
      groups: [
        { name: 'Barely lost', points: [[-10, 41.2], [-9, 42.0], [-8, 42.3], [-7, 43.1], [-6, 43.4], [-5, 44.2], [-4, 44.5], [-3, 45.3], [-2, 45.6], [-1, 46.1]] },
        { name: 'Barely won', points: [[1, 50.6], [2, 51.0], [3, 51.6], [4, 51.9], [5, 52.7], [6, 53.0], [7, 53.4], [8, 54.3], [9, 54.5], [10, 55.2]] }
      ], fit: 'group', xLabel: 'Winning margin this election (points)', yLabel: 'Vote share next election (%)', yMin: 38, yMax: 58 },
    { type: 'table', title: 'Robustness', head: ['Check', 'Result'],
      rows: [['Bandwidth ±1 point', '+4.5 (1.2 to 7.8)'], ['Bandwidth ±2 points (main)', '+4.2 (2.1 to 6.3)'], ['Bandwidth ±5 points', '+4.0 (2.7 to 5.3)'], ['Jump in previous vote share (placebo)', '+0.3 (−1.6 to 2.2)'], ['Density test at 50%', 'p = 0.61 (no manipulation)']] }
  ],
  results: 'A clear jump appears exactly at the winning threshold.',
  conclusion: 'Holding office provides a meaningful electoral advantage of about 4 points in these districts.',
  flaw: 'Sound paper',
  explain: 'A regression discontinuity is a strong design: races decided by a hair are almost coin flips, so barely-winners and barely-losers are comparable. The authors check the key assumptions (no manipulation at the threshold, no jump in past vote share) and show the result is stable across bandwidths. The y-axis does not start at zero, but on a scatter plot of vote shares that is normal, and the values are labelled. Publish.'
},
{
  id: 'soc-9', cat: 'social', verdict: 'reject',
  title: 'Social media is destroying teenage mental health',
  authors: 'K. Holloway, M. Faraday',
  keywords: 'adolescence; wellbeing; digital media',
  abstract: 'In a survey of 12,000 teenagers, hours of social media use were significantly associated with lower wellbeing (r = −0.05, p < 0.001). Social media is a major cause of the teenage mental-health crisis, and phones should be banned for under-16s.',
  methods: 'Single cross-sectional survey. Self-reported daily social media hours and a wellbeing questionnaire. Other associations from the same dataset given in the appendix.',
  figures: [
    { type: 'bar', title: 'Appendix: correlation of each factor with wellbeing (same dataset)', labels: ['Being bullied', 'Sleep < 7 h', 'Social media hours', 'Eating potatoes', 'Wearing glasses'],
      series: [{ name: 'r', values: [-0.31, -0.18, -0.05, -0.04, -0.03] }], yLabel: 'Correlation (r)', yMin: -0.35, yMax: 0 },
    { type: 'table', title: 'Effect size', head: ['Measure', 'Value'],
      rows: [['Correlation (r)', '−0.05'], ['Share of wellbeing variation explained (r²)', '0.25%'], ['Study design', 'Cross-sectional (one time point)']] }
  ],
  results: 'The association was statistically significant.',
  conclusion: 'Social media causes poor mental health in teenagers.',
  flaw: 'Tiny effect overstated; correlation is not causation',
  explain: 'With 12,000 people almost anything is "significant", but r = −0.05 explains just 0.25% of the variation in wellbeing, about the same as eating potatoes (−0.04) in the same dataset. A single snapshot cannot show direction either: unhappy teens might use social media more. Social media might still matter for some teens, but this data cannot support "destroying" or "major cause", and certainly not a ban.'
},
{
  id: 'soc-10', cat: 'social', verdict: 'publish',
  title: 'Abolishing overdue fines increased library use: a difference-in-differences study of 60 branches',
  authors: 'L. Okafor, B. Hansen',
  keywords: 'public libraries; fines; public policy',
  abstract: 'In 2023, 30 branches in the Harrowgate library system abolished overdue fines while 30 comparable branches in a neighbouring system kept them. Active cardholders rose 9% (95% CI 4–14%) in abolishing branches relative to the comparison branches. Trends were parallel in the three years before the change. Late returns increased slightly but most books were still returned.',
  methods: 'Branch-level monthly data, 2020–2024. Difference-in-differences with branch and month fixed effects. Pre-trends tested; standard errors clustered by branch.',
  figures: [
    { type: 'line', title: 'Active cardholders (index, 2022 = 100)', x: ['2020', '2021', '2022', '2023', '2024'],
      series: [{ name: 'Abolished fines', values: [97.8, 99.0, 100, 108.9, 110.5] }, { name: 'Kept fines', values: [98.0, 99.1, 100, 100.6, 101.2] }],
      vline: { at: 2.5, label: 'Fines abolished' }, yLabel: 'Index', yMin: 90, yMax: 115 },
    { type: 'table', title: 'Effects', head: ['Outcome', 'Effect (95% CI)'],
      rows: [['Active cardholders', '+9% (4 to 14)'], ['Books returned within 30 days of due date', '−2 pts (−4 to 0)'], ['Books never returned', '+0.3 pts (−0.2 to +0.8)']] }
  ],
  results: 'Gains were largest in lower-income neighbourhoods.',
  conclusion: 'Removing fines increased library use with only a small rise in late returns.',
  flaw: 'Sound paper',
  explain: 'A credible comparison group, parallel pre-trends, appropriate statistics, and honest reporting of a downside (slightly more late returns). The conclusion matches the data and is limited to these branches. Publish.'
}
);
