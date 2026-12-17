/* Medicine desk: HARD papers. Fictional. */
PAPERS.push(
{
  id: 'med-h1', cat: 'medicine', verdict: 'reject', level: 'hard',
  title: 'Oravimab extends survival in advanced pancreatic cancer: results of the randomized phase 3 ORVA-3 trial',
  authors: 'H. Lindqvist, A. Okonkwo, R. Matsuda, P. Varga, on behalf of the ORVA-3 investigators',
  keywords: 'oncology; immunotherapy; survival analysis; randomized trial',
  abstract: 'Advanced pancreatic cancer has a median survival under one year, and new options are urgently needed. In ORVA-3, 520 patients were randomized 1:1 to the antibody oravimab plus standard chemotherapy or chemotherapy alone. Kaplan–Meier estimates of overall survival favoured oravimab throughout follow-up, with 12-month survival of 52% versus 34% (hazard ratio 0.64, 95% CI 0.51–0.80, log-rank p < 0.001). The safety profile was manageable. These results establish oravimab plus chemotherapy as a new standard of care and support its rapid approval.',
  methods: 'Open-label randomized trial. Primary outcome: overall survival (OS). Patients were censored at the date they stopped attending scheduled study visits. Patients who "withdrew consent" were censored at withdrawal; investigators recorded the reason for withdrawal. Cox proportional-hazards model stratified by performance status.',
  figures: [
    { type: 'km', title: 'Overall survival (Kaplan–Meier)', xLabel: 'Months since randomization', yLabel: 'Alive (%)', tMax: 18, xTicks: [0, 3, 6, 9, 12, 15, 18],
      series: [
        { name: 'Chemotherapy alone', t: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 18], s: [0.96, 0.91, 0.85, 0.79, 0.73, 0.67, 0.61, 0.55, 0.50, 0.45, 0.40, 0.34, 0.27, 0.21, 0.16], censor: [5.5, 13, 15.5, 17] },
        { name: 'Oravimab + chemotherapy', t: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 18], s: [0.97, 0.94, 0.90, 0.86, 0.82, 0.78, 0.73, 0.69, 0.64, 0.60, 0.56, 0.52, 0.45, 0.39, 0.34], censor: [1.5, 2.2, 2.8, 3.4, 3.9, 4.6, 5.1, 5.7, 6.4, 7.2, 8.8, 13.5, 16.5] }
      ],
      atRisk: { at: [0, 3, 6, 9, 12, 15, 18], counts: [[260, 219, 172, 128, 86, 61, 40], [260, 196, 146, 113, 89, 70, 52]] },
      caption: 'Tick marks indicate censored patients.' },
    { type: 'table', title: 'Patients censored before month 9 (supplementary Table S4)', head: ['', 'Chemotherapy alone (n=260)', 'Oravimab + chemo (n=260)'],
      rows: [
        ['Censored before month 9, total', '11 (4%)', '58 (22%)'],
        ['  Withdrew consent: clinical deterioration, moved to hospice care', '2', '41'],
        ['  Withdrew consent: treatment side effects', '1', '9'],
        ['  Lost to follow-up / other', '8', '8'],
        ['Vital status known at 12 months (from national death registry, not analysed)', '97%', '96%']
      ] },
    { type: 'bar', title: 'Grade ≥3 adverse events', labels: ['Neutropenia', 'Diarrhoea', 'Colitis', 'Fatigue'], stacked: false,
      series: [{ name: 'Chemotherapy alone', values: [31, 9, 1, 12] }, { name: 'Oravimab + chemo', values: [34, 18, 11, 21] }], yMin: 0, yMax: 40, yLabel: 'Patients (%)' }
  ],
  results: 'The survival curves separated early and remained apart. Grade ≥3 colitis and diarrhoea were more frequent with oravimab. Exploratory analyses favoured oravimab across most subgroups.',
  conclusion: 'Oravimab plus chemotherapy substantially prolongs survival in advanced pancreatic cancer and should become a new standard of care.',
  flaw: 'Informative censoring makes the drug arm look better',
  explain: 'Kaplan–Meier analysis assumes that censored patients have the same outlook as those who stay in follow-up. Here, 41 oravimab patients who were deteriorating and went to hospice were censored instead of being followed to their (likely imminent) deaths, versus only 2 in the control arm. Removing the sickest patients from one arm just before they die lifts that curve artificially; you can see the dense censoring ticks in months 1–9 and the steep drop in "at risk" numbers. The fix is simple and the authors had the data: the national death registry knew the vital status of 96–97% of patients, but it was not analysed. Add the extra toxicity, an open-label design, and a sweeping "new standard of care" claim, and this cannot be accepted as is.'
},
{
  id: 'med-h2', cat: 'medicine', verdict: 'publish', level: 'hard',
  title: 'Persistence and phenotype of anti-CD19 CAR T cells six months after infusion in relapsed B-cell lymphoma: a prospective cohort study',
  authors: 'E. Moreau, J. Adeyemi, S. Kovač, T. Nakashima, L. Brandt',
  keywords: 'CAR T cells; flow cytometry; lymphoma; immune monitoring',
  abstract: 'Long-term persistence of chimeric antigen receptor (CAR) T cells may relate to durable remission, but data are limited. In 48 patients with relapsed B-cell lymphoma, we measured circulating CAR T cells by flow cytometry at baseline, day 28 and month 6. CAR T cells were detectable in 40 of 48 patients (83%) at month 6, and their frequency at day 28 was moderately associated with remission at month 6 (odds ratio per 10-fold increase 2.9, 95% CI 1.3–6.8). These findings are associative and do not establish that persistence causes remission; they support testing persistence as a biomarker in a larger, independent cohort.',
  methods: 'Peripheral blood stained with anti-CD3 and a CAR-detection reagent. Gates were set on a fluorescence-minus-one (FMO) control for every sample and fixed before outcomes were known; two analysts blinded to clinical outcome gated independently (agreement ICC 0.96). Prespecified primary analysis: logistic regression of month-6 remission on log10 day-28 CAR T frequency, adjusted for tumour burden.',
  figures: [
    { type: 'flow', title: 'Representative patient, day 28: CAR detection gated on live lymphocytes', seed: 41,
      xLabel: 'CD3 (APC)', yLabel: 'CAR (PE)', quadrant: { x: 2.6, y: 2.3, names: ['CAR⁺ CD3⁻', 'CAR⁺ T cells', 'CAR⁻ T cells', 'CD3⁻'] },
      populations: [{ n: 1500, x: 3.4, y: 1.3, sx: 0.22, sy: 0.35 }, { n: 520, x: 3.5, y: 3.1, sx: 0.22, sy: 0.3, rho: 0.3 }, { n: 900, x: 1.3, y: 1.2, sx: 0.4, sy: 0.4 }, { n: 25, x: 1.5, y: 2.9, sx: 0.3, sy: 0.3 }] },
    { type: 'flow', title: 'Same sample, FMO control (no CAR reagent): gate placement', seed: 42,
      xLabel: 'CD3 (APC)', yLabel: 'CAR (PE)', quadrant: { x: 2.6, y: 2.3, names: ['CAR⁺ CD3⁻', 'CAR⁺ T cells', 'CAR⁻ T cells', 'CD3⁻'] },
      populations: [{ n: 2020, x: 3.4, y: 1.3, sx: 0.22, sy: 0.35 }, { n: 925, x: 1.3, y: 1.2, sx: 0.4, sy: 0.4 }] },
    { type: 'box', title: 'Day-28 CAR T frequency by month-6 response', yLabel: 'log₁₀ CAR T cells per µL blood',
      groups: [{ name: 'Not in remission (n=19)', gen: { n: 19, mean: 0.9, sd: 0.55, seed: 5 } }, { name: 'In remission (n=29)', gen: { n: 29, mean: 1.45, sd: 0.55, seed: 6 } }], yMin: -0.5, yMax: 3 }
  ],
  results: 'Gating on the FMO control left fewer than 0.5% false-positive events. CAR T frequency at day 28 was higher on average in patients in remission at month 6, but the two groups overlapped substantially; several non-responders had high CAR T counts. Eight patients had undetectable CAR T cells at month 6; three of them remained in remission.',
  conclusion: 'CAR T cells persist in most patients for at least six months, and higher early expansion is moderately associated with remission. Because of overlap between groups and the observational design, CAR T frequency is not ready to guide individual treatment decisions.',
  flaw: 'Sound paper',
  explain: 'This looks complicated, but it is careful work. Gates were set on a proper FMO control (the second plot shows almost nothing in the CAR⁺ quadrant without the reagent), fixed before outcomes were known, and checked by two blinded analysts. The box plot shows all the individual points, including the overlap, rather than hiding it behind a bar. The analysis was prespecified, and the conclusion is vague-sounding but correct: "moderately associated", "not ready to guide individual decisions". Appropriately cautious language is not a flaw. Publish.'
},
{
  id: 'med-h3', cat: 'medicine', verdict: 'reject', level: 'hard',
  title: 'Low-dose Tregavin expands regulatory T cells threefold in patients with lupus',
  authors: 'C. Bauer, M. Iwu, F. Delacroix',
  keywords: 'autoimmunity; regulatory T cells; flow cytometry; lupus',
  abstract: 'Regulatory T cells (Tregs, CD4⁺CD25⁺) restrain autoimmunity and are reduced in systemic lupus erythematosus. Twelve patients received low-dose Tregavin for four weeks. Flow cytometry showed that the Treg fraction of CD4⁺ T cells rose roughly threefold after treatment, and patients reported improved wellbeing. Tregavin is a promising disease-modifying therapy that restores immune tolerance.',
  methods: 'Blood drawn before and after treatment, stained and acquired on the same cytometer. Data were gated by the first author. Gates were "adjusted for each acquisition to account for day-to-day staining variation". No FMO or isotype controls are reported. Representative plots shown below; the summary uses the same gating strategy.',
  figures: [
    { type: 'flow', title: 'Patient 4, before Tregavin (gated on CD4⁺ T cells)', seed: 77,
      xLabel: 'CD25 (PE)', yLabel: 'FOXP3 (AF488)', quadrant: { x: 3.0, y: 2.5, names: ['FOXP3⁺ CD25⁻', 'Tregs', 'CD25⁺ FOXP3⁻', 'Double negative'] },
      populations: [{ n: 2300, x: 2.0, y: 1.5, sx: 0.35, sy: 0.35 }, { n: 520, x: 2.75, y: 2.75, sx: 0.28, sy: 0.25, rho: 0.4 }],
      caption: 'Quadrant gate: CD25 > 10³·⁰, FOXP3 > 10²·⁵.' },
    { type: 'flow', title: 'Patient 4, after Tregavin (gated on CD4⁺ T cells)', seed: 78,
      xLabel: 'CD25 (PE)', yLabel: 'FOXP3 (AF488)', quadrant: { x: 2.4, y: 2.2, names: ['FOXP3⁺ CD25⁻', 'Tregs', 'CD25⁺ FOXP3⁻', 'Double negative'] },
      populations: [{ n: 2300, x: 2.0, y: 1.5, sx: 0.35, sy: 0.35 }, { n: 540, x: 2.78, y: 2.75, sx: 0.28, sy: 0.25, rho: 0.4 }],
      caption: 'Quadrant gate: CD25 > 10²·⁴, FOXP3 > 10²·².' },
    { type: 'box', title: 'Treg fraction of CD4⁺ T cells, all 12 patients', yLabel: 'Tregs (% of CD4⁺)', style: 'strip',
      groups: [{ name: 'Before', points: [5.2, 6.8, 4.9, 6.1, 7.3, 5.5, 6.0, 4.4, 5.9, 6.6, 5.1, 6.3] }, { name: 'After', points: [16.1, 18.4, 15.0, 19.2, 20.5, 17.0, 16.8, 13.9, 18.1, 19.6, 15.7, 17.9] }], yMin: 0, yMax: 25 }
  ],
  results: 'All 12 patients showed higher Treg percentages after treatment (paired t-test p < 0.0001). Disease activity scores were not formally measured.',
  conclusion: 'Tregavin restores regulatory T cells and immune tolerance in lupus.',
  flaw: 'Gates moved between "before" and "after"',
  explain: 'Read the captions: the "before" gate requires CD25 above 10³·⁰, the "after" gate only above 10²·⁴, four times lower, and the FOXP3 threshold also drops. Look at the dot plots: the cell clouds are essentially identical, but the lowered lines sweep many more cells into the "Treg" quadrant. Moving gates between conditions can manufacture almost any change. Proper practice is to fix gates on FMO controls and apply the same gate to all samples, ideally analysed blind. Twelve patients, no control group, no disease-activity outcome and the words "restores immune tolerance" make it worse.'
},
{
  id: 'med-h4', cat: 'medicine', verdict: 'reject', level: 'hard',
  title: 'A serum protein panel detects early pancreatic cancer with an AUC of 0.97',
  authors: 'R. Patel, K. Hoshino, D. Marchetti, L. Ferraro',
  keywords: 'biomarkers; early detection; diagnostic accuracy; proteomics',
  abstract: 'Pancreatic cancer is usually diagnosed late. We developed PANC-5, a five-protein blood test, and validated it in an independent set of 200 cases and 200 controls. PANC-5 distinguished cancer from controls with an area under the ROC curve of 0.97 (95% CI 0.95–0.99), sensitivity 92% and specificity 94%. PANC-5 has the potential to enable population screening for early pancreatic cancer and could transform outcomes for this deadly disease.',
  methods: 'Validation cases: patients with confirmed pancreatic cancer at the time of surgery or chemotherapy start. Controls: blood donors. Model weights fixed on a separate discovery set. Characteristics of the validation set are shown in the table.',
  figures: [
    { type: 'scatter', title: 'ROC curve, validation set', groups: [],
      lines: [{ name: 'PANC-5 (AUC 0.97)', points: [[0, 0], [0.01, 0.45], [0.02, 0.62], [0.04, 0.78], [0.06, 0.92], [0.1, 0.95], [0.2, 0.98], [0.4, 0.995], [1, 1]], color: 'var(--s1)' },
        { name: 'Chance', points: [[0, 0], [1, 1]], dashed: true }],
      xLabel: '1 − specificity (false-positive rate)', yLabel: 'Sensitivity', xMin: 0, xMax: 1, yMin: 0, yMax: 1 },
    { type: 'table', title: 'Validation set characteristics', head: ['', 'Cases (n=200)', 'Controls (n=200)'],
      rows: [['Median age', '68', '29'], ['Stage I–II', '23 (12%)', '—'], ['Stage III–IV', '177 (88%)', '—'], ['Jaundice or weight loss at sampling', '71%', '0%'], ['Pancreatitis, diabetes or other GI illness', 'not recorded', 'excluded']] },
    { type: 'box', title: 'PANC-5 score by group (exploratory: stage I–II cases only vs controls)', yLabel: 'PANC-5 score',
      groups: [{ name: 'Blood-donor controls', gen: { n: 60, mean: 0.18, sd: 0.08, seed: 21, min: 0 } }, { name: 'Stage I–II cancer (n=23)', gen: { n: 23, mean: 0.36, sd: 0.2, seed: 22, min: 0 } }, { name: 'Stage III–IV cancer', gen: { n: 60, mean: 0.78, sd: 0.12, seed: 23 } }], yMin: 0, yMax: 1.1, refLine: 0.45 }
  ],
  results: 'Performance was consistent across sexes. In an exploratory analysis of stage I–II cancers, sensitivity at the chosen threshold (dashed line) was lower.',
  conclusion: 'PANC-5 detects early pancreatic cancer with high accuracy and could enable population screening.',
  flaw: 'Spectrum bias: sick, late-stage cases vs young healthy donors',
  explain: 'The test was validated on the easiest possible contrast: mostly advanced cancers (88% stage III–IV, many already jaundiced) against blood donors aged 29. Almost any marker of illness or age would separate these groups. The real screening question is early, symptom-free cancer versus older people with similar conditions such as pancreatitis and diabetes, who were excluded. The authors\' own box plot shows most stage I–II cancers fall below the threshold. The AUC of 0.97 is real for this set, but the conclusion about "early" detection and "population screening" goes far beyond it.'
},
{
  id: 'med-h5', cat: 'medicine', verdict: 'publish', level: 'hard',
  title: 'Adjuvant Delvoxitinib after resection of high-risk melanoma: three-year results of a double-blind randomized trial',
  authors: 'T. Okafor, I. Svensson, M. Rahimi, J. Coutinho, A. Lindgren',
  keywords: 'melanoma; adjuvant therapy; relapse-free survival; randomized trial',
  abstract: 'After surgery for high-risk melanoma, many patients relapse. We randomized 900 patients to one year of Delvoxitinib or placebo. At a median follow-up of 36 months, relapse-free survival (RFS) was longer with Delvoxitinib (hazard ratio 0.78, 95% CI 0.64–0.95; 3-year RFS 58% vs 53%). Overall survival data are immature (deaths 11% vs 12%). Treatment-related grade ≥3 adverse events occurred in 19% vs 6%. Delvoxitinib modestly reduces relapse; whether it prolongs life, and for which patients the benefit outweighs toxicity, remains to be established.',
  methods: 'Double-blind, placebo-controlled. Primary endpoint: RFS by blinded independent central review. Censoring only at last tumour assessment; reasons for treatment discontinuation balanced and shown. Planned final OS analysis at 5 years.',
  figures: [
    { type: 'km', title: 'Relapse-free survival', xLabel: 'Months since randomization', yLabel: 'Relapse-free (%)', tMax: 42, xTicks: [0, 6, 12, 18, 24, 30, 36, 42], yMin: 0,
      series: [
        { name: 'Placebo', t: [3, 6, 9, 12, 15, 18, 24, 30, 36, 42], s: [0.93, 0.86, 0.80, 0.74, 0.69, 0.65, 0.60, 0.56, 0.53, 0.51], censor: [20, 27, 33, 38, 41] },
        { name: 'Delvoxitinib', t: [3, 6, 9, 12, 15, 18, 24, 30, 36, 42], s: [0.95, 0.90, 0.85, 0.80, 0.75, 0.71, 0.65, 0.61, 0.58, 0.56], censor: [21, 26, 31, 37, 40] }
      ],
      atRisk: { at: [0, 6, 12, 18, 24, 30, 36, 42], counts: [[450, 384, 330, 288, 262, 236, 190, 96], [450, 401, 356, 315, 287, 260, 209, 108]] } },
    { type: 'table', title: 'Key outcomes', head: ['', 'Placebo (n=450)', 'Delvoxitinib (n=450)'],
      rows: [['Relapse or death', '206', '172'], ['3-year RFS', '53%', '58%'], ['Deaths (immature)', '54 (12%)', '50 (11%)'], ['Grade ≥3 treatment-related AEs', '27 (6%)', '86 (19%)'], ['Stopped early due to AEs', '14 (3%)', '63 (14%)']] }
  ],
  results: 'Curves separated in the first year and the gap stayed roughly constant. Censoring patterns were similar in both arms, as shown by the at-risk numbers.',
  conclusion: 'Delvoxitinib modestly improves relapse-free survival at the cost of more toxicity. Patients and clinicians should weigh a 5-point absolute RFS gain against a 13-point increase in serious side effects; overall survival remains to be determined.',
  flaw: 'Sound paper',
  explain: 'A hazard ratio of 0.78 sounds impressive, but the authors translate it into the absolute numbers (58% vs 53%) and set them against the harms (19% vs 6%). The design is double-blind with independent review, censoring is balanced (compare the at-risk rows with paper med-h1), and they openly say overall survival is unknown. The modest, careful wording is appropriate. Publish.'
}
);
