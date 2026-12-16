/* Physics desk. Every material, device, author and number is fictional. */
PAPERS.push(
{
  id: 'phys-1', cat: 'physics', verdict: 'reject',
  title: 'Room-temperature superconductivity in a copper-doped lead phosphate ceramic',
  authors: 'S. Yoon, D. Kirchner',
  keywords: 'superconductivity; condensed matter; materials',
  abstract: 'Superconductors carry current with zero electrical resistance, but all known materials require extreme cold. We report a ceramic, CLP-1, whose resistance collapses below 305 K (32 °C). This is the first room-temperature, ambient-pressure superconductor, with transformative implications for energy transmission.',
  methods: 'Four-probe resistance measurement while cooling from 360 K to 250 K. Instrument noise floor: 0.0001 Ω. Magnetic levitation (Meissner effect) test: not performed.',
  figures: [
    { type: 'line', title: 'Resistance of CLP-1 vs temperature', x: [250, 270, 290, 300, 305, 310, 320, 340, 360],
      series: [{ name: 'Resistance', values: [0.071, 0.073, 0.075, 0.078, 0.21, 0.45, 0.79, 0.81, 0.83] }],
      xLabel: 'Temperature (K)', yLabel: 'Resistance (Ω)', yMin: 0, yMax: 0.9 },
    { type: 'table', title: 'Key measurements', head: ['Measurement', 'Value'],
      rows: [['Resistance above transition (340 K)', '0.81 Ω'], ['Lowest resistance measured (250 K)', '0.071 Ω'], ['Instrument noise floor', '0.0001 Ω'], ['Meissner (magnetic expulsion) test', 'Not performed']] }
  ],
  results: 'Resistance fell by over 90% across the transition near 305 K.',
  conclusion: 'CLP-1 is a room-temperature superconductor.',
  flaw: 'Resistance drops but never reaches zero; key test missing',
  explain: 'A superconductor has zero resistance, not "less". The lowest reading (0.071 Ω) is 710 times above the instrument\'s noise floor, so the material clearly still has resistance. A sharp drop can come from many things, such as an impurity changing structure at that temperature. The defining second test of superconductivity, expelling a magnetic field (the Meissner effect), was not done. Extraordinary claim, ordinary evidence: reject.'
},
{
  id: 'phys-2', cat: 'physics', verdict: 'publish',
  title: 'The speed of sound in helium–air mixtures agrees with ideal-gas theory to within 0.5%',
  authors: 'M. Lindqvist, A. Fofana',
  keywords: 'acoustics; thermodynamics; gas mixtures',
  abstract: 'We measured the speed of sound in six helium–air mixtures at 20 °C using a resonance tube. Results agreed with the ideal-gas prediction v = √(γRT/M) within 0.5% at every composition, ranging from 343 m/s in air to 1,004 m/s in pure helium. The setup is suitable for teaching laboratories.',
  methods: 'Composition set by flow meters (±1%). Resonance frequencies measured for five tube lengths per mixture. Temperature held at 20.0 ± 0.2 °C. Uncertainties propagated from all sources.',
  figures: [
    { type: 'scatter', title: 'Measured vs predicted speed of sound',
      groups: [{ name: 'Measured', points: [[0, 342.1], [20, 383.0], [40, 433.6], [60, 517.9], [80, 653.4], [100, 1004.2]] }],
      lines: [{ name: 'Ideal-gas theory', points: [[0, 343.2], [10, 360.9], [20, 381.9], [30, 406.0], [40, 435.3], [50, 470.6], [60, 515.7], [70, 573.7], [80, 656.0], [90, 776.9], [100, 1007.4]], dashed: true }],
      xLabel: 'Helium fraction (%)', yLabel: 'Speed of sound (m/s)', xMin: 0, xMax: 100, yMin: 300 },
    { type: 'table', title: 'Results', head: ['Helium (%)', 'Measured (m/s)', 'Theory (m/s)', 'Difference'],
      rows: [['0', '342.1 ± 1.0', '343.2', '−0.3%'], ['20', '383.0 ± 1.3', '381.9', '+0.3%'], ['40', '433.6 ± 1.7', '435.3', '−0.4%'], ['60', '517.9 ± 2.2', '515.7', '+0.4%'], ['80', '653.4 ± 3.0', '656.0', '−0.4%'], ['100', '1004.2 ± 4.1', '1007.4', '−0.3%']] }
  ],
  results: 'Differences were scattered above and below zero with no trend, all within measurement uncertainty.',
  conclusion: 'Ideal-gas theory accurately predicts sound speed in helium–air mixtures at room temperature.',
  flaw: 'Sound paper',
  explain: 'Measurements with honest uncertainties, a well-established theory, and differences that are small and randomly signed (no systematic bias). The claim is modest and matches the data. Confirming a known law carefully is useful, especially for teaching labs. Publish.'
},
{
  id: 'phys-3', cat: 'physics', verdict: 'reject',
  title: 'A ninth-order cooling model outperforms Newton\'s law of cooling',
  authors: 'R. Vasquez, H. Engel',
  keywords: 'thermodynamics; heat transfer; modelling',
  abstract: 'Newton\'s law of cooling predicts exponential decay toward room temperature. We measured a cup of coffee cooling for 45 minutes and fitted a ninth-degree polynomial, achieving a perfect fit (R² = 1.000) compared with R² = 0.995 for Newton\'s law. Our model is therefore more accurate and should replace Newton\'s law for practical forecasting.',
  methods: 'Temperature measured every 5 minutes (10 readings). Ninth-degree polynomial (10 parameters) fitted by least squares. Forecasts made for 50–60 minutes.',
  figures: [
    { type: 'scatter', title: 'Coffee temperature: data and models', groups: [{ name: 'Measured', points: [[0, 91.2], [5, 68.6], [10, 56.2], [15, 45.4], [20, 38.2], [25, 33.1], [30, 28.3], [35, 26.6], [40, 24.3], [45, 25.5]] }],
      lines: [
        { name: '9th-degree polynomial', points: [[0, 91.2], [5, 68.6], [10, 56.2], [15, 45.4], [20, 38.2], [25, 33.1], [30, 28.3], [35, 26.6], [40, 24.3], [45, 25.5], [47.5, 71.7], [50, 243.5], [52, 600]] },
        { name: 'Newton\'s law', points: [[0, 90], [5, 70.2], [10, 55.9], [15, 45.8], [20, 38.4], [25, 33.2], [30, 29.5], [35, 26.8], [40, 24.9], [45, 23.5], [50, 22.5], [55, 21.8], [60, 21.3]], dashed: true }
      ], xLabel: 'Minutes', yLabel: 'Temperature (°C)', xMin: 0, xMax: 60, yMin: 0, yMax: 260 },
    { type: 'table', title: 'Forecasts', head: ['Minute', 'Newton\'s law', 'Our polynomial model'],
      rows: [['50', '22.5 °C', '243.5 °C'], ['55', '21.8 °C', '1,832 °C'], ['60', '21.3 °C', '8,736 °C']] }
  ],
  results: 'The polynomial passes exactly through every data point. Forecasts suggest the coffee may spontaneously reheat after 45 minutes, which merits further investigation.',
  conclusion: 'High-order polynomial models should replace Newton\'s law of cooling.',
  flaw: 'Overfitting and absurd extrapolation',
  explain: 'Ten parameters fitted to ten data points will always give a "perfect" R² = 1.000, because the curve can bend through every point, including the measurement noise (like the small uptick at 45 minutes). That says nothing about accuracy. The proof is in the authors\' own forecast table: their model predicts the coffee will reach 8,736 °C, hotter than the surface of the Sun. Newton\'s law, with just a few physically meaningful parameters, makes sensible forecasts. A good model must predict new data, not just memorise old data.'
},
{
  id: 'phys-4', cat: 'physics', verdict: 'reject',
  title: 'A magnetic induction motor operating at 112% efficiency',
  authors: 'V. Petrakis',
  keywords: 'electric motors; efficiency; magnetism',
  abstract: 'We built a three-phase induction motor with a novel arrangement of permanent magnets. It delivered 1.34 kW of mechanical power from 1.20 kW of electrical input, an efficiency of 112%. The extra energy appears to be drawn from the magnetic field. This could transform power generation.',
  methods: 'Mechanical output measured with a calibrated dynamometer. Electrical input measured with a single-phase power meter.',
  figures: [
    { type: 'bar', title: 'Power in and out', labels: ['Electrical input', 'Mechanical output'],
      series: [{ name: 'kW', values: [1.20, 1.34] }], yMin: 0, yMax: 1.5, yLabel: 'Power (kW)', valueLabels: true },
    { type: 'table', title: 'Input power measurements', head: ['Phase', 'Measured power'],
      rows: [['Phase A', '1.20 kW'], ['Phase B', 'Not measured'], ['Phase C', 'Not measured'], { bold: true, cells: ['Total used in efficiency', '1.20 kW'] }] }
  ],
  results: 'Efficiency exceeded 100% in all ten test runs.',
  conclusion: 'The motor produces more energy than it consumes.',
  flaw: 'Violates energy conservation; input power under-measured',
  explain: 'Efficiency above 100% would break the law of conservation of energy, one of the best-tested laws in physics. The table reveals why the number looks impossible: a three-phase motor draws power on all three phases, but only phase A was measured. If the phases are balanced, the true input is about 3.6 kW, giving an efficiency of about 37%. When a result breaks a fundamental law, the measurement is almost always wrong.'
},
{
  id: 'phys-5', cat: 'physics', verdict: 'reject',
  title: 'Evidence for faster-than-light travel of particles over a 730 km baseline',
  authors: 'L. Ricci, J. Halvorsen, A. Mukherjee',
  keywords: 'particle physics; relativity; time of flight',
  abstract: 'We timed particles travelling 730 km between a source and a detector. They arrived 60 ns earlier than light would, with a total timing uncertainty of ±10 ns, a 6-sigma result. This challenges special relativity.',
  methods: 'Timing chain calibrated component by component. Total uncertainty computed from the component uncertainties listed in the table.',
  figures: [
    { type: 'table', title: 'Timing uncertainty budget', head: ['Component', 'Uncertainty (ns)'],
      rows: [['GPS clock synchronisation', '40'], ['Fibre delay to detector', '35'], ['Detector electronics', '30'], ['Source timing', '25'], ['Baseline distance (geodesy)', '20'], { bold: true, cells: ['Total (as reported)', '10'] }] },
    { type: 'bar', title: 'Early arrival vs reported uncertainty', labels: ['Early arrival', 'Reported uncertainty'],
      series: [{ name: 'ns', values: [60, 10] }], yMin: 0, yMax: 80, yLabel: 'Nanoseconds', valueLabels: true }
  ],
  results: '60 ns divided by 10 ns gives a 6-sigma significance.',
  conclusion: 'These particles travel faster than light.',
  flaw: 'Uncertainty miscalculated; extraordinary claim',
  explain: 'Independent uncertainties combine as the square root of the sum of squares: √(40² + 35² + 30² + 25² + 20²) = √4,750 ≈ 69 ns, not 10 ns. The total cannot be smaller than the largest single component (40 ns). With the correct uncertainty, a 60 ns early arrival is less than 1 sigma, entirely consistent with light speed. A claim that overturns relativity needs every number in the budget to be bulletproof.'
},
{
  id: 'phys-6', cat: 'physics', verdict: 'publish',
  title: 'Measuring gravitational acceleration with a simple pendulum: g = 9.79 ± 0.03 m/s²',
  authors: 'K. Adewale, E. Sørensen',
  keywords: 'mechanics; measurement; physics education',
  abstract: 'We timed 20 swings of a pendulum at five lengths from 0.2 to 1.0 m. Plotting period squared against length gives a straight line with slope 4π²/g. We obtain g = 9.79 ± 0.03 m/s², consistent with the local reference value of 9.80 m/s². Small-angle and air-resistance effects were estimated to be below 0.1%.',
  methods: 'Amplitude kept below 5°. Each timing repeated three times. Linear fit through the data with uncertainty from fit residuals.',
  figures: [
    { type: 'scatter', title: 'Period² vs length', groups: [{ name: 'Measured', points: [[0.2, 0.809], [0.4, 1.610], [0.6, 2.426], [0.8, 3.222], [1.0, 4.038]] }],
      fit: 'all', xLabel: 'Length (m)', yLabel: 'Period² (s²)', xMin: 0, xMax: 1.1, yMin: 0 },
    { type: 'table', title: 'Result', head: ['Quantity', 'Value'],
      rows: [['Slope (s²/m)', '4.033 ± 0.012'], ['g = 4π² / slope', '9.79 ± 0.03 m/s²'], ['Local reference value', '9.80 m/s²']] }
  ],
  results: 'Points lie on a straight line through the origin, as predicted.',
  conclusion: 'A simple pendulum measures g to about 0.3% precision, in agreement with the reference value.',
  flaw: 'Sound paper',
  explain: 'Check it: 4π² / 4.033 ≈ 9.79. The method is standard, uncertainties are reported and small, systematic effects were estimated, and the result agrees with the known value within error. Nothing is overclaimed. Publish.'
},
{
  id: 'phys-7', cat: 'physics', verdict: 'reject',
  title: 'Excess heat from palladium electrodes in heavy water: a new energy source',
  authors: 'N. Fairbanks, O. Lund',
  keywords: 'electrochemistry; calorimetry; nuclear reactions',
  abstract: 'In 7 of 10 electrolysis runs with palladium electrodes in heavy water, we measured heat output exceeding electrical input by 5–20%. No chemical reaction can explain this. We propose that nuclear fusion occurs at room temperature inside the metal, providing a clean, abundant energy source.',
  methods: 'Calorimetry by the authors, who knew which cells were active. No neutron or gamma-ray measurements. Three independent labs attempted replication using our protocol.',
  figures: [
    { type: 'table', title: 'Runs showing excess heat', head: ['Lab', 'Blinded?', 'Runs', 'Runs with excess heat'],
      rows: [['Authors\' lab', 'No', '10', '7'], ['Independent lab A', 'Yes', '8', '0'], ['Independent lab B', 'Yes', '10', '0'], ['Independent lab C', 'Yes', '6', '0']] },
    { type: 'bar', title: 'Share of runs with excess heat', labels: ['Authors', 'Lab A', 'Lab B', 'Lab C'],
      series: [{ name: '%', values: [70, 0, 0, 0] }], yMin: 0, yMax: 100, unit: '%', valueLabels: true, yLabel: 'Runs with excess heat (%)' }
  ],
  results: 'Excess heat was variable and appeared after several days of electrolysis.',
  conclusion: 'Room-temperature fusion is real.',
  flaw: 'Not reproducible; no direct evidence for the mechanism',
  explain: 'The effect appeared only in the authors\' own unblinded runs; three independent, blinded labs following the same protocol saw it in 0 of 24 runs. Fusion would produce neutrons or gamma rays, but these were not even measured. A 5–20% calorimetry discrepancy has many ordinary explanations (heat loss errors, recombination of gases). Reproducibility is the backbone of science: reject.'
},
{
  id: 'phys-8', cat: 'physics', verdict: 'publish',
  title: 'No deviation from Newton\'s inverse-square law of gravity down to 50 micrometres',
  authors: 'T. Nakashima, R. Bello, C. Hartmann',
  keywords: 'gravity; torsion balance; fifth force; null result',
  abstract: 'Some theories predict new forces that would change gravity at very short distances. Using a torsion balance, we measured the gravitational torque between test masses at separations from 50 to 500 µm. All measurements agree with Newtonian gravity; residuals are consistent with zero. We set new limits on any extra force at these scales.',
  methods: 'Blind analysis: an unknown offset was added to the data and removed only after all cuts were final. Systematic effects (electrostatic, magnetic, thermal) measured and subtracted.',
  figures: [
    { type: 'line', title: 'Residual torque after subtracting Newtonian prediction', x: [50, 75, 100, 150, 200, 300, 400, 500],
      series: [
        { name: 'Residual', values: [0.6, -0.4, 0.3, -0.2, 0.1, -0.3, 0.2, 0.0], err: [1.1, 0.9, 0.8, 0.7, 0.6, 0.6, 0.5, 0.5] },
        { name: 'Zero (Newton exact)', values: [0, 0, 0, 0, 0, 0, 0, 0], dashed: true, noDots: true }
      ], xLabel: 'Separation (µm)', yLabel: 'Residual torque (×10⁻¹⁷ N·m)', yMin: -2, yMax: 2 }
  ],
  results: 'χ² = 3.1 for 8 points (consistent with zero). No anomaly found.',
  conclusion: 'Newton\'s law holds to 50 µm within our sensitivity; we exclude extra forces stronger than gravity at ranges above about 50 µm.',
  flaw: 'Sound paper',
  explain: 'A careful null result: blind analysis, systematic errors handled, error bars that all include zero, and a conclusion that states exactly what is excluded. Showing that a predicted effect is absent is valuable science and should be published, even though it is "nothing found".'
},
{
  id: 'phys-9', cat: 'physics', verdict: 'reject',
  title: 'A silica aerogel ten times lighter than air',
  authors: 'B. Kowalski, F. Ainsworth',
  keywords: 'materials science; aerogels; density',
  abstract: 'We synthesised an ultralight silica aerogel with a density of 0.12 kg/m³, about ten times lower than that of air (1.2 kg/m³). Such a material could float in air and enable new kinds of buoyant structures.',
  methods: 'Sample mass measured on a microbalance; volume from caliper measurements of a machined cube.',
  figures: [
    { type: 'table', title: 'Sample measurements', head: ['Quantity', 'Value'],
      rows: [['Mass', '12 mg'], ['Volume', '10 cm³'], ['Density (reported)', '0.12 kg/m³'], ['Density of air (20 °C)', '1.2 kg/m³']] },
    { type: 'bar', title: 'Density comparison', labels: ['Air', 'Our aerogel'],
      series: [{ name: 'kg/m³', values: [1.2, 0.12] }], yMin: 0, yMax: 1.4, yLabel: 'Density (kg/m³)', valueLabels: true }
  ],
  results: 'The aerogel is an order of magnitude less dense than air.',
  conclusion: 'We report the first solid lighter than air.',
  flaw: 'Arithmetic (unit conversion) error',
  explain: 'Redo the calculation: 12 mg / 10 cm³ = 1.2 mg/cm³ = 1.2 kg/m³ (since 1 mg/cm³ = 1 kg/m³). That is the same as air, not ten times lighter. A factor-of-ten slip in unit conversion is the entire discovery. Also, an aerogel\'s pores are filled with air, so even a very light one will not float. Always redo the arithmetic from raw numbers.'
},
{
  id: 'phys-10', cat: 'physics', verdict: 'reject',
  title: 'Solar activity predicts major earthquakes with a 27-day lag',
  authors: 'A. Okeke, M. Varga',
  keywords: 'geophysics; solar cycle; earthquake prediction',
  abstract: 'We compared daily sunspot numbers with global magnitude 6+ earthquakes over 20 years. Earthquake counts correlate with sunspot activity 27 days earlier (r = 0.31, p = 0.002). Solar activity can be used to forecast dangerous earthquakes.',
  methods: 'Correlations computed for every lag from 0 to 40 days; the lag with the strongest correlation reported. No correction for multiple testing. No proposed physical mechanism.',
  figures: [
    { type: 'line', title: 'Correlation at each lag tested', x: [0, 5, 10, 15, 20, 25, 27, 30, 35, 40],
      series: [{ name: 'r', values: [0.04, -0.08, 0.11, -0.02, 0.07, 0.15, 0.31, -0.05, 0.09, -0.12] }],
      xLabel: 'Lag (days)', yLabel: 'Correlation (r)', yMin: -0.4, yMax: 0.4 },
    { type: 'table', title: 'Analysis summary', head: ['Item', 'Value'],
      rows: [['Lags tested', '41 (0 to 40 days)'], ['Lags reported', '1 (the best)'], ['Split-sample check: r at 27 days, years 1–10', '0.29'], ['Split-sample check: r at 27 days, years 11–20', '0.02']] }
  ],
  results: 'The 27-day lag stands out clearly from neighbouring lags.',
  conclusion: 'Sunspots forecast earthquakes.',
  flaw: 'Multiple testing (cherry-picked lag); does not replicate',
  explain: 'The authors tried 41 different lags and reported the best one. With that many tries, a "significant" correlation by chance is expected. The correlation also jumps around randomly between neighbouring lags, which is what noise looks like. Their own split-sample check is decisive: the 27-day link appears in the first ten years (0.29) and vanishes in the second (0.02). No mechanism is proposed. Reject.'
}
);
