/* Nutrition & Sports Science desk. Every product, author and number is fictional. */
PAPERS.push(
{
  id: 'nut-1', cat: 'nutrition', verdict: 'reject',
  title: 'Children who eat BrainBoost cereal score higher on school tests',
  authors: 'BrainBoost Nutrition Institute: A. Keller, R. Danso',
  keywords: 'child nutrition; cognition; breakfast',
  abstract: 'Among 3,000 primary-school children, those who ate BrainBoost cereal at least four times a week scored 9 points higher on standardised tests than those who did not (p < 0.001). BrainBoost\'s vitamin blend supports children\'s brain development and academic success.',
  methods: 'Cross-sectional survey of families. Cereal consumption reported by parents. Family characteristics in the appendix. No adjustment for family background.',
  figures: [
    { type: 'bar', title: 'Average test score', labels: ['Rarely or never', '4+ times a week'],
      series: [{ name: 'Score', values: [96, 105] }], yMin: 0, yMax: 120, yLabel: 'Test score', valueLabels: true },
    { type: 'table', title: 'Appendix: family characteristics', head: ['', 'BrainBoost eaters', 'Non-eaters'],
      rows: [['Median household income', '$78,000', '$41,000'], ['Parent with university degree', '64%', '29%'], ['Eats breakfast every day (any food)', '97%', '58%'], ['Cereal price per box', '$7.50 (premium)', '—']] }
  ],
  results: 'The score difference was consistent across schools.',
  conclusion: 'BrainBoost cereal improves children\'s academic performance.',
  flaw: 'Confounding (family income, education, breakfast habits)',
  explain: 'Families who buy an expensive premium cereal are much richer and more educated, and their children are far more likely to eat breakfast at all. Each of these factors is linked to better test scores. Without randomizing children to cereal (or at least adjusting for these factors), the 9-point gap tells you about families, not cereal. And the study was run by the cereal\'s maker.'
},
{
  id: 'nut-2', cat: 'nutrition', verdict: 'publish',
  title: 'Caffeine improves 5 km running time trial performance by 1.2%: a double-blind crossover trial',
  authors: 'E. Kariuki, S. Bauer, T. Wong',
  keywords: 'sports nutrition; caffeine; endurance performance',
  abstract: 'Twenty-four trained runners completed two 5 km time trials one week apart, after taking 3 mg/kg caffeine or an identical placebo capsule in random order. Times were 1.2% faster with caffeine (mean 14 seconds, 95% CI 8–20 s). Twenty of twenty-four runners were faster with caffeine. Participants could not reliably guess which capsule they had received.',
  methods: 'Double-blind, placebo-controlled, randomized crossover. Standardised diet and warm-up before each trial. Blinding success checked by asking participants to guess. Preregistered.',
  figures: [
    { type: 'bar', title: 'Mean 5 km time', labels: ['Placebo', 'Caffeine'],
      series: [{ name: 'Seconds', values: [1172, 1158], err: [38, 37] }], yMin: 0, yLabel: 'Time (s)', valueLabels: true },
    { type: 'table', title: 'Results', head: ['Measure', 'Value'],
      rows: [['Mean improvement', '14 s (95% CI 8–20)'], ['Runners faster with caffeine', '20 of 24'], ['Correct capsule guesses', '13 of 24 (chance = 12)'], ['Adverse effects', '2 reported mild jitteriness']] }
  ],
  results: 'The effect was consistent across faster and slower runners.',
  conclusion: 'A moderate caffeine dose modestly improves 5 km performance in trained runners.',
  flaw: 'Sound paper',
  explain: 'The crossover design lets each runner act as their own control, blinding was checked and worked (guesses were at chance), the dose is realistic, the effect is modest and reported with an interval, and the conclusion is limited to trained runners. The y-axis starts at zero, so the small effect is not exaggerated. Publish.'
},
{
  id: 'nut-3', cat: 'nutrition', verdict: 'reject',
  title: 'MuscleMax supplement increases muscle mass by 40% in four weeks',
  authors: 'MuscleMax Sports Science: B. Hart',
  keywords: 'supplements; strength training; body composition',
  abstract: 'Six young men took MuscleMax daily while following a new weight-training programme for four weeks. Arm muscle cross-section increased by 40% (p = 0.03). MuscleMax is a breakthrough in muscle building.',
  methods: 'Single group, no placebo, no control. Participants were new to weight training. Arm circumference measured with a tape by the author, who knew the hypothesis.',
  figures: [
    { type: 'bar', title: 'Arm muscle cross-section (estimated)', labels: ['Before', 'After 4 weeks'],
      series: [{ name: 'cm²', values: [30, 42], err: [6, 9] }], yMin: 0, yLabel: 'cm²', valueLabels: true },
    { type: 'table', title: 'Study design', head: ['Item', 'Detail'],
      rows: [['Participants', '6'], ['Control group', 'None'], ['Training', 'New programme started at the same time'], ['Measurement', 'Tape measure, unblinded']] }
  ],
  results: 'All six participants increased muscle size.',
  conclusion: 'MuscleMax dramatically increases muscle mass.',
  flaw: 'Tiny sample, no control, confounded with training',
  explain: 'Beginners who start lifting weights gain muscle quickly with or without supplements, so the new training programme alone could explain everything. With only six people, no control group, no placebo and unblinded tape measurements, the 40% figure is unreliable (tape measures also include fat and swelling). A 40% increase in four weeks is also physiologically implausible, which should make any reviewer very sceptical.'
},
{
  id: 'nut-4', cat: 'nutrition', verdict: 'reject',
  title: 'Moderate wine drinkers live longer than non-drinkers',
  authors: 'G. Moretti, H. Lindahl',
  keywords: 'alcohol; mortality; cohort study',
  abstract: 'In a 15-year cohort of 20,000 adults, people drinking 1–2 glasses of wine daily had 18% lower mortality than non-drinkers. Moderate wine consumption should be recommended for longevity.',
  methods: 'Drinking habits reported at baseline. "Non-drinkers" included everyone not drinking at baseline. Characteristics of the non-drinker group in the appendix.',
  figures: [
    { type: 'bar', title: 'Relative mortality (non-drinkers = 1.0)', labels: ['Non-drinkers', '1–2 glasses/day', '3–4 glasses/day', '5+ glasses/day'],
      series: [{ name: 'Relative risk', values: [1.0, 0.82, 1.05, 1.41] }], yMin: 0, yMax: 1.6, yLabel: 'Relative mortality' },
    { type: 'table', title: 'Appendix: who are the non-drinkers?', head: ['Characteristic', 'Share of non-drinkers'],
      rows: [['Former drinkers who quit', '38%'], ['... of whom quit because of illness', '62%'], ['Lifelong abstainers', '62%'], ['Mortality of lifelong abstainers vs moderate drinkers', 'No significant difference']] }
  ],
  results: 'A J-shaped relationship was observed.',
  conclusion: 'Moderate drinking prolongs life.',
  flaw: '"Sick quitter" bias in the comparison group',
  explain: 'The non-drinker group includes many former drinkers, most of whom stopped because they were already ill. That makes non-drinkers look unhealthy and moderate drinkers look good by comparison. The appendix shows that when moderate drinkers are compared with lifelong abstainers only, the difference disappears. Moderate drinkers also tend to differ in income and lifestyle. An observational J-curve cannot justify recommending alcohol.'
},
{
  id: 'nut-5', cat: 'nutrition', verdict: 'reject',
  title: 'Dark chocolate accelerates weight loss: a randomized trial',
  authors: 'J. Bohnert, L. Vance',
  keywords: 'weight loss; diet; chocolate',
  abstract: 'Fifteen adults were randomized to a low-carbohydrate diet with or without 42 g of dark chocolate daily for three weeks. The chocolate group lost weight 10% faster (p = 0.04). Daily dark chocolate is a simple way to boost weight loss.',
  methods: '15 participants in three groups (chocolate + diet, diet only, no change). 18 different outcomes measured, listed in the table. No preregistration.',
  figures: [
    { type: 'table', title: 'All outcomes (chocolate vs diet-only)', head: ['Outcome', 'p-value'],
      rows: [['Weight loss rate', '0.04'], ['Cholesterol', '0.31'], ['Sleep quality', '0.12'], ['Wellbeing', '0.27'], ['Blood pressure', '0.66'], ['Waist circumference', '0.48'], ['Blood sugar', '0.39'], ['Triglycerides', '0.71'], ['Sodium', '0.84'], ['Protein', '0.22'], ['Insulin', '0.55'], ['Heart rate', '0.93'], ['Mood', '0.18'], ['Energy', '0.44'], ['Cravings', '0.09'], ['Body fat %', '0.61'], ['Hip circumference', '0.35'], ['Hunger', '0.52']] }
  ],
  results: 'Chocolate eaters lost weight significantly faster.',
  conclusion: 'Dark chocolate boosts weight loss.',
  flaw: 'Tiny sample, many outcomes (inspired by a real sting)',
  explain: 'Five people per group, 18 outcomes, and one with p = 0.04. With 18 tests you expect about one "significant" result by chance alone. Three weeks of weight data in five people is also heavily affected by water weight fluctuations. A famous real-world sting used almost exactly this design to show how easily such headlines get published. Reject.'
},
{
  id: 'nut-6', cat: 'nutrition', verdict: 'publish',
  title: 'Ultra-processed diets increase calorie intake: an inpatient randomized crossover feeding study',
  authors: 'R. Hall-Mensah, T. Ikeda, P. Sorensen',
  keywords: 'ultra-processed food; energy intake; metabolic ward',
  abstract: 'Twenty adults lived in a metabolic research unit for four weeks and ate an ultra-processed diet for two weeks and a minimally processed diet for two weeks, in random order. Both diets offered the same calories, sugar, fat, fibre and salt, and participants ate as much as they liked. On the ultra-processed diet they ate 480 kcal more per day (95% CI 300–660) and gained 0.9 kg; on the minimally processed diet they lost 0.9 kg.',
  methods: 'Randomized crossover; all food weighed before and after meals; diets matched on presented nutrients. Small sample but each person is their own control. Mechanism (e.g. eating speed) explored as secondary.',
  figures: [
    { type: 'bar', title: 'Daily energy intake', labels: ['Minimally processed', 'Ultra-processed'],
      series: [{ name: 'kcal/day', values: [2530, 3010], err: [110, 120] }], yMin: 0, yLabel: 'kcal per day', valueLabels: true },
    { type: 'line', title: 'Body weight change over each 2-week period', x: ['Day 0', 'Day 4', 'Day 7', 'Day 11', 'Day 14'],
      series: [{ name: 'Ultra-processed', values: [0, 0.3, 0.5, 0.7, 0.9] }, { name: 'Minimally processed', values: [0, -0.3, -0.5, -0.7, -0.9] }], yLabel: 'Weight change (kg)', yMin: -1.5, yMax: 1.5 }
  ],
  results: 'Participants ate faster on the ultra-processed diet. Order of diets did not affect results.',
  conclusion: 'Under controlled conditions, an ultra-processed diet led people to eat more and gain weight. Longer studies in everyday settings are needed.',
  flaw: 'Sound paper',
  explain: 'Twenty people is small, but this design is very powerful: everyone tried both diets in random order, all food was weighed precisely, and diets were matched on nutrients so the only difference was processing. Weight changes match the intake difference. The authors state the limits (short, artificial setting). Publish.'
},
{
  id: 'nut-7', cat: 'nutrition', verdict: 'reject',
  title: 'HydraMax sports drink hydrates better than water during endurance exercise',
  authors: 'HydraMax Performance Lab: C. Dunmore, A. Rossi',
  keywords: 'hydration; sports drinks; endurance',
  abstract: 'Cyclists who drank HydraMax during a 2-hour ride finished a subsequent sprint 11% faster and lost less body weight than cyclists in the comparison condition. HydraMax hydrates better than water.',
  methods: 'Crossover design, 16 cyclists. Comparison condition: no fluid at all during the ride. Water was not tested.',
  figures: [
    { type: 'bar', title: 'Sprint performance after 2-hour ride', labels: ['Comparison condition', 'HydraMax'],
      series: [{ name: 'Power (W)', values: [580, 644] }], yMin: 0, yLabel: 'Sprint power (W)', valueLabels: true },
    { type: 'table', title: 'Conditions tested', head: ['Condition', 'Tested?'],
      rows: [['HydraMax', 'Yes'], ['No fluid at all', 'Yes (comparison)'], ['Plain water', 'No'], ['Funding', 'HydraMax']] }
  ],
  results: 'HydraMax improved performance and reduced dehydration.',
  conclusion: 'HydraMax is superior to water.',
  flaw: 'Wrong comparison group',
  explain: 'The drink was compared with no fluid at all, not with water. Of course drinking something beats drinking nothing during a 2-hour ride. The study cannot say anything about water because water was never tested. Choosing a weak comparator is a common way for sponsors to make products look good.'
},
{
  id: 'nut-8', cat: 'nutrition', verdict: 'publish',
  title: 'Daily step count and mortality in 48,000 adults: dose-response with a plateau',
  authors: 'M. Okonjo, F. Lindberg, Y. Chen',
  keywords: 'physical activity; mortality; accelerometry; cohort',
  abstract: 'We followed 48,000 adults who wore step-counting devices for a week, for a median of 7 years. Compared with 2,500 steps a day, mortality was lower with more steps, levelling off around 8,000–10,000 steps (hazard ratio 0.52, 95% CI 0.45–0.60). Results held after excluding deaths in the first two years and adjusting for age, smoking, income and chronic illness. Because the study is observational, some residual confounding is likely.',
  methods: 'Device-measured steps (not self-report). Pre-specified adjustment set. Sensitivity analyses excluding early deaths and people with existing illness.',
  figures: [
    { type: 'line', title: 'Hazard ratio for death by daily steps', x: ['2,500', '4,000', '6,000', '8,000', '10,000', '12,000', '14,000'],
      series: [{ name: 'Hazard ratio', values: [1.0, 0.78, 0.63, 0.54, 0.52, 0.51, 0.52], err: [0, 0.05, 0.05, 0.05, 0.05, 0.06, 0.08] }],
      xLabel: 'Steps per day', yLabel: 'Hazard ratio (vs 2,500)', yMin: 0, yMax: 1.2 },
    { type: 'table', title: 'Sensitivity analyses (10,000 vs 2,500 steps)', head: ['Analysis', 'Hazard ratio (95% CI)'],
      rows: [['Main', '0.52 (0.45–0.60)'], ['Excluding first 2 years of deaths', '0.56 (0.48–0.65)'], ['Excluding people with chronic illness', '0.58 (0.49–0.69)']] }
  ],
  results: 'Benefits flattened above about 8,000 steps.',
  conclusion: 'More daily steps are associated with lower mortality, up to about 8,000–10,000 steps.',
  flaw: 'Sound paper',
  explain: 'Objective measurement, a large sample, a smooth dose-response, and sensitivity analyses that specifically tackle reverse causation (sick people walking less) and still show a similar association. The authors use "associated with" and acknowledge residual confounding. A good observational study. Publish.'
},
{
  id: 'nut-9', cat: 'nutrition', verdict: 'reject',
  title: 'Higher vitamin D doses progressively reduce falls in older adults',
  authors: 'P. Achterberg, N. Rossi',
  keywords: 'vitamin D; falls; older adults; supplementation',
  abstract: 'In a randomized trial of 600 adults aged 70+, vitamin D supplementation reduced falls. The more vitamin D taken, the greater the benefit. We recommend high-dose vitamin D for all older adults.',
  methods: 'Randomized to placebo or one of three vitamin D doses (150 per group) for one year. Falls recorded by monthly calendar.',
  figures: [
    { type: 'bar', title: 'People with at least one fall in a year', labels: ['Placebo', 'Low dose', 'Medium dose', 'High dose'],
      series: [{ name: '%', values: [41, 37, 36, 49] }], yMin: 0, yMax: 60, unit: '%', valueLabels: true, yLabel: 'Had a fall (%)' },
    { type: 'table', title: 'Comparisons with placebo', head: ['Dose', 'Risk ratio (95% CI)'],
      rows: [['Low', '0.90 (0.69–1.18)'], ['Medium', '0.88 (0.67–1.15)'], ['High', '1.20 (0.96–1.50)']] }
  ],
  results: 'Vitamin D was associated with fewer falls.',
  conclusion: 'High-dose vitamin D should be recommended for all older adults.',
  flaw: 'Conclusion contradicts the data',
  explain: 'None of the doses significantly reduced falls (every confidence interval includes 1.0). And the high-dose group, the one being recommended, had the most falls of all (49% vs 41% on placebo). "The more, the better" is the opposite of what the chart shows. Recommending high doses to everyone based on this would be potentially harmful.'
},
{
  id: 'nut-10', cat: 'nutrition', verdict: 'reject',
  title: 'A three-day juice cleanse removes toxins and restores energy',
  authors: 'PureGlow Wellness Research: S. Albright',
  keywords: 'detox; juice cleanse; wellbeing',
  abstract: 'Forty adults completed a three-day PureGlow juice cleanse. Afterwards, 85% reported feeling more energetic and "cleaner". These results confirm that the cleanse removes toxins and restores natural energy.',
  methods: 'Single group, no control. Outcome: self-rated energy and "feeling of cleanliness" questionnaire. Participants paid for the cleanse and were told in advance it would remove toxins. No toxins were named or measured.',
  figures: [
    { type: 'bar', title: 'Self-rated energy (1–10)', labels: ['Before', 'After cleanse'],
      series: [{ name: 'Score', values: [5.1, 7.3] }], yMin: 0, yMax: 10, yLabel: 'Energy (1–10)', valueLabels: true },
    { type: 'table', title: 'What was measured', head: ['Measure', 'Included?'],
      rows: [['Any specific toxin in blood or urine', 'No'], ['Liver or kidney function', 'No'], ['Self-rated energy', 'Yes'], ['Control group or placebo', 'No']] }
  ],
  results: 'Most participants felt better after the cleanse.',
  conclusion: 'PureGlow removes toxins.',
  flaw: 'Claimed mechanism never measured; expectation effects',
  explain: 'The study claims toxins were removed but never named or measured a single toxin. People who paid for a cleanse and were told it would make them feel better are very likely to report feeling better (expectation and placebo effects), and there was no control group. The body already clears waste through the liver and kidneys, which were not measured either. Reject.'
}
);
