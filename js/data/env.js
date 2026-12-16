/* Environment & Climate desk. Every place, author and number is fictional. */
PAPERS.push(
{
  id: 'env-1', cat: 'env', verdict: 'reject',
  title: 'Global warming has stopped: no significant temperature trend over a decade',
  authors: 'F. Whitmore, G. Laszlo',
  keywords: 'climate; temperature trends; time series',
  abstract: 'We analysed global surface temperature anomalies from 2006 to 2015. The trend over this decade was +0.01 °C per decade, statistically indistinguishable from zero. We conclude that global warming has stopped and that projections of continued warming should be revisited.',
  methods: 'Ordinary least-squares trend over 2006–2015 from a (fictional) global temperature dataset. The full 1990–2024 record is plotted in the figure.',
  figures: [
    { type: 'line', title: 'Global temperature anomaly, 1990–2024 (analysis window shaded)', x: [1990, 1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999, 2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
      series: [{ name: 'Anomaly (°C)', values: [0.24, 0.34, 0.39, 0.33, 0.31, 0.39, 0.44, 0.49, 0.39, 0.41, 0.53, 0.53, 0.6, 0.6, 0.56, 0.57, 0.82, 0.62, 0.58, 0.63, 0.66, 0.62, 0.64, 0.66, 0.70, 0.74, 0.85, 0.82, 0.74, 0.89, 0.8, 0.88, 0.83, 0.93, 0.91] }],
      highlight: { from: 16, to: 25, label: 'Authors\' window' }, yLabel: 'Anomaly (°C)', yMin: 0, yMax: 1.0 },
    { type: 'table', title: 'Trend estimates', head: ['Period', 'Trend (°C per decade)'],
      rows: [['2006–2015 (paper)', '+0.01'], ['2007–2016', '+0.19'], ['1990–2024 (full record)', '+0.18']] }
  ],
  results: 'No significant warming occurred over 2006–2015.',
  conclusion: 'Global warming has stopped.',
  flaw: 'Cherry-picked start year (begins at a spike)',
  explain: 'The window starts in 2006, an unusually hot spike year (0.82 °C). Starting a short trend at a peak drags it flat. Shift the window by just one year (2007–2016) and the trend becomes +0.19 °C per decade; over the full record it is +0.18. Ten years of noisy data are too short to detect a trend reliably, and the figure itself shows temperatures kept rising after 2015.'
},
{
  id: 'env-2', cat: 'env', verdict: 'publish',
  title: 'Field exposure to the insecticide Xylafen reduces bumblebee colony growth: a randomized plot experiment',
  authors: 'R. Gallagher, M. Okoro, S. Lindqvist',
  keywords: 'pollinators; pesticides; ecology; field experiment',
  abstract: 'We randomly assigned 40 farm plots to oilseed crops treated or untreated with Xylafen and placed one bumblebee colony at each. Over eight weeks, colonies at treated plots gained 23% less weight (95% CI 12–34%) and produced 41% fewer new queens (95% CI 22–60%). Residue levels in nectar matched those in commercial farms. Effects on other bee species were not studied.',
  methods: 'Plots randomized, separated by at least 1 km. Colonies weighed weekly by staff unaware of treatment. Pesticide residues measured in nectar and pollen.',
  figures: [
    { type: 'line', title: 'Colony weight gain', x: ['Wk 0', 'Wk 2', 'Wk 4', 'Wk 6', 'Wk 8'],
      series: [{ name: 'Untreated plots', values: [0, 92, 205, 318, 410], err: [0, 18, 25, 30, 34] }, { name: 'Xylafen plots', values: [0, 80, 165, 248, 316], err: [0, 17, 23, 28, 31] }],
      yLabel: 'Weight gain (g)', yMin: 0 },
    { type: 'table', title: 'Outcomes at 8 weeks', head: ['Outcome', 'Untreated (n=20)', 'Xylafen (n=20)', 'Difference (95% CI)'],
      rows: [['Weight gain (g)', '410', '316', '−23% (−34 to −12)'], ['New queens per colony', '14.2', '8.4', '−41% (−60 to −22)'], ['Nectar residue (ppb)', '< 0.1', '2.3', '—']] }
  ],
  results: 'Effects appeared from week 2 and grew over time.',
  conclusion: 'Realistic field exposure to Xylafen harms bumblebee colony growth and reproduction.',
  flaw: 'Sound paper',
  explain: 'Real-world conditions, random assignment, plots far enough apart, blinded weighing, realistic residue levels confirmed by measurement, confidence intervals, and a limitation stated. The conclusion sticks to bumblebees and to Xylafen. Publish.'
},
{
  id: 'env-3', cat: 'env', verdict: 'reject',
  title: 'Ardmore residents are the least environmentally responsible in the region',
  authors: 'P. Delacroix, H. Yamada',
  keywords: 'carbon emissions; cities; environmental behaviour',
  abstract: 'Ardmore emits 36 million tonnes of CO₂ per year, four times more than Belfield and more than six times more than Corran. Ardmore\'s residents have by far the worst environmental footprint in the region and should be the focus of behaviour-change campaigns.',
  methods: 'Total annual city emissions from a regional inventory. Population figures in the appendix.',
  figures: [
    { type: 'bar', title: 'Total CO₂ emissions per year', labels: ['Ardmore', 'Belfield', 'Corran'],
      series: [{ name: 'Mt CO₂', values: [36, 9.6, 5.5] }], yMin: 0, yLabel: 'Million tonnes CO₂', valueLabels: true },
    { type: 'table', title: 'Appendix: population', head: ['City', 'Population', 'Total emissions (Mt)', 'Per resident (t)'],
      rows: [['Ardmore', '9.0 million', '36', '4.0'], ['Belfield', '1.2 million', '9.6', '8.0'], ['Corran', '0.5 million', '5.5', '11.0']] }
  ],
  results: 'Ardmore dominates regional emissions.',
  conclusion: 'Ardmore residents are the least environmentally responsible.',
  flaw: 'Totals vs per capita',
  explain: 'Ardmore emits the most in total because it has by far the most people. Per resident, Ardmore is actually the lowest (4.0 tonnes), half of Belfield\'s and about a third of Corran\'s. A claim about residents needs per-person figures. The appendix contradicts the conclusion.'
},
{
  id: 'env-4', cat: 'env', verdict: 'publish',
  title: 'Tree canopy cover and summer surface temperature across 60 urban neighbourhoods',
  authors: 'A. Nwosu, C. Bergstrom, L. Ortiz',
  keywords: 'urban heat island; green infrastructure; remote sensing',
  abstract: 'Using satellite data for 60 neighbourhoods in the fictional city of Port Selby, we find that each additional 10 percentage points of tree canopy is associated with 0.9 °C cooler summer afternoon surface temperatures (95% CI 0.6–1.2), after adjusting for elevation, building density and distance to water. This is consistent with known shading and evaporation effects. Being observational, the study cannot rule out all confounding.',
  methods: 'Canopy from aerial imagery; temperatures from satellite thermal images on 12 cloud-free days. Multiple regression with stated covariates. Results checked with an alternative temperature source.',
  figures: [
    { type: 'scatter', title: 'Canopy cover vs afternoon surface temperature',
      groups: [{ name: 'Neighbourhood', points: [[36, 30.7], [52, 28.1], [42, 30.4], [28, 31.4], [52, 28.4], [11, 31.8], [28, 31.5], [34, 31.8], [6, 33.6], [51, 30.0], [43, 30.8], [12, 34.0], [36, 30.8], [49, 29.6], [15, 33.1], [49, 31.5], [19, 33.1], [39, 30.3], [15, 33.6], [53, 28.8], [50, 29.3], [13, 33.5], [12, 33.5], [35, 31.1], [5, 33.3], [20, 31.6], [46, 29.3], [29, 31.5], [40, 32.2], [6, 34.1], [42, 30.3], [44, 29.9], [23, 31.8], [7, 33.3], [14, 33.2], [43, 30.0], [51, 30.0], [23, 31.7], [31, 31.3], [42, 29.9], [45, 30.1], [52, 29.2], [10, 32.6], [51, 30.2], [22, 32.8], [21, 31.7], [21, 32.2], [12, 33.2], [39, 30.9], [7, 33.4], [54, 28.4], [17, 32.3], [35, 31.2], [26, 31.0], [8, 33.4], [30, 31.2], [47, 30.5], [52, 30.2], [37, 30.7], [27, 31.2]] }],
      fit: 'all', xLabel: 'Tree canopy (%)', yLabel: 'Surface temperature (°C)', xMin: 0, xMax: 60, yMin: 27, yMax: 35 },
    { type: 'table', title: 'Estimated cooling per 10 points of canopy', head: ['Model', 'Estimate (°C)', '95% CI'],
      rows: [['Unadjusted', '−0.9', '−1.1 to −0.8'], ['Adjusted (main)', '−0.9', '−1.2 to −0.6'], ['Alternative satellite source', '−0.8', '−1.1 to −0.5']] }
  ],
  results: 'The association was stable across adjustment and data sources.',
  conclusion: 'More tree canopy is associated with cooler neighbourhoods. Planting trials would help confirm the causal effect.',
  flaw: 'Sound paper',
  explain: 'Observational studies can be publishable when they are honest about being observational. This one adjusts for the obvious confounders, checks with a second data source, has a plausible physical mechanism, and uses "associated with" rather than "causes". A y-axis that does not start at zero is fine for a scatter plot of temperatures. Publish.'
},
{
  id: 'env-5', cat: 'env', verdict: 'reject',
  title: 'Lake Verin will be completely dry by 2040',
  authors: 'S. Abbot, K. Mirza',
  keywords: 'hydrology; drought; water resources',
  abstract: 'Between 2019 and 2022, Lake Verin\'s average depth fell from 12.0 m to 9.9 m. A linear trend fitted to these years shows the lake will be completely dry by 2040. Emergency water policies are urgently needed.',
  methods: 'Annual mean depth 2019–2022 (4 data points). Linear extrapolation. The longer gauge record (since 1950) is summarised in the appendix.',
  figures: [
    { type: 'line', title: 'Mean depth and linear projection', x: [2019, 2020, 2021, 2022, 2025, 2030, 2035, 2040],
      series: [{ name: 'Measured', values: [12.0, 11.2, 10.6, 9.9, null, null, null, null] }, { name: 'Linear projection', values: [null, null, null, 9.9, 7.8, 4.3, 0.9, 0] , dashed: true }],
      yLabel: 'Depth (m)', yMin: 0, yMax: 14 },
    { type: 'table', title: 'Appendix: past drought cycles', head: ['Dry period', 'Lowest depth', 'Recovered to above 12 m by'],
      rows: [['1961–1965', '9.4 m', '1969'], ['1983–1987', '9.1 m', '1990'], ['2004–2007', '9.6 m', '2010']] }
  ],
  results: 'Depth declined steadily over the four years.',
  conclusion: 'The lake will disappear by 2040.',
  flaw: 'Extrapolating a short trend far beyond the data',
  explain: 'Four years of decline were stretched 18 years into the future with a straight line. The appendix shows the lake has dropped to similar or lower levels three times before (9.1–9.6 m) and recovered each time. A short window inside a natural cycle cannot predict the long run. Drought and water management are real concerns, but "dry by 2040" is not what the data show.'
},
{
  id: 'env-6', cat: 'env', verdict: 'reject',
  title: 'Air in the Eastside district is three times more polluted than in Westside',
  authors: 'T. Kaplan, R. Mbatha',
  keywords: 'air quality; particulate matter; urban health',
  abstract: 'Fine-particle (PM2.5) readings from low-cost sensors averaged 36 µg/m³ in Eastside and 12 µg/m³ in Westside. Eastside residents breathe air three times more polluted and face serious health risks.',
  methods: 'Ten sensors per district, placed by volunteers. Sensor locations listed in the appendix.',
  figures: [
    { type: 'bar', title: 'Average PM2.5', labels: ['Westside', 'Eastside'],
      series: [{ name: 'µg/m³', values: [12, 36] }], yMin: 0, yLabel: 'PM2.5 (µg/m³)', valueLabels: true },
    { type: 'table', title: 'Appendix: where the sensors were placed', head: ['Location type', 'Eastside sensors', 'Westside sensors'],
      rows: [['Within 20 m of a major highway', '8', '0'], ['Residential street', '2', '3'], ['Park or garden', '0', '7']] }
  ],
  results: 'Every Eastside sensor exceeded every Westside sensor.',
  conclusion: 'Eastside air is three times more polluted.',
  flaw: 'Biased sampling locations',
  explain: 'Eight of ten Eastside sensors sat next to highways, while seven of ten Westside sensors were in parks. The comparison measures "highway vs park", not "Eastside vs Westside". To compare districts, sensors must be placed the same way in both, ideally at randomly chosen or matched locations. On the few residential streets, the districts might be similar.'
},
{
  id: 'env-7', cat: 'env', verdict: 'publish',
  title: 'Personalised feedback cards increase household recycling: a street-level randomized trial',
  authors: 'E. Sandoval, J. Park, A. Kruger',
  keywords: 'recycling; behavioural intervention; randomized trial',
  abstract: 'We randomly assigned 400 streets in the fictional town of Hollis to receive monthly feedback cards comparing their recycling with the town average, or no cards. Over six months, recycling weight per household rose 7% on card streets relative to control streets (95% CI 3–11%). Contamination of recycling bins did not change. Effects faded slightly after cards stopped.',
  methods: 'Streets randomized in matched pairs by size and baseline recycling. Collection trucks weighed bins automatically; crews did not know street assignments. Preregistered.',
  figures: [
    { type: 'line', title: 'Recycling per household (kg/week)', x: ['Baseline', 'Month 1', 'Month 2', 'Month 3', 'Month 4', 'Month 5', 'Month 6', 'Month 9*'],
      series: [{ name: 'Control streets', values: [5.10, 5.08, 5.12, 5.09, 5.11, 5.10, 5.12, 5.10] }, { name: 'Feedback streets', values: [5.11, 5.32, 5.43, 5.47, 5.46, 5.48, 5.49, 5.35] }],
      yLabel: 'kg per household per week', yMin: 0, yMax: 6, caption: '*Three months after the cards stopped.' }
  ],
  results: 'The effect appeared within one month and was stable through month 6; at month 9, three months after cards stopped, about two-thirds of the effect remained.',
  conclusion: 'Social-comparison feedback modestly increases recycling; the effect partly persists after feedback stops.',
  flaw: 'Sound paper',
  explain: 'Randomized and matched, objective automatic outcome, blinded collection crews, preregistered, and the axis starts at zero so the modest 7% gain is not exaggerated. The authors also report the fading effect rather than hiding it. Publish.'
},
{
  id: 'env-8', cat: 'env', verdict: 'reject',
  title: 'Electric cars are worse for the climate than petrol cars',
  authors: 'D. Rourke, V. Hendricks',
  keywords: 'life-cycle assessment; transport; emissions',
  abstract: 'Building an electric car emits 12 tonnes of CO₂, compared with 7 tonnes for a comparable petrol car, mainly because of battery production. Electric cars therefore have a 70% larger carbon footprint and do not help the climate.',
  methods: 'Manufacturing emissions from industry data. Full life-cycle figures (200,000 km of driving, average grid electricity) in the appendix.',
  figures: [
    { type: 'bar', title: 'Manufacturing emissions', labels: ['Petrol car', 'Electric car'],
      series: [{ name: 't CO₂', values: [7, 12] }], yMin: 0, yLabel: 'Tonnes CO₂', valueLabels: true },
    { type: 'table', title: 'Appendix: full life cycle (200,000 km)', head: ['Phase', 'Petrol (t CO₂)', 'Electric (t CO₂)'],
      rows: [['Manufacturing', '7', '12'], ['Driving (fuel / electricity)', '33', '13'], ['End of life', '0.5', '0.8'], { bold: true, cells: ['Total', '40.5', '25.8'] }] }
  ],
  results: 'Electric cars start with a substantially larger carbon debt.',
  conclusion: 'Electric cars are worse for the climate.',
  flaw: 'Ignores most of the life cycle',
  explain: 'Manufacturing is only one part of a car\'s emissions. The appendix shows driving accounts for far more, and over 200,000 km the electric car totals 25.8 tonnes versus 40.5 for petrol, about 36% less. The electric car "pays back" its extra manufacturing emissions within the first few years of driving. Leaving out the biggest phase reverses the answer.'
},
{
  id: 'env-9', cat: 'env', verdict: 'publish',
  title: 'Heat stress predicts coral bleaching severity across 40 reefs',
  authors: 'M. Tauvela, J. Okafor, P. Laurent',
  keywords: 'coral reefs; marine heatwaves; ocean warming',
  abstract: 'During a 2024 marine heatwave in a fictional ocean region, we surveyed 40 reefs and compared accumulated heat stress (degree heating weeks, DHW) with the percentage of bleached coral. Bleaching rose steeply with heat stress (about 6.5 percentage points per DHW, 95% CI 5.6–7.4). The pattern matches laboratory experiments showing heat causes bleaching. Local factors explained some remaining variation.',
  methods: 'Reefs selected in advance using a stratified random design. Divers scoring bleaching did not know the heat-stress values. Heat stress from satellite sea-surface temperatures.',
  figures: [
    { type: 'scatter', title: 'Heat stress vs bleaching',
      groups: [{ name: 'Reef', points: [[2.1, 10], [6.3, 27], [14.0, 98], [6.3, 13], [6.8, 35], [4.1, 8], [5.7, 34], [13.8, 89], [13.4, 72], [4.7, 15], [1.2, 0], [12.1, 86], [5.1, 29], [9.7, 40], [9.3, 53], [9.9, 48], [3.9, 2], [9.7, 56], [4.1, 31], [8.1, 40], [0.2, 0], [9.4, 51], [6.5, 40], [11.2, 53], [4.9, 15], [11.6, 56], [4.9, 34], [9.6, 39], [13.7, 92], [7.4, 37], [2.3, 18], [6.7, 17], [9.7, 52], [2.4, 0], [10.9, 51], [5.9, 24], [8.7, 51], [10.1, 45], [0.4, 0], [9.1, 59]] }],
      fit: 'all', xLabel: 'Degree heating weeks', yLabel: 'Coral bleached (%)', xMin: 0, xMax: 15, yMin: 0, yMax: 100 }
  ],
  results: 'Reefs with more than 8 DHW almost all showed over 35% bleaching.',
  conclusion: 'Accumulated heat stress strongly predicts bleaching severity, consistent with heat as the main driver.',
  flaw: 'Sound paper',
  explain: 'Reefs were chosen before the data were seen, divers were blinded, the relationship is strong and dose-dependent, and it is backed by experiments showing the mechanism. The authors describe it as consistent with causation rather than proving it on its own, and acknowledge other factors. Publish.'
},
{
  id: 'env-10', cat: 'env', verdict: 'reject',
  title: 'The Kestrel Ridge wind farm reduced local bird populations by 40%',
  authors: 'L. Brennan, A. Castillo',
  keywords: 'wind energy; birds; biodiversity',
  abstract: 'Bird counts near Kestrel Ridge fell from 1,250 in 2021 (before construction) to 750 in 2024 (after), a 40% decline. Wind turbines are devastating local bird life.',
  methods: 'Before–after counts at the wind farm site. Counts from a similar site 30 km away without turbines are reported in the appendix.',
  figures: [
    { type: 'bar', title: 'Birds counted', labels: ['2021', '2024'],
      series: [{ name: 'Wind farm site', values: [1250, 750] }, { name: 'Comparison site (no turbines)', values: [1180, 730] }], yMin: 0, yLabel: 'Birds counted' },
    { type: 'table', title: 'Changes', head: ['Site', '2021', '2024', 'Change'],
      rows: [['Wind farm site', '1,250', '750', '−40%'], ['Comparison site (no turbines)', '1,180', '730', '−38%'], ['Regional rainfall, 2022–2024', '', '', '45% below average']] }
  ],
  results: 'All common species declined at the wind farm.',
  conclusion: 'The wind farm caused a 40% fall in birds.',
  flaw: 'Before–after without accounting for the control',
  explain: 'The comparison site with no turbines fell by 38% over the same years, during a severe regional drought. Almost all of the decline would have happened anyway. The right analysis compares the change at the wind farm with the change at the control site (a "before–after–control–impact" design), which here shows at most a small difference. Wind farms can harm some birds, but this data does not show a 40% effect.'
}
);
