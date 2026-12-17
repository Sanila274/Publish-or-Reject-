/* Literature, Politics & Sociology desk: HARD papers. Fictional. */
PAPERS.push(
{
  id: 'soc-h1', cat: 'social', verdict: 'reject', level: 'hard',
  title: 'A dramatic realignment: young rural voters swing 40 points toward the Green Alliance',
  authors: 'D. Sato, P. Quill, M. Ferreira',
  keywords: 'elections; survey weighting; public opinion; subgroup analysis',
  abstract: 'Rural youth have long been considered a stronghold of the Farmers\' Party. In our national tracking poll of 3,000 adults, weighted to census targets, support for the Green Alliance among rural voters aged 18–24 rose from 21% in March to 61% in April, a swing of 40 points, while support in every other group moved by less than 3 points. This dramatic realignment suggests that climate concerns are reshaping rural politics and could decide the coming election.',
  methods: 'Online panel, raked to census targets on age, region, education and past vote. Weights were not trimmed. The April rural 18–24 subgroup is described in the table. Margin of error for the full sample: ±1.8 points.',
  figures: [
    { type: 'bar', title: 'Green Alliance support among rural voters aged 18–24 (weighted)', labels: ['March', 'April'], stacked: true,
      series: [{ name: 'Green Alliance', values: [21, 61] }, { name: 'Farmers\' Party', values: [58, 27] }, { name: 'Other / undecided', values: [21, 12] }], yMin: 0, yMax: 100, yLabel: 'Share (%)' },
    { type: 'table', title: 'April rural 18–24 subgroup', head: ['Quantity', 'Value'],
      rows: [['Unweighted respondents in subgroup', '12'], ['Of whom support Green Alliance', '3'], ['Largest single weight in subgroup', '31.6 (one Green Alliance respondent)'], ['Share of subgroup\'s total weight carried by that respondent', '47%'], ['Effective sample size of subgroup', '≈ 3.4'], ['Same subgroup in March (unweighted n)', '15']] },
    { type: 'box', title: 'Distribution of survey weights, April (all 3,000 respondents)', yLabel: 'Weight', groups: [{ name: 'All respondents', gen: { n: 300, mean: 1, sd: 0.35, seed: 88, min: 0.2, extra: [31.6, 12.4, 9.8] } }], yMin: 0, yMax: 35 }
  ],
  results: 'The swing was statistically significant (p < 0.01) using the full-sample margin of error.',
  conclusion: 'Young rural voters are realigning toward the Green Alliance.',
  flaw: 'Tiny subgroup driven by one heavily weighted respondent',
  explain: 'The "rural 18–24" subgroup has only 12 actual respondents, and one of them carries a weight of 31.6, almost half of the subgroup\'s total weight. That single person moves the weighted estimate by tens of points; the effective sample size is about 3. The full-sample margin of error (±1.8) says nothing about a subgroup of 12. Untrimmed extreme weights are a known trap in polling: a real tracking poll once showed a striking swing that was largely one young respondent. Nothing about rural politics can be concluded.'
},
{
  id: 'soc-h2', cat: 'social', verdict: 'publish', level: 'hard',
  title: 'What do legislators talk about? Topic modelling of 410,000 parliamentary speeches, 1960–2020',
  authors: 'C. Whitlock, R. Oduya, L. Okafor, Y. Abe',
  keywords: 'computational social science; text as data; topic models; parliaments',
  abstract: 'We applied a topic model to 410,000 speeches from the fictional Parliament of Ostria between 1960 and 2020 and validated the resulting topics against a hand-coded sample. The share of speech devoted to environmental issues rose from about 1% in the 1960s to 11% in the 2010s, while agriculture declined. Parties differed: the Green and Social parties discussed the environment most, but all parties increased attention after 1990. Topic models measure what is talked about, not how; our results describe attention, not positions or policy outcomes.',
  methods: 'Structural topic model with 40 topics, chosen by held-out likelihood and interpretability. Two coders, blind to model output, labelled 2,000 random speeches; agreement with the model\'s dominant topic was 82% (Cohen\'s κ 0.78). Results robust to 30 and 50 topics.',
  figures: [
    { type: 'heatmap', title: 'Share of speeches on each topic by decade (%)', rows: ['Environment', 'Agriculture', 'Economy & tax', 'Health', 'Defence', 'Education', 'Immigration', 'Technology'], cols: ['1960s', '1970s', '1980s', '1990s', '2000s', '2010s'],
      values: [[1.1, 2.0, 3.2, 5.6, 7.9, 11.2], [9.8, 8.1, 6.6, 5.0, 3.9, 3.1], [18.2, 19.5, 21.0, 19.1, 18.4, 17.0], [6.1, 6.8, 7.5, 8.9, 9.6, 10.4], [12.4, 10.6, 11.1, 7.2, 6.0, 5.8], [7.0, 7.4, 7.1, 8.0, 8.3, 8.1], [1.2, 1.5, 2.0, 3.1, 4.8, 6.0], [0.8, 1.1, 1.9, 3.4, 4.6, 6.3]],
      showValues: true, digits: 1, scaleLabel: 'Share of speeches (%)' },
    { type: 'line', title: 'Environment topic share by party', x: ['1960s', '1970s', '1980s', '1990s', '2000s', '2010s'],
      series: [{ name: 'Green Party (from 1985)', values: [null, null, 14.5, 18.2, 20.1, 22.4] }, { name: 'Social Party', values: [1.4, 2.6, 3.9, 6.8, 9.2, 12.5] }, { name: 'Conservative Party', values: [0.9, 1.5, 2.2, 4.0, 5.6, 7.9] }],
      yLabel: 'Share of party\'s speeches (%)', yMin: 0, yMax: 25 }
  ],
  results: 'Validation agreement was similar across decades (79–85%), suggesting the model did not drift over time.',
  conclusion: 'Parliamentary attention to the environment grew roughly tenfold over six decades, across all parties.',
  flaw: 'Sound paper',
  explain: 'Text-as-data studies can easily over-claim, but this one validates its model against blind human coding (and checks the validation over time), tests different numbers of topics, and explicitly limits itself to attention rather than positions. The heatmap shows big, consistent patterns. "Roughly tenfold" is a fair summary of 1.1% → 11.2%. Publish.'
},
{
  id: 'soc-h3', cat: 'social', verdict: 'reject', level: 'hard',
  title: 'The darkening of the English novel: sentiment analysis of 3,000 novels, 1750–1950',
  authors: 'G. Penhaligon, H. Abernethy',
  keywords: 'digital humanities; sentiment analysis; literary history; lexicons',
  abstract: 'Was fiction gloomier in the past? Using a widely used modern sentiment lexicon, we scored 3,000 English-language novels. Average sentiment was strongly negative in the eighteenth century and rose steadily toward neutral by 1950. The trend holds across genres and authors. We argue that Georgian and early Victorian fiction expressed a markedly darker worldview, reflecting the hardships of the age.',
  methods: 'Lexicon of 6,800 words with positive or negative scores, built from 2010s social-media text. Novel sentiment = mean word score. The words contributing most to negative scores in early decades are listed in the table.',
  figures: [
    { type: 'line', title: 'Average sentiment score by decade', x: ['1750s', '1775s', '1800s', '1825s', '1850s', '1875s', '1900s', '1925s', '1950s'],
      series: [{ name: 'Mean sentiment', values: [-0.42, -0.39, -0.33, -0.27, -0.21, -0.15, -0.09, -0.04, -0.01], err: [0.05, 0.04, 0.04, 0.03, 0.03, 0.03, 0.03, 0.03, 0.03] }],
      yLabel: 'Sentiment (negative < 0 < positive)', yMin: -0.6, yMax: 0.2 },
    { type: 'table', title: 'Top contributors to negative sentiment, 1750–1800', head: ['Word', 'Lexicon score', 'Common 18th-century meaning'],
      rows: [['awful', '−3', 'inspiring awe, solemn, majestic'], ['dreadful', '−3', 'inspiring reverent fear, often of God'], ['silly', '−2', 'simple, innocent, deserving pity'], ['nice', '+2 (rare then)', 'precise, fastidious'], ['mean', '−2', 'humble, of low rank'], ['terrible', '−3', 'causing awe or terror (often of grandeur)']] }
  ],
  results: 'The upward trend was steady across all genres.',
  conclusion: 'Earlier English fiction expressed a darker worldview.',
  flaw: 'Modern lexicon applied to words whose meanings changed',
  explain: 'The sentiment dictionary was built from 21st-century social media, but many words have shifted meaning. In the 18th century "awful" and "terrible" often described grandeur or religious awe, "silly" meant innocent and "mean" meant humble. The table shows these words drive the "negativity". A steady trend across two centuries is exactly what gradual semantic change would produce, regardless of mood. The method needs period-appropriate lexicons or validation against human readers of each era.'
},
{
  id: 'soc-h4', cat: 'social', verdict: 'reject', level: 'hard',
  title: 'Passing the national school-leaving exam raises adult earnings by 14%: regression-discontinuity evidence',
  authors: 'S. Rahman, E. Novak',
  keywords: 'education; regression discontinuity; returns to credentials',
  abstract: 'Does a credential itself raise earnings, beyond the skills it reflects? Students scoring 50 or more on the national exam receive a pass certificate. Comparing students just above and just below 50, we find that passing raises earnings at age 30 by 14% (95% CI 9–19%). Because students near the cutoff are otherwise similar, this estimate isolates the causal value of the certificate.',
  methods: 'Regression discontinuity using 180,000 exam records linked to tax data. Exams are graded by teachers at each student\'s own school. A histogram of scores is shown; the authors note "some heaping" near 50, which they attribute to rounding.',
  figures: [
    { type: 'bar', title: 'Number of students at each exam score', labels: ['44', '45', '46', '47', '48', '49', '50', '51', '52', '53', '54', '55'],
      series: [{ name: 'Students', values: [3510, 3480, 3420, 3390, 2100, 1250, 7400, 4600, 3300, 3260, 3200, 3150] }], yMin: 0, yLabel: 'Students', xLabel: 'Exam score (pass ≥ 50)' },
    { type: 'table', title: 'Balance checks at the cutoff', head: ['Characteristic', 'Just below (48–49)', 'Just above (50–51)'],
      rows: [['Earlier (age 14) test score, percentile', '41', '47'], ['Parent with degree', '19%', '27%'], ['Density test for manipulation at 50', 'p < 0.001', '']] }
  ],
  results: 'Earnings jumped sharply at the cutoff.',
  conclusion: 'The pass certificate causally raises earnings by 14%.',
  flaw: 'Scores were manipulated around the cutoff',
  explain: 'A regression discontinuity only works if students cannot control which side of the cutoff they land on. The histogram shows a hole at 48–49 and a spike at 50: graders at the students\' own schools appear to have nudged near-misses up to a pass. The density test confirms it (p < 0.001), and students just above the line are not comparable to those just below (higher earlier scores, more educated parents). That breaks the design; the 14% mixes the certificate\'s effect with who got pushed over. "Rounding" cannot explain a pile-up on one side only.'
},
{
  id: 'soc-h5', cat: 'social', verdict: 'publish', level: 'hard',
  title: 'Callback gaps for applicants with foreign-sounding names: a field experiment with 9,600 job applications',
  authors: 'I. Kovacs, A. Mbeki, T. Achterberg',
  keywords: 'discrimination; audit study; labour markets; field experiment',
  abstract: 'We sent 9,600 fictitious but realistic applications to real job advertisements in four cities. Applications were identical in qualifications and differed only in the applicant\'s name, randomly assigned between names typical of the majority population and names associated with three immigrant groups. Majority-name applications received callbacks 11.2% of the time versus 7.9% for foreign-sounding names (ratio 1.42, 95% CI 1.24–1.62). The gap was present in all cities and occupations, though its size varied. We cannot tell whether the gap reflects prejudice or employers\' beliefs about unobserved traits.',
  methods: 'Preregistered design approved by an ethics committee; employers were not deceived beyond the standard audit-study protocol and no applicant was hired. Names pretested for perceived origin. CV templates rotated across names so that no CV was always paired with one group.',
  figures: [
    { type: 'bar', title: 'Callback rate by name group', labels: ['Majority names', 'Group A names', 'Group B names', 'Group C names'],
      series: [{ name: 'Callback (%)', values: [11.2, 8.4, 7.6, 7.7], err: [0.6, 0.9, 0.9, 0.9] }], yMin: 0, yMax: 14, yLabel: 'Received a callback (%)' },
    { type: 'forest', title: 'Callback ratio (majority ÷ foreign-sounding) by occupation', log: true, ref: 1, xMin: 0.8, xMax: 2.5, ticks: [1, 1.5, 2], estLabel: 'Ratio [95% CI]',
      rows: [{ label: 'Retail', est: 1.31, lo: 1.02, hi: 1.68 }, { label: 'Office administration', est: 1.55, lo: 1.19, hi: 2.02 }, { label: 'Warehouse & logistics', est: 1.22, lo: 0.94, hi: 1.58 }, { label: 'IT support', est: 1.61, lo: 1.18, hi: 2.20 }, { label: 'All occupations', est: 1.42, lo: 1.24, hi: 1.62, overall: true }] }
  ],
  results: 'Including a line stating permanent residency did not close the gap (ratio 1.38).',
  conclusion: 'Applicants with foreign-sounding names face substantially lower callback rates for otherwise identical applications. The mechanism remains uncertain.',
  flaw: 'Sound paper',
  explain: 'Random assignment of names to otherwise identical CVs is the gold-standard design for measuring discrimination at the callback stage. It was preregistered, ethically reviewed, rotated CV templates to avoid confounds, and reports uncertainty by occupation honestly (warehouse crosses 1, others do not). The conclusion is direct about the finding and humble about the mechanism. Publish.'
}
);
