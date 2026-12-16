/* Medicine desk. Every paper, drug, author and number here is fictional. */
PAPERS.push(
{
  id: 'med-1', cat: 'medicine', verdict: 'reject',
  title: { en: 'Cardiolex halves the risk of heart attack in healthy adults: a randomized controlled trial', zh: 'Cardiolex 使健康成年人心肌梗死风险减半：一项随机对照试验' },
  authors: 'R. Halvorsen, M. Okafor, L. Brandt',
  keywords: { en: 'cardiology; primary prevention; randomized trial', zh: '心脏病学；一级预防；随机试验' },
  abstract: {
    en: 'Heart attack remains a leading cause of death. We randomized 2,000 healthy adults aged 30–45 to daily Cardiolex or placebo for one year. Cardiolex reduced the risk of myocardial infarction by 50%. Given this dramatic benefit, we believe Cardiolex should be offered to all adults over 30.',
    zh: '心肌梗死仍是主要死因之一。我们将 2,000 名 30–45 岁的健康成年人随机分配至每日服用 Cardiolex 或安慰剂组，为期一年。Cardiolex 使心肌梗死风险降低了 50%。鉴于这一显著获益，我们认为应向所有 30 岁以上成年人推荐 Cardiolex。'
  },
  methods: {
    en: 'Double-blind, placebo-controlled, 1:1 randomization (1,000 per arm). Primary outcome: heart attack within 12 months. Secondary: liver enzyme elevation (ALT > 3× upper limit).',
    zh: '双盲、安慰剂对照，1:1 随机分组（每组 1,000 人）。主要结局：12 个月内发生心肌梗死。次要结局：肝酶升高（ALT 超过正常上限 3 倍）。'
  },
  figures: [
    { type: 'bar', title: { en: 'Heart attacks during the trial', zh: '试验期间的心肌梗死例数' },
      labels: [{ en: 'Placebo', zh: '安慰剂' }, 'Cardiolex'],
      series: [{ name: { en: 'Heart attacks per 1,000', zh: '每 1,000 人心梗例数' }, values: [2, 1] }],
      yLabel: { en: 'Heart attacks per 1,000 people', zh: '每 1,000 人心梗例数' }, valueLabels: true,
      caption: { en: 'Cardiolex cut heart attacks in half.', zh: 'Cardiolex 使心梗例数减半。' } },
    { type: 'table', title: { en: 'Main outcomes', zh: '主要结果' },
      head: ['', { en: 'Placebo (n=1,000)', zh: '安慰剂（n=1,000）' }, { en: 'Cardiolex (n=1,000)', zh: 'Cardiolex（n=1,000）' }, { en: 'p-value', zh: 'p 值' }],
      rows: [
        [{ en: 'Heart attacks', zh: '心肌梗死' }, '2 (0.2%)', '1 (0.1%)', '1.00'],
        [{ en: 'Relative risk reduction', zh: '相对风险降低' }, '—', '50%', ''],
        [{ en: 'Absolute risk reduction', zh: '绝对风险降低' }, '—', { en: '0.1 percentage points', zh: '0.1 个百分点' }, ''],
        [{ en: 'Liver enzyme elevation', zh: '肝酶升高' }, '9 (0.9%)', '31 (3.1%)', '< 0.001']
      ],
      caption: { en: 'Fisher\'s exact test.', zh: 'Fisher 精确检验。' } }
  ],
  results: {
    en: 'Two heart attacks occurred with placebo and one with Cardiolex, a 50% relative reduction. Liver enzyme elevations were more frequent with Cardiolex.',
    zh: '安慰剂组发生 2 例心肌梗死，Cardiolex 组 1 例，相对降低 50%。Cardiolex 组肝酶升高更为常见。'
  },
  conclusion: {
    en: 'Cardiolex halves heart-attack risk and should be recommended for all adults over 30.',
    zh: 'Cardiolex 可使心梗风险减半，应推荐给所有 30 岁以上成年人。'
  },
  flaw: { en: 'Relative risk on tiny numbers, not significant, harms ignored', zh: '基于极小数字的相对风险，不显著，且忽视了危害' },
  explain: {
    en: '"50% reduction" is 2 events versus 1 event out of 1,000 people each. The absolute benefit is 0.1 percentage points, so 1,000 people would need treatment for a year to prevent one heart attack, and the table itself shows p = 1.00: no evidence of any effect. Meanwhile, liver damage was more than three times as common (31 vs 9, p < 0.001). The abstract reports only the relative number and skips the harm. The recommendation to treat every adult over 30 is not supported.',
    zh: '"降低 50%"其实是每 1,000 人中 2 例对 1 例。绝对获益只有 0.1 个百分点，即需要治疗 1,000 人一年才能预防 1 例心梗；而表格本身显示 p = 1.00，即根本没有效果的证据。与此同时，肝损伤发生率高出三倍以上（31 对 9，p < 0.001）。摘要只报告了相对数字，回避了危害。"所有 30 岁以上成年人都应服用"的建议毫无依据。'
  }
},
{
  id: 'med-2', cat: 'medicine', verdict: 'publish',
  title: { en: 'Veloprine for stage 2 hypertension: a 12-week randomized, double-blind, placebo-controlled trial', zh: 'Veloprine 治疗 2 级高血压：一项为期 12 周的随机、双盲、安慰剂对照试验' },
  authors: 'S. Varga, P. Nakamura, E. Lindqvist, T. Mensah',
  keywords: { en: 'hypertension; blood pressure; randomized trial', zh: '高血压；血压；随机试验' },
  abstract: {
    en: 'We randomized 840 adults with stage 2 hypertension to Veloprine or placebo. The trial was preregistered and analysed by intention-to-treat. At 12 weeks, systolic blood pressure fell by 12.4 mmHg with Veloprine and 3.1 mmHg with placebo (difference −9.3 mmHg, 95% CI −10.8 to −7.8). Adverse events were similar between groups. Longer trials are needed to test effects on stroke and heart attack.',
    zh: '我们将 840 名 2 级高血压成年患者随机分配至 Veloprine 组或安慰剂组。试验经过预注册，并按意向性治疗原则分析。12 周时，Veloprine 组收缩压下降 12.4 mmHg，安慰剂组下降 3.1 mmHg（差值 −9.3 mmHg，95% CI −10.8 至 −7.8）。两组不良事件相似。其对卒中和心梗的影响尚需更长期的试验验证。'
  },
  methods: {
    en: 'Preregistered primary outcome: change in office systolic blood pressure at week 12. 420 per arm; computer-generated randomization; patients, clinicians and analysts blinded. Missing data handled by multiple imputation; sensitivity analysis with completers only.',
    zh: '预注册的主要结局：第 12 周诊室收缩压变化。每组 420 人；计算机生成随机序列；患者、医生和分析人员均设盲。缺失数据采用多重插补处理；并以完成者分析作为敏感性分析。'
  },
  figures: [
    { type: 'line', title: { en: 'Mean systolic blood pressure over time', zh: '平均收缩压随时间变化' },
      x: [{ en: 'Wk 0', zh: '第0周' }, { en: 'Wk 2', zh: '第2周' }, { en: 'Wk 4', zh: '第4周' }, { en: 'Wk 8', zh: '第8周' }, { en: 'Wk 12', zh: '第12周' }],
      series: [
        { name: 'Veloprine', values: [152.1, 146.0, 142.5, 140.3, 139.7], err: [1.0, 1.0, 1.1, 1.1, 1.1] },
        { name: { en: 'Placebo', zh: '安慰剂' }, values: [151.8, 150.2, 149.4, 148.9, 148.7], err: [1.0, 1.0, 1.0, 1.1, 1.1] }
      ],
      yLabel: { en: 'Systolic BP (mmHg)', zh: '收缩压（mmHg）' }, yMin: 130, yMax: 160,
      caption: { en: 'Means with 95% confidence intervals.', zh: '均值及 95% 置信区间。' } },
    { type: 'table', title: { en: 'Outcomes at week 12', zh: '第 12 周结果' },
      head: ['', { en: 'Placebo (n=420)', zh: '安慰剂（n=420）' }, { en: 'Veloprine (n=420)', zh: 'Veloprine（n=420）' }],
      rows: [
        [{ en: 'Change in systolic BP (mmHg)', zh: '收缩压变化（mmHg）' }, '−3.1', '−12.4'],
        [{ en: 'Difference (95% CI)', zh: '差值（95% CI）' }, '—', '−9.3 (−10.8 to −7.8), p < 0.001'],
        [{ en: 'Completers-only difference', zh: '仅完成者差值' }, '—', '−9.6'],
        [{ en: 'Dropped out', zh: '退出' }, '30 (7.1%)', '25 (6.0%)'],
        [{ en: 'Dizziness', zh: '头晕' }, '15 (3.6%)', '20 (4.8%)'],
        [{ en: 'Any serious adverse event', zh: '任何严重不良事件' }, '4 (1.0%)', '5 (1.2%)']
      ] }
  ],
  results: {
    en: 'Blood pressure separated by week 2 and the gap was stable from week 8. Results were nearly identical when only completers were analysed. Dizziness was slightly more common with Veloprine.',
    zh: '两组血压在第 2 周开始分离，自第 8 周起差距保持稳定。仅分析完成者时结果几乎一致。Veloprine 组头晕略多见。'
  },
  conclusion: {
    en: 'Veloprine lowers systolic blood pressure by about 9 mmHg more than placebo over 12 weeks. Whether this reduces cardiovascular events requires longer outcome trials.',
    zh: '在 12 周内，Veloprine 比安慰剂多降低收缩压约 9 mmHg。其能否减少心血管事件，需要更长期的结局试验来确认。'
  },
  flaw: { en: 'Sound paper', zh: '可靠论文' },
  explain: {
    en: 'This is what a solid trial looks like: preregistered outcome, randomization, blinding, a large sample, balanced dropout, a sensitivity analysis that agrees, harms reported, and a conclusion that does not claim more than the data (blood pressure, not "prevents strokes"). The y-axis of the line chart does not start at zero, but for a line chart of blood pressure that is normal and the actual numbers are given.',
    zh: '这就是一项扎实试验的样子：预注册结局、随机化、盲法、大样本、两组退出率均衡、敏感性分析结果一致、报告了危害，而且结论没有超出数据（说的是血压，而不是"预防卒中"）。折线图的纵轴不从零开始，但对血压折线图来说这很正常，且给出了具体数值。'
  }
},
{
  id: 'med-3', cat: 'medicine', verdict: 'reject',
  title: { en: 'Daily willow-leaf tea cuts chronic migraine days by half', zh: '每日饮用柳叶茶可使慢性偏头痛天数减半' },
  authors: 'G. Ferraro, A. Whitcombe',
  keywords: { en: 'migraine; herbal medicine; headache', zh: '偏头痛；草药；头痛' },
  abstract: {
    en: 'We enrolled 60 patients from a headache clinic who had at least 15 migraine days in the month of referral. Patients drank two cups of willow-leaf tea daily for three months. Migraine days fell from 18.2 to 8.9 per month (p < 0.001), a 51% reduction. Willow-leaf tea is an effective, natural cure for chronic migraine.',
    zh: '我们从一家头痛门诊招募了 60 名在转诊当月偏头痛天数至少 15 天的患者。患者每日饮用两杯柳叶茶，持续三个月。每月偏头痛天数从 18.2 天降至 8.9 天（p < 0.001），降幅 51%。柳叶茶是治疗慢性偏头痛的一种有效的天然疗法。'
  },
  methods: {
    en: 'Single-arm study. Inclusion: ≥15 migraine days in the month before referral. All patients received tea. Outcome: migraine days per month by headache diary. Paired t-test.',
    zh: '单组研究。纳入标准：转诊前一个月偏头痛 ≥15 天。所有患者均饮茶。结局：头痛日记记录的每月偏头痛天数。配对 t 检验。'
  },
  figures: [
    { type: 'line', title: { en: 'Migraine days per month', zh: '每月偏头痛天数' },
      x: [{ en: 'Enrolment month', zh: '入组当月' }, { en: 'Month 1', zh: '第1个月' }, { en: 'Month 2', zh: '第2个月' }, { en: 'Month 3', zh: '第3个月' }],
      series: [{ name: { en: 'Tea group', zh: '饮茶组' }, values: [18.2, 13.1, 10.4, 8.9], err: [0.8, 0.9, 0.9, 0.8] }],
      yLabel: { en: 'Migraine days', zh: '偏头痛天数' }, yMin: 0, yMax: 20,
      caption: { en: 'Mean ± 95% CI, n = 60.', zh: '均值 ± 95% CI，n = 60。' } },
    { type: 'table', title: { en: 'Patient characteristics', zh: '患者基线特征' },
      head: [{ en: 'Characteristic', zh: '特征' }, { en: 'Value', zh: '数值' }],
      rows: [
        [{ en: 'Age, mean', zh: '平均年龄' }, '41.3'],
        [{ en: 'Women', zh: '女性' }, '46 (77%)'],
        [{ en: 'Migraine days in enrolment month', zh: '入组当月偏头痛天数' }, '18.2'],
        [{ en: 'Average monthly migraine days, previous 12 months (clinic records)', zh: '过去 12 个月平均每月偏头痛天数（门诊记录）' }, '9.4'],
        [{ en: 'Control group', zh: '对照组' }, { en: 'None', zh: '无' }]
      ] }
  ],
  results: {
    en: 'Migraine frequency decreased every month after starting the tea. No adverse events were reported.',
    zh: '开始饮茶后，偏头痛频率逐月下降。未报告不良事件。'
  },
  conclusion: {
    en: 'Willow-leaf tea cures chronic migraine and should be considered first-line therapy.',
    zh: '柳叶茶可治愈慢性偏头痛，应考虑作为一线疗法。'
  },
  flaw: { en: 'Regression to the mean, no control group', zh: '均值回归，无对照组' },
  explain: {
    en: 'Patients were recruited during their worst month (18.2 days), while the clinic records show their normal level was 9.4 days per month. After three months they were at 8.9, which is simply back to normal. This is regression to the mean: people picked at an extreme tend to drift back toward their average with or without treatment. With no control group, the tea cannot be separated from natural fluctuation and the placebo effect, and "cure" is far beyond what the data show.',
    zh: '患者是在病情最严重的一个月（18.2 天）被招募的，而门诊记录显示他们平时的水平是每月 9.4 天。三个月后为 8.9 天，只不过是回到了平常水平。这就是均值回归：在极端状态下被挑选的人，无论是否治疗，都会趋向于回到自身的平均水平。没有对照组，就无法将茶的作用与自然波动和安慰剂效应区分开，"治愈"更是远远超出了数据所能支持的范围。'
  }
},
{
  id: 'med-4', cat: 'medicine', verdict: 'reject',
  title: { en: 'Neurastin more than doubles stroke recovery in a targeted patient population', zh: 'Neurastin 使特定患者群体的卒中康复率提高一倍以上' },
  authors: 'K. Abernathy, Y. Moreau, D. Petrov, H. Sato',
  keywords: { en: 'stroke; neuroprotection; precision medicine', zh: '卒中；神经保护；精准医学' },
  abstract: {
    en: 'We randomized 3,100 stroke patients to Neurastin or placebo. In left-handed patients, Neurastin more than doubled the odds of good functional recovery at 90 days (OR 2.41, 95% CI 1.06–5.48, p = 0.036). These findings support a precision-medicine approach: Neurastin should be given to left-handed stroke patients.',
    zh: '我们将 3,100 名卒中患者随机分配至 Neurastin 组或安慰剂组。在左利手患者中，Neurastin 使 90 天良好功能恢复的比值比提高一倍以上（OR 2.41，95% CI 1.06–5.48，p = 0.036）。这些结果支持精准医学策略：应对左利手卒中患者使用 Neurastin。'
  },
  methods: {
    en: 'Randomized, double-blind trial. Primary outcome: good recovery (modified Rankin score 0–2) at 90 days in all patients. We examined 24 prespecified and exploratory subgroups; 12 are shown, the remaining 12 are in the supplement (all non-significant).',
    zh: '随机双盲试验。主要结局：全部患者 90 天良好恢复（改良 Rankin 评分 0–2）。我们考察了 24 个预设和探索性亚组；图中展示 12 个，其余 12 个见附录（均不显著）。'
  },
  figures: [
    { type: 'forest', title: { en: 'Odds ratio for good recovery, by subgroup', zh: '各亚组良好恢复的比值比' },
      log: true, ref: 1, xMin: 0.4, xMax: 6, ticks: [0.5, 1, 2, 4],
      estLabel: { en: 'OR [95% CI]', zh: 'OR [95% CI]' },
      xLabel: { en: '← favours placebo · odds ratio · favours Neurastin →', zh: '← 安慰剂更优 · 比值比 · Neurastin 更优 →' },
      rows: [
        { label: { en: 'Age < 65', zh: '年龄 < 65' }, est: 1.05, lo: 0.86, hi: 1.28 },
        { label: { en: 'Age ≥ 65', zh: '年龄 ≥ 65' }, est: 0.99, lo: 0.82, hi: 1.20 },
        { label: { en: 'Men', zh: '男性' }, est: 0.97, lo: 0.80, hi: 1.18 },
        { label: { en: 'Women', zh: '女性' }, est: 1.08, lo: 0.88, hi: 1.33 },
        { label: { en: 'Diabetes', zh: '糖尿病' }, est: 1.12, lo: 0.82, hi: 1.53 },
        { label: { en: 'No diabetes', zh: '无糖尿病' }, est: 0.99, lo: 0.85, hi: 1.16 },
        { label: { en: 'Smoker', zh: '吸烟者' }, est: 0.91, lo: 0.68, hi: 1.22 },
        { label: { en: 'Non-smoker', zh: '非吸烟者' }, est: 1.05, lo: 0.90, hi: 1.22 },
        { label: { en: 'Right-handed', zh: '右利手' }, est: 0.98, lo: 0.85, hi: 1.13 },
        { label: { en: 'Left-handed (n = 288)', zh: '左利手（n = 288）' }, est: 2.41, lo: 1.06, hi: 5.48 },
        { label: { en: 'Treated < 3 h', zh: '3 小时内治疗' }, est: 1.06, lo: 0.86, hi: 1.31 },
        { label: { en: 'Treated ≥ 3 h', zh: '3 小时后治疗' }, est: 0.98, lo: 0.81, hi: 1.19 },
        { label: { en: 'All patients', zh: '全部患者' }, est: 1.02, lo: 0.89, hi: 1.17, overall: true }
      ],
      caption: { en: 'Squares: subgroup estimates. Diamond: overall result.', zh: '方块：亚组估计值。菱形：总体结果。' } }
  ],
  results: {
    en: 'Good recovery occurred in 41.2% with Neurastin and 40.7% with placebo (OR 1.02, p = 0.78). The left-handed subgroup showed a large, statistically significant benefit.',
    zh: 'Neurastin 组良好恢复率为 41.2%，安慰剂组为 40.7%（OR 1.02，p = 0.78）。左利手亚组显示出巨大且具有统计学意义的获益。'
  },
  conclusion: {
    en: 'Neurastin should be prescribed to left-handed stroke patients.',
    zh: '应为左利手卒中患者开具 Neurastin。'
  },
  flaw: { en: 'Subgroup fishing (multiple comparisons)', zh: '亚组"钓鱼"（多重比较）' },
  explain: {
    en: 'The trial\'s actual primary result is null: OR 1.02 for all patients, p = 0.78. The authors then tested 24 subgroups. At p < 0.05, about 1 in 20 tests will be "significant" by pure chance, so with 24 tests you expect one or more false hits. The left-handed subgroup is small (288 people), its interval is very wide (1.06 to 5.48), and there is no biological reason handedness would matter. A chance finding in one of 24 subgroups, promoted to the headline while the main result failed, is a classic way to rescue a negative trial.',
    zh: '这项试验真正的主要结果是阴性的：全部患者 OR 1.02，p = 0.78。作者随后检验了 24 个亚组。在 p < 0.05 的标准下，大约每 20 次检验就会有 1 次纯属偶然的"显著"结果，所以检验 24 次预期会出现一个或多个假阳性。左利手亚组样本很小（288 人），置信区间极宽（1.06 至 5.48），而且没有任何生物学理由说明利手会影响疗效。在主要结果失败的情况下，把 24 个亚组中一个偶然的发现提升为标题结论，是"挽救"阴性试验的经典手法。'
  }
},
{
  id: 'med-5', cat: 'medicine', verdict: 'publish',
  title: { en: 'A smartphone coaching app for smoking cessation: a randomized trial with biochemically verified outcomes', zh: '戒烟智能手机辅导应用：一项经生化验证结局的随机试验' },
  authors: 'N. Adeyemi, C. Holloway, J. Ruiz',
  keywords: { en: 'smoking cessation; digital health; randomized trial', zh: '戒烟；数字健康；随机试验' },
  abstract: {
    en: 'We randomized 1,200 adult smokers who wanted to quit to the QuitPath coaching app or a printed leaflet; both groups received the same nicotine patches. At six months, carbon-monoxide-verified abstinence was 18.2% with the app versus 11.5% with the leaflet (risk ratio 1.58, 95% CI 1.19–2.09). People lost to follow-up were counted as smokers. The app modestly improves quitting at six months.',
    zh: '我们将 1,200 名有戒烟意愿的成年吸烟者随机分配至 QuitPath 辅导应用组或印刷手册组；两组均获得相同的尼古丁贴片。六个月时，经一氧化碳检测验证的戒烟率在应用组为 18.2%，手册组为 11.5%（风险比 1.58，95% CI 1.19–2.09）。失访者均按仍在吸烟计算。该应用可适度提高六个月戒烟率。'
  },
  methods: {
    en: 'Two-arm randomized trial, 600 per arm. Primary outcome (preregistered): continuous abstinence at 6 months, confirmed by exhaled carbon monoxide < 8 ppm. Outcome assessors were blinded to group.',
    zh: '双臂随机试验，每组 600 人。主要结局（预注册）：6 个月持续戒烟，以呼出一氧化碳 < 8 ppm 确认。结局评估者对分组设盲。'
  },
  figures: [
    { type: 'bar', title: { en: 'Verified abstinence at 6 months', zh: '6 个月经验证的戒烟率' },
      labels: [{ en: 'Leaflet + patches', zh: '手册 + 贴片' }, { en: 'App + patches', zh: '应用 + 贴片' }],
      series: [{ name: '%', values: [11.5, 18.2] }], yMin: 0, yMax: 25, unit: '%', valueLabels: true,
      yLabel: { en: 'Quit (%)', zh: '戒烟（%）' },
      caption: { en: 'Missing = smoking (conservative).', zh: '缺失按吸烟计（保守估计）。' } },
    { type: 'table', title: { en: 'Outcomes', zh: '结果' },
      head: ['', { en: 'Leaflet (n=600)', zh: '手册（n=600）' }, { en: 'App (n=600)', zh: '应用（n=600）' }],
      rows: [
        [{ en: 'Verified quit at 6 months', zh: '6 个月验证戒烟' }, '69 (11.5%)', '109 (18.2%)'],
        [{ en: 'Risk ratio (95% CI)', zh: '风险比（95% CI）' }, '—', '1.58 (1.19–2.09)'],
        [{ en: 'Number needed to treat', zh: '需治疗人数' }, '—', '15'],
        [{ en: 'Lost to follow-up', zh: '失访' }, '90 (15%)', '84 (14%)']
      ] }
  ],
  results: {
    en: 'The app increased verified quitting by 6.7 percentage points; about 15 people need to use the app for one extra person to quit. Loss to follow-up was similar between groups.',
    zh: '该应用使经验证的戒烟率提高了 6.7 个百分点；大约每 15 人使用该应用，就会多 1 人成功戒烟。两组失访率相近。'
  },
  conclusion: {
    en: 'Adding the QuitPath app to nicotine patches modestly increases six-month quit rates. Effects beyond six months are unknown.',
    zh: '在尼古丁贴片基础上加用 QuitPath 应用可适度提高六个月戒烟率。六个月以后的效果尚不清楚。'
  },
  flaw: { en: 'Sound paper', zh: '可靠论文' },
  explain: {
    en: 'Both groups got the same patches, so the only difference is the app. Quitting was confirmed with a breath test rather than self-report, assessors were blinded, dropouts were counted as failures (which works against the app), and the authors report the absolute difference and number needed to treat, not just the relative number. The conclusion says "modestly" and limits itself to six months. Publish.',
    zh: '两组都使用相同的贴片，因此唯一的差别就是应用本身。戒烟通过呼气检测确认而非自我报告，评估者设盲，退出者按失败计算（这对应用组不利），作者报告了绝对差值和需治疗人数，而不仅仅是相对数字。结论用词为"适度"，且只限于六个月。应予发表。'
  }
}
);

