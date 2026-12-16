/* Journal desks (subject categories) and the reviewer's handbook. All fictional. */
window.PAPERS = [];

window.CATEGORIES = [
  {
    id: 'medicine', icon: '⚕',
    name: { en: 'Medicine', zh: '医学' },
    journal: { en: 'The Imaginary Journal of Clinical Medicine', zh: '《虚构临床医学杂志》' },
    intro: {
      en: 'Clinical trials decide which treatments reach patients, so the stakes are high. A good trial has a control group, randomization, blinding, enough patients, and a pre-declared main outcome.',
      zh: '临床试验决定哪些疗法能用于患者，因此责任重大。好的试验应有对照组、随机分组、盲法、足够的样本量，以及事先声明的主要结局指标。'
    },
    tips: {
      en: ['Relative risk vs absolute risk', 'Is there a control group at all?', 'How were patients selected?', 'Many subgroups, one "hit"'],
      zh: ['相对风险与绝对风险', '到底有没有对照组？', '患者是如何入选的？', '大量亚组分析中只有一个"命中"']
    }
  },
  {
    id: 'math', icon: '∑',
    name: { en: 'Mathematics', zh: '数学' },
    journal: { en: 'Annals of Fictional Mathematics', zh: '《虚构数学年刊》' },
    intro: {
      en: 'In mathematics, evidence is not proof. A pattern that holds for a million cases can still fail at the next one. Good papers state exactly what they show and what they do not.',
      zh: '在数学中，证据不等于证明。一个规律即使在一百万个例子上成立，也可能在下一个例子上失效。好的论文会准确说明自己证明了什么、没证明什么。'
    },
    tips: {
      en: ['"Verified up to N" ≠ proved', 'Patterns that break later', 'Does the conclusion match the table?'],
      zh: ['"验证到 N" 不等于已证明', '后来才失效的规律', '结论与表格是否一致？']
    }
  },
  {
    id: 'econ', icon: '¤',
    name: { en: 'Economics & Business', zh: '经济与商业' },
    journal: { en: 'Hypothetical Review of Economics & Business', zh: '《假想经济与商业评论》' },
    intro: {
      en: 'Economic data are full of trends, and two things that both grow over time will always look related. Strong papers use comparison groups, check pre-existing trends and show the whole time window.',
      zh: '经济数据充满趋势，任何两个随时间增长的量看起来都会相关。好的论文会使用对照组、检验事前趋势，并展示完整的时间窗口。'
    },
    tips: {
      en: ['Two trending lines on two axes', 'Only the winners in the sample', 'Which years were left out?'],
      zh: ['两条趋势线、两个纵轴', '样本里只有成功者', '哪些年份被省略了？']
    }
  },
  {
    id: 'basic', icon: '⚗',
    name: { en: 'Basic Sciences (Biology & Chemistry)', zh: '基础科学（生物与化学）' },
    journal: { en: 'Proceedings of the Invented Society for Life & Chemical Sciences', zh: '《虚构生命与化学科学学会会刊》' },
    intro: {
      en: 'Lab work is about controls and replicates. Real measurements are noisy, so look at the spread. Results in a dish or a mouse are a long way from results in people.',
      zh: '实验室研究讲究对照和重复。真实的测量总有噪声，所以要看数据的离散程度。培养皿或小鼠上的结果，离人体上的结果还很远。'
    },
    tips: {
      en: ['Data that are too perfect', 'Petri dish → "cure"', 'Does the treatment also kill healthy cells?'],
      zh: ['过于完美的数据', '从培养皿直接跳到"治愈"', '处理是否同样杀死健康细胞？']
    }
  },
  {
    id: 'physics', icon: '⚛',
    name: { en: 'Physics', zh: '物理' },
    journal: { en: 'Physical Review of Make-Believe', zh: '《虚拟物理评论》' },
    intro: {
      en: 'Physics has well-tested laws. An extraordinary claim (beating energy conservation, zero resistance at room temperature) needs extraordinary evidence. A model that fits perfectly can still be nonsense.',
      zh: '物理学有经过充分检验的定律。非凡的主张（违背能量守恒、室温零电阻）需要非凡的证据。拟合得完美的模型也可能毫无意义。'
    },
    tips: {
      en: ['Does the graph really show zero?', 'Overfitting and extrapolation', 'Was every input measured?'],
      zh: ['图上真的降到零了吗？', '过拟合与外推', '所有输入都测量了吗？']
    }
  },
  {
    id: 'social', icon: '❦',
    name: { en: 'Literature, Politics & Sociology', zh: '文学、政治与社会学' },
    journal: { en: 'Journal of Fictitious Humanities & Society', zh: '《虚构人文与社会期刊》' },
    intro: {
      en: 'Social data come from people, and who answers matters as much as what they say. Group-level patterns do not always describe individuals, and totals can hide reversals inside subgroups.',
      zh: '社会数据来自人，谁来回答和回答了什么同样重要。群体层面的规律不一定适用于个人，总体数字也可能掩盖子群体内部的反转。'
    },
    tips: {
      en: ['Who was in the sample?', 'Regions ≠ individuals', 'Totals vs per-group numbers'],
      zh: ['样本里都是谁？', '地区 ≠ 个人', '总体数字与分组数字']
    }
  },
  {
    id: 'psych', icon: '☯',
    name: { en: 'Psychology & Neuroscience', zh: '心理学与神经科学' },
    journal: { en: 'Pretend Psychological Science', zh: '《假想心理科学》' },
    intro: {
      en: 'Psychology went through a famous "replication crisis": many flashy findings vanished when repeated. Watch for small samples, many outcomes, p-values hugging 0.05 and numbers that are mathematically impossible.',
      zh: '心理学经历过著名的"可重复性危机"：许多轰动一时的发现在重复实验中消失了。注意小样本、大量结局指标、紧贴 0.05 的 p 值，以及数学上不可能的数字。'
    },
    tips: {
      en: ['How many outcomes were tested?', 'Can that mean exist with that n?', 'Null results can be good science'],
      zh: ['一共检验了多少个指标？', '这个样本量能得出这个均值吗？', '阴性结果也可以是好科学']
    }
  },
  {
    id: 'env', icon: '❀',
    name: { en: 'Environment & Climate', zh: '环境与气候' },
    journal: { en: 'Notional Journal of Earth & Environment', zh: '《虚构地球与环境期刊》' },
    intro: {
      en: 'Environmental data are noisy year to year, so the start and end dates of a trend matter a lot. Totals and per-person figures can tell opposite stories.',
      zh: '环境数据逐年波动很大，因此趋势的起止年份至关重要。总量与人均数字可能讲出截然相反的故事。'
    },
    tips: {
      en: ['Where does the window start?', 'Total vs per capita', 'Association vs cause'],
      zh: ['时间窗口从哪里开始？', '总量与人均', '相关与因果']
    }
  },
  {
    id: 'cs', icon: '⌘',
    name: { en: 'Computer Science & AI', zh: '计算机科学与人工智能' },
    journal: { en: 'Transactions on Imaginary Computing', zh: '《虚构计算汇刊》' },
    intro: {
      en: 'Machine-learning results live or die on the test set. If the model has seen the test data, or the classes are badly imbalanced, a high accuracy can mean nothing.',
      zh: '机器学习的结果成败在于测试集。如果模型见过测试数据，或者类别严重不平衡，再高的准确率也可能毫无意义。'
    },
    tips: {
      en: ['Did test data leak into training?', 'Accuracy with rare classes', 'Which benchmarks were left out?'],
      zh: ['测试数据是否泄漏到训练中？', '稀有类别下的准确率', '哪些基准测试被省略了？']
    }
  },
  {
    id: 'nutrition', icon: '❧',
    name: { en: 'Nutrition & Sports Science', zh: '营养与运动科学' },
    journal: { en: 'The Hypothetical Journal of Nutrition & Exercise', zh: '《假想营养与运动期刊》' },
    intro: {
      en: 'Food and fitness headlines often come from observational data, where healthier, richer or younger people differ in many ways at once. Look for randomization, blinding and confounders.',
      zh: '饮食和健身领域的新闻标题常常来自观察性数据，而更健康、更富裕或更年轻的人在很多方面同时存在差异。注意随机化、盲法和混杂因素。'
    },
    tips: {
      en: ['Who eats it, and who doesn\'t?', 'Tiny n, giant effect', 'Who is in the "never" group?'],
      zh: ['谁在吃、谁不吃？', '极小样本、极大效应', '"从不"组里都是什么人？']
    }
  },
  {
    id: 'stats', icon: 'σ',
    name: { en: 'Statistics', zh: '统计学' },
    journal: { en: 'Journal of Fabricated Statistical Methods', zh: '《虚构统计方法学报》' },
    intro: {
      en: 'The statistics desk is the boss level. These manuscripts are about reasoning with data itself: paradoxes, base rates, outliers and testing. Read every number.',
      zh: '统计学审稿台是"终极关卡"。这些稿件关注的是数据推理本身：悖论、基础比率、离群值与假设检验。请仔细阅读每一个数字。'
    },
    tips: {
      en: ['Simpson\'s paradox', 'Base rates', 'One point driving a correlation', 'Peeking at results'],
      zh: ['辛普森悖论', '基础比率', '一个点决定整个相关性', '中途偷看结果']
    }
  }
];

