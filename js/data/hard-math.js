/* Mathematics desk: HARD papers. Fictional authors; the mathematics is real. */
PAPERS.push(
{
  id: 'math-h1', cat: 'math', verdict: 'reject', level: 'hard',
  title: 'Benford\'s law reveals systematic manipulation in the price lists of a national grocery chain',
  authors: 'O. Szabo, M. Halvorsen',
  keywords: 'Benford\'s law; forensic statistics; fraud detection; leading digits',
  abstract: 'Benford\'s law states that in many naturally occurring datasets the leading digit d appears with probability log₁₀(1 + 1/d), so that about 30% of numbers start with 1. It is widely used to detect fabricated accounting data. We analysed the leading digits of 4,800 shelf prices (in local currency) from the grocery chain FreshWay. The distribution departs dramatically from Benford\'s law (χ² = 3,912, p < 10⁻¹⁰⁰): only 2% of prices begin with 1, while digits 2–5 are heavily over-represented. We conclude that FreshWay\'s prices are not naturally generated and are likely the product of systematic manipulation, warranting regulatory investigation.',
  methods: 'All shelf prices from the chain\'s 2024 catalogue. Leading digit extracted after removing the currency symbol. Expected proportions from Benford\'s law. Pearson χ² goodness-of-fit test. Price summary statistics are given in the table.',
  figures: [
    { type: 'bar', title: 'Leading-digit frequencies of 4,800 shelf prices vs Benford\'s law', labels: ['1', '2', '3', '4', '5', '6', '7', '8', '9'],
      series: [{ name: 'Observed (%)', values: [2.1, 24.5, 29.8, 22.6, 12.4, 4.3, 2.0, 1.3, 1.0] }], overlay: { name: 'Benford\'s law (%)', values: [30.1, 17.6, 12.5, 9.7, 7.9, 6.7, 5.8, 5.1, 4.6] },
      yMin: 0, yMax: 35, yLabel: 'Share of prices (%)', xLabel: 'Leading digit' },
    { type: 'table', title: 'Summary of the price data', head: ['Statistic', 'Value'],
      rows: [['Number of prices', '4,800'], ['Minimum price', '1.49'], ['5th percentile', '19.90'], ['Median', '32.50'], ['95th percentile', '58.00'], ['Maximum', '129.00'], ['Orders of magnitude spanned (5th–95th percentile)', 'about 0.5']] }
  ],
  results: 'Every digit except 2–5 was under-represented. The deviation was consistent across food categories.',
  conclusion: 'FreshWay\'s prices show strong evidence of artificial manipulation.',
  flaw: 'Benford\'s law does not apply to this kind of data',
  explain: 'Benford\'s law only holds for data that span several orders of magnitude and arise from multiplicative processes, such as town populations, river lengths or company revenues. Supermarket prices are deliberately set in a narrow band: here 90% lie between 19.90 and 58.00, barely half an order of magnitude. Of course most start with 2, 3, 4 or 5. A huge χ² only proves the data are not Benford-distributed, which was obvious from the range. Using a test outside its assumptions and then accusing a company of fraud is a serious error.'
},
{
  id: 'math-h2', cat: 'math', verdict: 'publish', level: 'hard',
  title: 'Spacings between eigenvalues of large random symmetric matrices follow the Wigner surmise: a numerical study',
  authors: 'F. Achterberg, P. Mahlangu, Y. Ito',
  keywords: 'random matrix theory; eigenvalue spacing; level repulsion; numerical linear algebra',
  abstract: 'Random matrix theory predicts that neighbouring eigenvalues of large real symmetric random matrices "repel" each other, so that small spacings are rare. The Wigner surmise P(s) = (πs/2)·exp(−πs²/4) approximates the distribution of normalised spacings, in contrast to the exponential law e⁻ˢ expected for independent random levels. We diagonalised 2,000 matrices of size 400 × 400 with Gaussian entries, unfolded the spectra, and found that the bulk spacing histogram agrees closely with the Wigner surmise (Kolmogorov–Smirnov distance 0.011) and clearly rejects the exponential law. Edge effects and the small known difference between the surmise and the exact large-N result are discussed.',
  methods: 'GOE ensemble (symmetric, Gaussian entries). Only the central 50% of each spectrum used to avoid edge effects. Spectra unfolded with the semicircle law so mean spacing is 1. Results checked against an independent implementation and a second matrix size (800 × 800).',
  figures: [
    { type: 'bar', title: 'Histogram of normalised spacings s (bulk of spectrum)', labels: ['0', '0.25', '0.5', '0.75', '1', '1.25', '1.5', '1.75', '2', '2.25', '2.5', '2.75'],
      series: [{ name: 'Observed density', values: [0.195, 0.541, 0.708, 0.764, 0.682, 0.501, 0.368, 0.159, 0.098, 0.023, 0, 0.001] }],
      overlay: { name: 'Wigner surmise', values: [0.194, 0.527, 0.722, 0.753, 0.654, 0.489, 0.321, 0.186, 0.096, 0.044, 0.018, 0.007] },
      yMin: 0, yMax: 0.9, yLabel: 'Probability density', xLabel: 'Spacing s (bin start)' },
    { type: 'table', title: 'Goodness of fit (central 50% of spectrum)', head: ['Model', 'KS distance', 'Verdict'],
      rows: [['Wigner surmise', '0.011', 'consistent (finite-N difference expected ≈ 0.01)'], ['Exponential (Poisson levels)', '0.29', 'rejected'], ['800 × 800 check, Wigner', '0.010', 'consistent']] }
  ],
  results: 'Small spacings are strongly suppressed: fewer than 5% of spacings are below 0.25, against 22% expected under the exponential law. Agreement with the surmise is at the level of the known approximation error.',
  conclusion: 'The numerics reproduce level repulsion and the Wigner surmise to within its known accuracy.',
  flaw: 'Sound paper',
  explain: 'The histogram tracks the dashed theoretical curve closely, the exponential alternative is clearly rejected, edge effects are handled by using only the bulk, and the authors even note that the surmise is itself an approximation with an expected discrepancy of about 0.01, which matches what they found. The tiny wiggles between bars and curve are ordinary histogram noise. Publish.'
},
{
  id: 'math-h3', cat: 'math', verdict: 'reject', level: 'hard',
  title: 'PrimeFlash: a deterministic constant-round primality test verified on ten million 64-bit integers',
  authors: 'L. Novak, R. Achebe',
  keywords: 'primality testing; number theory; algorithms; modular exponentiation',
  abstract: 'Fast primality testing underpins modern cryptography. We introduce PrimeFlash, a deterministic test needing only a single modular exponentiation. We validated PrimeFlash exhaustively on all integers up to 300 and on 10,000,000 randomly chosen odd 64-bit integers, comparing against a reference Miller–Rabin implementation. PrimeFlash produced zero disagreements while running 4.3 times faster. We therefore propose PrimeFlash as a drop-in deterministic replacement for existing primality tests in cryptographic libraries.',
  methods: 'PrimeFlash (Algorithm 1, appendix): declare n prime if and only if 2ⁿ⁻¹ ≡ 1 (mod n). Random 64-bit odd integers drawn uniformly. Timing on one CPU core, median of 100 runs.',
  figures: [
    { type: 'table', title: 'Validation results', head: ['Test set', 'Numbers tested', 'Disagreements with reference'],
      rows: [['All integers 2 to 300 (exhaustive)', '299', '0'], ['Random odd 64-bit integers', '10,000,000', '0'], ['Composite numbers in random set', '≈ 9,770,000', '0']] },
    { type: 'bar', title: 'Median time per test', labels: ['Miller–Rabin (12 bases)', 'PrimeFlash'],
      series: [{ name: 'Microseconds', values: [3.9, 0.9] }], yMin: 0, yMax: 5, valueLabels: true, yLabel: 'Microseconds per number' }
  ],
  results: 'PrimeFlash classified every tested number correctly and was 4.3× faster.',
  conclusion: 'PrimeFlash is a correct deterministic primality test.',
  flaw: 'The test is Fermat\'s test, which fails on pseudoprimes',
  explain: 'Algorithm 1 is just Fermat\'s little theorem in base 2, a well-known probable-prime test, not a deterministic one. Some composites pass it: the smallest is 341 = 11 × 31, since 2³⁴⁰ ≡ 1 (mod 341). The exhaustive check stopped at 300, just before the first counterexample. Base-2 pseudoprimes are so rare among random 64-bit numbers that ten million random trials will almost never hit one, but an attacker can choose them deliberately, which is exactly why cryptography needs stronger tests. Random testing cannot prove an algorithm correct; it needs a proof, or a test set that includes the known hard cases.'
},
{
  id: 'math-h4', cat: 'math', verdict: 'reject', level: 'hard',
  title: 'Estimating the centre of heavy-tailed measurement errors: the sample mean converges with 100,000 observations',
  authors: 'B. Kowalczyk, T. Reiter',
  keywords: 'law of large numbers; heavy tails; estimation; Monte Carlo',
  abstract: 'Laser rangefinders occasionally produce wild readings. We model errors with a standard Cauchy distribution centred at zero and study how quickly the sample mean recovers the true centre. With 100,000 simulated readings the sample mean is −0.13, with a standard error of 0.009 computed as s/√n, giving a 95% confidence interval of −0.15 to −0.11. The law of large numbers guarantees convergence, so averaging many readings is sufficient for high precision. The small negative bias suggests the simulator itself may be slightly skewed.',
  methods: 'Readings generated as tan(π(U − ½)) with U uniform. Running mean recorded at checkpoints. Standard error = sample SD / √n.',
  figures: [
    { type: 'line', title: 'Running sample mean as readings accumulate', x: ['10', '30', '100', '300', '1k', '3k', '10k', '30k', '100k'],
      series: [{ name: 'Sample mean', values: [-5.02, -2.08, 0.69, 0.18, 1.19, -0.16, 3.92, 1.41, -0.13] }, { name: 'True centre', values: [0, 0, 0, 0, 0, 0, 0, 0, 0], dashed: true, noDots: true }],
      xLabel: 'Number of readings', yLabel: 'Running mean', yMin: -6, yMax: 6 },
    { type: 'table', title: 'Final estimate', head: ['Quantity', 'Value'], rows: [['Sample mean (n = 100,000)', '−0.13'], ['Sample SD', '2,870'], ['Reported SE (SD/√n)', '0.009'], ['Sample median', '0.004']] }
  ],
  results: 'The running mean stabilised near zero for large n.',
  conclusion: 'Averaging many readings gives a precise estimate; the simulator has a small negative bias.',
  flaw: 'The Cauchy distribution has no mean, so averaging never converges',
  explain: 'The law of large numbers requires a finite mean, and the Cauchy distribution has none. In fact the average of n Cauchy readings has exactly the same Cauchy distribution as a single reading, so averaging 100,000 readings is no better than one. The figure shows it: the running mean jumps to 3.92 at 10,000 readings because of a single enormous value. The SD of 2,870 and the "SE" built from it are meaningless, so the "bias" is an illusion. The robust answer is the median (0.004), which does converge. Real-world lesson: with heavy-tailed data, means and standard errors can be badly misleading.'
},
{
  id: 'math-h5', cat: 'math', verdict: 'publish', level: 'hard',
  title: 'Where is the unit ball largest? Monte Carlo estimates of n-ball volumes up to dimension 10',
  authors: 'S. Hartmann, N. Osei',
  keywords: 'high-dimensional geometry; Monte Carlo integration; curse of dimensionality',
  abstract: 'The volume of the unit ball in n dimensions, Vₙ = π^(n/2)/Γ(n/2 + 1), rises from 2 (n = 1) to a maximum near n = 5 and then falls toward zero, a classic surprise of high-dimensional geometry. We estimated Vₙ for n = 1–10 by sampling points uniformly in the cube [−1, 1]ⁿ. Estimates agree with the formula to within Monte Carlo error at every n, but the relative error grows rapidly with dimension because the ball fills a vanishing fraction of the cube. We use this to illustrate why naive Monte Carlo breaks down in high dimensions.',
  methods: '10⁷ points per dimension. Vₙ estimated as 2ⁿ × (fraction of points inside the ball). Standard errors from the binomial variance. Code archived.',
  figures: [
    { type: 'line', title: 'Volume of the unit n-ball', x: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      series: [{ name: 'Monte Carlo estimate', values: [2.0003, 3.1410, 4.1893, 4.9341, 5.2650, 5.1655, 4.7262, 4.0551, 3.3071, 2.5431], err: [0.0001, 0.0005, 0.0013, 0.0030, 0.0060, 0.011, 0.019, 0.032, 0.051, 0.078] },
        { name: 'Exact formula', values: [2, 3.1416, 4.1888, 4.9348, 5.2638, 5.1677, 4.7248, 4.0587, 3.2985, 2.5502], dashed: true, noDots: true }],
      xLabel: 'Dimension n', yLabel: 'Volume', yMin: 0, yMax: 6 },
    { type: 'table', title: 'Fraction of the cube occupied by the ball', head: ['n', 'Fraction inside', 'Relative SE of estimate'], rows: [['2', '78.5%', '0.02%'], ['5', '16.4%', '0.11%'], ['8', '1.6%', '0.79%'], ['10', '0.25%', '3.1%']] }
  ],
  results: 'All estimates lie within two standard errors of the exact value. Relative error grows about 150-fold from n = 2 to n = 10 for the same number of samples.',
  conclusion: 'The volume peaks at n = 5. Simple hit-or-miss Monte Carlo remains accurate here, but its efficiency collapses as dimension increases.',
  flaw: 'Sound paper',
  explain: 'A counter-intuitive result ("balls get smaller in higher dimensions") is not a red flag when it matches a proven formula. Every estimate sits within its error bar of the exact value, the error bars honestly grow with dimension, and the authors explain why. Publish.'
}
);
