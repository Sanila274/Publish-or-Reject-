/* UI strings + language helper */
window.LANG = (function () {
  try { const v = localStorage.getItem('por.lang'); if (v) return v; } catch (e) { /* storage blocked */ }
  return (navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en';
})();

window.L = function (x) {
  if (x === null || x === undefined) return '';
  if (typeof x === 'number') return String(x);
  if (typeof x === 'string') {
    if (window.LANG === 'zh' && window.ZH && window.ZH[x]) return window.ZH[x];
    return x;
  }
  return x[window.LANG] !== undefined ? x[window.LANG] : (x.en || '');
};

window.UI = {
  title: { en: 'Publish or Reject', zh: '发表还是拒稿' },
  tagline: { en: 'You are the peer reviewer. Read the manuscript, check the data, make the call.', zh: '你是审稿人。阅读稿件，检查数据，做出决定。' },
  namePrompt: { en: 'Reviewer name', zh: '审稿人姓名' },
  namePh: { en: 'e.g. Dr. Ada Quinn', zh: '例如：林博士' },
  enter: { en: 'Enter the editorial office', zh: '进入编辑部' },
  nameNeeded: { en: 'Please enter a name to sign your reviews.', zh: '请输入姓名，用于签署你的审稿意见。' },

  disclaimerTitle: { en: 'Before you begin: a note from the editor', zh: '开始之前：编辑部声明' },
  disclaimerBody: {
    en: [
      'Every paper, author, journal, institution, dataset and number in this game is <b>fictional</b>. Nothing here is real research.',
      'Some papers are inspired by famous real-world mistakes, controversies and statistical traps, but the data were invented for teaching and have been changed so they do not describe any real study.',
      'All names of people, authors, journals, universities, companies, products, drugs, places and datasets are invented. Any resemblance to real people or organisations is coincidental.',
      'Nothing in this game is medical, financial, legal or scientific advice. Please do not cite these papers. They do not exist.',
      'Some manuscripts are sound and deserve publication. Others hide flaws: misleading graphs, impossible numbers, overreaching conclusions. Your job is to tell them apart.'
    ],
    zh: [
      '本游戏中的所有论文、作者、期刊、机构、数据集和数字均为<b>虚构</b>，没有任何一项是真实研究。',
      '部分论文的灵感来自真实世界中著名的错误、争议和统计陷阱，但数据均为教学目的而编造，并经过修改，不对应任何真实研究。',
      '所有人名、作者、期刊、大学、公司、产品、药物、地名和数据集均为虚构。如与真实人物或机构雷同，纯属巧合。',
      '本游戏内容不构成任何医学、金融、法律或科学建议。请勿引用这些论文——它们并不存在。',
      '有些稿件严谨可靠，值得发表；另一些则暗藏缺陷：误导性的图表、不可能出现的数字、言过其实的结论。你的任务就是把它们区分开来。'
    ]
  },
  understand: { en: 'I understand: all data are hypothetical', zh: '我已知晓：所有数据均为虚构' },

  welcome: { en: 'Welcome, Reviewer', zh: '欢迎你，审稿人' },
  pickDesk: { en: 'Choose a journal desk to review for.', zh: '选择一个期刊审稿台开始审稿。' },
  papers: { en: 'manuscripts', zh: '篇稿件' },
  reviewed: { en: 'reviewed', zh: '已审' },
  mixed: { en: 'Mixed desk', zh: '综合审稿台' },
  mixedDesc: { en: 'Ten random manuscripts from every field.', zh: '从所有领域随机抽取十篇稿件。' },
  myStats: { en: 'My statistics', zh: '我的统计' },
  handbook: { en: "Reviewer's handbook", zh: '审稿人手册' },
  logout: { en: 'Switch reviewer', zh: '切换审稿人' },
  home: { en: 'Editorial office', zh: '编辑部' },

  sectionNote: { en: 'Reminder: every manuscript at this desk is fictional. The data were invented for the game.', zh: '提醒：本审稿台的所有稿件均为虚构，数据为游戏而编造。' },
  watchFor: { en: 'What reviewers in this field watch for', zh: '该领域审稿人重点关注' },
  startSection: { en: 'Start reviewing', zh: '开始审稿' },
  back: { en: 'Back', zh: '返回' },

  manuscript: { en: 'Manuscript', zh: '稿件' },
  of: { en: 'of', zh: '/' },
  abstract: { en: 'Abstract', zh: '摘要' },
  methods: { en: 'Methods in brief', zh: '方法概要' },
  figures: { en: 'Figures & tables', zh: '图表' },
  results: { en: 'Results', zh: '结果' },
  conclusion: { en: 'Conclusion', zh: '结论' },
  keywords: { en: 'Keywords', zh: '关键词' },
  figure: { en: 'Figure', zh: '图' },
  tableL: { en: 'Table', zh: '表' },
  showData: { en: 'Show data table', zh: '显示数据表' },
  hideData: { en: 'Hide data table', zh: '隐藏数据表' },
  fictional: { en: 'FICTIONAL', zh: '虚构' },

  yourDecision: { en: 'Your decision', zh: '你的决定' },
  publish: { en: 'Publish', zh: '发表' },
  reject: { en: 'Reject', zh: '拒稿' },
  correct: { en: 'Correct!', zh: '判断正确！' },
  wrong: { en: 'Not quite.', zh: '判断有误。' },
  correctWas: { en: 'The right decision was', zh: '正确的决定是' },
  verdictFlaw: { en: 'Problem', zh: '问题所在' },
  verdictSound: { en: 'Why it holds up', zh: '为何站得住脚' },
  why: { en: 'Why', zh: '原因' },
  next: { en: 'Next manuscript', zh: '下一篇稿件' },
  finish: { en: 'See results', zh: '查看结果' },
  score: { en: 'Score', zh: '得分' },
  streak: { en: 'Streak', zh: '连对' },

  summary: { en: 'Desk report', zh: '审稿报告' },
  accuracy: { en: 'Accuracy', zh: '准确率' },
  again: { en: 'Review this desk again', zh: '重新审阅该审稿台' },
  rank: { en: 'Your rank', zh: '你的等级' },
  ranks: [
    { min: 0, en: 'Predatory-journal reviewer', zh: '掠夺性期刊审稿人' },
    { min: 0.4, en: 'Junior reviewer', zh: '初级审稿人' },
    { min: 0.6, en: 'Trusted referee', zh: '可信审稿人' },
    { min: 0.8, en: 'Associate editor', zh: '副主编' },
    { min: 0.95, en: 'Editor-in-chief', zh: '主编' }
  ],

  statsTitle: { en: 'My statistics', zh: '我的统计' },
  totalReviewed: { en: 'Reviewed', zh: '已审稿件' },
  totalCorrect: { en: 'Correct', zh: '判断正确' },
  bestStreak: { en: 'Best streak', zh: '最长连对' },
  totalScore: { en: 'Total score', zh: '总得分' },
  byDesk: { en: 'Accuracy by desk (%)', zh: '各审稿台准确率（%）' },
  byDecision: { en: 'How you decided', zh: '你的判断分布' },
  fellFor: { en: 'Traps you fell for', zh: '你掉进过的陷阱' },
  noneYet: { en: 'Nothing yet. Go review some papers!', zh: '暂无记录，快去审稿吧！' },
  resetStats: { en: 'Reset my progress', zh: '重置我的进度' },
  resetConfirm: { en: 'Click again to confirm reset', zh: '再次点击以确认重置' },
  publishedSound: { en: 'Published a sound paper', zh: '发表了可靠论文' },
  rejectedFlawed: { en: 'Rejected a flawed paper', zh: '拒绝了有缺陷论文' },
  publishedFlawed: { en: 'Published a flawed paper', zh: '发表了有缺陷论文' },
  rejectedSound: { en: 'Rejected a sound paper', zh: '拒绝了可靠论文' },
  count: { en: 'Count', zh: '次数' },

  hbIntro: { en: 'The tricks hidden in this journal, and how to catch them. (Mild spoilers.)', zh: '本期刊中暗藏的各种花招，以及识破它们的方法。（含轻微剧透）' },
  theme: { en: 'Theme', zh: '主题' },
  byLine: { en: 'by', zh: '作者：' },
  howTo: { en: 'How to play', zh: '玩法说明' },
  howToSteps: {
    en: [
      '<b>Pick a journal desk.</b> Each subject is a different (fictional) journal. Every desk opens with a short briefing on what reviewers in that field look out for.',
      '<b>Read the manuscript.</b> Abstract, methods, figures, tables, results and conclusion. Hover or tap on a chart to see exact values, or open its data table.',
      '<b>Make the call.</b> <span style="color:var(--publish);font-weight:700">PUBLISH</span> if the conclusion really follows from sound data. <span style="color:var(--reject);font-weight:700">REJECT</span> if something is wrong: a misleading graph, impossible numbers, a broken design, or a conclusion that claims more than the data show.',
      '<b>Stamp it.</b> Click a button or press <b>P</b> / <b>R</b> on your keyboard. Right answers earn 100 points plus a streak bonus. Wrong answers show the correct decision and exactly why.',
      '<b>Keep learning.</b> Check <i>My statistics</i> to see which traps catch you, and the <i>Reviewer\'s handbook</i> for the tricks hidden in this journal.'
    ],
    zh: [
      '<b>选择一个期刊审稿台。</b>每个学科对应一本不同的（虚构）期刊。每个审稿台开始前都有一段简短说明，介绍该领域审稿人需要注意什么。',
      '<b>阅读稿件。</b>包括摘要、方法、图、表、结果和结论。将鼠标悬停或点击图表可查看具体数值，也可以打开数据表。',
      '<b>做出判断。</b>如果结论确实来自可靠的数据，请选择<span style="color:var(--publish);font-weight:700">发表</span>；如果存在问题——误导性的图表、不可能的数字、有缺陷的设计，或结论超出了数据所能支持的范围——请选择<span style="color:var(--reject);font-weight:700">拒稿</span>。',
      '<b>盖章！</b>点击按钮，或在键盘上按 <b>P</b> / <b>R</b>。判断正确得 100 分，并有连对奖励。判断错误会显示正确决定及详细原因。',
      '<b>持续学习。</b>在<i>我的统计</i>中查看你容易掉进哪些陷阱，在<i>审稿人手册</i>中了解本期刊暗藏的各种花招。'
    ]
  },
  howToTips: { en: 'Reviewer tips', zh: '审稿小贴士' },
  howToTipList: {
    en: ['About a third of manuscripts are sound and deserve to be published. Do not reject everything!', 'The flaw is often not in the abstract. Check the tables and the "appendix" rows.', 'An axis that does not start at zero is not always a trick: it matters most for bar charts.', 'A null result ("we found no effect") can be excellent science.', 'Redo the arithmetic. Several papers hide errors you can catch with a calculator.'],
    zh: ['大约三分之一的稿件是可靠的，值得发表。不要一律拒稿！', '缺陷往往不在摘要里。仔细查看表格和"附录"中的数据。', '坐标轴不从零开始并不总是花招：对柱状图影响最大。', '阴性结果（"我们没有发现效应"）也可以是出色的科学。', '自己算一遍。有些论文中的错误用计算器就能发现。']
  },
  letsGo: { en: 'Got it, take me to the desks', zh: '明白了，带我去审稿台' },
  autoTranslated: { en: '', zh: '稿件正文为机器翻译，图表数字与英文原文一致。' },
  stampPublish: { en: 'Published', zh: '准予发表' },
  stampReject: { en: 'Rejected', zh: '拒稿' },
  points: { en: 'points', zh: '分' },
  deskComplete: { en: 'Desk complete', zh: '审稿台完成' },
  correctCount: { en: 'correct', zh: '正确' },
  journalLabel: { en: 'Journal', zh: '期刊' },
  langName: { en: '中文', zh: 'EN' },
  footer: { en: 'All papers and data are fictional and for education and fun only.', zh: '所有论文与数据均为虚构，仅供学习与娱乐。' }
};

window.t = function (key) { return L(window.UI[key]); };
