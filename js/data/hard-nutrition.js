/* Nutrition & Sport desk: HARD papers. Fictional. */
PAPERS.push(
{
  id: 'nut-h1', cat: 'nutrition', verdict: 'reject', level: 'hard',
  title: 'Calories are not the culprit: adults with obesity eat less than lean adults',
  authors: 'G. Hartmann, E. Silva, K. Mensah',
  keywords: 'energy intake; obesity; dietary assessment; food frequency questionnaire; measurement error',
  abstract: 'The idea that obesity results from eating too much is widely taught. In 1,240 adults we compared self-reported energy intake, measured with a validated food frequency questionnaire (FFQ), across body-mass index (BMI) groups. Adults with obesity reported eating on average 1,890 kcal per day, fewer than lean adults (2,140 kcal per day; p < 0.001). This inverse association persisted after adjusting for age, sex and physical activity. Our findings challenge the energy-balance model of obesity and suggest that other factors, such as food quality or metabolic differences, matter more than the amount eaten. Public health messages focused on portion size may be misguided.',
  methods: 'FFQ covering the previous 12 months. In a subsample of 160 participants, total energy expenditure was measured over 14 days with doubly labelled water (DLW), a gold-standard method; in weight-stable adults, energy expenditure equals energy intake. Results of the subsample are reported in the supplement.',
  figures: [
    { type: 'bar', title: 'Self-reported energy intake by BMI group (FFQ)', labels: ['Lean (BMI < 25)', 'Overweight (25–30)', 'Obesity (≥ 30)'], series: [{ name: 'Reported intake', values: [2140, 2010, 1890] }], overlay: { name: 'Measured energy expenditure (DLW subsample)', values: [2420, 2690, 3010] }, yLabel: 'kcal per day', yMin: 0, yMax: 3400 },
    { type: 'scatter', title: 'Supplement: reported intake vs measured expenditure (DLW subsample, n = 160)', groups: [{"name": "Lean", "points": [[2448, 2522], [2141, 2139], [2342, 1988], [2990, 2688], [2407, 2329], [2758, 2417], [2596, 1981], [2310, 1911], [2020, 1412], [1932, 1645], [2368, 1993], [2441, 1757], [2396, 2177], [2645, 2059], [2300, 1468], [2269, 1399], [1994, 2018], [1760, 1717], [2518, 2122], [2558, 2413], [2734, 2330], [2242, 1811], [2124, 1858], [2184, 2202], [1859, 1392], [2134, 1342], [2991, 1767], [2335, 1908], [2917, 1872], [2742, 2172], [2373, 1898], [2612, 1942], [2396, 2210], [2972, 1758], [2878, 2860], [2275, 2085], [2280, 2457], [2483, 2121], [2352, 2013], [2367, 1833], [3038, 1976], [1338, 1158], [2376, 2197], [2359, 2034], [2520, 2510], [2286, 1909], [3002, 2833], [2124, 2462], [2653, 2147], [2068, 1894], [2170, 1634], [2031, 1664], [2752, 2279], [1985, 1906], [2440, 2394], [2781, 2391], [2377, 2078], [2080, 1997], [2832, 2551], [2349, 1994]]}, {"name": "Overweight", "points": [[2456, 1605], [2570, 1668], [2559, 1435], [2795, 2113], [2344, 1112], [2688, 2372], [2470, 1709], [2519, 2087], [2415, 2097], [2599, 2238], [2700, 1950], [2247, 1500], [2612, 2165], [2763, 1842], [2813, 2443], [2645, 1845], [2572, 2179], [2851, 1821], [2802, 1940], [2465, 2215], [2936, 1947], [2714, 2199], [2498, 1838], [2890, 1547], [2788, 2338], [2841, 1674], [2786, 1801], [2861, 2353], [2755, 1813], [2513, 2142], [2420, 1959], [2843, 2038], [3408, 2585], [3334, 1694], [2017, 1750], [2881, 2053], [2674, 1395], [2501, 1566], [2623, 2247], [2706, 2150], [2481, 1731], [2724, 1950], [3069, 1979], [3257, 2060], [3008, 1977], [3184, 2440], [2809, 2358], [2500, 1562], [2082, 1866], [2481, 1685], [2681, 2650], [2171, 1694]]}, {"name": "Obesity", "points": [[2891, 2006], [2470, 1438], [3262, 2665], [3489, 1840], [3026, 1867], [2597, 1187], [3237, 2135], [2967, 2302], [2709, 1878], [3013, 1877], [3157, 2056], [3090, 2045], [3592, 2129], [3314, 2330], [2905, 2108], [2753, 2118], [2767, 1581], [3107, 2268], [3282, 2420], [2948, 1519], [3175, 2115], [2724, 2034], [3070, 1581], [3142, 1480], [2747, 1863], [2543, 1613], [2605, 1871], [2792, 1820], [2559, 1507], [3294, 2256], [2458, 1822], [3278, 1917], [3435, 1728], [2984, 2279], [3403, 2667], [2682, 1117], [3127, 1433], [2971, 1415], [3328, 2418], [3177, 2008], [3024, 1797], [3125, 2062], [3148, 1821], [3580, 2376], [3428, 2707], [2746, 1174], [3387, 1976], [3035, 1817]]}], diag: true,
      xLabel: 'Measured energy expenditure (kcal/day)', yLabel: 'FFQ-reported intake (kcal/day)', xMin: 1500, xMax: 4000, yMin: 1000, yMax: 4000,
      caption: 'Points on the diagonal would mean accurate reporting. All participants were weight-stable (±1 kg over 14 days).' },
    { type: 'table', title: 'Supplement: under-reporting by BMI group (DLW subsample)', head: ['Group', 'Reported ÷ measured', 'Under-reporting'],
      rows: [['Lean', '0.88', '12%'], ['Overweight', '0.75', '25%'], ['Obesity', '0.63', '37%']] }
  ],
  results: 'The inverse association between BMI and reported intake was significant (p < 0.001).',
  conclusion: 'Obesity is not explained by eating more calories.',
  flaw: 'Self-reported intake is biased by BMI',
  explain: 'The authors\' own gold-standard subsample shows that measured energy expenditure, which equals intake in weight-stable people, is higher with higher BMI (about 3,000 vs 2,400 kcal), and that under-reporting grows with BMI (12% in lean adults, 37% in adults with obesity). The scatter shows nearly everyone below the diagonal, increasingly so at higher expenditure. The "inverse association" is therefore a measurement artefact. Questionnaires are useful for many things, but not for comparing absolute calorie intake between BMI groups. The sweeping public health claim does not follow.'
},
{
  id: 'nut-h2', cat: 'nutrition', verdict: 'publish', level: 'hard',
  title: 'Same food, different glucose: between-person variation in blood sugar responses to standard meals',
  authors: 'Y. Tanaka, F. Okoro, A. Lindahl, R. Chaudhry',
  keywords: 'continuous glucose monitoring; personalised nutrition; glycaemic response; reproducibility',
  abstract: 'Published glycaemic index values assume that a food raises blood sugar similarly in everyone. We gave 60 adults without diabetes the same six standardised breakfasts, each eaten twice on separate days in random order, while wearing continuous glucose monitors. Responses varied considerably between people: for white bread, the glucose rise (area under the curve over 2 hours) differed about four-fold between the lowest and highest quartile. Some of this variation was reproducible: a person\'s response to the same meal on two days correlated moderately (r = 0.48–0.66 depending on the meal). The ranking of foods was similar for most people but reversed for a minority. Personal responses may therefore matter, although day-to-day noise is substantial and the practical value of personalised diets remains to be tested in trials.',
  methods: 'Randomised meal order, standardised dinner the evening before, overnight fast, same time of day. Glucose incremental area under the curve (iAUC) over 120 minutes. Reproducibility assessed by correlation between the two repeats of each meal. Preregistered.',
  figures: [
    { type: 'heatmap', title: 'Glucose rise (iAUC, mmol/L·h) for 12 example participants (mean of 2 repeats)', rows: ['P01', 'P02', 'P03', 'P04', 'P05', 'P06', 'P07', 'P08', 'P09', 'P10', 'P11', 'P12'], cols: ['White bread', 'Rice', 'Oat porridge', 'Banana', 'Yogurt + fruit', 'Eggs + toast'],
      values: [[3.1, 2.8, 1.9, 2.2, 1.2, 1.0], [1.4, 1.6, 1.1, 1.7, 0.9, 0.6], [4.6, 3.9, 2.8, 2.1, 1.8, 1.5], [2.2, 3.4, 1.5, 1.2, 1.1, 0.8], [1.1, 1.0, 0.9, 2.4, 0.7, 0.5], [3.8, 3.2, 2.5, 2.9, 1.6, 1.3], [2.0, 2.3, 2.6, 1.4, 1.0, 0.7], [5.1, 4.4, 3.1, 3.3, 2.2, 1.7], [1.6, 1.4, 1.2, 1.0, 1.3, 0.6], [2.7, 2.1, 1.8, 3.6, 1.4, 1.1], [3.3, 4.0, 2.0, 1.8, 1.5, 1.2], [1.8, 1.7, 1.3, 1.5, 0.8, 0.9]], min: 0, max: 5.5, showValues: true, digits: 1, scaleLabel: 'iAUC' },
    { type: 'scatter', title: 'Reproducibility: white bread, day 1 vs day 2 (all 60 participants)', groups: [{ name: 'Participants', points: [[2.9, 2.05], [2.72, 4.28], [3.54, 3.83], [1.19, 1.3], [3.55, 4.15], [0.45, 1.26], [5.32, 4.67], [3.54, 4.58], [0.51, 1.23], [3.0, 3.54], [4.23, 4.39], [1.87, 2.02], [2.76, 3.03], [3.03, 3.92], [1.01, 2.13], [4.47, 4.52], [4.39, 3.55], [2.51, 0.86], [3.61, 3.77], [4.29, 4.36], [2.09, 2.19], [0.81, 2.0], [2.07, 2.13], [2.95, 2.7], [4.24, 1.67], [2.62, 0.53], [1.84, 2.01], [0.83, 1.75], [2.73, 1.83], [2.88, 2.7], [2.29, 2.41], [0.52, 3.33], [4.96, 5.76], [3.99, 2.72], [3.77, 3.66], [2.42, 2.13], [2.46, 2.87], [3.95, 1.84], [4.23, 2.94], [2.25, 2.24], [0.75, 1.62], [2.61, 2.41], [3.07, 2.91], [3.08, 2.7], [1.64, 2.63], [3.04, 2.56], [2.46, 4.0], [3.17, 3.22], [5.34, 4.64], [2.74, 3.7], [0.35, 2.88], [2.25, 1.24], [1.73, 2.11], [2.87, 2.43], [1.94, 1.69], [2.4, 3.41], [3.15, 4.01], [2.79, 2.79], [2.9, 3.08], [3.55, 2.47]] }], diag: true,
      xLabel: 'Day 1 iAUC', yLabel: 'Day 2 iAUC', xMin: 0, xMax: 6.5, yMin: 0, yMax: 6.5 },
    { type: 'table', title: 'Between-person vs within-person variation', head: ['Meal', 'Repeat correlation r (95% CI)', 'Share of variance between people'],
      rows: [['White bread', '0.62 (0.44 to 0.77)', '62%'], ['Rice', '0.58 (0.38 to 0.73)', '58%'], ['Oat porridge', '0.48 (0.26 to 0.66)', '48%'], ['Banana', '0.55 (0.34 to 0.71)', '55%'], ['Yogurt + fruit', '0.52 (0.31 to 0.69)', '52%'], ['Eggs + toast', '0.49 (0.27 to 0.66)', '49%']] }
  ],
  results: 'Across participants, average responses followed the expected order (white bread highest, eggs + toast lowest). Eleven of 60 participants had a higher response to banana than to white bread on both repeats.',
  conclusion: 'People differ meaningfully and partly reproducibly in their blood sugar responses to the same foods. Whether diets tailored to these responses improve health is not yet known.',
  flaw: 'Sound paper',
  explain: 'This is a sound paper. Each meal was eaten twice, which lets the authors separate real between-person differences from day-to-day noise; many studies skip this. The reproducibility scatter shows a clear but imperfect agreement, reported honestly. The conclusion is careful: it says variation is real and partly reproducible, and explicitly does not claim that personalised diets improve health. A vague-sounding conclusion can be exactly right when the data only support a modest statement.'
},
{
  id: 'nut-h3', cat: 'nutrition', verdict: 'reject', level: 'hard',
  title: 'Daily vitamin D supplementation cuts five-year mortality by 40%: evidence from the SUNLIGHT trial',
  authors: 'M. Albrecht, D. Ncube, S. Ivanova',
  keywords: 'vitamin D; randomised trial; mortality; adherence; per-protocol analysis',
  abstract: 'Vitamin D deficiency is common in older adults. In the randomised SUNLIGHT trial, 4,000 adults aged 60–80 received vitamin D (2,000 IU/day) or placebo for five years. Among participants who took at least 80% of their pills, mortality was 40% lower than among those who did not (hazard ratio 0.60, 95% CI 0.49 to 0.73). The benefit showed a clear dose–response with adherence. These findings provide strong evidence that daily vitamin D supplementation substantially prolongs life and support universal supplementation of older adults.',
  methods: 'Randomised, double-blind, placebo-controlled. Primary analysis (intention-to-treat, vitamin D vs placebo) reported in the results. The highlighted analysis compares adherent vs non-adherent participants within the vitamin D arm. Adherence was measured by pill counts.',
  figures: [
    { type: 'km', title: 'Survival by adherence, vitamin D and placebo arms', xLabel: 'Years since randomisation', yLabel: 'Alive (%)', tMax: 5, xTicks: [0, 1, 2, 3, 4, 5], yMin: 0.7,
      series: [
        { name: 'Vitamin D, adherent', t: [1, 2, 3, 4, 5], s: [0.985, 0.968, 0.950, 0.931, 0.912] },
        { name: 'Vitamin D, non-adherent', t: [1, 2, 3, 4, 5], s: [0.965, 0.928, 0.893, 0.860, 0.851] },
        { name: 'Placebo, adherent', t: [1, 2, 3, 4, 5], s: [0.984, 0.967, 0.948, 0.929, 0.909] },
        { name: 'Placebo, non-adherent', t: [1, 2, 3, 4, 5], s: [0.963, 0.926, 0.891, 0.858, 0.849] }
      ],
      atRisk: { at: [0, 1, 2, 3, 4, 5], counts: [[1420, 1399, 1375, 1349, 1322, 1295], [580, 560, 538, 518, 499, 494], [1410, 1388, 1363, 1337, 1310, 1282], [590, 568, 546, 526, 506, 501]] } },
    { type: 'forest', title: 'Hazard ratios for death', ref: 1, log: true, xMin: 0.4, xMax: 1.6, ticks: [0.5, 0.75, 1, 1.25, 1.5], estLabel: 'HR [95% CI]',
      rows: [{ label: 'Vitamin D: adherent vs non-adherent', est: 0.60, lo: 0.49, hi: 0.73 }, { label: 'Placebo: adherent vs non-adherent', est: 0.61, lo: 0.50, hi: 0.74 }, { label: 'Vitamin D vs placebo (intention-to-treat)', est: 0.98, lo: 0.86, hi: 1.12, overall: true }] }
  ],
  results: 'In the intention-to-treat analysis, mortality did not differ between vitamin D and placebo (HR 0.98).',
  conclusion: 'Vitamin D supplementation substantially prolongs life in older adults.',
  flaw: 'Healthy adherer effect',
  explain: 'Comparing people who took their pills with those who did not is no longer a randomised comparison. People who adhere to treatment tend to be healthier and more health-conscious in many ways. The proof is in the placebo arm: placebo adherers also had about 40% lower mortality (HR 0.61), and sugar pills cannot do that. The randomised comparison of vitamin D vs placebo shows no difference (HR 0.98). The trial actually provides good evidence that vitamin D does not reduce mortality in this population.'
},
{
  id: 'nut-h4', cat: 'nutrition', verdict: 'reject', level: 'hard',
  title: 'Genes decide fitness gains: one in four people are "non-responders" to endurance training',
  authors: 'B. Kowalski, A. Rahman, J. Toivonen',
  keywords: 'exercise physiology; VO2max; individual response; measurement error; trainability',
  abstract: 'Not everyone seems to benefit from exercise. Sixty sedentary adults completed 12 weeks of supervised endurance training and maximal oxygen uptake (VO2max) was measured before and after. While the average gain was 3.1 mL/kg/min, individual changes ranged widely, from small losses to gains of almost 10. Twenty-six percent of participants were "non-responders", improving by less than 1 mL/kg/min. Such wide variability despite identical training indicates strong genetic control of trainability, and suggests that genetic screening could identify people who should be offered alternatives to endurance exercise. We are now developing a genetic test for this purpose.',
  methods: 'Single VO2max test before and after. A non-training control group (n = 30) was tested at the same times; its results are shown in the figure. Typical error of the VO2max test, from repeated testing in our lab: 1.9 mL/kg/min. No genetic data were collected.',
  figures: [
    { type: 'box', title: 'Individual change in VO2max over 12 weeks', yLabel: 'Change (mL/kg/min)', style: 'strip', refLine: 0,
      groups: [{ name: 'Control, no training (n=30)', gen: { n: 30, mean: 0.1, sd: 2.6, seed: 71, round: 1 } }, { name: 'Training (n=60)', gen: { n: 60, mean: 3.1, sd: 2.9, seed: 72, round: 1 } }], yMin: -8, yMax: 12 },
    { type: 'table', title: 'Variability analysis', head: ['Quantity', 'Value (mL/kg/min)'],
      rows: [['SD of changes, training group', '2.9'], ['SD of changes, control group (noise alone)', '2.6'], ['Estimated true between-person SD of training response: √(2.9² − 2.6²)', '≈ 1.3 (95% CI 0 to 2.5)'], ['Controls classed as "non-responders" (< 1 gain) by chance', '≈ 64%'], ['Controls with "gain" > 3 by chance', '≈ 13%']] }
  ],
  results: 'Responder status was not associated with age, sex or baseline fitness.',
  conclusion: 'Trainability is largely genetic, and genetic screening can identify non-responders.',
  flaw: 'Apparent variation is mostly measurement noise',
  explain: 'The control group did no training, yet its changes spread almost as widely (SD 2.6) as the training group\'s (SD 2.9). A single VO2max test has a typical error of about 1.9, so random noise alone creates "non-responders" and "super-responders". Subtracting the noise leaves a true variation in response that is small and uncertain. Most "non-responders" might improve if retested. No genes were measured, so the genetic conclusion and the screening test are pure speculation.'
},
{
  id: 'nut-h5', cat: 'nutrition', verdict: 'publish', level: 'hard',
  title: 'Protein intake and muscle gains with resistance training: a dose–response meta-analysis',
  authors: 'L. Moreau, T. Adebayo, H. Kim, S. Novak',
  keywords: 'protein; resistance training; lean mass; meta-regression; dose–response',
  abstract: 'How much protein do people need to gain muscle from resistance training? We pooled 38 randomised trials (1,620 participants) that compared different protein intakes during resistance training programmes of at least 6 weeks. Higher protein intake was associated with greater gains in lean mass, but the benefit appeared to level off: gains rose until about 1.6 g per kg of body weight per day, with little additional benefit beyond that, although estimates above 2.2 g/kg are based on few studies. The overall effect was modest (about 0.3 kg extra lean mass on average compared with lower intakes) and smaller in older adults and untrained people. In short, adequate protein helps somewhat, and very high intakes probably add little.',
  methods: 'Preregistered protocol. Random-effects meta-analysis and restricted cubic spline meta-regression of lean mass gain on total protein intake. Risk of bias assessed; funnel plot and sensitivity analysis excluding high-risk trials reported.',
  figures: [
    { type: 'scatter', title: 'Difference in lean mass gain vs protein intake (each point = trial arm comparison)', groups: [{ name: 'Trials', points: [[1.35, 0.36], [2.31, 0.37], [1.07, 0.14], [1.32, 1.06], [2.18, 0.17], [1.89, 0.46], [1.28, 0.27], [1.37, 0.18], [0.94, 0.04], [2.7, 0.62], [1.66, 0.52], [2.88, 0.51], [1.03, -0.05], [2.22, 0.25], [1.58, 0.26], [2.2, 0.16], [2.7, 0.29], [1.03, 0.04], [2.79, 0.26], [2.79, 0.41], [2.06, 0.34], [1.47, -0.14], [1.61, 0.46], [2.43, 0.32], [1.1, 0.01], [2.8, 0.08], [2.59, 0.25], [1.2, 0.18], [1.96, 0.32], [2.71, 0.39], [1.91, 0.35], [1.39, 0.12], [0.92, -0.04], [1.75, 0.54], [1.65, 0.62], [1.25, -0.19], [1.69, 0.57], [2.85, 0.68]] }],
      lines: [{ name: 'Spline fit', points: [[0.8, 0], [1.0, 0.11], [1.2, 0.22], [1.4, 0.31], [1.6, 0.37], [1.8, 0.39], [2.0, 0.40], [2.2, 0.40], [2.6, 0.41], [3.0, 0.41]] }, { name: '95% band (upper)', points: [[0.8, 0], [1.2, 0.33], [1.6, 0.5], [2.2, 0.58], [3.0, 0.75]], dashed: true }, { name: '95% band (lower)', points: [[0.8, 0], [1.2, 0.11], [1.6, 0.24], [2.2, 0.22], [3.0, 0.07]], dashed: true }],
      hline: 0, xLabel: 'Protein intake (g/kg/day)', yLabel: 'Extra lean mass gain (kg)', xMin: 0.6, xMax: 3.2, yMin: -0.6, yMax: 1.2 },
    { type: 'forest', title: 'Effect of higher vs lower protein intake by subgroup', ref: 0, xMin: -0.2, xMax: 0.8, ticks: [0, 0.25, 0.5, 0.75], estLabel: 'kg [95% CI]',
      rows: [{ label: 'Trained, < 65 years', est: 0.41, lo: 0.22, hi: 0.60 }, { label: 'Untrained, < 65 years', est: 0.24, lo: 0.06, hi: 0.42 }, { label: '≥ 65 years', est: 0.16, lo: -0.05, hi: 0.37 }, { label: 'Low risk-of-bias trials only', est: 0.27, lo: 0.10, hi: 0.44 }, { label: 'All trials', est: 0.30, lo: 0.19, hi: 0.41, overall: true }] }
  ],
  results: 'Heterogeneity was moderate (I² = 41%). The funnel plot showed slight asymmetry; adjusting for it reduced the pooled effect to 0.25 kg.',
  conclusion: 'More protein, up to roughly 1.6 g/kg/day, modestly increases muscle gains from resistance training. Higher intakes are unlikely to add much, though evidence there is thin.',
  flaw: 'Sound paper',
  explain: 'This is a sound paper. It pools randomised trials under a preregistered protocol, models dose–response with a flexible curve and shows its uncertainty band, checks subgroups, risk of bias and publication bias, and reports a modest effect with the adjusted estimate. The conclusion uses hedged words ("roughly", "unlikely", "evidence is thin") that accurately reflect the widening confidence band at high intakes.'
}
);
