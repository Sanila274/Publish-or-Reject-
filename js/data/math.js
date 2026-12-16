/* Mathematics desk. Authors and papers are fictional; the arithmetic is real. */
PAPERS.push(
{
  id: 'math-1', cat: 'math', verdict: 'reject',
  title: { en: 'A proof that there are infinitely many primes of the form n² + 1', zh: '形如 n² + 1 的素数有无穷多个的证明' },
  authors: 'V. Castellano',
  keywords: { en: 'number theory; primes; Landau\'s problems', zh: '数论；素数；朗道问题' },
  abstract: {
    en: 'Whether infinitely many primes have the form n² + 1 is a famous open question. Using a high-performance search, we checked every n up to one million and found 54,110 such primes. Their count grows steadily without any sign of stopping. This establishes that there are infinitely many primes of the form n² + 1, settling the question.',
    zh: '是否存在无穷多个形如 n² + 1 的素数，是一个著名的未解问题。我们利用高性能搜索检验了一百万以内的所有 n，共找到 54,110 个此类素数。其数量稳定增长，没有任何停止的迹象。这证明了形如 n² + 1 的素数有无穷多个，从而解决了该问题。'
  },
  methods: {
    en: 'For each n from 1 to 10⁶ we tested n² + 1 for primality with a deterministic Miller–Rabin test. Counts were recorded at powers of ten.',
    zh: '对 1 到 10⁶ 的每个 n，用确定性 Miller–Rabin 检验判断 n² + 1 是否为素数，并在 10 的各次幂处记录数量。'
  },
  figures: [
    { type: 'line', title: { en: 'Number of n ≤ N with n² + 1 prime', zh: 'n ≤ N 且 n² + 1 为素数的个数' },
      x: ['10', '10²', '10³', '10⁴', '10⁵', '10⁶'],
      series: [{ name: { en: 'Count', zh: '个数' }, values: [5, 19, 112, 841, 6656, 54110] }],
      xLabel: 'N', yLabel: { en: 'Primes found', zh: '找到的素数' },
      caption: { en: 'The count keeps rising at every scale.', zh: '在每个尺度上数量都在持续增长。' } },
    { type: 'table', title: { en: 'Counts', zh: '计数' },
      head: ['N', { en: 'Primes of form n²+1 with n ≤ N', zh: 'n ≤ N 时形如 n²+1 的素数' }],
      rows: [['10', '5'], ['100', '19'], ['1,000', '112'], ['10,000', '841'], ['100,000', '6,656'], ['1,000,000', '54,110']] }
  ],
  results: {
    en: 'Primes of the form n² + 1 were found at every scale tested, and no gap long enough to suggest they run out was observed.',
    zh: '在所检验的每个尺度上都找到了形如 n² + 1 的素数，未观察到足以表明它们会耗尽的长间隔。'
  },
  conclusion: {
    en: 'There are infinitely many primes of the form n² + 1. The conjecture is proved.',
    zh: '形如 n² + 1 的素数有无穷多个。该猜想得证。'
  },
  flaw: { en: 'Numerical evidence presented as proof', zh: '把数值证据当成证明' },
  explain: {
    en: 'The computation is fine (these counts are correct), but checking finitely many cases can never prove a statement about infinitely many. Plenty of patterns hold for millions of cases and then fail; the Pólya conjecture, for example, survives until about 906 million. A proof needs an argument that works for every n. The honest title would be "Numerical evidence on primes of the form n² + 1", which is publishable. Claiming to have solved an open problem is not.',
    zh: '计算本身没有问题（这些数字是正确的），但检验有限个情形永远无法证明一个关于无穷多情形的命题。很多规律在数百万个例子上成立，之后却失效了；例如 Pólya 猜想直到约 9.06 亿才出现反例。证明需要一个对所有 n 都成立的论证。诚实的标题应是"关于形如 n² + 1 的素数的数值证据"，那样是可以发表的。宣称解决了一个公开难题则不行。'
  }
},
{
  id: 'math-2', cat: 'math', verdict: 'reject',
  title: { en: 'Regions of a circle double with every new point: a closed formula', zh: '圆上每增加一个点，区域数翻倍：一个封闭公式' },
  authors: 'T. Brennan, O. Szabo',
  keywords: { en: 'combinatorics; geometry; induction', zh: '组合数学；几何；归纳法' },
  abstract: {
    en: 'Place n points on a circle and join every pair with a chord (no three chords meeting at one point). We show the circle is cut into R(n) = 2ⁿ⁻¹ regions. The formula matches direct counts for n = 1 to 5 and follows from an inductive doubling argument.',
    zh: '在圆上放置 n 个点，并用弦连接每一对点（任意三条弦不交于一点）。我们证明圆被分成 R(n) = 2ⁿ⁻¹ 个区域。该公式与 n = 1 至 5 的直接计数相符，并可由归纳翻倍论证得出。'
  },
  methods: {
    en: 'Regions were counted by hand from careful drawings for n = 1 to 6. The inductive step argues that each new point "splits every existing region in two".',
    zh: '对 n = 1 至 6，从精确作图中手工计数区域。归纳步骤认为每个新点会"把每个已有区域一分为二"。'
  },
  figures: [
    { type: 'bar', title: { en: 'Counted regions vs the formula 2ⁿ⁻¹', zh: '计数区域与公式 2ⁿ⁻¹ 对比' },
      labels: ['n=1', 'n=2', 'n=3', 'n=4', 'n=5', 'n=6'],
      series: [
        { name: { en: 'Counted', zh: '实际计数' }, values: [1, 2, 4, 8, 16, 31] },
        { name: { en: 'Formula 2ⁿ⁻¹', zh: '公式 2ⁿ⁻¹' }, values: [1, 2, 4, 8, 16, 32] }
      ], yLabel: { en: 'Regions', zh: '区域数' } },
    { type: 'table', title: { en: 'Region counts', zh: '区域计数' },
      head: ['n', { en: 'Counted', zh: '实际计数' }, '2ⁿ⁻¹', { en: 'Note', zh: '备注' }],
      rows: [
        ['1', '1', '1', ''], ['2', '2', '2', ''], ['3', '4', '4', ''], ['4', '8', '8', ''], ['5', '16', '16', ''],
        ['6', '31', '32', { en: 'Likely a counting error in a crowded drawing; excluded', zh: '图形过于拥挤，可能计数有误；已排除' }]
      ] }
  ],
  results: {
    en: 'The formula is exact for n = 1–5. The single discrepancy at n = 6 is attributed to a counting error.',
    zh: '公式在 n = 1–5 时完全准确。n = 6 处唯一的差异归因于计数错误。'
  },
  conclusion: {
    en: 'R(n) = 2ⁿ⁻¹ for all n.',
    zh: '对所有 n，R(n) = 2ⁿ⁻¹。'
  },
  flaw: { en: 'Inconvenient data excluded; pattern breaks', zh: '排除了不利数据；规律失效' },
  explain: {
    en: 'The 31 is not a counting error. It is correct. This is Moser\'s circle problem: the true sequence is 1, 2, 4, 8, 16, 31, 57, 99, … given by a degree-4 polynomial, not powers of two. The authors\' own table contains the counterexample, and they threw it out because it disagreed with their theory. The "every region splits in two" step is also simply asserted, not proved. Excluding data that contradict your hypothesis is a red flag in every field.',
    zh: '31 并不是计数错误，它是正确的。这就是 Moser 圆分割问题：真实序列是 1, 2, 4, 8, 16, 31, 57, 99, …，由一个四次多项式给出，而不是 2 的幂。作者自己的表格里就有反例，但他们因为它与理论不符而将其剔除。"每个区域一分为二"这一步也只是断言而非证明。剔除与假设矛盾的数据，在任何领域都是危险信号。'
  }
},
{
  id: 'math-3', cat: 'math', verdict: 'publish',
  title: { en: 'The distribution of Collatz total stopping times for n ≤ 10⁶: a descriptive study', zh: 'n ≤ 10⁶ 时 Collatz 总停止时间的分布：一项描述性研究' },
  authors: 'I. Mbeki, F. Dahl',
  keywords: { en: 'Collatz conjecture; experimental mathematics', zh: 'Collatz 猜想；实验数学' },
  abstract: {
    en: 'The Collatz map sends n to n/2 if n is even and 3n + 1 if n is odd. We computed the total stopping time (steps to reach 1) for every n up to one million. All values reached 1. The mean stopping time is 131.4 steps (median 125), the longest is 524 steps at n = 837,799, and the distribution is right-skewed. These are descriptive results; they do not prove or disprove the Collatz conjecture.',
    zh: 'Collatz 映射将偶数 n 映射为 n/2，奇数 n 映射为 3n + 1。我们计算了一百万以内每个 n 的总停止时间（到达 1 所需步数）。所有数值均到达 1。平均停止时间为 131.4 步（中位数 125），最长为 n = 837,799 时的 524 步，分布呈右偏。这些是描述性结果，并不能证明或否定 Collatz 猜想。'
  },
  methods: {
    en: 'Exhaustive computation with memoization; results cross-checked by an independent implementation in a second programming language. Code and full output are archived.',
    zh: '采用记忆化的穷举计算；结果由另一种编程语言的独立实现交叉验证。代码和完整输出均已存档。'
  },
  figures: [
    { type: 'bar', title: { en: 'How many n ≤ 10⁶ need each number of steps', zh: 'n ≤ 10⁶ 中各步数区间的数量' },
      labels: ['0–49', '50–99', '100–149', '150–199', '200–249', '250–299', '300–349', '350+'],
      series: [{ name: { en: 'Thousands of n', zh: 'n 的数量（千）' }, values: [35.8, 308.3, 292.3, 238.1, 96.6, 23.3, 4.8, 0.9] }],
      xLabel: { en: 'Total stopping time (steps)', zh: '总停止时间（步）' }, yLabel: { en: 'Count (thousands)', zh: '数量（千）' } },
    { type: 'table', title: { en: 'Summary', zh: '汇总' },
      head: [{ en: 'Statistic', zh: '统计量' }, { en: 'Value', zh: '数值' }],
      rows: [
        [{ en: 'Numbers checked', zh: '检验数量' }, '1,000,000'],
        [{ en: 'Reached 1', zh: '到达 1' }, '1,000,000 (100%)'],
        [{ en: 'Mean steps', zh: '平均步数' }, '131.4'],
        [{ en: 'Median steps', zh: '中位步数' }, '125'],
        [{ en: 'Maximum', zh: '最大值' }, { en: '524 (n = 837,799)', zh: '524（n = 837,799）' }]
      ] }
  ],
  results: {
    en: 'Bin counts sum to exactly 1,000,000. Most numbers need 50–200 steps; fewer than 0.1% need 350 or more.',
    zh: '各区间计数之和恰好为 1,000,000。大多数数需要 50–200 步；需要 350 步及以上的不到 0.1%。'
  },
  conclusion: {
    en: 'We provide a verified reference table of stopping times up to 10⁶. We make no claim about the conjecture itself.',
    zh: '我们提供了一份经过验证的 10⁶ 以内停止时间参考表。我们对猜想本身不作任何主张。'
  },
  flaw: { en: 'Sound paper', zh: '可靠论文' },
  explain: {
    en: 'Compare this with the "n² + 1 proof" paper. Both are computations, but this one says exactly what it shows and explicitly does not claim a proof. The numbers are internally consistent (the bins add up to one million, the median is below the mean as expected for a right-skewed distribution), and the work was independently cross-checked. Careful descriptive work like this is useful and publishable.',
    zh: '把它和"n² + 1 证明"那篇对比一下。两者都是计算，但这篇准确说明了自己展示了什么，并明确表示不是证明。数据内部一致（各区间之和为一百万，中位数低于均值，符合右偏分布的预期），而且经过了独立交叉验证。这样严谨的描述性工作很有用，可以发表。'
  }
},
{
  id: 'math-4', cat: 'math', verdict: 'reject',
  title: { en: 'Switching doors offers no advantage in the three-door game: a simulation study', zh: '三门游戏中换门毫无优势：一项模拟研究' },
  authors: 'B. Kowalczyk, R. Patel',
  keywords: { en: 'probability; Monte Carlo; decision theory', zh: '概率；蒙特卡罗；决策论' },
  abstract: {
    en: 'In a game show, a prize hides behind one of three doors. The contestant picks a door; the host, who knows where the prize is, opens another door with no prize and offers a switch. Since two doors remain, many argue the odds are 50/50. We simulated 10,000 games to settle the matter. Our simulation confirms that switching provides no meaningful advantage.',
    zh: '在一档游戏节目中，奖品藏在三扇门之一的后面。参赛者选一扇门；知道奖品位置的主持人打开另一扇没有奖品的门，并询问是否换门。由于剩下两扇门，许多人认为机会各半。我们模拟了 10,000 局游戏来解决这个问题。模拟证实换门没有实质性优势。'
  },
  methods: {
    en: '10,000 games for each strategy, prize position and first pick drawn uniformly at random; host always opens a non-prize, non-chosen door.',
    zh: '每种策略各模拟 10,000 局，奖品位置和首次选择均匀随机；主持人总是打开一扇既非奖品、也非参赛者所选的门。'
  },
  figures: [
    { type: 'bar', title: { en: 'Win rate by strategy', zh: '各策略胜率' },
      labels: [{ en: 'Stay', zh: '不换' }, { en: 'Switch', zh: '换门' }],
      series: [{ name: '%', values: [33.3, 66.7] }], yMin: 0, yMax: 100, unit: '%', valueLabels: true,
      yLabel: { en: 'Games won (%)', zh: '获胜比例（%）' } },
    { type: 'table', title: { en: 'Simulation output', zh: '模拟输出' },
      head: [{ en: 'Strategy', zh: '策略' }, { en: 'Wins', zh: '获胜' }, { en: 'Games', zh: '局数' }],
      rows: [[{ en: 'Stay', zh: '不换' }, '3,328', '10,000'], [{ en: 'Switch', zh: '换门' }, '6,672', '10,000']] }
  ],
  results: {
    en: 'Both strategies won a substantial share of games. Given the inherent randomness of the game, we interpret the difference as not meaningful in practice.',
    zh: '两种策略都赢得了相当比例的游戏。考虑到游戏本身的随机性，我们认为两者差异在实际中没有意义。'
  },
  conclusion: {
    en: 'Whether you stay or switch, your chances are essentially equal.',
    zh: '无论换不换门，获胜机会基本相同。'
  },
  flaw: { en: 'Conclusion contradicts the paper\'s own data', zh: '结论与论文自身数据相矛盾' },
  explain: {
    en: 'Look at the table: switching won 6,672 of 10,000 games, staying won 3,328. That is exactly the 2/3 vs 1/3 that probability theory predicts, and with 10,000 games the difference is overwhelmingly significant. Your first pick is right 1/3 of the time; the host\'s choice does not change that, so the other door carries the remaining 2/3. The authors had the right answer in their data and wrote the opposite in the abstract.',
    zh: '看表格：换门赢了 10,000 局中的 6,672 局，不换赢了 3,328 局。这恰好是概率论预测的 2/3 对 1/3，在 10,000 局的样本下，这一差异极其显著。你第一次选中的概率是 1/3；主持人的操作并不会改变这一点，因此另一扇门承载了剩下的 2/3。作者的数据里有正确答案，却在摘要里写了相反的结论。'
  }
},
{
  id: 'math-5', cat: 'math', verdict: 'publish',
  title: { en: 'Shared birthdays in groups of 23: simulation agrees with theory', zh: '23 人群体中的生日重复：模拟与理论一致' },
  authors: 'M. Ilunga, S. Hartmann',
  keywords: { en: 'probability; birthday problem; simulation', zh: '概率；生日问题；模拟' },
  abstract: {
    en: 'The birthday problem asks how likely it is that at least two people in a group share a birthday. Assuming 365 equally likely birthdays, theory gives 50.7% for a group of 23. We simulated 100,000 random groups of 23 and found a shared birthday in 50.7% (95% CI 50.4–51.0%). We discuss how real birthday seasonality would slightly increase this probability.',
    zh: '生日问题研究的是：一个群体中至少有两人生日相同的概率有多大。假设 365 天生日等可能，理论给出 23 人群体的概率为 50.7%。我们模拟了 100,000 个随机的 23 人群体，发现 50.7%（95% CI 50.4–51.0%）的群体存在生日重复。我们还讨论了现实中生日的季节性会使这一概率略有上升。'
  },
  methods: {
    en: 'Each simulated group drew 23 birthdays uniformly from 365 days (leap days ignored). The exact theoretical value is 1 − (365 × 364 × … × 343) / 365²³ = 0.5073.',
    zh: '每个模拟群体从 365 天中均匀抽取 23 个生日（忽略闰日）。精确理论值为 1 − (365 × 364 × … × 343) / 365²³ = 0.5073。'
  },
  figures: [
    { type: 'line', title: { en: 'Probability of a shared birthday by group size (theory)', zh: '不同群体规模下生日重复的概率（理论）' },
      x: [5, 10, 15, 20, 23, 30, 40, 50, 60],
      series: [{ name: { en: 'Theory', zh: '理论' }, values: [2.7, 11.7, 25.3, 41.1, 50.7, 70.6, 89.1, 97.0, 99.4] }],
      vline: { at: 4, label: { en: 'n = 23: simulated 50.7%', zh: 'n = 23：模拟值 50.7%' } },
      xLabel: { en: 'Group size', zh: '群体人数' }, yLabel: { en: 'Probability (%)', zh: '概率（%）' }, yMin: 0, yMax: 100 }
  ],
  results: {
    en: 'The simulated proportion (50,708 of 100,000 groups) matches theory within sampling error.',
    zh: '模拟比例（100,000 个群体中有 50,708 个）与理论值在抽样误差范围内一致。'
  },
  conclusion: {
    en: 'Simulation confirms the classical result under its stated assumptions.',
    zh: '在既定假设下，模拟验证了经典结果。'
  },
  flaw: { en: 'Sound paper', zh: '可靠论文' },
  explain: {
    en: 'The simulation and theory agree, the confidence interval is correct (√(0.5×0.5/100,000) ≈ 0.16%, so ±0.3%), the assumptions are stated and their limits discussed, and the conclusion claims nothing beyond the setup. A surprising-sounding result is not a flaw when the maths backs it up. Publish.',
    zh: '模拟与理论一致，置信区间计算正确（√(0.5×0.5/100,000) ≈ 0.16%，即 ±0.3%），假设明确且讨论了其局限，结论没有超出设定范围。只要数学支持，听起来出人意料的结果并不是缺陷。应予发表。'
  }
}
);

