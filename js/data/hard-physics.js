/* Physics desk: HARD papers. Fictional. */
PAPERS.push(
{
  id: 'phys-h1', cat: 'physics', verdict: 'reject', level: 'hard',
  title: 'Discovery of a temperate Earth-sized planet around the nearby red dwarf HTX-118',
  authors: 'A. Mukherjee, L. Ricci, S. Yoon',
  keywords: 'exoplanets; transit photometry; red dwarfs; habitability',
  abstract: 'Small planets in the temperate zones of nearby red dwarfs are prime targets for studying habitability. We analysed 40 days of space-telescope photometry of HTX-118 and detected a transit-like dip of 1.9 parts per thousand lasting about one day. Interpreted as a planetary transit, the depth implies a radius of 1.1 Earth radii; the duration is consistent with an orbit in the star\'s temperate zone. A box-shaped transit search over 10,000 trial periods and phases identified this event as the strongest signal, with a local significance of 4.2σ. We report the discovery of HTX-118 b, a potentially habitable Earth-sized planet.',
  methods: 'Detrended light curve binned to 6 hours. Box least-squares search over 10,000 period/phase combinations. Significance computed for the best-fitting box alone. A single transit was observed; no radial-velocity or follow-up photometry. Stellar flares and instrumental systematics were "not expected" to produce dips of this shape.',
  figures: [
    { type: 'scatter', title: 'Detrended light curve of HTX-118 (6-hour bins)', groups: [{ name: 'Flux', points: [[0.0, -1.3], [0.25, 0.21], [0.5, -0.25], [0.75, -0.43], [1.0, 0.87], [1.25, 0.06], [1.5, -0.25], [1.75, 1.62], [2.0, -0.45], [2.25, -1.14], [2.5, -1.24], [2.75, -0.47], [3.0, 0.59], [3.25, 0.77], [3.5, 1.02], [3.75, 1.67], [4.0, 1.55], [4.25, 0.6], [4.5, 1.22], [4.75, 0.62], [5.0, -0.48], [5.25, 0.78], [5.5, 0.1], [5.75, -0.15], [6.0, 1.85], [6.25, 0.74], [6.5, -0.39], [6.75, -0.02], [7.0, 2.17], [7.25, -0.18], [7.5, 0.72], [7.75, 0.61], [8.0, 0.52], [8.25, 0.58], [8.5, -0.39], [8.75, -0.37], [9.0, -0.1], [9.25, -0.28], [9.5, 0.79], [9.75, 1.46], [10.0, -0.76], [10.25, 0.55], [10.5, -0.84], [10.75, -0.58], [11.0, -0.17], [11.25, 0.15], [11.5, -0.35], [11.75, -2.33], [12.0, 1.31], [12.25, -0.2], [12.5, -0.53], [12.75, 0.67], [13.0, -0.49], [13.25, -1.25], [13.5, 0.5], [13.75, 0.43], [14.0, -0.7], [14.25, 0.82], [14.5, 0.39], [14.75, -0.99], [15.0, 1.65], [15.25, 0.29], [15.5, -0.99], [15.75, 0.46], [16.0, 0.17], [16.25, 0.94], [16.5, -1.18], [16.75, 1.0], [17.0, 0.91], [17.25, 0.68], [17.5, 0.61], [17.75, 1.25], [18.0, 0.7], [18.25, 0.17], [18.5, -0.71], [18.75, 1.06], [19.0, 0.95], [19.25, 0.32], [19.5, 0.19], [19.75, 0.71], [20.0, -2.25], [20.25, 0.34], [20.5, -2.23], [20.75, 0.27], [21.0, -0.89], [21.25, -0.12], [21.5, -2.28], [21.75, -1.46], [22.0, -1.92], [22.25, -1.98], [22.5, 0.71], [22.75, 0.03], [23.0, 0.11], [23.25, -0.82], [23.5, 0.01], [23.75, 0.12], [24.0, 1.21], [24.25, 0.31], [24.5, 3.23], [24.75, -0.33], [25.0, -0.2], [25.25, -0.0], [25.5, -0.7], [25.75, 1.42], [26.0, 0.63], [26.25, -1.12], [26.5, 0.14], [26.75, 1.09], [27.0, -1.25], [27.25, 0.18], [27.5, -0.17], [27.75, 2.17], [28.0, 0.42], [28.25, -0.33], [28.5, -0.47], [28.75, 1.77], [29.0, -0.38], [29.25, 2.13], [29.5, -1.38], [29.75, -0.13], [30.0, -0.18], [30.25, -0.6], [30.5, -0.15], [30.75, 0.67], [31.0, -0.56], [31.25, -1.27], [31.5, 1.27], [31.75, 1.38], [32.0, -0.59], [32.25, 0.32], [32.5, -2.3], [32.75, 0.99], [33.0, -1.17], [33.25, -0.46], [33.5, 2.02], [33.75, -1.11], [34.0, 0.06], [34.25, -0.93], [34.5, -1.64], [34.75, -1.02], [35.0, 0.29], [35.25, -1.15], [35.5, -0.5], [35.75, 0.71], [36.0, -0.1], [36.25, -1.15], [36.5, 1.41], [36.75, 0.15], [37.0, 1.32], [37.25, -0.91], [37.5, 1.58], [37.75, -1.19], [38.0, -1.55], [38.25, -0.35], [38.5, -0.3], [38.75, 0.28], [39.0, -0.47], [39.25, 0.62], [39.5, 1.26], [39.75, -0.55]] }],
      xLabel: 'Days since start of observations', yLabel: 'Relative flux (parts per thousand)', xMin: 0, xMax: 40, yMin: -4, yMax: 4, hline: 0 },
    { type: 'table', title: 'Detection statistics', head: ['Quantity', 'Value'],
      rows: [['Transits observed', '1'], ['Trial period/phase combinations searched', '10,000'], ['Local significance of best signal', '4.2σ'], ['Global significance after accounting for the search (appendix)', '1.4σ'], ['Other single points as deep as the claimed dip', '6 (e.g. days 11.75, 20.0, 20.5, 32.5)'], ['Independent confirmation', 'None']] }
  ],
  results: 'The dip near day 21.5 was the deepest sustained feature in the light curve.',
  conclusion: 'HTX-118 b is a confirmed, potentially habitable Earth-sized planet.',
  flaw: 'One noisy dip after a huge search; no confirmation',
  explain: 'Planet discoveries normally need repeated transits at a consistent period plus independent confirmation. Here there is one dip, found by searching 10,000 possibilities and picking the best. The "4.2σ" is the local significance of that best pick; once the search is accounted for (the look-elsewhere effect) it drops to 1.4σ, which is ordinary noise. The light curve itself contains several single points as deep as the claimed transit. The data justify "a candidate worth following up", not "confirmed" and certainly not "potentially habitable".'
},
{
  id: 'phys-h2', cat: 'physics', verdict: 'publish', level: 'hard',
  title: 'A precision measurement of the half-life of the isotope Xm-147 using two independent detectors',
  authors: 'T. Nakashima, E. Sørensen, K. Adewale',
  keywords: 'nuclear physics; half-life; counting statistics; systematic uncertainty',
  abstract: 'We measured the decay of a purified Xm-147 source for 120 minutes with two independent detectors. A single-exponential fit to background-subtracted counts gives a half-life of 37.2 ± 0.3 minutes (statistical) ± 0.2 minutes (systematic), in agreement with the two previous measurements (36.9 ± 0.6 and 37.6 ± 0.5 minutes) and improving precision by about a factor of two. Normalised residuals show no systematic trend, and the two detectors agree within 0.4 minutes.',
  methods: 'Dead-time correction applied and validated with a pulser. Background measured before and after. Systematic uncertainties from dead time, background drift and timing evaluated separately. Fit by maximum likelihood with Poisson errors.',
  figures: [
    { type: 'line', title: 'Background-subtracted counts per minute (detector 1)', x: [0, 10, 20, 30, 40, 50, 60, 80, 100, 120],
      series: [{ name: 'Measured', values: [5007, 4231, 3390, 2912, 2360, 1958, 1712, 1131, 775, 551], err: [71, 65, 58, 54, 49, 44, 41, 34, 28, 23] }, { name: 'Exponential fit (T½ = 37.2 min)', values: [5000, 4150, 3444, 2859, 2373, 1970, 1635, 1126, 776, 534], dashed: true, noDots: true }],
      xLabel: 'Minutes', yLabel: 'Counts per minute', yMin: 0, yMax: 5600 },
    { type: 'line', title: 'Normalised residuals (measured − fit) / √fit', x: [0, 10, 20, 30, 40, 50, 60, 80, 100, 120],
      series: [{ name: 'Residual', values: [0.1, 1.26, -0.92, 0.99, -0.27, -0.27, 1.9, 0.15, -0.04, 0.74] }, { name: 'Zero', values: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], dashed: true, noDots: true }], xLabel: 'Minutes', yLabel: 'Residual (σ)', yMin: -3, yMax: 3 },
    { type: 'table', title: 'Results', head: ['Measurement', 'Half-life (min)'],
      rows: [['Detector 1', '37.2 ± 0.4'], ['Detector 2', '37.6 ± 0.4'], ['Combined (this work)', '37.2 ± 0.3 (stat) ± 0.2 (syst)'], ['Previous measurement A', '36.9 ± 0.6'], ['Previous measurement B', '37.6 ± 0.5']] }
  ],
  results: 'χ² per degree of freedom was 0.9. Residuals scatter randomly within ±2σ.',
  conclusion: 'The half-life of Xm-147 is 37.2 ± 0.4 minutes (total uncertainty), consistent with earlier values.',
  flaw: 'Sound paper',
  explain: 'Everything a precision measurement needs: two independent detectors that agree, statistical and systematic uncertainties separated, residuals that look like random noise, a good χ², and agreement with earlier work. The two detectors differ by 0.4 minutes, which is within their combined uncertainty. Publish.'
},
{
  id: 'phys-h3', cat: 'physics', verdict: 'reject', level: 'hard',
  title: 'Evidence for a new heavy particle decaying to two photons at 750 GeV',
  authors: 'R. Bello, C. Hartmann, J. Halvorsen, D. Kirchner',
  keywords: 'particle physics; diphoton resonance; beyond the Standard Model',
  abstract: 'We searched for new particles decaying into two photons using collision data. An excess of events is observed near a diphoton mass of 750 GeV, with a local significance of 3.9σ above the smoothly falling Standard Model background. The excess is concentrated in a single 20 GeV bin. If confirmed, this would be the first particle beyond the Standard Model, with profound implications for physics. We interpret the excess in terms of a new scalar resonance.',
  methods: 'Background modelled by a falling exponential fitted to the full spectrum. Bin width (20 GeV) and the photon selection were optimised after inspecting the data in the 700–800 GeV region. The search covered 600–920 GeV with several possible widths.',
  figures: [
    { type: 'bar', title: 'Diphoton mass spectrum (20 GeV bins)', labels: ["600", "620", "640", "660", "680", "700", "720", "740", "760", "780", "800", "820", "840", "860", "880", "900"],
      series: [{ name: 'Observed events', values: [865, 748, 693, 530, 505, 394, 404, 393, 310, 241, 222, 183, 153, 143, 108, 102] }], overlay: { name: 'Background fit', values: [900, 780, 676, 586, 508, 441, 382, 331, 287, 249, 216, 187, 162, 141, 122, 106] }, yMin: 0, yLabel: 'Events per bin', xLabel: 'Diphoton mass (GeV, bin start)' },
    { type: 'table', title: 'Significance', head: ['Quantity', 'Value'],
      rows: [['Excess in 740–760 GeV bin', '62 events over 331 expected'], ['Local significance', '3.9σ'], ['Global significance (look-elsewhere effect, 600–920 GeV, all widths)', '1.6σ'], ['Selection tuned after seeing data?', 'Yes'], ['Seen in independent dataset?', 'Not yet analysed']] }
  ],
  results: 'No other bin shows a comparable excess.',
  conclusion: 'We have found evidence for a new particle at 750 GeV.',
  flaw: 'Local vs global significance; analysis tuned on the data',
  explain: 'Physicists require 5σ for a discovery precisely because random bumps appear somewhere in a wide spectrum. Here the local significance (3.9σ) shrinks to 1.6σ once you account for having looked at many masses and widths, and the selection and binning were tuned after seeing the bump, which inflates it further. No independent data confirm it. The bump is well within what chance produces when you search widely. A real-world excess like this famously vanished with more data.'
},
{
  id: 'phys-h4', cat: 'physics', verdict: 'reject', level: 'hard',
  title: 'Record thermoelectric figure of merit ZT = 3.2 in a nanostructured tin-selenide alloy',
  authors: 'V. Petrakis, M. Lindqvist, O. Lund',
  keywords: 'thermoelectrics; waste heat; materials science; figure of merit',
  abstract: 'Thermoelectric materials convert heat directly into electricity, and their efficiency is summarised by ZT = S²σT/κ, where S is the Seebeck coefficient, σ the electrical conductivity and κ the thermal conductivity. We report a nanostructured tin-selenide alloy reaching ZT = 3.2 at 773 K, roughly 30% above the previous record. The result was obtained on a single sample. This breakthrough could make thermoelectric waste-heat recovery commercially viable.',
  methods: 'S and σ measured from 300 to 773 K on sample 1. Thermal conductivity κ measured on sample 2 (from a different batch) by laser flash at room temperature only, and assumed constant with temperature. Density of sample 2 was 91% of theoretical.',
  figures: [
    { type: 'line', title: 'Reported figure of merit ZT vs temperature', x: [300, 400, 500, 600, 700, 773],
      series: [{ name: 'This work (as reported)', values: [0.4, 0.9, 1.6, 2.3, 2.9, 3.2] }, { name: 'Previous best material', values: [0.3, 0.6, 1.0, 1.6, 2.2, 2.5], dashed: true }],
      xLabel: 'Temperature (K)', yLabel: 'ZT', yMin: 0, yMax: 3.5 },
    { type: 'table', title: 'Inputs to ZT at 773 K', head: ['Quantity', 'Sample', 'Temperature measured', 'Value'],
      rows: [['Seebeck coefficient S', '1', '773 K', '410 µV/K'], ['Electrical conductivity σ', '1', '773 K', '95 S/cm'], ['Thermal conductivity κ', '2 (91% dense, other batch)', '300 K only', '0.32 W/m·K'], ['Typical κ increase from 300 to 773 K in this material family', '—', '—', '+40–80%']] }
  ],
  results: 'ZT rose monotonically with temperature, surpassing the previous record above 650 K.',
  conclusion: 'The alloy sets a new thermoelectric record and is ready for device development.',
  flaw: 'Mismatched inputs inflate ZT',
  explain: 'ZT combines three properties that must be measured on the same sample at the same temperature. Here κ comes from a different, less dense (more porous, so lower κ) sample, measured only at room temperature and assumed constant, while it typically rises 40–80% by 773 K in this family. Since κ is in the denominator, a too-small value inflates ZT directly. With realistic κ, the "record" would likely land near or below the previous best. A single sample adds to the doubt. Interesting, but not a record yet.'
},
{
  id: 'phys-h5', cat: 'physics', verdict: 'publish', level: 'hard',
  title: 'Superconductivity at 12 K in a layered niobium-selenide compound confirmed by transport and magnetic measurements',
  authors: 'S. Iyer, B. Kowalski, F. Ainsworth, N. Fairbanks',
  keywords: 'superconductivity; Meissner effect; phase diagram; layered materials',
  abstract: 'We report superconductivity below Tc = 12.1 K in a new layered niobium selenide. Resistance falls to below our instrument noise floor (< 10⁻⁶ Ω) and the material shows strong diamagnetic shielding consistent with bulk superconductivity (shielding fraction ≈ 90% at 2 K). Applied magnetic fields suppress Tc in the way expected for a type-II superconductor. Results were reproduced on three crystals from two independent growth batches. The mechanism is not yet known.',
  methods: 'Four-probe resistance; SQUID magnetometry under zero-field-cooled and field-cooled protocols; specific heat on one crystal. Crystals from two growth batches.',
  figures: [
    { type: 'heatmap', title: 'Resistance (mΩ) as a function of temperature and magnetic field', rows: ['0 T', '1 T', '2 T', '3 T', '4 T', '5 T'], cols: ['2 K', '4 K', '6 K', '8 K', '10 K', '11 K', '12 K', '13 K', '14 K'],
      values: [[0, 0, 0, 0, 0, 0, 0.6, 2.0, 2.0], [0, 0, 0, 0, 0, 0.5, 1.9, 2.0, 2.0], [0, 0, 0, 0, 0.3, 1.8, 2.0, 2.0, 2.0], [0, 0, 0, 0.2, 1.7, 2.0, 2.0, 2.0, 2.0], [0, 0, 0.2, 1.6, 2.0, 2.0, 2.0, 2.0, 2.0], [0, 0.3, 1.5, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0]], min: 0, max: 2, showValues: true, digits: 1, scaleLabel: 'Resistance (mΩ)' },
    { type: 'line', title: 'Magnetic susceptibility (zero-field-cooled), three crystals', x: [2, 4, 6, 8, 10, 11, 12, 13, 14],
      series: [{ name: 'Crystal 1 (batch A)', values: [-0.91, -0.89, -0.84, -0.72, -0.48, -0.25, -0.02, 0, 0] }, { name: 'Crystal 2 (batch A)', values: [-0.88, -0.86, -0.82, -0.70, -0.45, -0.22, -0.01, 0, 0] }, { name: 'Crystal 3 (batch B)', values: [-0.90, -0.88, -0.83, -0.71, -0.47, -0.24, -0.03, 0, 0] }],
      xLabel: 'Temperature (K)', yLabel: '4πχ (−1 = perfect diamagnet)', yMin: -1, yMax: 0.1 }
  ],
  results: 'Tc decreases with field at about −1.2 K per tesla. A specific-heat jump at Tc confirms a bulk transition.',
  conclusion: 'The compound is a bulk type-II superconductor with Tc ≈ 12 K. The pairing mechanism remains open.',
  flaw: 'Sound paper',
  explain: 'Compare with the "room-temperature superconductor" paper: here the resistance really reaches zero within instrument limits, the defining magnetic test (diamagnetic shielding) is shown, a specific-heat jump confirms a bulk effect, the heatmap shows the expected suppression by magnetic field, and three crystals from two batches agree. The claim (12 K, mechanism unknown) is modest. Publish.'
}
);
