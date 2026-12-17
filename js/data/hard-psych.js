/* Psychology desk: HARD papers. Fictional. */
PAPERS.push(
{
  id: 'psych-h1', cat: 'psych', verdict: 'reject', level: 'hard',
  title: 'A neural signature of trait anxiety: activity in the right insula predicts anxiety scores with near-perfect accuracy',
  authors: 'E. Marchetti, J. Holloway, S. Kwan',
  keywords: 'fMRI; anxiety; insula; brain–behaviour correlation; region of interest',
  abstract: 'Identifying biological markers of anxiety could transform diagnosis. Sixteen adults completed a standard trait-anxiety questionnaire and then viewed threatening and neutral faces during functional MRI. We searched the whole brain for voxels whose threat-minus-neutral response correlated with trait anxiety, and found a cluster in the right insula. Within this cluster, the threat response correlated with trait anxiety at r = 0.87 (p < 0.0001), meaning that brain activity explains roughly 76% of the differences in anxiety between people. Because the insula is known to process bodily arousal, this result provides strong evidence that trait anxiety is, to a large extent, a property of insular reactivity, and suggests that a short scan could one day replace questionnaires in the clinic.',
  methods: 'Whole-brain voxel-wise correlation between the threat-minus-neutral response and trait anxiety (about 60,000 voxels), threshold p < 0.001 uncorrected, minimum cluster 10 voxels. The surviving cluster defined the region of interest (ROI). The mean response within that ROI was then extracted for each participant from the same scan and correlated with trait anxiety to estimate effect size. No independent data set or held-out run was used.',
  figures: [
    { type: 'heatmap', title: 'Correlation with trait anxiety in 10 brain regions (strongest voxel per region, whole-brain search)', rows: ['Right insula', 'Left insula', 'Right amygdala', 'Left amygdala', 'Anterior cingulate', 'Medial prefrontal', 'Right hippocampus', 'Thalamus', 'Visual cortex', 'Cerebellum'], cols: ['Peak voxel r', 'Mean r of region (all voxels)'],
      values: [[0.91, 0.12], [0.74, 0.08], [0.78, 0.15], [0.69, 0.05], [0.81, 0.10], [0.72, -0.02], [0.66, 0.04], [0.70, 0.01], [0.68, -0.06], [0.71, 0.03]], min: -1, max: 1, diverging: true, showValues: true, digits: 2, scaleLabel: 'Correlation r',
      caption: 'With 16 people and tens of thousands of voxels, every region contains some voxel that correlates strongly by chance.' },
    { type: 'scatter', title: 'Mean ROI response vs trait anxiety (ROI chosen using this same data)', groups: [{ name: 'Participants', points: [[53.0, 1.07], [37.0, 0.22], [49.0, 1.03], [49.0, 0.52], [38.0, 0.38], [55.0, 0.89], [42.0, 0.47], [47.0, 0.53], [45.0, 0.66], [61.0, 1.08], [55.0, 0.71], [54.0, 0.89], [40.0, 0.45], [54.0, 0.82], [55.0, 1.19], [61.0, 1.38]] }], fit: 'all',
      xLabel: 'Trait anxiety score', yLabel: 'Insula threat response (% signal change)' },
    { type: 'table', title: 'Analysis summary', head: ['Step', 'Data used'],
      rows: [['Choose voxels that correlate with anxiety', 'All 16 participants, all runs'], ['Measure correlation within chosen voxels', 'Same 16 participants, same runs'], ['Independent replication sample', 'None'], ['Cross-validated prediction', 'Not performed']] }
  ],
  results: 'The correlation within the insula ROI was r = 0.87 (95% CI 0.66 to 0.96). The insula ROI comprised 14 voxels.',
  conclusion: 'Right insular reactivity is a robust biomarker of trait anxiety and could form the basis of a scan-based diagnostic test.',
  flaw: 'Circular analysis (double dipping)',
  explain: 'The region was selected precisely because its voxels correlated strongly with anxiety, and the effect size was then measured in the same data. That guarantees an inflated number: the heatmap shows every region, even visual cortex and cerebellum, has a "peak voxel" with r around 0.7, while the region-wide averages are near zero. With 16 people and tens of thousands of tests, a high peak r is what noise looks like. An honest estimate needs the ROI defined on independent data (another run, another sample, or cross-validation). The diagnostic claim goes far beyond what a 16-person study could support even without this problem.'
},
{
  id: 'psych-h2', cat: 'psych', verdict: 'publish', level: 'hard',
  title: 'Where do infants look when someone speaks? A preregistered eye-tracking study of attention to the mouth between 4 and 12 months',
  authors: 'A. Lindqvist, M. Obi, F. Castellanos, H. Ren',
  keywords: 'infant development; eye tracking; language; preregistration; attention',
  abstract: 'Infants learning language may benefit from watching a speaker\'s mouth. In a preregistered cross-sectional study, 184 infants at 4, 6, 8, 10 and 12 months watched short videos of a woman speaking either their native language or an unfamiliar one, while an eye tracker recorded where they looked. Attention shifted from the eyes toward the mouth between 4 and 8 months for both languages. At 10 and 12 months, infants looked back toward the eyes for their native language but continued to look at the mouth for the unfamiliar language. The age-by-language interaction was supported (preregistered test p = 0.004). The pattern is consistent with the idea that infants use mouth cues when speech is new or hard to process, although this study cannot show that mouth-looking causes better language learning.',
  methods: 'Preregistered sample size, areas of interest (eyes, mouth, rest of face, off-face) and analysis plan. Trials with less than 50% valid gaze were excluded by a rule fixed in advance (11% of trials, similar across ages and languages). Mixed-effects model with infant as random effect. Cross-sectional design: different infants at each age.',
  figures: [
    { type: 'heatmap', title: 'Share of looking time on each area, native-language videos (%)', rows: ['Eyes', 'Mouth', 'Rest of face', 'Off face'], cols: ['4 mo', '6 mo', '8 mo', '10 mo', '12 mo'],
      values: [[48, 37, 29, 39, 45], [17, 30, 41, 31, 27], [21, 20, 18, 19, 18], [14, 13, 12, 11, 10]], min: 0, max: 60, showValues: true, digits: 0, scaleLabel: 'Looking time (%)' },
    { type: 'line', title: 'Mouth minus eyes looking (percentage points), mean ± 95% CI', x: ['4 mo', '6 mo', '8 mo', '10 mo', '12 mo'],
      series: [{ name: 'Native language', values: [-31, -7, 12, -8, -18], err: [8, 8, 9, 8, 9] }, { name: 'Unfamiliar language', values: [-29, -5, 14, 11, 9], err: [8, 9, 9, 8, 9] }],
      xLabel: 'Age', yLabel: 'Mouth − eyes (pp)', yMin: -45, yMax: 30 },
    { type: 'table', title: 'Sample and data quality', head: ['Age', 'Infants tested', 'Included', 'Valid trials (%)'],
      rows: [['4 months', '41', '36', '87'], ['6 months', '40', '37', '89'], ['8 months', '39', '37', '90'], ['10 months', '38', '37', '90'], ['12 months', '39', '37', '88']] }
  ],
  results: 'Native vs unfamiliar language did not differ at 4–8 months. At 10–12 months, mouth-looking was higher for the unfamiliar language by about 22 percentage points (95% CI 11 to 33). Exploratory: no association between mouth-looking and parent-reported vocabulary at 12 months (r = 0.09, n = 37).',
  conclusion: 'Around the end of the first year, infants seem to look at a speaker\'s mouth more when the language is unfamiliar. The developmental pattern is reasonably clear; what it means for language learning is less clear and needs longitudinal work.',
  flaw: 'Sound paper',
  explain: 'This is a sound paper. Hypotheses, sample size, areas of interest and exclusion rules were preregistered, exclusions were similar across groups, the key interaction was tested directly, and confidence intervals are shown. The conclusion is cautious, perhaps vague, but appropriately so: it describes a pattern of attention, flags the cross-sectional design, and openly reports that mouth-looking did not predict vocabulary. Vague but correct is better than precise but overstated.'
},
{
  id: 'psych-h3', cat: 'psych', verdict: 'reject', level: 'hard',
  title: 'Working-memory training benefits younger but not older adults: evidence that the ageing brain loses plasticity',
  authors: 'R. Delacroix, N. Sharma, T. Pohl',
  keywords: 'cognitive training; ageing; working memory; plasticity; moderation',
  abstract: 'Whether brain-training games help older adults is debated. We randomised 96 younger adults (18–30) and 96 older adults (65–80) to five weeks of adaptive working-memory training or a control game. In younger adults, training improved a far-transfer reasoning test compared with control (d = 0.32, p = 0.03). In older adults, the improvement was not significant (d = 0.18, p = 0.21). This age-dependent pattern indicates that training-induced plasticity declines with age, so cognitive training should be offered earlier in life and resources for older adults redirected elsewhere. Our findings are in line with theories of reduced neural plasticity in late adulthood.',
  methods: 'Two separate t-tests on post-minus-pre change, one in each age group. The age × training interaction was computed in a supplementary analysis. Groups were balanced on baseline reasoning scores.',
  figures: [
    { type: 'forest', title: 'Effect of training on reasoning test (standardised difference, Cohen\'s d)', ref: 0, xMin: -0.4, xMax: 0.9, ticks: [-0.25, 0, 0.25, 0.5, 0.75], estLabel: 'd [95% CI]',
      rows: [{ label: 'Younger adults (n=96)', est: 0.32, lo: 0.03, hi: 0.61 }, { label: 'Older adults (n=96)', est: 0.18, lo: -0.10, hi: 0.46 }, { label: 'Difference (younger − older)', est: 0.14, lo: -0.27, hi: 0.55, overall: true }] },
    { type: 'line', title: 'Reasoning score before and after (mean ± SE)', x: ['Before', 'After'],
      series: [{ name: 'Younger, training', values: [24.1, 27.0], err: [0.6, 0.6] }, { name: 'Younger, control', values: [24.3, 25.6], err: [0.6, 0.6] }, { name: 'Older, training', values: [19.2, 21.1], err: [0.6, 0.6] }, { name: 'Older, control', values: [19.0, 20.1], err: [0.6, 0.6] }],
      yLabel: 'Score', yMin: 17, yMax: 29 },
    { type: 'table', title: 'Supplementary analysis', head: ['Test', 'Estimate', 'p'], rows: [['Training effect, younger', 'd = 0.32', '0.03'], ['Training effect, older', 'd = 0.18', '0.21'], ['Age × training interaction', 'Δd = 0.14', '0.51']] }
  ],
  results: 'Both groups improved over time. The training advantage was significant only in younger adults.',
  conclusion: 'Working-memory training works in younger but not older adults, demonstrating age-related loss of plasticity.',
  flaw: 'Difference in significance is not a significant difference',
  explain: 'The paper compares a significant result (p = 0.03) with a non-significant one (p = 0.21) and concludes the groups differ. But the actual test of that claim, the age × training interaction, is p = 0.51, and its confidence interval (−0.27 to 0.55) is wide. Both groups show similar gains in the line chart. "Significant here, not there" is one of the most common errors in psychology. The data are compatible with equal benefits at both ages, and the policy recommendation to divert resources away from older adults is unsupported.'
},
{
  id: 'psych-h4', cat: 'psych', verdict: 'reject', level: 'hard',
  title: 'Brief mindfulness practice speeds attentional control: faster Stroop responses after a 10-minute session',
  authors: 'K. Abernethy, L. Moreau, P. Yildiz',
  keywords: 'mindfulness; Stroop; reaction time; cognitive control; data exclusion',
  abstract: 'We tested whether a single 10-minute mindfulness exercise improves cognitive control. Eighty students were randomly assigned to a guided mindfulness audio or to an audiobook control, then completed a 120-trial colour–word Stroop task. Following standard practice, extreme reaction times were removed before analysis. The mindfulness group responded 41 ms faster on incongruent trials (p = 0.02), with no difference on congruent trials, suggesting a specific boost in attentional control. These results add to a growing literature showing that even brief practice can have measurable cognitive benefits, and imply that schools could use short sessions before exams.',
  methods: 'Reaction times over 2.5 SD from each participant\'s mean were trimmed. Supplementary note: "After the initial analysis, trimming was applied to the mindfulness group, because slow responses in that group probably reflected residual relaxation carried over from the audio rather than attentional control. In the control group, all trials were retained to avoid discarding valid data." Errors excluded. Two-sample t-test on mean incongruent RT.',
  figures: [
    { type: 'box', title: 'Mean incongruent-trial RT per participant (as analysed)', yLabel: 'Reaction time (ms)', style: 'strip',
      groups: [{ name: 'Control (not trimmed)', gen: { n: 40, mean: 702, sd: 70, seed: 41, round: 0 } }, { name: 'Mindfulness (trimmed)', gen: { n: 40, mean: 661, sd: 55, seed: 42, round: 0 } }], yMin: 450, yMax: 950 },
    { type: 'table', title: 'Trials removed before analysis', head: ['Group', 'Trials removed', 'Of which slow (> mean + 2.5 SD)', 'Of which fast (< mean − 2.5 SD)'],
      rows: [['Control', '0 (0%)', '0', '0'], ['Mindfulness', '168 (3.5%)', '161', '7']] },
    { type: 'table', title: 'Reviewer-requested reanalysis (same rule for both groups)', head: ['Analysis', 'Difference (ms)', 'p'],
      rows: [['As reported (mindfulness group trimmed only)', '−41', '0.02'], ['Both groups trimmed', '−6', '0.71'], ['Neither group trimmed', '+3', '0.86'], ['Median RT, no trimming', '−4', '0.78']] }
  ],
  results: 'Accuracy did not differ between groups (94% vs 95%).',
  conclusion: 'A single short mindfulness session enhances attentional control.',
  flaw: 'Outlier rule applied to one group only',
  explain: 'Look at the methods footnote and the exclusion table: slow trials were removed only from the mindfulness group, and only after the authors had seen the data. Cutting the slowest responses from one group mechanically lowers its mean reaction time, so that group will look "faster" even if nothing real happened. The justification (slow responses "probably reflected relaxation") was invented after the fact. When the same rule is applied to both groups, or no trimming is done, or medians are used, the difference shrinks to a few milliseconds (p > 0.7). The headline effect is an artefact of a one-sided analysis choice.'
},
{
  id: 'psych-h5', cat: 'psych', verdict: 'publish', level: 'hard',
  title: 'A 12-item short form of the Everyday Fatigue Inventory: structure, reliability and agreement with the full 40-item scale',
  authors: 'S. Nakashima, D. Royce, B. Adeyemi, C. Varga',
  keywords: 'psychometrics; questionnaire validation; reliability; Bland–Altman; factor structure',
  abstract: 'Long questionnaires burden patients. We developed a 12-item short form of a 40-item fatigue inventory using item selection in one sample (n = 420) and tested it in a separate validation sample (n = 380), 80 of whom repeated it after two weeks. The short form showed the same three-factor structure (physical, mental, motivational fatigue), good internal consistency (α 0.81–0.87 across subscales) and good test–retest reliability (ICC 0.86). Scores agreed closely with the full scale on average, with a mean difference of 0.9 points, but for an individual person the two could differ by roughly 3 to 5 points. The short form appears suitable for group-level research and screening; for decisions about individual patients the full scale may still be preferable.',
  methods: 'Item selection and validation in separate samples. Confirmatory factor analysis in the validation sample. Agreement assessed with a Bland–Altman plot (short-form score rescaled to the 0–60 range of the full scale). Retest interval 14 days, no intervention in between.',
  figures: [
    { type: 'heatmap', title: 'Inter-item correlations, 12-item short form (validation sample)', rows: ['P1', 'P2', 'P3', 'P4', 'M1', 'M2', 'M3', 'M4', 'V1', 'V2', 'V3', 'V4'], cols: ['P1', 'P2', 'P3', 'P4', 'M1', 'M2', 'M3', 'M4', 'V1', 'V2', 'V3', 'V4'],
      colGroups: [0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2], groupNames: ['Physical', 'Mental', 'Motivational'],
      values: [
        [1, 0.62, 0.58, 0.55, 0.24, 0.21, 0.19, 0.22, 0.28, 0.25, 0.23, 0.26],
        [0.62, 1, 0.60, 0.57, 0.22, 0.20, 0.23, 0.18, 0.26, 0.29, 0.21, 0.24],
        [0.58, 0.60, 1, 0.61, 0.25, 0.19, 0.21, 0.24, 0.22, 0.27, 0.25, 0.20],
        [0.55, 0.57, 0.61, 1, 0.20, 0.23, 0.18, 0.21, 0.24, 0.22, 0.28, 0.25],
        [0.24, 0.22, 0.25, 0.20, 1, 0.56, 0.59, 0.53, 0.31, 0.29, 0.33, 0.30],
        [0.21, 0.20, 0.19, 0.23, 0.56, 1, 0.61, 0.57, 0.28, 0.32, 0.30, 0.27],
        [0.19, 0.23, 0.21, 0.18, 0.59, 0.61, 1, 0.55, 0.30, 0.27, 0.31, 0.33],
        [0.22, 0.18, 0.24, 0.21, 0.53, 0.57, 0.55, 1, 0.29, 0.31, 0.28, 0.32],
        [0.28, 0.26, 0.22, 0.24, 0.31, 0.28, 0.30, 0.29, 1, 0.54, 0.51, 0.57],
        [0.25, 0.29, 0.27, 0.22, 0.29, 0.32, 0.27, 0.31, 0.54, 1, 0.58, 0.53],
        [0.23, 0.21, 0.25, 0.28, 0.33, 0.30, 0.31, 0.28, 0.51, 0.58, 1, 0.55],
        [0.26, 0.24, 0.20, 0.25, 0.30, 0.27, 0.33, 0.32, 0.57, 0.53, 0.55, 1]], min: 0, max: 1, digits: 2, scaleLabel: 'Correlation' },
    { type: 'scatter', title: 'Bland–Altman plot: short form minus full scale, retest subsample (n = 80)', groups: [{ name: 'Participants', points: [[28.4, -0.4], [46.1, 1.2], [8.3, -4.1], [11.6, 0.3], [32.4, -0.1], [24.7, -0.0], [39.0, -2.8], [14.9, 1.4], [18.5, 2.3], [48.6, 2.0], [34.0, 0.7], [40.8, -1.6], [12.5, -0.4], [39.9, 3.4], [26.6, 1.8], [17.2, 1.3], [20.4, 0.9], [47.0, -0.9], [46.7, 2.3], [29.6, 1.1], [9.0, -3.7], [12.9, 2.5], [34.3, 2.4], [47.4, 2.3], [16.9, 1.3], [31.7, 0.4], [8.8, 2.5], [48.5, 1.7], [26.5, -2.0], [12.1, 2.2], [33.5, 1.7], [50.2, 2.9], [10.4, -2.3], [14.6, -0.6], [19.8, 7.8], [13.3, 0.2], [39.0, 1.9], [34.9, -0.1], [9.9, -1.7], [34.0, 2.7], [42.1, 2.1], [46.0, 1.4], [33.7, -1.6], [51.4, 1.0], [33.3, 4.1], [22.5, 0.8], [27.1, 0.9], [22.3, 2.6], [11.9, -0.3], [42.5, -0.3], [9.1, 1.1], [29.9, -3.3], [39.2, 0.4], [26.7, 3.8], [18.2, 2.5], [24.4, -0.1], [45.8, -1.7], [15.5, 2.7], [45.1, 0.4], [50.9, 1.1], [15.6, 6.2], [34.7, -1.6], [8.5, 1.7], [25.1, 0.9], [34.9, 2.3], [14.2, -0.0], [32.7, 1.0], [32.5, 1.1], [38.6, 2.5], [39.0, 1.3], [41.6, -2.9], [15.4, 3.3], [39.5, 1.0], [29.8, -3.9], [12.4, 2.9], [15.6, 1.2], [35.7, 3.6], [17.8, 2.2], [8.6, 1.4], [32.6, 2.5]] }],
      lines: [{ name: 'Mean difference (0.9)', points: [[5, 0.9], [55, 0.9]] }, { name: '95% limits of agreement (-3.2 to 5.1)', points: [[5, 5.1], [55, 5.1]], dashed: true }, { name: ' ', points: [[5, -3.2], [55, -3.2]], dashed: true }],
      xLabel: 'Mean of the two scores (0–60)', yLabel: 'Difference (points)', xMin: 5, xMax: 55, yMin: -8, yMax: 8 },
    { type: 'table', title: 'Reliability (validation sample)', head: ['Subscale', 'Cronbach\'s α', 'Test–retest ICC (95% CI)'],
      rows: [['Physical', '0.87', '0.88 (0.82–0.92)'], ['Mental', '0.83', '0.84 (0.76–0.89)'], ['Motivational', '0.81', '0.82 (0.73–0.88)'], ['Total', '0.89', '0.86 (0.79–0.91)']] }
  ],
  results: 'Confirmatory factor analysis supported three factors (CFI 0.96, RMSEA 0.05). There was no trend in the differences across the score range.',
  conclusion: 'The 12-item short form measures the same constructs as the full inventory with acceptable reliability. It is fit for research and screening; individual clinical decisions near cut-off scores should use the full scale.',
  flaw: 'Sound paper',
  explain: 'This is a sound validation study. Items were chosen in one sample and tested in another, avoiding overfitting. The correlation heatmap shows the expected block structure (items correlate more within their own subscale). Crucially, the authors used a Bland–Altman plot rather than just a correlation: a high correlation can hide poor agreement, and here they honestly report that individual scores can differ by several points (limits of agreement -3.2 to 5.1), and limit their recommendation accordingly.'
}
);