/* ---- English-only papers (Chinese comes from the auto-translation file) ---- */
PAPERS.push(
{
  id: 'med-6', cat: 'medicine', verdict: 'reject',
  title: 'Lipovant slashes LDL cholesterol by 41% and will prevent thousands of cardiovascular deaths',
  authors: 'D. Kessler, A. Rahimi, J. Coutinho',
  keywords: 'cholesterol; LDL; cardiovascular prevention',
  abstract: 'LDL cholesterol is a well-known driver of heart disease. In a 3-year randomized trial of 6,000 adults at moderate cardiovascular risk, Lipovant lowered LDL cholesterol by 41% compared with 2% for placebo (p < 0.001). Because every 1 mmol/L fall in LDL is associated with fewer cardiovascular events, Lipovant will prevent thousands of deaths if widely adopted.',
  methods: 'Double-blind RCT, 3,000 per arm, 3 years. Primary outcome: percentage change in LDL cholesterol. Secondary outcomes: heart attack, stroke, death from any cause.',
  figures: [
    { type: 'bar', title: 'Change in LDL cholesterol at 3 years', labels: ['Placebo', 'Lipovant'],
      series: [{ name: '% change', values: [-2, -41] }], yLabel: 'Change in LDL (%)', valueLabels: true, unit: '%' },
    { type: 'table', title: 'Clinical outcomes (secondary)', head: ['', 'Placebo (n=3,000)', 'Lipovant (n=3,000)', 'Hazard ratio (95% CI)'],
      rows: [
        ['Heart attack', '51 (1.7%)', '48 (1.6%)', '0.94 (0.63–1.40)'],
        ['Stroke', '30 (1.0%)', '33 (1.1%)', '1.10 (0.67–1.80)'],
        ['Death from any cause', '72 (2.4%)', '93 (3.1%)', '1.29 (0.95–1.76)']
      ] }
  ],
  results: 'LDL fell sharply and consistently with Lipovant. Clinical events were infrequent and the study was not powered for them.',
  conclusion: 'Lipovant is a powerful new tool that will save lives.',
  flaw: 'Surrogate endpoint; real outcomes point the other way',
  explain: 'The trial proves Lipovant lowers a lab number (LDL), a "surrogate endpoint". What patients care about is heart attacks, strokes and death, and those show no benefit: heart attacks 48 vs 51, strokes 33 vs 30, and deaths actually higher on Lipovant (93 vs 72; not significant, but certainly not fewer). Several real drugs have improved a lab value while harming patients. Claiming the drug "will save lives" when the trial\'s own death count goes the wrong way is unsupported.'
},
{
  id: 'med-7', cat: 'medicine', verdict: 'publish',
  title: 'Five versus ten days of amoxicillin for community-acquired pneumonia: a randomized non-inferiority trial',
  authors: 'L. Østergaard, M. Chikwanha, R. Ibáñez',
  keywords: 'antibiotics; pneumonia; non-inferiority; antimicrobial stewardship',
  abstract: 'Shorter antibiotic courses could reduce side effects and resistance. We randomized 1,120 adults with non-severe pneumonia who were stable on day 5 to stop amoxicillin or continue to day 10 (placebo-controlled). Cure at day 21 was 91.4% with 5 days and 90.9% with 10 days (difference 0.5 percentage points, 95% CI −2.9 to 3.9), within the prespecified non-inferiority margin of 10 points. Diarrhoea was less common with the short course.',
  methods: 'Double-blind: the 5-day group took placebo capsules on days 6–10. Non-inferiority margin (−10 points) chosen before the trial from clinical guidelines. Both intention-to-treat and per-protocol analyses reported.',
  figures: [
    { type: 'forest', title: 'Difference in cure rate (5 days minus 10 days)', xMin: -12, xMax: 8, ref: 0, ticks: [-10, -5, 0, 5],
      estLabel: 'Diff. [95% CI]', xLabel: 'percentage points (dashed line at 0; margin at −10)',
      rows: [
        { label: 'Intention-to-treat', est: 0.5, lo: -2.9, hi: 3.9 },
        { label: 'Per-protocol', est: 0.8, lo: -2.7, hi: 4.3 },
        { label: 'Age ≥ 65', est: -0.6, lo: -6.4, hi: 5.2 },
        { label: 'Age < 65', est: 1.2, lo: -2.9, hi: 5.3 }
      ] },
    { type: 'table', title: 'Outcomes', head: ['', '10 days (n=560)', '5 days (n=560)'],
      rows: [['Cured at day 21', '509 (90.9%)', '512 (91.4%)'], ['Diarrhoea', '68 (12.1%)', '38 (6.8%)'], ['Readmitted to hospital', '14 (2.5%)', '15 (2.7%)']] }
  ],
  results: 'The lower bound of the confidence interval (−2.9) is far above the −10 margin in both analyses and in age subgroups. Side effects roughly halved with the short course.',
  conclusion: 'For adults with non-severe pneumonia who are clinically stable on day 5, a 5-day course is non-inferior to 10 days and causes less diarrhoea.',
  flaw: 'Sound paper',
  explain: 'A non-inferiority trial asks "is the new option not meaningfully worse?" The margin was set in advance, the trial was blinded with placebo capsules, both ITT and per-protocol analyses agree, and the whole confidence interval sits far from the margin. The conclusion is restricted to the patients actually studied (non-severe, stable on day 5). This is publishable.'
},
{
  id: 'med-8', cat: 'medicine', verdict: 'reject',
  title: 'Regidrol use is associated with a 56% lower risk of death in older adults',
  authors: 'P. Lindgren, H. Abara',
  keywords: 'pharmacoepidemiology; older adults; mortality; cohort',
  abstract: 'Using health records of 20,000 adults aged 70 and over, followed for 8 years, we compared people who used the drug Regidrol with those who never did. Mortality was 18% among users and 41% among non-users (adjusted hazard ratio 0.44). Regidrol may be one of the most effective life-extending medications ever studied.',
  methods: 'Retrospective cohort, follow-up from age-70 entry date. "Users" were anyone who filled at least one Regidrol prescription at any point during the 8 years. Follow-up for everyone starts at cohort entry.',
  figures: [
    { type: 'bar', title: 'Death during follow-up', labels: ['Non-users', 'Regidrol users'],
      series: [{ name: '% died', values: [41, 18] }], yMin: 0, yMax: 50, unit: '%', valueLabels: true, yLabel: 'Died (%)' },
    { type: 'table', title: 'Cohort details', head: ['', 'Value'],
      rows: [
        ['Users / non-users', '4,600 / 15,400'],
        ['Median time from cohort entry to first Regidrol prescription', '3.1 years'],
        ['Deaths in the first 3 years (all classified as non-users)', '2,870'],
        ['Exposure classification', 'Ever vs never over full follow-up']
      ] }
  ],
  results: 'The association persisted after adjustment for age, sex and number of chronic conditions.',
  conclusion: 'Regidrol substantially prolongs life in older adults.',
  flaw: 'Immortal time bias',
  explain: 'To be counted as a "user", a person had to survive long enough to fill a prescription, on average 3.1 years after entry. Those early years are "immortal time" for the user group: by definition nobody in it could die then. Meanwhile, everyone who died early (2,870 people in the first 3 years) was automatically labelled a non-user. This alone can create a huge fake survival advantage. The correct analysis treats exposure as changing over time. Plus, as an observational study, it cannot show the drug "prolongs life".'
},
{
  id: 'med-9', cat: 'medicine', verdict: 'reject',
  title: 'ElectroCalm wearable stimulator reduces chronic back pain: a randomized trial',
  authors: 'S. Moravec, J. Ndlovu, C. Price',
  keywords: 'chronic pain; neuromodulation; wearable devices',
  abstract: 'We randomized 200 adults with chronic low back pain to the ElectroCalm device or usual care for 12 weeks. Among participants completing the study, pain fell by 3.1 points on a 0–10 scale with ElectroCalm versus 1.2 points with usual care (p < 0.001). ElectroCalm is an effective drug-free treatment for chronic back pain.',
  methods: 'Open-label (no sham device; participants knew their group). Pain self-reported. Analysis restricted to participants who completed 12 weeks.',
  figures: [
    { type: 'bar', title: 'Pain reduction at 12 weeks (completers)', labels: ['Usual care', 'ElectroCalm'],
      series: [{ name: 'Points', values: [1.2, 3.1], err: [0.3, 0.5] }], yMin: 0, yLabel: 'Pain reduction (0–10 scale)' },
    { type: 'table', title: 'Participant flow', head: ['', 'Usual care', 'ElectroCalm'],
      rows: [['Randomized', '100', '100'], ['Completed 12 weeks', '91', '52'], ['Main reason for leaving', 'Moved away', '"No improvement" (31), skin irritation (12)']] }
  ],
  results: 'Benefits were seen from week 4 onward among completers.',
  conclusion: 'ElectroCalm should be offered to patients with chronic back pain.',
  flaw: 'Attrition bias, no blinding or sham',
  explain: 'Almost half the ElectroCalm group dropped out (48 of 100), and 31 of them left because it was not working. Analysing only the people who stayed keeps the responders and throws away the failures, which inflates the benefit. Pain is subjective, participants knew whether they had the gadget, and there was no sham device, so expectation alone can explain much of the gap. An intention-to-treat analysis with a sham control is needed.'
},
{
  id: 'med-10', cat: 'medicine', verdict: 'publish',
  title: 'Diagnostic accuracy of a 10-minute rapid strep throat test against throat culture in 1,000 children',
  authors: 'A. Delacroix, T. Mwangi, K. Hoshino',
  keywords: 'diagnostic accuracy; pharyngitis; point-of-care testing',
  abstract: 'We tested 1,000 consecutive children with sore throat using the StrepQuick rapid test and a standard throat culture, read by staff blinded to the rapid result. Sensitivity was 86.0% (95% CI 81.1–90.0) and specificity 94.9% (93.1–96.4). Because one in seven infections is missed, negative rapid tests in high-risk children should be confirmed by culture.',
  methods: 'Prospective, consecutive enrolment at four clinics. Every child received both tests regardless of result (no verification bias). Culture readers blinded.',
  figures: [
    { type: 'table', title: '2 × 2 table', head: ['', 'Culture positive', 'Culture negative', 'Total'],
      rows: [['Rapid test positive', '215', '38', '253'], ['Rapid test negative', '35', '712', '747'], ['Total', '250', '750', '1,000']] },
    { type: 'bar', title: 'Accuracy measures', labels: ['Sensitivity', 'Specificity', 'PPV', 'NPV'],
      series: [{ name: '%', values: [86.0, 94.9, 85.0, 95.3] }], yMin: 0, yMax: 100, unit: '%', valueLabels: true, yLabel: '%' }
  ],
  results: 'Sensitivity 215/250 = 86.0%; specificity 712/750 = 94.9%; positive predictive value 215/253 = 85.0%; negative predictive value 712/747 = 95.3%, at 25% prevalence.',
  conclusion: 'StrepQuick is accurate enough to treat positives immediately, but negatives should be confirmed by culture when the clinical suspicion is high.',
  flaw: 'Sound paper',
  explain: 'Every number checks out against the 2 × 2 table (try it: 215/250, 712/750, 215/253, 712/747). Every child got the reference test, readers were blinded, enrolment was consecutive, and the authors are honest about the weakness (14% of infections missed) and give sensible advice. They also report the prevalence, which matters because predictive values change with it. Publish.'
}
);