window.HANDBOOK = [
  { name: { en: 'Relative vs absolute risk', zh: '相对风险与绝对风险' },
    text: { en: '"Halves your risk" can mean going from 2 in 1,000 to 1 in 1,000. Always ask: out of how many?', zh: '"风险减半"可能只是从千分之二降到千分之一。一定要问：分母是多少？' } },
  { name: { en: 'Regression to the mean', zh: '均值回归' },
    text: { en: 'People recruited at their worst tend to look better later with no treatment at all. Without a control group you cannot tell.', zh: '在最糟糕状态时被招募的人，即使不治疗，之后也往往会好转。没有对照组就无法区分。' } },
  { name: { en: 'Multiple comparisons / p-hacking', zh: '多重比较 / p 值操纵' },
    text: { en: 'Test 20 things at p < 0.05 and you expect one false "discovery" by chance. Count the tests.', zh: '以 p < 0.05 检验 20 项，按概率预期就会有 1 个假阳性"发现"。数一数检验了多少次。' } },
  { name: { en: 'Truncated or dual axes', zh: '截断坐标轴与双纵轴' },
    text: { en: 'A y-axis that does not start at zero can turn a 2% gap into a skyscraper. Two y-axes can make any two rising lines look linked.', zh: '纵轴不从零开始，可以把 2% 的差距画成摩天大楼。两个纵轴可以让任意两条上升曲线看起来紧密相关。' } },
  { name: { en: 'Cherry-picked windows', zh: '挑选时间窗口' },
    text: { en: 'Start a trend at a peak and it looks flat or falling. Ask for the full series.', zh: '从峰值开始画趋势，看起来就会持平或下降。要求看完整的序列。' } },
  { name: { en: 'Survivorship bias', zh: '幸存者偏差' },
    text: { en: 'Studying only the winners hides everyone who did the same thing and failed.', zh: '只研究成功者，会掩盖所有做了同样事情却失败的人。' } },
  { name: { en: 'Confounding', zh: '混杂因素' },
    text: { en: 'A third factor (income, age, health) drives both the "cause" and the "effect".', zh: '第三个因素（收入、年龄、健康状况）同时影响"原因"和"结果"。' } },
  { name: { en: 'Simpson\'s paradox', zh: '辛普森悖论' },
    text: { en: 'A trend in every subgroup can reverse when the groups are pooled, because the groups differ in size or difficulty.', zh: '每个子群体中都成立的趋势，在合并后可能反转，原因是各组的规模或难度不同。' } },
  { name: { en: 'Ecological fallacy', zh: '生态谬误' },
    text: { en: 'A pattern across cities or countries does not tell you what any individual does.', zh: '城市或国家之间的规律，并不能说明任何个人的行为。' } },
  { name: { en: 'Impossible numbers (GRIM test)', zh: '不可能的数字（GRIM 检验）' },
    text: { en: 'With 12 people answering on a whole-number scale, the mean must be a multiple of 1/12. A mean of 4.37 is impossible.', zh: '12 人用整数量表作答，平均数必须是 1/12 的倍数。4.37 这样的平均数是不可能的。' } },
  { name: { en: 'Too-perfect data', zh: '过于完美的数据' },
    text: { en: 'Real replicates vary. Identical values to the last decimal place are a red flag.', zh: '真实的重复实验会有差异。小数点后每一位都相同是危险信号。' } },
  { name: { en: 'Data leakage & imbalanced classes', zh: '数据泄漏与类别不平衡' },
    text: { en: 'A model tested on data it trained on, or judged by accuracy when 99.5% of cases are "no", proves little.', zh: '用训练过的数据测试模型，或在 99.5% 样本都是"否"时只看准确率，都说明不了什么。' } },
  { name: { en: 'Base-rate neglect', zh: '忽视基础比率' },
    text: { en: 'A 99% accurate test for a 1-in-1,000 disease gives mostly false positives.', zh: '对于千分之一患病率的疾病，99% 准确的检测得到的阳性结果大多是假阳性。' } },
  { name: { en: 'Overfitting & extrapolation', zh: '过拟合与外推' },
    text: { en: 'A curve that hits every point usually goes wild outside the data.', zh: '穿过每一个数据点的曲线，在数据范围之外通常会失控。' } },
  { name: { en: 'Overreaching conclusions', zh: '结论过度延伸' },
    text: { en: 'Cells → mice → people, correlation → cause, evidence → proof. Each jump needs its own evidence.', zh: '细胞 → 小鼠 → 人，相关 → 因果，证据 → 证明。每一步跳跃都需要独立的证据。' } },
  { name: { en: 'Sound papers exist!', zh: '可靠的论文确实存在！' },
    text: { en: 'Randomized, controlled, adequately sized, honest about limits, conclusions that match the data. Null results count too. Publish them.', zh: '随机、对照、样本充足、坦诚说明局限、结论与数据相符。阴性结果同样有价值。请让它们发表。' } }
];
