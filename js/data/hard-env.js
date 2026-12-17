/* Environment & Ecology desk: HARD papers. Fictional. */
PAPERS.push(
{
  id: 'env-h1', cat: 'env', verdict: 'reject', level: 'hard',
  title: 'Mountain butterflies are racing uphill: a 310-metre upslope shift in four decades',
  authors: 'H. Brandt, I. Moreno, T. Achebe',
  keywords: 'climate change; range shifts; citizen science; butterflies; survey effort',
  abstract: 'Species are expected to move to higher elevations as the climate warms. Using 48,000 citizen-science records of 62 butterfly species from the fictional Varden Alps, we compared the mean elevation of records in the 1980s with the 2010s. The average recorded elevation rose by 310 m, far faster than the roughly 150 m implied by local warming. Thirty-nine of 62 species shifted upward. Our results suggest that butterflies are tracking climate faster than predicted, and that lowland populations may already be collapsing. We recommend that conservation priorities move to high-altitude reserves.',
  methods: 'Opportunistic records from an online recording platform. Mean elevation of all records per decade, per species. Records were not standardised by survey effort; the number of observer visits per elevation band and decade is given in the supplementary heatmap.',
  figures: [
    { type: 'line', title: 'Mean elevation of butterfly records (all species)', x: ['1980s', '1990s', '2000s', '2010s'],
      series: [{ name: 'Mean record elevation', values: [1120, 1180, 1290, 1430], err: [18, 16, 12, 9] }], yLabel: 'Elevation (m)', yMin: 1000, yMax: 1500 },
    { type: 'heatmap', title: 'Supplement: observer visits by elevation band and decade', rows: ['2,000–2,400 m', '1,600–2,000 m', '1,200–1,600 m', '800–1,200 m', '400–800 m'], cols: ['1980s', '1990s', '2000s', '2010s'],
      values: [[40, 95, 410, 1880], [120, 240, 820, 2650], [380, 520, 990, 1710], [610, 700, 820, 860], [720, 690, 650, 600]], min: 0, max: 2700, showValues: true, digits: 0, scaleLabel: 'Visits' },
    { type: 'table', title: 'Supplement: records of a resident lowland species (Meadow Ringlet)', head: ['Decade', 'Records', 'Records per lowland visit (400–1,200 m)'],
      rows: [['1980s', '1,240', '0.94'], ['1990s', '1,310', '0.94'], ['2000s', '1,380', '0.94'], ['2010s', '1,420', '0.97']] }
  ],
  results: 'The shift was significant (p < 0.001) and consistent across most species.',
  conclusion: 'Butterflies are moving uphill twice as fast as climate change predicts.',
  flaw: 'Change in where people looked, not where butterflies live',
  explain: 'The supplementary heatmap shows that observer visits to the highest bands rose about 40-fold (40 → 1,880) since the 1980s, after new hiking trails and a cable car opened, while lowland effort barely changed. More searching at high elevation means more records there, which raises the average record elevation even if no butterfly moved. The lowland species table shows records per visit were constant, so lowlands are not collapsing. Range shifts must be estimated with effort-corrected or standardised surveys (e.g., repeated transects or occupancy models). Some upslope movement is plausible, but its size cannot be read from these data.'
},
{
  id: 'env-h2', cat: 'env', verdict: 'publish', level: 'hard',
  title: 'Did river restoration bring back the invertebrates? A before–after, control–impact study of the Lessing River',
  authors: 'M. Kowalczyk, A. Dube, R. Tanaka',
  keywords: 'river restoration; BACI design; macroinvertebrates; freshwater ecology',
  abstract: 'River restoration is expensive and its ecological benefits are often assumed rather than measured. We sampled aquatic invertebrates at six restored reaches and six unrestored control reaches of the fictional Lessing River for three years before and three years after channel restoration in 2019. Taxon richness increased at restored reaches after restoration, but it also rose somewhat at control reaches, probably because of wetter years. The BACI interaction, which isolates the restoration effect, was positive but modest: about 3.1 additional taxa per sample (95% CI 0.8 to 5.4), roughly a 14% increase. Sensitive mayfly, stonefly and caddisfly taxa did not change detectably. Restoration seems to have produced real but limited gains so far; recolonisation by sensitive taxa may take longer or may be limited by water quality upstream.',
  methods: 'Before–after control–impact (BACI) design with fixed reaches chosen before restoration. Three kick samples per reach per spring, same protocol and taxonomist throughout, sample identity hidden from the taxonomist. Mixed model with reach as random effect; the period × treatment interaction is the effect of interest.',
  figures: [
    { type: 'box', title: 'Taxon richness per sample (all reaches, all years)', yLabel: 'Number of taxa',
      groups: [{ name: 'Control, before', gen: { n: 54, mean: 21.2, sd: 3.4, seed: 21, round: 0 } }, { name: 'Control, after', gen: { n: 54, mean: 22.9, sd: 3.5, seed: 22, round: 0 } }, { name: 'Restored, before', gen: { n: 54, mean: 20.8, sd: 3.6, seed: 23, round: 0 } }, { name: 'Restored, after', gen: { n: 54, mean: 25.6, sd: 3.7, seed: 24, round: 0 } }], yMin: 10, yMax: 35 },
    { type: 'line', title: 'Mean taxon richness per year (± SE)', x: [2016, 2017, 2018, 2019, 2020, 2021, 2022],
      series: [{ name: 'Control reaches', values: [21.0, 21.6, 21.1, null, 22.4, 23.3, 23.1], err: [0.8, 0.8, 0.8, 0, 0.8, 0.9, 0.8] }, { name: 'Restored reaches', values: [20.5, 21.2, 20.8, null, 24.6, 25.9, 26.3], err: [0.8, 0.9, 0.8, 0, 0.9, 0.9, 0.9] }],
      vline: { at: 3, label: 'Restoration works (no sampling)' }, yLabel: 'Taxa per sample', yMin: 17, yMax: 29 },
    { type: 'table', title: 'BACI interaction estimates', head: ['Measure', 'Restoration effect (95% CI)'],
      rows: [['Total taxon richness', '+3.1 taxa (0.8 to 5.4)'], ['Sensitive taxa (mayflies, stoneflies, caddisflies)', '+0.4 taxa (−0.6 to 1.4)'], ['Total abundance (log)', '+0.12 (−0.10 to 0.34)']] }
  ],
  results: 'Pre-restoration trends were parallel between control and restored reaches.',
  conclusion: 'Restoration of the Lessing River was associated with a modest increase in invertebrate diversity, mainly from common taxa. The benefits are real but smaller than often promised, and longer monitoring is needed.',
  flaw: 'Sound paper',
  explain: 'This is a sound paper. The BACI design compares the change at restored sites with the change at control sites over the same years, which removes the effect of weather and other shared trends (control sites also improved). Pre-trends were parallel, the taxonomist was blinded, and the authors report confidence intervals, null results for sensitive taxa, and a measured conclusion. A naive before–after comparison at restored sites alone would have overstated the effect by about 60%.'
},
{
  id: 'env-h3', cat: 'env', verdict: 'reject', level: 'hard',
  title: 'Every 10 µg/m³ of fine particulate matter raises respiratory hospital admissions by 38%',
  authors: 'L. Fontaine, Y. Osei, G. Halvorsen',
  keywords: 'air pollution; PM2.5; time series; respiratory admissions; seasonality',
  abstract: 'Air pollution is a major public health concern. We linked ten years (2013–2022) of monthly PM2.5 concentrations in the fictional city of Kervel to respiratory hospital admissions. The correlation was strong (r = 0.9, p < 0.001) and the regression slope implies a 38% increase in admissions for each 10 µg/m³ increase in PM2.5. If PM2.5 were reduced to the guideline level, we estimate that more than a third of respiratory admissions could be prevented. This effect is several times larger than previous estimates, suggesting that the danger of air pollution has been seriously underestimated.',
  methods: 'Ordinary least-squares regression of monthly log admissions on monthly mean PM2.5 (120 months). Sensitivity analysis adjusting for calendar month, temperature and influenza activity is reported in the supplementary table.',
  figures: [
    { type: 'scatter', title: 'Monthly PM2.5 vs respiratory admissions, 2013–2022', groups: [{ name: 'Winter months (Nov–Feb)', points: [[33.3, 38.8], [36.7, 33.5], [30.2, 31.6], [37.6, 38.7], [36.5, 41.0], [42.1, 39.7], [30.9, 33.8], [35.3, 43.1], [44.0, 42.6], [32.2, 40.7], [34.2, 39.0], [39.2, 44.1], [46.6, 40.1], [31.9, 40.8], [29.0, 34.3], [39.0, 40.8], [33.0, 33.7], [34.7, 39.7], [25.2, 29.4], [40.3, 41.9], [42.6, 46.3], [32.8, 41.5], [32.7, 34.3], [38.6, 35.2], [33.5, 45.0], [35.0, 35.3], [22.8, 33.5], [32.7, 36.1], [34.7, 44.7], [33.4, 34.3], [31.0, 29.8], [34.9, 37.6], [33.1, 38.6], [29.8, 35.6], [26.2, 33.2], [32.9, 37.5], [38.7, 47.4], [38.1, 39.3], [28.5, 33.9], [32.8, 37.8]] }, { name: 'Other months', points: [[23.4, 25.3], [21.4, 25.9], [18.4, 20.2], [12.6, 18.4], [7.0, 18.1], [6.0, 16.7], [16.8, 21.4], [19.4, 31.3], [24.7, 32.7], [25.1, 25.1], [10.5, 27.0], [5.2, 17.6], [12.7, 23.9], [7.2, 11.6], [16.6, 19.9], [19.5, 27.0], [25.9, 28.6], [15.2, 27.5], [12.6, 20.1], [11.8, 19.0], [10.0, 13.2], [18.0, 19.1], [10.5, 23.2], [22.2, 26.1], [17.2, 29.8], [22.2, 28.0], [15.3, 16.4], [20.4, 21.1], [13.1, 19.5], [4.1, 13.9], [9.1, 25.4], [17.7, 25.1], [28.9, 31.1], [14.6, 25.8], [6.8, 17.9], [7.0, 19.4], [18.4, 20.6], [15.6, 19.0], [15.1, 20.0], [19.9, 19.8], [31.8, 31.6], [21.3, 24.9], [6.5, 20.8], [7.7, 19.0], [8.1, 18.7], [4, 22.7], [19.4, 20.6], [17.4, 25.7], [20.5, 27.1], [12.9, 27.6], [12.1, 23.8], [11.8, 15.3], [7.4, 23.6], [7.9, 15.1], [19.0, 21.6], [21.0, 29.7], [19.5, 34.5], [21.2, 22.6], [22.9, 20.9], [6.1, 18.3], [13.8, 22.4], [15.2, 17.2], [11.7, 17.1], [20.7, 24.5], [26.3, 31.4], [11.6, 25.9], [14.2, 24.8], [10.2, 18.4], [7.2, 18.1], [13.0, 18.6], [13.0, 22.4], [21.4, 26.7], [23.3, 33.5], [22.7, 28.6], [12.2, 21.4], [9.7, 18.2], [6.5, 17.1], [4, 14.4], [15.7, 18.8], [23.2, 22.9]] }], fit: 'all',
      xLabel: 'PM2.5 (µg/m³)', yLabel: 'Admissions per 100,000' },
    { type: 'heatmap', title: 'Average by calendar month: both variables peak in winter', rows: ['PM2.5 (µg/m³)', 'Admissions per 100k', 'Influenza activity (index)', 'Mean temperature (°C)'], cols: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      values: [[38, 35, 24, 19, 13, 10, 10, 9, 15, 20, 29, 36], [42, 38, 31, 26, 21, 18, 20, 17, 21, 26, 33, 39], [9, 8, 5, 3, 1, 0, 0, 0, 1, 2, 5, 8], [-2, 0, 4, 9, 14, 18, 20, 19, 15, 9, 4, 0]], min: -5, max: 50, showValues: true, digits: 0, scaleLabel: 'Value (mixed units)' },
    { type: 'table', title: 'Supplementary: sensitivity analysis', head: ['Model', 'Change in admissions per 10 µg/m³ (95% CI)'],
      rows: [['Unadjusted (main result)', '+38% (31 to 45)'], ['+ calendar month', '+6% (1 to 11)'], ['+ calendar month, temperature, influenza', '+3% (−1 to 7)'], ['Daily data, case-crossover, lag 0–2 days', '+2.1% (0.9 to 3.3)']] }
  ],
  results: 'The association was robust in all years.',
  conclusion: 'PM2.5 is responsible for over a third of respiratory admissions in Kervel.',
  flaw: 'Seasonal confounding',
  explain: 'Pollution and respiratory admissions both rise in winter for separate reasons: heating and stagnant air raise PM2.5, while cold weather and influenza raise admissions. The heatmap shows all of these moving together by month. A raw correlation of monthly totals mostly captures this shared season, not a pollution effect. The authors\' own sensitivity table shows the estimate collapses from +38% to about +2–6% once season, temperature and flu are accounted for, a result in line with earlier work. Air pollution is genuinely harmful, but this paper\'s headline number and its "third of admissions" claim are wrong.'
},
{
  id: 'env-h4', cat: 'env', verdict: 'reject', level: 'hard',
  title: 'Microplastics in every bottle: 94% of bottled water samples contaminated across 11 brands',
  authors: 'J. Petrakis, O. Lindgren, F. Mensah',
  keywords: 'microplastics; drinking water; contamination control; spectroscopy; blanks',
  abstract: 'Concern about microplastics in food and water is growing. We analysed 132 bottles from 11 brands of bottled water. Particles larger than 20 µm were counted on filters by microscope with a sample of particles confirmed as plastic by infrared spectroscopy. Microplastic particles were found in 124 of 132 bottles (94%), with a median of 14 particles per litre and up to 41 per litre. Polyethylene and polypropylene, the materials of bottles and caps, were most common. These results show that bottled water is a major source of human microplastic exposure, and that consumers should switch to tap water.',
  methods: 'Filtration in a standard laboratory (no clean-air cabinet). Cotton lab coats; plastic wash bottles used for rinsing. Procedural blanks (ultrapure water run through the full protocol, n = 12) were analysed; counts were reported in the supplement but not subtracted. Only 5% of particles were checked by spectroscopy. No tap-water samples were analysed.',
  figures: [
    { type: 'box', title: 'Particles per litre: bottled water vs procedural blanks', yLabel: 'Particles per litre', style: 'strip',
      groups: [{ name: 'Bottled water (n=132)', gen: { n: 132, mean: 15, sd: 7, seed: 61, min: 0, round: 0 } }, { name: 'Procedural blanks (n=12)', gen: { n: 12, mean: 11, sd: 5, seed: 62, min: 0, round: 0 } }], yMin: 0, yMax: 45 },
    { type: 'bar', title: 'Polymer types among spectroscopy-checked particles (5% subsample)', labels: ['Polyethylene', 'Polypropylene', 'PET', 'Cellulose (non-plastic)', 'Other'], series: [{ name: 'Bottled water', values: [26, 21, 9, 31, 13] }, { name: 'Blanks', values: [24, 18, 6, 38, 14] }], yLabel: 'Share of checked particles (%)', yMin: 0, yMax: 45 },
    { type: 'table', title: 'Detection limit and blank comparison', head: ['Quantity', 'Value'],
      rows: [['Median particles/L, bottles', '14'], ['Median particles/L, blanks', '11'], ['Limit of detection (blank mean + 3 SD)', '≈ 26 particles/L'], ['Bottles above detection limit', '11 of 132 (8%)']] }
  ],
  results: 'All brands contained microplastics.',
  conclusion: 'Bottled water is heavily contaminated with microplastics.',
  flaw: 'Contamination: blanks contain nearly as many particles',
  explain: 'The procedural blanks (pure water processed identically) contained a median of 11 particles per litre, almost as many as the bottles (14), with the same polymer mix. That means most particles came from the lab itself: air, clothing, plastic wash bottles. Using the blanks to set a detection limit leaves only 8% of bottles clearly above background, not 94%. Spectroscopy confirmed only 5% of particles, and a large share were cellulose, not plastic. With no tap-water comparison, the advice to switch is also unsupported. Microplastics in bottled water may well be real, but this study cannot measure them.'
},
{
  id: 'env-h5', cat: 'env', verdict: 'publish', level: 'hard',
  title: 'Six centuries of summer temperatures in the Kessel Highlands from tree-ring density',
  authors: 'P. Ahlberg, N. Ito, C. Okonkwo, V. Richter',
  keywords: 'dendroclimatology; palaeoclimate; calibration; verification; reconstruction',
  abstract: 'Instrumental temperature records in the fictional Kessel Highlands start in 1901. To place recent warming in a longer context, we measured maximum latewood density in 214 pine cores and reconstructed June–August temperatures back to 1400. The model was calibrated on 1901–1960 and tested on withheld years 1961–2020. It captured year-to-year and decade-to-decade variation reasonably well in the withheld period (r = 0.71, reduction of error 0.46), though it underestimated some extremes. The reconstruction suggests that recent decades are probably the warmest of the past six centuries, although uncertainty widens before 1600, when fewer old trees are available, and the earliest part of the record should be interpreted with care.',
  methods: 'Calibration 1901–1960, verification 1961–2020; then recalibration on the full period for the final reconstruction. Uncertainty bands combine calibration error and the declining number of trees back in time (expressed sample signal). Detrending method chosen to preserve multi-decadal variation; results with two alternative methods are in the supplement.',
  figures: [
    { type: 'line', title: 'Summer temperature anomaly: instrumental vs tree-ring model, 1901–2020', x: [1905, 1915, 1925, 1935, 1945, 1955, 1965, 1975, 1985, 1995, 2005, 2015],
      series: [{ name: 'Instrumental', values: [-0.4, -0.3, -0.1, 0.2, 0.1, -0.1, -0.3, -0.2, 0.1, 0.5, 0.9, 1.2] }, { name: 'Tree-ring model', values: [-0.5, -0.2, -0.1, 0.1, 0.2, -0.2, -0.2, -0.3, 0.0, 0.3, 0.7, 1.0], dashed: true }],
      highlight: { from: 6, to: 11, label: 'Verification (not used in fitting)' }, yLabel: 'Anomaly vs 1961–1990 (°C)', yMin: -1, yMax: 1.5 },
    { type: 'line', title: 'Reconstruction, 50-year means with 95% uncertainty', x: ['1400', '1450', '1500', '1550', '1600', '1650', '1700', '1750', '1800', '1850', '1900', '1950', '2000'],
      series: [{ name: 'Reconstructed anomaly', values: [-0.2, 0.0, -0.3, -0.4, -0.5, -0.7, -0.6, -0.3, -0.5, -0.4, -0.2, -0.1, 0.8], err: [0.55, 0.5, 0.45, 0.4, 0.3, 0.28, 0.25, 0.25, 0.22, 0.2, 0.15, 0.12, 0.12] }],
      yLabel: 'Anomaly (°C)', yMin: -1.5, yMax: 1.5 },
    { type: 'table', title: 'Verification statistics (1961–2020, withheld)', head: ['Statistic', 'Value', 'Meaning'],
      rows: [['Correlation r', '0.71', 'Tracks year-to-year changes'], ['Reduction of error (RE)', '0.46', '> 0 means better than climatology'], ['Coefficient of efficiency (CE)', '0.31', '> 0 is a stricter test, passed'], ['Number of trees before 1600', '12–31', 'Wider uncertainty']] }
  ],
  results: 'Three detrending methods gave similar results after 1600 and differed by up to 0.3 °C before 1600. The warmest 50-year mean before 1900 (1450–1500) was about 0.8 °C cooler than 2000–2020, but its uncertainty band reaches 0.5 °C.',
  conclusion: 'Summers of the early twenty-first century are likely the warmest in the Kessel Highlands since at least 1400, with greater confidence for the period after 1600.',
  flaw: 'Sound paper',
  explain: 'This is a sound paper. The model was tested on withheld years it never saw, with standard skill scores (RE and CE above zero) reported honestly alongside its weaknesses. Uncertainty bands widen where fewer trees exist, alternative methods are compared, and the conclusion uses calibrated words ("likely", "greater confidence after 1600") rather than certainty. That is how a careful reconstruction should be written.'
}
);
