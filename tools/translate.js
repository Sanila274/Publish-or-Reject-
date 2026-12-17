#!/usr/bin/env node
/*
 * Builds js/zh-auto.js: machine translations (English → Simplified Chinese) of every
 * English-only string in the paper files. Papers are written in English only; the game
 * looks strings up in window.ZH when the Chinese interface is selected.
 *
 * Usage:  node tools/translate.js          (translates only strings not yet in the file)
 *         node tools/translate.js --count  (just counts strings)
 *
 * Re-run it after adding or editing papers. Existing translations are kept, so you can
 * also hand-edit js/zh-auto.js to fix any awkward machine translation.
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const https = require('https');

const root = path.join(__dirname, '..');
const ctx = { window: {}, console };
ctx.window = ctx;
vm.createContext(ctx);
const files = ['categories', 'medicine', 'math', 'econ', 'basic', 'physics', 'social', 'psych', 'env', 'cs', 'nutrition', 'stats'].concat(['medicine', 'math', 'econ', 'basic', 'physics', 'social', 'psych', 'env', 'cs', 'nutrition', 'stats'].map(n => 'hard-' + n));
for (const f of files) vm.runInContext(fs.readFileSync(path.join(root, 'js/data', f + '.js'), 'utf8'), ctx);

const SKIP_KEYS = new Set(['authors', 'id', 'cat', 'verdict', 'type', 'icon', 'color', 'level']);
const strings = new Set();
function walk(v, key) {
  if (SKIP_KEYS.has(key)) return;
  if (typeof v === 'string') {
    if (/[A-Za-z]{2,}/.test(v)) strings.add(v);
    return;
  }
  if (Array.isArray(v)) { v.forEach(x => walk(x, key)); return; }
  if (v && typeof v === 'object') {
    if ('en' in v && 'zh' in v) return; // already hand-translated
    for (const k of Object.keys(v)) walk(v[k], k);
  }
}
ctx.PAPERS.forEach(p => walk(p, ''));

// Hand corrections for short labels the machine translator gets wrong (always win).
const OVERRIDES = {
  'Sound paper': '可靠论文', 'Bench A': '基准 A', 'Bench B': '基准 B', 'Bench C': '基准 C', 'Author B': '作者 B',
  'Small stones': '小结石', 'Large stones': '大结石', 'Stone size': '结石大小', 'Appendix: success by stone size': '附录：按结石大小划分的成功率',
  'A: Surgery': 'A：手术', 'Culture positive': '培养阳性', 'Authors\' window': '作者选取的时间窗口', 'Blinded?': '是否设盲？', 'Blinded': '设盲',
  'Barely lost': '险败', 'Barely won': '险胜', 'Condition': '条件', 'Control': '对照组', 'Control 1–6': '对照 1–6', 'Control gain (g)': '对照组增重（克）',
  'Control condition': '对照条件', 'Control streets': '对照街道', 'No-contact control': '无接触对照组', 'Three-page (control)': '三页（对照）',
  'Crowns per week': '每周克朗', 'Coffee shops (thousands)': '咖啡店（千家）', 'Gain frame': '收益框架', 'Loss frame': '损失框架',
  'Look 1 (42k)': '第 1 次分析（4.2 万）', 'Look 2 (84k)': '第 2 次分析（8.4 万）', 'Look 3 (126k, planned)': '第 3 次分析（12.6 万，计划）',
  'Lot 2201': '批号 2201', 'Lot 2245': '批号 2245', 'Mass': '质量', 'Mean': '均值', 'Measure': '指标', 'Mt CO₂': '百万吨二氧化碳', 't CO₂': '吨二氧化碳',
  'ms': '毫秒', 'SD': '标准差', 'Parameter': '参数', 'Resistance': '电阻', 'Run': '运行', 'Runs': '运行次数', 'Run 1': '第 1 次', 'Run 2': '第 2 次', 'Run 3': '第 3 次',
  'Run A': '批次 A', 'Run B': '批次 B', 'RunMerge': 'RunMerge', 'Sessions': '局数', 'Session outcome': '结果', 'All sessions': '全部局数', 'Completed sessions': '完成的局',
  'Share': '比例', 'Vehicle': '溶剂对照', 'Wellbeing': '幸福感', 'Yield (%)': '产率（%）', 'Overall yield (%)': '总产率（%）', 'Mean isolated yield': '平均分离产率',
  'Km (mM)': 'Km（mM）', 'Substrate (mM)': '底物（mM）', 'Test set (paper)': '测试集（论文所用）', 'Times drawn': '被抽中次数', 'True positives': '真阳性', 'False positives': '假阳性',
  'Xylafen plots': 'Xylafen 处理地块', 'Xylafen (n=20)': 'Xylafen（n=20）', 'HydraMax': 'HydraMax', 'NeuroPlay': 'NeuroPlay', 'NeuroPlay Labs': 'NeuroPlay 实验室',
  'Orion': 'Orion', 'Orion-7B': 'Orion-7B', 'SwirlAttention': 'SwirlAttention', 'ElectroCalm': 'ElectroCalm', 'Lipovant': 'Lipovant', 'Lipovant (n=3,000)': 'Lipovant（n=3,000）',
  'Veloprine': 'Veloprine', 'Ru-Pz7': 'Ru-Pz7', 'Apex (%)': 'Apex（%）', 'Apex Growth Fund': 'Apex 成长基金', 'Fbxl-9 knockout': 'Fbxl-9 敲除', 'Knockout gain (g)': '敲除组增重（克）',
  'Degree heating weeks': '累积热应激（DHW，度·周）', 'Heat stress vs bleaching': '热应激与白化', 'Test set': '测试集', 'Returned (%)': '已返回原点（%）',
  'WER (%)': '词错误率（%）', 'Word error rate (%)': '词错误率（%）', 'Recalled (%)': '回忆出的比例（%）', 'Purchased Standard (%)': '购买标准版（%）',
  'Standard purchases': '标准版购买数', 'Premium purchases': '高级版购买数', 'New route': '新路线', 'Old route': '旧路线', 'Nearly sorted': '基本有序',
  'Wind farm site': '风电场站点', 'Mouse': '小鼠', 'Overall': '总体', 'Point change': '分数变化', 'Points': '分数', 'Points [95% CI]': '分数 [95% CI]',
  'Diff. [95% CI]': '差值 [95% CI]', 'Effect [95% CI]': '效应 [95% CI]', 'Pooled replication': '重复研究合并结果', 'Participant flow': '受试者流程',
  'Reported in abstract?': '是否写进摘要？', 'Tested?': '是否测试？', 'Included?': '是否纳入？', 'Up': '上调', 'Down': '下调', 'High': '高', 'Low': '低', 'Medium': '中',
  'Medicine': '医学院', 'Law': '法学院', 'Engineering': '工学院', 'Faculty': '学院', 'Men applied': '男性申请数', 'Women applied': '女性申请数', 'Men': '男性',
  'Minimally processed': '轻加工饮食', 'Ultra-processed': '超加工饮食', 'Power pose': '力量姿势', 'Gratitude': '感恩组', 'Energy': '精力',
  'Self-rated energy': '自评精力', 'Self-rated energy (1–10)': '自评精力（1–10）', 'Energy (1–10)': '精力（1–10）', 'After cleanse': '排毒后',
  'Before': '之前', 'Player': '玩家', 'Player #20': '20 号玩家', 'All 20 players': '全部 20 名玩家', 'Group': '组别', 'group': '组别',
  'Value': '数值', 'Item': '项目', 'Detail': '细节', 'Check': '检验', 'Result': '结果', 'Outcome': '结局', 'Outcomes': '结局', 'Combined': '合并',
  'Training': '训练', 'Site': '站点', 'Reef': '珊瑚礁', 'Neighbourhood': '社区', 'Region': '地区', 'Resistance (Ω)': '电阻（Ω）', 'Separation (µm)': '间距（µm）',
  'Zero (Newton exact)': '零（牛顿定律精确成立）', 'True π': 'π 真值', 'Estimate': '估计值', 'Exact': '精确值', 'Simulated': '模拟值',
  'Pseudoreplication': '伪重复', 'Immortal time bias': '永生时间偏倚', 'Unblinded': '未设盲', 'Lags reported': '报告的滞后数', 'Lags tested': '检验的滞后数',
  'Growth (%)': '增长（%）', '% growth': '增长率（%）', '% change': '变化（%）', 'Success (%)': '成功率（%）', 'Support (%)': '支持率（%）',
  'Accuracy': '准确率', 'Accuracy (%)': '准确率（%）', 'Accuracy by group': '各组准确率', 'Accuracy on different data': '在不同数据上的准确率',
  'Test score': '考试分数', 'Score': '分数', 'Steps taken': '步数', 'Number of drops': '投针次数', 'Ideal-gas theory': '理想气体理论',
  'Measured': '测量值', 'Measured (m/s)': '测量值（m/s）', 'Theory (m/s)': '理论值（m/s）', 'Our polynomial model': '我们的多项式模型',
  'Biochar': '生物炭组', 'Untreated plots': '未处理地块', 'Untreated (n=20)': '未处理（n=20）', 'Usual care': '常规治疗', 'Wage': '工资',
  'Kept fines': '保留罚款', 'Abolished fines': '取消罚款', 'With tool': '使用工具', 'Without tool': '不使用工具', 'Year': '年份',
  'Yes': '是', 'No': '否', 'None': '无', 'Feedback streets': '反馈卡街道', 'Bandwidth ±1 point': '带宽 ±1 个百分点', 'Bandwidth ±2 points (main)': '带宽 ±2 个百分点（主分析）',
  'Bandwidth ±5 points': '带宽 ±5 个百分点', 'Taxolin-B concentration': 'Taxolin-B 浓度', 'Standard Pd': '标准钯催化剂', 'Phase A': 'A 相', 'Phase B': 'B 相', 'Phase C': 'C 相',
  'Phase': '相', 'Period² (s²)': '周期²（s²）', 'Period² vs length': '周期² 与摆长', 'Slope (s²/m)': '斜率（s²/m）', 'Mean ± SD': '均值 ± 标准差',
  'Lifelong abstainers': '终生不饮酒者', 'Observed z': '观测 z 值', 'Similarity': '相似度', 'Statistic': '统计量', 'Trend estimates': '趋势估计',
  'Coral bleached (%)': '白化珊瑚（%）', 'Hazard ratio': '风险比', 'Test negative': '检测阴性', 'Test positive': '检测阳性', 'Do not have it': '未患病',
  'Seed': '随机种子', 'Top-1 accuracy (seed 0)': 'Top-1 准确率（种子 0）', 'Win rate by strategy': '各策略胜率', 'Stay': '不换', 'Switch': '换门',
  'Lumo': 'Lumo', 'Novex': 'Novex', 'Kaldor': 'Kaldor', 'Marlowe': 'Marlowe', 'Regidrol users': 'Regidrol 使用者', 'Users / non-users': '使用者 / 非使用者', 'Non-users': '非使用者'
};

// Corrections for the hard papers.
Object.assign(OVERRIDES, {"Censored before month 9, total": "第 9 个月前删失，合计", "  Lost to follow-up / other": "  失访 / 其他", "Double negative": "双阴性", "Chance": "随机水平", "Cases (n=200)": "病例（n=200）", "Blood-donor controls": "献血者对照", "Stage I–II": "I–II 期", "Stage III–IV": "III–IV 期", "Key outcomes": "主要结局", "Deaths (immature)": "死亡（数据尚不成熟）", "Maximum": "最大值", "Wigner surmise": "维格纳猜想", "Spacing s (bin start)": "间距 s（区间起点）", "Verdict": "结论", "consistent": "一致", "Disagreements with reference": "与参考方法不一致的数量", "Miller–Rabin (12 bases)": "米勒-拉宾（12 个底数）", "True centre": "真实中心", "Running mean": "累计均值", "Sample SD": "样本标准差", "Dimension n": "维数 n", "Fraction inside": "落在内部的比例", "Designation": "认定", "Years relative to designation": "相对认定年份的年数", "Specification": "设定", "Effect at +4 years": "第 4 年的效应", "Main": "主分析", "Mandate": "强制政策", "Share with mandate": "实施强制政策的比例", "Checks": "检验", "Growth of $1 invested": "1 美元投资的增长", "Earnings-surprise strategy": "盈利意外策略", "Small caps": "小盘股", "Large caps": "大盘股", "Reported R&D": "申报的研发支出", "Relabelling, not new spending": "重新归类，而非新增支出", "1 siControl": "1 siControl", "4 siControl": "4 siControl", "siControl": "siControl", "hsp-x": "hsp-x", "myl-3": "myl-3", "Threshold": "阈值", "Genes passing": "通过阈值的基因数", "Live": "活细胞", "Background fit": "本底拟合", "Events per bin": "每区间事件数", "Significance": "显著性", "Excess in 740–760 GeV bin": "740–760 GeV 区间的超出", "62 events over 331 expected": "在预期 331 个事件之上多出 62 个", "Local significance": "局部显著性", "Combined (this work)": "合并（本研究）", "Crystal 2 (batch A)": "晶体 2（A 批）", "March": "三月", "Share (%)": "比例（%）", "Weight": "权重", "Social Party": "社会党", "Word": "词语", "mean": "mean", "Balance checks at the cutoff": "临界点处的平衡性检验", "Just below (48–49)": "略低于临界点（48–49）", "Callback (%)": "回电率（%）", "Participants": "参与者", "Step": "步骤", "All 16 participants, all runs": "全部 16 名参与者，全部扫描", "Same 16 participants, same runs": "同样 16 名参与者，同样扫描", "Independent replication sample": "独立重复样本", "Off face": "脸部以外", "Mouth − eyes (pp)": "嘴部 − 眼部（百分点）", "Infants tested": "测试婴儿数", "Included": "纳入", "Younger, training": "年轻组，训练", "Younger, control": "年轻组，对照", "Older, training": "老年组，训练", "Older, control": "老年组，对照", "Training effect, younger": "训练效应，年轻组", "Training effect, older": "训练效应，老年组", "Control (not trimmed)": "对照组（未剔除）", "Mindfulness (trimmed)": "正念组（已剔除）", "Trials removed before analysis": "分析前剔除的试次", "Trials removed": "剔除的试次", "Of which slow (> mean + 2.5 SD)": "其中过慢（> 均值 + 2.5 SD）", "Of which fast (< mean − 2.5 SD)": "其中过快（< 均值 − 2.5 SD）", "Both groups trimmed": "两组均剔除", "Neither group trimmed": "两组均不剔除", "Median RT, no trimming": "反应时中位数，不剔除", "Physical": "躯体", "Mental": "心理", "Motivational": "动机", "Total": "总分", "Visits": "观察次数", "Records": "记录数", "Records per lowland visit (400–1,200 m)": "每次低海拔观察的记录数（400–1,200 米）", "Control, before": "对照，修复前", "Control, after": "对照，修复后", "Restored, before": "修复河段，修复前", "Restored, after": "修复河段，修复后", "Control reaches": "对照河段", "Restored reaches": "修复河段", "Admissions per 100,000": "每 10 万人入院数", "Admissions per 100k": "每 10 万人入院数", "Blanks": "空白对照", "Median particles/L, bottles": "颗粒中位数/升，瓶装水", "Median particles/L, blanks": "颗粒中位数/升，空白对照", "Bottles above detection limit": "超过检测限的瓶数", "Procedural blanks (n=12)": "流程空白（n=12）", "Instrumental": "器测记录", "Reconstructed anomaly": "重建距平", "Anomaly (°C)": "距平（°C）", "Anomaly vs 1961–1990 (°C)": "相对 1961–1990 年的距平（°C）", "> 0 means better than climatology": "> 0 表示优于气候平均值", "Training data cut-off": "训练数据截止点", "Easy": "简单", "Hard": "困难", "812 of 870 pre-cut-off problems": "截止前 870 道题中的 812 道", "Development hospital (AUC 0.88)": "开发医院（AUC 0.88）", "Saliency": "显著性", "Baseline store": "基线存储系统", "FlashKV": "FlashKV", "Scenario": "场景", "Waiting for slowest worker": "等待最慢的节点", "Share of step time (%)": "单步时间占比（%）", "Lean": "正常体重", "Lean (BMI < 25)": "正常体重（BMI < 25）", "Rice": "米饭", "Meal": "餐食", "Vitamin D, adherent": "维生素 D，依从", "Vitamin D, non-adherent": "维生素 D，不依从", "Placebo, adherent": "安慰剂，依从", "Placebo, non-adherent": "安慰剂，不依从", "Vitamin D: adherent vs non-adherent": "维生素 D：依从 vs 不依从", "Healthy adherer effect": "健康依从者效应", "Controls with \"gain\" > 3 by chance": "对照组中偶然“提高” > 3 的比例", "Trials": "试验", "95% band (upper)": "95% 区间（上限）", "95% band (lower)": "95% 区间（下限）", "Trained, < 65 years": "有训练经验，< 65 岁", "Untrained, < 65 years": "无训练经验，< 65 岁", "No cov. (clustered)": "无协变量（聚类）", "All + dept": "全部 + 部门", "All + dept (clustered)": "全部 + 部门（聚类）", "All + shift": "全部 + 班次", "All + shift (clustered)": "全部 + 班次（聚类）", "Age (clustered)": "年龄（聚类）", "Age + job (clustered)": "年龄 + 职务（聚类）", "All (clustered)": "全部（聚类）", "Effect size (SMD)": "效应量（SMD）", "Prior SD 1 (weak)": "先验 SD 1（弱）", "Prior SD 0.1 (strong)": "先验 SD 0.1（强）", "Prior SD 0.25": "先验 SD 0.25", "Prior SD 0.5": "先验 SD 0.5", "P(benefit)": "P（获益）", "Posterior density": "后验密度", "Benefit ≥ 2 points: 66%": "获益 ≥ 2 个百分点：66%", "Probability": "概率", "Increase in mortality ≥ 2 points": "死亡率增加 ≥ 2 个百分点", "Tutored (bottom 15%)": "接受辅导（后 15%）", "Bottom 15% (tutored)": "后 15%（接受辅导）", "Bottom 15–30% (not tutored)": "后 15–30%（未辅导）", "Band": "分数段", "Spring − autumn": "春季 − 秋季"});

const outFile = path.join(root, 'js/zh-auto.js');
let cache = {};
if (fs.existsSync(outFile)) {
  const src = fs.readFileSync(outFile, 'utf8');
  const c2 = { window: {} }; c2.window = c2; vm.createContext(c2); vm.runInContext(src, c2);
  cache = c2.ZH || {};
}
// Marker-like labels with no ordinary word (e.g. "CD25-PE", "P01") stay in English.
const todo = [...strings].filter(s => !cache[s] && /[a-z]{3,}/.test(s));
console.log(`${strings.size} strings, ${todo.length} to translate`);
if (process.argv.includes('--count')) process.exit(0);

function translate(text) {
  const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=zh-CN&dt=t&q=' + encodeURIComponent(text);
  return new Promise((resolve, reject) => {
    https.get(url, res => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => {
        if (res.statusCode !== 200) return reject(new Error('HTTP ' + res.statusCode));
        try { resolve(JSON.parse(d)[0].map(x => x[0]).join('')); } catch (e) { reject(e); }
      });
    }).on('error', reject);
  });
}

function save() {
  const keys = Object.keys(cache).filter(k => strings.has(k)).sort();
  const obj = {};
  keys.forEach(k => { obj[k] = cache[k]; });
  fs.writeFileSync(outFile, '/* Auto-generated by tools/translate.js: machine translations of the English paper text.\n   Safe to hand-edit; re-running the tool keeps existing entries. */\nwindow.ZH = ' + JSON.stringify(obj, null, 0).replace(/","/g, '",\n"') + ';\n');
}

(async () => {
  let done = 0, i = 0;
  async function worker() {
    while (i < todo.length) {
      const s = todo[i++];
      for (let attempt = 0; attempt < 4; attempt++) {
        try { cache[s] = await translate(s); break; }
        catch (e) { await new Promise(r => setTimeout(r, 1500 * (attempt + 1))); }
      }
      if (++done % 100 === 0) { console.log(done + '/' + todo.length); save(); }
    }
  }
  await Promise.all([worker(), worker(), worker(), worker()]);
  for (const [k, v] of Object.entries(OVERRIDES)) if (strings.has(k)) cache[k] = v;
  save();
  console.log('done; missing:', todo.filter(s => !cache[s]).length);
})();