/* ---- English-only papers ---- */
PAPERS.push(
{
  id: 'math-6', cat: 'math', verdict: 'reject',
  title: 'A doubling betting strategy that guarantees profit at roulette',
  authors: 'G. Lafleur, E. Thorne',
  keywords: 'probability; martingales; gambling',
  abstract: 'We study the classic "double after every loss" system on even-money roulette bets with a €1 starting stake and a €1,000 bankroll. Across 1,000 simulated sessions of up to 100 spins, completed sessions ended with an average profit of €50. The strategy therefore offers a reliable way to profit from roulette.',
  methods: 'European roulette (win probability 18/37 per even-money bet). A session is "completed" if it reaches 100 spins. Sessions where the next doubled bet exceeded the remaining bankroll were stopped and classified as "incomplete".',
  figures: [
    { type: 'table', title: 'Simulation results (1,000 sessions)', head: ['Session outcome', 'Sessions', 'Average result'],
      rows: [['Completed (reported in abstract)', '873', '+€50'], ['Incomplete (bankroll could not cover next bet)', '127', '−€1,023'], ['All sessions', '1,000', '−€86']] },
    { type: 'bar', title: 'Average profit of completed sessions', labels: ['Completed sessions'],
      series: [{ name: '€', values: [50] }], yMin: 0, yMax: 60, yLabel: 'Profit (€)', valueLabels: true }
  ],
  results: 'Most sessions (87.3%) were completed with a profit.',
  conclusion: 'The doubling system reliably produces profit.',
  flaw: 'Survivorship bias: the losing sessions were dropped',
  explain: 'The average only includes the 873 sessions that never hit a long losing streak. The 127 "incomplete" sessions are the ones that went bust, losing about €1,023 each. Over all 1,000 sessions the average is −€86 (873 × 50 − 127 × 1,023 ≈ −86,000). This is a mathematical certainty: every bet has negative expected value (18/37 < 1/2), and no staking system can turn a sum of negative-expectation bets into a positive one. Frequent small wins hide rare huge losses.'
},
{
  id: 'math-7', cat: 'math', verdict: 'publish',
  title: 'Estimating π with one million needle drops: Buffon\'s experiment revisited',
  authors: 'C. Aldana, P. Virtanen',
  keywords: 'geometric probability; Monte Carlo; π',
  abstract: 'Buffon showed that a needle of length ℓ dropped on lines spaced ℓ apart crosses a line with probability 2/π. We ran 1,000,000 computer-simulated drops and observed 636,668 crossings, giving π ≈ 3.1414 with a standard error of 0.0024. The estimate agrees with the true value. We note the method is far less efficient than modern algorithms and recommend it for teaching only.',
  methods: 'Needle centre and angle drawn uniformly. π estimated as 2n / crossings. Standard error derived by the delta method.',
  figures: [
    { type: 'line', title: 'Running estimate of π as drops accumulate', x: ['10²', '10³', '10⁴', '10⁵', '10⁶'],
      series: [
        { name: 'Estimate', values: [3.226, 3.106, 3.1520, 3.1396, 3.1414], err: [0.24, 0.075, 0.024, 0.0075, 0.0024] },
        { name: 'True π', values: [3.1416, 3.1416, 3.1416, 3.1416, 3.1416], dashed: true, noDots: true }
      ], xLabel: 'Number of drops', yLabel: 'Estimate of π', yMin: 2.9, yMax: 3.5 }
  ],
  results: 'The error shrinks roughly as 1/√n, as theory predicts; each tenfold increase in drops reduces the error bar by about √10 ≈ 3.2.',
  conclusion: 'Buffon\'s needle gives a correct but slow route to π; its value is educational.',
  flaw: 'Sound paper',
  explain: 'The arithmetic works: 2 × 1,000,000 / 636,668 ≈ 3.1414. The error bars shrink at the expected 1/√n rate and every interval covers the true value. The authors make no inflated claims and openly say the method is inefficient. Publish.'
},
{
  id: 'math-8', cat: 'math', verdict: 'reject',
  title: 'An inconsistency in elementary algebra: a derivation of 2 = 1',
  authors: 'H. Grünwald',
  keywords: 'foundations of mathematics; algebra; consistency',
  abstract: 'Mathematics is assumed to be consistent. We present a short derivation, using only standard algebraic steps, showing that 2 = 1. Each step has been checked independently by three reviewers at our institute. We conclude that elementary algebra contains a fundamental inconsistency requiring urgent attention.',
  methods: 'Start from two equal non-zero numbers a = b and apply algebraic identities step by step.',
  figures: [
    { type: 'table', title: 'The derivation', head: ['Step', 'Statement', 'Justification'],
      rows: [
        ['1', 'a = b', 'Assumption (a, b ≠ 0)'], ['2', 'a² = ab', 'Multiply both sides by a'],
        ['3', 'a² − b² = ab − b²', 'Subtract b²'], ['4', '(a + b)(a − b) = b(a − b)', 'Factorise'],
        ['5', 'a + b = b', 'Divide both sides by (a − b)'], ['6', '2b = b', 'Substitute a = b'], ['7', '2 = 1', 'Divide by b']
      ] }
  ],
  results: 'All seven steps use textbook operations.',
  conclusion: 'Elementary algebra is inconsistent.',
  flaw: 'Hidden division by zero',
  explain: 'Step 5 divides by (a − b). Since a = b, that is dividing by zero, which is not allowed. From step 4 you can only conclude 0 = 0. Every other step is fine, which is what makes the trick convincing. Having "three reviewers check it" does not make an error disappear; when a result contradicts something extremely well established, the first move is to hunt for the mistake.'
},
{
  id: 'math-9', cat: 'math', verdict: 'publish',
  title: 'How often does a random walk come home? Simulation of the one-dimensional recurrence theorem',
  authors: 'F. Achterberg, N. Osei',
  keywords: 'random walks; recurrence; simulation',
  abstract: 'Pólya\'s theorem says a simple random walk on a line returns to its starting point with probability 1. We simulated 200,000 walks and recorded whether each returned within a given number of steps. Return by step 10 occurred in 75.3% of walks, by step 100 in 92.1%, and by step 10,000 in 99.2%, matching exact values (75.4%, 92.0%, 99.2%). Returns can take a very long time, so finite simulations approach but never reach 100%.',
  methods: 'Each step +1 or −1 with equal probability. Exact probabilities from the formula P(no return by 2n) = C(2n, n) / 4ⁿ.',
  figures: [
    { type: 'line', title: 'Share of walks that have returned to the origin', x: ['10', '100', '1,000', '10,000'],
      series: [
        { name: 'Simulated', values: [75.3, 92.1, 97.5, 99.2] },
        { name: 'Exact', values: [75.4, 92.0, 97.5, 99.2], dashed: true }
      ], xLabel: 'Steps taken', yLabel: 'Returned (%)', yMin: 70, yMax: 100 }
  ],
  results: 'Simulated and exact values differ by at most 0.1 percentage points, within Monte Carlo error.',
  conclusion: 'The simulation matches the exact theory and illustrates why recurrence is slow: about 1 walk in 125 has still not returned after 10,000 steps.',
  flaw: 'Sound paper',
  explain: 'The simulation agrees with the exact formula, the authors explain why finite runs never show 100% (and do not claim the simulation "proves" the theorem), and the numbers are checkable. A y-axis starting at 70% is fine here because it is a line chart and the values are labelled. Publish.'
},
{
  id: 'math-10', cat: 'math', verdict: 'reject',
  title: 'The number 7 is favoured by the national lottery machine',
  authors: 'S. Bjornsson, L. Haddad',
  keywords: 'probability; randomness testing; lotteries',
  abstract: 'We analysed 500 draws of a 6-from-49 lottery. The number 7 appeared 78 times, far above the expected 61.2. This 27% excess indicates a mechanical bias in the drawing machine. Players can improve their odds by including 7 in every ticket.',
  methods: 'Frequencies of each of the 49 numbers counted over 500 draws. Expected frequency per number = 500 × 6 / 49 = 61.2.',
  figures: [
    { type: 'bar', title: 'Most and least frequent numbers', labels: ['7', '23', '41', '12', '…', '30', '2', '45'],
      series: [{ name: 'Times drawn', values: [78, 75, 74, 72, 61, 50, 48, 46] }], yMin: 40, yMax: 80, yLabel: 'Times drawn' },
    { type: 'table', title: 'Goodness-of-fit test across all 49 numbers', head: ['Test', 'Statistic', 'df', 'p-value'],
      rows: [['Chi-square (all 49 numbers)', '49.2', '48', '0.42']] }
  ],
  results: 'Number 7 was the most frequent of all 49 numbers.',
  conclusion: 'The lottery machine is biased toward 7.',
  flaw: 'Picking the most extreme of many results (look-elsewhere effect)',
  explain: 'With 49 numbers, one of them has to come out on top. The standard deviation of each count is about 7.3, so the largest of 49 counts typically lands 2–2.5 SDs above average, around 77–79. Seeing 78 is exactly what randomness predicts. The authors\' own chi-square test over all numbers gives p = 0.42: no evidence of bias. Also notice the bar chart\'s y-axis starts at 40, which makes the gaps look dramatic.'
}
);
