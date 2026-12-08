export type PracticalSubject = 'Physics' | 'Chemistry' | 'Biology' | 'ICT' | 'Higher Math';

export interface PracticalVivaItem {
  q: string;
  qBn: string;
  a: string;
  aBn: string;
}

export interface PracticalExperiment {
  id: string;
  subject: PracticalSubject;
  subjectBn: string;
  paper: string;
  paperBn: string;
  code: string;
  title: string;
  titleBn: string;
  apparatus: string[];
  apparatusBn: string[];
  theory: string;
  theoryBn: string;
  formula: string;
  procedureSteps: string[];
  procedureStepsBn: string[];
  observationSummary: string;
  observationSummaryBn: string;
  precautions: string[];
  precautionsBn: string[];
  vivaQuestions: PracticalVivaItem[];
}

export const HSC_PRACTICAL_PDFS: PracticalExperiment[] = [
  {
    id: 'phy-spherometer-radius',
    subject: 'Physics',
    subjectBn: 'পদার্থবিজ্ঞান',
    paper: 'Physics 1st Paper · Experiment 01',
    paperBn: 'পদার্থবিজ্ঞান ১ম পত্র · পরীক্ষণ ০১',
    code: 'PHY-101',
    title: 'Determination of Radius of Curvature of a Convex Lens using Spherometer',
    titleBn: 'স্ফেরোমিটারের সাহায্যে উত্তল লেন্সের বক্রতার ব্যাসার্ধ নির্ণয়',
    apparatus: [
      'Spherometer (Least Count 0.01 mm)',
      'Optically flat glass plate',
      'Convex lens / Watch glass',
      'Millimeter graph paper & scale',
    ],
    apparatusBn: [
      'স্ফেরোমিটার (লঘিষ্ঠ গণন ০.০১ মিমি)',
      'সমতল কাচ পাত',
      'উত্তল লেন্স / ওয়াচ গ্লাস',
      'মিলিমিটার গ্রাফ পেপার ও স্কেল',
    ],
    theory:
      'A spherometer measures the vertical sagitta h of a spherical surface over an equilateral base of side d formed by its three outer legs. Using the intersecting chords theorem, radius R is derived from d and h.',
    theoryBn:
      'স্ফেরোমিটারের তিনটি বহিস্থ পা দ্বারা গঠিত সমবাহু ত্রিভুজের বাহু d এবং কেন্দ্রীয় স্ক্রুর উল্লম্ব উচ্চতা h মেপে উত্তল তলের বক্রতার ব্যাসার্ধ R নির্ণয় করা হয়।',
    formula: 'R = (d^2 / 6h) + (h / 2)',
    procedureSteps: [
      'Determine the pitch of the spherometer by rotating the circular scale 5 full turns and dividing linear distance by 5.',
      'Calculate Least Count (LC = Pitch / 100) and inspect for zero error on the flat glass plate.',
      'Place the spherometer on the convex lens so all 3 legs touch firmly, then lower the central screw until its tip just meets its reflection.',
      'Record linear scale reading (LSR) and circular scale division (CSD) across at least 3 trials, then subtract flat-plate reading to find h.',
      'Press the three legs gently onto paper to measure equilateral triangle side lengths d1, d2, d3 and compute mean d.',
    ],
    procedureStepsBn: [
      'বৃত্তাকার স্কেলকে ৫ বার পূর্ণ ঘুরিয়ে রৈখিক স্কেলের সরণ থেকে পিচ এবং পিচকে ১০০ দিয়ে ভাগ করে লঘিষ্ঠ গণন (LC) নির্ণয় করুন।',
      'সমতল কাচ পাতে স্ফেরোমিটার বসিয়ে শূন্য ত্রুটি ও সমতল পাঠ রেকর্ড করুন।',
      'উত্তল লেন্সের ওপর স্ফেরোমিটারের তিনটি পা স্থাপন করে মধ্যবর্তী স্ক্রু নামান যতক্ষণ না অগ্রভাগ তার প্রতিবিম্ব স্পর্শ করে।',
      'কমপক্ষে ৩ বার রৈখিক ও বৃত্তাকার স্কেলের পাঠ নিয়ে সমতল পাঠের সাথে বিয়োগ করে উচ্চতা h বের করুন।',
      'কাগজে তিনটি পায়ের ছাপ দিয়ে বাহুর দৈর্ঘ্য d1, d2, d3 মেপে গড় d এবং R হিসাব করুন।',
    ],
    observationSummary:
      'Example trial: Pitch = 0.5 mm, LC = 0.005 mm (or 1 mm / 100 = 0.01 mm), Mean d = 3.82 cm, Mean h = 0.145 cm -> R approx 16.84 cm.',
    observationSummaryBn:
      'নমুনা পাঠ: পিচ = ১ মিমি, LC = ০.০১ মিমি, গড় d = ৩.৮২ সেমি, গড় h = ০.১৪৫ সেমি -> R প্রায় ১৬.৮৪ সেমি।',
    precautions: [
      'Rotate the central screw in one direction only to avoid backlash error.',
      'Do not apply excessive torque once the central tip touches its glass reflection.',
      'Ensure the base glass plate is dust-free and horizontal.',
    ],
    precautionsBn: [
      'পিছট ত্রুটি (Backlash error) এড়াতে স্ক্রু একই দিকে ঘোরান।',
      'কাচের প্রতিবিম্ব স্পর্শ করার পর স্ক্রুতে অতিরিক্ত চাপ দেবেন না।',
      'সমতল কাচ পাত পরিষ্কার ও অনুভূমিক রাখুন।',
    ],
    vivaQuestions: [
      {
        q: 'What is Least Count of a standard 100-division spherometer with 1 mm pitch?',
        qBn: '১ মিমি পিচ ও ১০০ ভাগবিশিষ্ট স্ফেরোমিটারের লঘিষ্ঠ গণন কত?',
        a: 'LC = Pitch / Total circular divisions = 1 mm / 100 = 0.01 mm = 0.001 cm.',
        aBn: 'LC = পিচ / বৃত্তাকার ভাগসংখ্যা = ১ মিমি / ১০০ = ০.০১ মিমি = ০.০০১ সেমি।',
      },
      {
        q: 'Why is this error-prone if the screw turns backwards?',
        qBn: 'স্ক্রু উল্টোদিকে ঘোরালে কী ত্রুটি দেখা দেয়?',
        a: 'Backlash error occurs due to worn threading play when reversing rotation direction.',
        aBn: 'প্যাঁচ ঢিলা থাকার কারণে পিছট ত্রুটি (Backlash error) সৃষ্টি হয়।',
      },
    ],
  },
  {
    id: 'phy-meter-bridge',
    subject: 'Physics',
    subjectBn: 'পদার্থবিজ্ঞান',
    paper: 'Physics 2nd Paper · Experiment 02',
    paperBn: 'পদার্থবিজ্ঞান ২য় পত্র · পরীক্ষণ ০২',
    code: 'PHY-202',
    title: 'Determination of Specific Resistance of a Wire using Meter Bridge',
    titleBn: 'মিটার ব্রিজের সাহায্যে তারের আপেক্ষিক রোধ নির্ণয়',
    apparatus: [
      'Meter Bridge (100 cm constantan wire)',
      'Resistance box (1 to 100 Ohm)',
      'Center-zero Galvanometer & Jockey',
      '2V DC Power Supply / Dry Cell, Screw Gauge, Unknown Resistance Wire',
    ],
    apparatusBn: [
      'মিটার ব্রিজ (১০০ সেমি কনস্ট্যানটান তার)',
      'রোধ বাক্স (১–১০০ ওহম)',
      'গ্যালভানোমিটার ও জকি',
      '২ ভোল্ট ডিসি কোষ, স্ক্রু গজ, অজানা রোধের তার',
    ],
    theory:
      'The Meter Bridge works on the balanced Wheatstone Bridge principle. At the null deflection point l cm from the left end, ratio of unknown resistance X to known resistance R equals ratio of wire lengths l to (100 - l).',
    theoryBn:
      'মিটার ব্রিজ সুষম হুইটস্টোন ব্রিজের নীতিতে কাজ করে। বাম প্রান্ত থেকে l সেমি দূরে শূন্য বিক্ষেপ পাওয়া গেলে অজানা রোধ X নির্ণয় করে স্ক্রু গজ দিয়ে তারের ব্যাসার্ধ r মেপে আপেক্ষিক রোধ rho বের করা যায়।',
    formula: 'X = R * l / (100 - l),   rho = (X * pi * r^2) / L',
    procedureSteps: [
      'Connect unknown wire X in the left gap and known resistance box R in the right gap; tighten all brass binding screws.',
      'Insert battery key and tap the jockey lightly near 0 cm and 100 cm to confirm opposite galvanometer deflections.',
      'Adjust R so the null point l falls between 35 cm and 65 cm to minimize end errors.',
      'Swap X and R positions to eliminate end-resistance errors and compute mean X.',
      'Measure wire length L with a meter scale and wire diameter d in 5 perpendicular places using a screw gauge to calculate r = d/2 and rho.',
    ],
    procedureStepsBn: [
      'বাম ফাঁকে অজানা তার X ও ডান ফাঁকে রোধ বাক্স R যুক্ত করে সব স্ক্রু শক্ত করে আঁটুন।',
      'তারের দুই প্রান্তে জকি স্পর্শ করে গ্যালভানোমিটারে বিপরীতমুখী বিক্ষেপ নিশ্চিত করুন।',
      'প্রান্তীয় ত্রুটি কমাতে R এমনভাবে নিন যেন নিস্পন্দ বিন্দু l ৩৫–৬৫ সেমির মধ্যে থাকে।',
      'X ও R-এর স্থান অদলবদল করে পাঠ নিন এবং গড় X নির্ণয় করুন।',
      'মিটার স্কেলে তারের দৈর্ঘ্য L এবং স্ক্রু গজ দিয়ে ব্যাসার্ধ r মেপে আপেক্ষিক রোধ rho নির্ণয় করুন।',
    ],
    observationSummary:
      'Sample: R = 4 Ohm, Mean null length l = 52.4 cm -> X = 4.40 Ohm; L = 100 cm, r = 0.025 cm -> rho approx 8.6e-7 Ohm·m.',
    observationSummaryBn:
      'নমুনা: R = ৪ ওহম, গড় l = ৫২.৪ সেমি -> X = ৪.৪০ ওহম; দৈর্ঘ্য L = ১০০ সেমি ও r = ০.০২৫ সেমি হলে rho প্রায় ৮.৬×১০^-৭ ওহম·মিটার।',
    precautions: [
      'Do not slide or scrape the jockey sharply across the bridge wire as it alters cross-section uniformity.',
      'Keep current switched on only while taking readings to avoid Joule heating change in resistance.',
    ],
    precautionsBn: [
      'ব্রিজ তারের ওপর জকি ঘষবেন না; এতে তারের প্রস্থচ্ছেদ অসম হয়ে যেতে পারে।',
      'তাপমাত্রা বৃদ্ধি এড়াতে কেবল পাঠ নেওয়ার সময় তড়িৎ প্রবাহ চালু রাখুন।',
    ],
    vivaQuestions: [
      {
        q: 'Why should the null point ideally lie near the middle (40-60 cm)?',
        qBn: 'নিস্পন্দ বিন্দু কেন ৪০–৬০ সেমির মধ্যে রাখা উত্তম?',
        a: 'Percentage error in l/(100-l) is minimum near 50 cm and end-contact resistances cancel best.',
        aBn: 'মাঝামাঝি স্থানে শতকরা ত্রুটি এবং প্রান্তীয় রোধজনিত ত্রুটি সর্বনিম্ন থাকে।',
      },
    ],
  },
  {
    id: 'chem-oxalic-kmno4',
    subject: 'Chemistry',
    subjectBn: 'রসায়ন',
    paper: 'Chemistry 2nd Paper · Experiment 01',
    paperBn: 'রসায়ন ২য় পত্র · পরীক্ষণ ০১',
    code: 'CHEM-201',
    title: 'Standardization of KMnO4 Solution using Standard Oxalic Acid (Redox Titration)',
    titleBn: 'প্রমাণ অক্সালিক এসিড দ্রবণ দ্বারা KMnO4 দ্রবণের ঘনমাত্রা নির্ণয়',
    apparatus: [
      '50 mL Burette & Burette Stand',
      '10 mL or 25 mL Volumetric Pipette',
      'Conical Flask, Measuring Cylinder, Thermometer & Tripod Burner',
      '0.05 M Standard Oxalic Acid, Unknown KMnO4, Dilute H2SO4 (2 M)',
    ],
    apparatusBn: [
      '৫০ মি.লি. ব্যুরেট ও স্ট্যান্ড',
      '১০ বা ২৫ মি.লি. পিপেট',
      'কনিক্যাল ফ্লাস্ক, বুনসেন বার্নার ও থার্মোমিটার',
      '০.০৫ M প্রমাণ অক্সালিক এসিড, অজানা KMnO4 ও লঘু H2SO4',
    ],
    theory:
      'In acidic medium (dilute H2SO4) at 60-70 deg C, purple permanganate ions (MnO4-) oxidize oxalate ions (C2O4^2-) to CO2 and reduce to colorless Mn2+. KMnO4 acts as a self-indicator at the faint persistent pink endpoint.',
    theoryBn:
      'লঘু H2SO4-এর উপস্থিতিতে ৬০–৭০°C তাপমাত্রায় বেগুনি রঙের KMnO4 অক্সালেট আয়নকে CO2-তে জারিত করে নিজে বর্ণহীন Mn2+-এ পরিণত হয়। এখানে KMnO4 নিজেই স্ব-নির্দেশক হিসেবে কাজ করে।',
    formula: '2 MnO4- + 5 C2O4^2- + 16 H+ -> 2 Mn2+ + 10 CO2 + 8 H2O  =>  2 * V1 * S1 = 5 * V2 * S2 (or V_KMnO4 * S_KMnO4 / 2 = V_acid * S_acid / 5)',
    procedureSteps: [
      'Rinse the burette with unknown KMnO4 and fill to zero; note upper meniscus because KMnO4 is dark purple.',
      'Pipette 10 mL of standard oxalic acid (e.g., 0.05 M) into a clean conical flask and add 10 mL dilute H2SO4.',
      'Heat the conical flask mixture gently to 60-70 deg C (just comfortable to touch below boiling).',
      'Titrate hot against KMnO4 drop-by-drop until a permanent pale pink tint remains for 30 seconds.',
      'Repeat 3 times to achieve concordant burette readings within +-0.1 mL.',
    ],
    procedureStepsBn: [
      'ব্যুরেটে অজানা KMnO4 নিয়ে গাঢ় রঙের কারণে ওপরের মেনিস্কাস থেকে পাঠ নিন।',
      'কনিক্যাল ফ্লাস্কে পিপেট দিয়ে ১০ মি.লি. প্রমাণ অক্সালিক এসিড ও ১০ মি.লি. লঘু H2SO4 মেশান।',
      'মিশ্রণটিকে ৬০–৭০°C তাপমাত্রায় উত্তপ্ত করুন (ফোটাবেন না)।',
      'উত্তপ্ত অবস্থায় ফোঁটায় ফোঁটায় KMnO4 যোগ করুন যতক্ষণ না ৩০ সেকেন্ড স্থায়ী হালকা গোলাপি রঙ আসে।',
      'পরপর তিনটি অভিন্ন পাঠ (Concordant reading) নিয়ে KMnO4-এর মোলারিটি নির্ণয় করুন।',
    ],
    observationSummary:
      '2 mol KMnO4 reacts with 5 mol H2C2O4 -> (V_KMnO4 * M_KMnO4) / 2 = (V_acid * M_acid) / 5.',
    observationSummaryBn:
      '২ মোল KMnO4-এর সাথে ৫ মোল অক্সালিক এসিড বিক্রিয়া করে -> (V_KMnO4 * M_KMnO4)/2 = (V_acid * M_acid)/5।',
    precautions: [
      'Never use HCl or HNO3 instead of H2SO4 (HCl oxidizes to Cl2; HNO3 is itself an oxidizing agent).',
      'Do not overheat above 80 deg C or oxalic acid decomposes prematurely.',
    ],
    precautionsBn: [
      'H2SO4-এর পরিবর্তে কখনোই HCl বা HNO3 ব্যবহার করবেন না।',
      '৮০°C-এর বেশি উত্তপ্ত করলে অক্সালিক এসিড বিয়োজিত হয়ে যেতে পারে।',
    ],
    vivaQuestions: [
      {
        q: 'Why is the solution heated to 60-70 deg C during KMnO4 vs Oxalic Acid titration?',
        qBn: 'অক্সালিক এসিড টাইট্রেশনে দ্রবণ ৬০–৭০°C-এ গরম করা হয় কেন?',
        a: 'At room temperature the reaction between MnO4- and C2O4^2- is slow; heating provides activation energy until Mn2+ catalyzes it.',
        aBn: 'কক্ষ তাপমাত্রায় বিক্রিয়া ধীর হয়; Mn2+ প্রভাবক তৈরি না হওয়া পর্যন্ত বিক্রিয়া সচল করতে তাপ দেওয়া হয়।',
      },
      {
        q: 'What acts as the indicator in this titration?',
        qBn: 'এই টাইট্রেশনে নির্দেশক হিসেবে কী ব্যবহৃত হয়?',
        a: 'No external indicator is needed; KMnO4 acts as a self-indicator.',
        aBn: 'কোনো বাহ্যিক নির্দেশক লাগে না; KMnO4 নিজেই স্ব-নির্দেশক।',
      },
    ],
  },
  {
    id: 'chem-salt-wet-analysis',
    subject: 'Chemistry',
    subjectBn: 'রসায়ন',
    paper: 'Chemistry 1st Paper · Experiment 02',
    paperBn: 'রসায়ন ১ম পত্র · পরীক্ষণ ০২',
    code: 'CHEM-102',
    title: 'Qualitative Wet Analysis of Basic (Cation) and Acidic (Anion) Radicals',
    titleBn: 'অজানা অজৈব লবণের ক্ষারীয় ও অম্লীয় মূলক শনাক্তকরণ',
    apparatus: [
      'Test tubes, Test-tube holder, Glass rod, Bunsen burner',
      'Nessler Reagent, Potassium Ferrocyanide K4[Fe(CN)6], NH4OH, BaCl2, AgNO3',
    ],
    apparatusBn: [
      'টেস্টটিউব, হোল্ডার, কাচদণ্ড, স্পিরিট ল্যাম্প বা বার্নার',
      'নেসলার বিকারক, পটাশিয়াম ফেরোসায়ানাইড, NH4OH, BaCl2, AgNO3',
    ],
    theory:
      'Specific reagent ions form characteristic colored precipitates or complexes with target cations (Cu2+, Fe2+, Fe3+, Zn2+, Ca2+, NH4+) and anions (Cl-, SO4^2-, CO3^2-).',
    theoryBn:
      'বিশেষ বিকারকের সাথে লবণের জলীয় দ্রবণ বিক্রিয়া করে নির্দিষ্ট রঙের অধঃক্ষেপ বা জটিল যৌগ তৈরি করে, যা দ্বারা ক্যাটায়ন ও অ্যানায়ন শনাক্ত করা হয়।',
    formula: 'Cu2+ + K4[Fe(CN)6] -> Cu2[Fe(CN)6] (Chocolate Brown) | SO4^2- + BaCl2 -> BaSO4 (White)',
    procedureSteps: [
      'Prepare a clear stock solution of the supplied inorganic salt in distilled water.',
      'Test NH4+ by warming with NaOH and adding Nessler reagent (brown precipitate confirms NH4+).',
      'Add K4[Fe(CN)6] to portions of stock solution: chocolate brown -> Cu2+, Prussian blue -> Fe3+, white -> Zn2+.',
      'For anions, add AgNO3 + dilute HNO3: curdy white precipitate soluble in NH4OH indicates Cl-.',
      'Add BaCl2 solution: white precipitate insoluble in conc. HCl confirms SO4^2-.',
    ],
    procedureStepsBn: [
      'পাতিত পানিতে প্রদত্ত লবণের স্বচ্ছ মূল দ্রবণ তৈরি করুন।',
      'NaOH-সহ তাপ দিয়ে নেসলার বিকারক যোগ করলে বাদামি অধঃক্ষেপ NH4+ নিশ্চিত করে।',
      'K4[Fe(CN)6] যোগে লালচে বাদামি অধঃক্ষেপ Cu2+, গাঢ় নীল Fe3+ এবং সাদা অধঃক্ষেপ Zn2+ নির্দেশ করে।',
      'AgNO3 যোগে NH4OH-এ দ্রবণীয় দইয়ের মতো সাদা অধঃক্ষেপ Cl- শনাক্ত করে।',
      'BaCl2 যোগে গাঢ় HCl-এ অদ্রবণীয় সাদা অধঃক্ষেপ SO4^2- নিশ্চিত করে।',
    ],
    observationSummary:
      'Record reagent added, immediate color/precipitate change, solubility test, and confirmatory ionic equation.',
    observationSummaryBn:
      'বিকারকের নাম, অধঃক্ষেপের রঙ, দ্রবণীয়তা ও সমর্থনমূলক আয়নিক সমীকরণ খাতায় উল্লেখ করতে হয়।',
    precautions: [
      'Use clean test tubes rinsed with distilled water to avoid chloride contamination from tap water.',
      'Handle concentrated acids and ammonia away from face inside fume ventilation.',
    ],
    precautionsBn: [
      'ট্যাপের পানির ক্লোরাইড এড়াতে পাতিত পানিতে ধোয়া পরিষ্কার টেস্টটিউব ব্যবহার করুন।',
      'গাঢ় এসিড ও অ্যামোনিয়া সতর্কতার সাথে ব্যবহার করুন।',
    ],
    vivaQuestions: [
      {
        q: 'What is the composition of Nessler reagent?',
        qBn: 'নেসলার বিকারকের রাসায়নিক গঠন কী?',
        a: 'Alkaline solution of potassium tetraiodomercurate(II), K2[HgI4] + KOH.',
        aBn: 'ক্ষারীয় পটাশিয়াম টেট্রাআয়োডোমারকিউরেট (II), K2[HgI4] + KOH।',
      },
    ],
  },
  {
    id: 'bio-monocot-dicot',
    subject: 'Biology',
    subjectBn: 'জীববিজ্ঞান',
    paper: 'Biology 1st Paper · Botany Lab',
    paperBn: 'জীববিজ্ঞান ১ম পত্র · উদ্ভিদবিজ্ঞান ব্যবহারিক',
    code: 'BIO-101',
    title: 'Microscopic Identification of Monocot Root vs Monocot Stem Transverse Section',
    titleBn: 'একবীজপত্রী উদ্ভিদের মূল ও কাণ্ডের প্রস্থচ্ছেদ শনাক্তকরণ',
    apparatus: [
      'Compound Light Microscope (10x / 40x)',
      'Clean glass slides, coverslip, watch glass, brush & safranin stain',
      'Fresh young root (e.g., Colocasia/Maize) and monocot stem (Maize/Grass)',
    ],
    apparatusBn: [
      'যৌগিক অণুবীক্ষণ যন্ত্র (১০x / ৪০x)',
      'স্লাইড, কভারস্লিপ, ওয়াচ গ্লাস, তুলি ও স্যাফ্রানিন রঞ্জক',
      'একবীজপত্রী মূল (কচু/ভুট্টা) ও কাণ্ডের নমুনা',
    ],
    theory:
      'Monocot roots show radial vascular bundles with exarch xylem and >6 xylem strands plus a large pith. Monocot stems show scattered closed collateral vascular bundles (Y-shaped xylem) within uniform ground tissue.',
    theoryBn:
      'একবীজপত্রী মূলে অরীয় ভাস্কুলার বান্ডল (জাইলেম এক্সার্ক ও ৬টির বেশি) এবং কেন্দ্রে বড় মজ্জা থাকে। একবীজপত্রী কাণ্ডে বদ্ধ সমপার্শ্বীয় ভাস্কুলার বান্ডল ভিত্তি কলায় ছড়ানো থাকে।',
    formula: 'Monocot Root: Radial + Exarch (>6 bundles) | Monocot Stem: Scattered Collateral Closed (No Cambium)',
    procedureSteps: [
      'Cut thin transverse sections of the specimen using a sharp razor blade into water.',
      'Transfer the thinnest section using a camel-hair brush into safranin stain for 1-2 minutes.',
      'Wash excess stain, mount with a drop of glycerin, and place the coverslip gently avoiding air bubbles.',
      'Observe epidermis/epiblema, cortex, endodermis (Casparian strips in root), and xylem/phloem arrangement under 10x then 40x.',
      'Draw a labeled anatomical diagram showing diagnostic characters.',
    ],
    procedureStepsBn: [
      'ধারালো ব্লেড দিয়ে নমুনার পাতলা প্রস্থচ্ছেদ কেটে পানিতে রাখুন।',
      'সবচেয়ে পাতলা সেকশনটি স্যাফ্রানিনে ১–২ মিনিট রঞ্জিত করুন।',
      'অতিরিক্ত রঙ ধুয়ে এক ফোঁটা গ্লিসারিনসহ বুদবুদ ছাড়া কভারস্লিপ বসান।',
      'অণুবীক্ষণ যন্ত্রে এপিডার্মিস, কর্টেক্স, পরিচক্র ও ভাস্কুলার বান্ডলের বিন্যাস পর্যবেক্ষণ করুন।',
      'শনাক্তকারী বৈশিষ্ট্যসহ চিহ্নিত চিত্র অঙ্কন করুন।',
    ],
    observationSummary:
      'Root key marker: Unicellular root hairs + radial xylem (>6 arcs). Stem key marker: Cuticle + scattered skull-shaped vascular bundles with water cavity.',
    observationSummaryBn:
      'মূলের বৈশিষ্ট্য: এককোষী মূলরোম ও ৬টির বেশি অরীয় জাইলেম। কাণ্ডের বৈশিষ্ট্য: কিউটিকলযুক্ত ত্বক ও ছড়ানো বদ্ধ ভাস্কুলার বান্ডল।',
    precautions: [
      'Keep blade and specimen wet while sectioning.',
      'Ensure zero trapped air bubbles beneath the coverslip.',
    ],
    precautionsBn: [
      'প্রস্থচ্ছেদ কাটার সময় ব্লেড ও নমুনা ভেজা রাখুন।',
      'কভারস্লিপের নিচে যেন বায়ু বুদবুদ না থাকে।',
    ],
    vivaQuestions: [
      {
        q: 'Why is secondary growth absent in monocot stems?',
        qBn: 'একবীজপত্রী উদ্ভিদের কাণ্ডে গৌণ বৃদ্ধি ঘটে না কেন?',
        a: 'Because vascular bundles are closed (cambium is absent between xylem and phloem).',
        aBn: 'জাইলেম ও ফ্লোয়েমের মাঝে ক্যাম্বিয়াম না থাকায় ভাস্কুলার বান্ডল বদ্ধ প্রকৃতির হয়।',
      },
    ],
  },
  {
    id: 'ict-html-c-sql',
    subject: 'ICT',
    subjectBn: 'তথ্য ও যোগাযোগ প্রযুক্তি',
    paper: 'HSC ICT · Practical Sheet 01',
    paperBn: 'HSC ICT · ব্যবহারিক ০১',
    code: 'ICT-501',
    title: 'Webpage Table Construction in HTML5 & Prime/Factorial Loop in C Programming',
    titleBn: 'HTML5 টেবিল ডিজাইন ও C প্রোগ্রামিংয়ে লুপ ব্যবহার',
    apparatus: [
      'Text Editor (VS Code / Notepad++) & Web Browser',
      'GCC / Code::Blocks C Compiler',
    ],
    apparatusBn: [
      'টেক্সট এডিটর (VS Code / Notepad++) ও ওয়েব ব্রাউজার',
      'GCC / Code::Blocks সি কম্পাইলার',
    ],
    theory:
      'HTML uses <table>, <tr>, <th>, <td> with rowspan/colspan attributes to represent tabular college results; C uses for/while loops with modulo (%) to evaluate series sums or prime checks.',
    theoryBn:
      'HTML-এ rowspan ও colspan ব্যবহার করে জটিল টেবিল তৈরি এবং C প্রোগ্রামে for লুপ ও মডুলো অপারেটর (%) দিয়ে মৌলিক সংখ্যা বা ধারা যোগফল নির্ণয়।',
    formula: '<table border="1">...</table>   |   for(i=2; i<=n/2; i++) if(n%i==0) flag=1;',
    procedureSteps: [
      'Write valid HTML5 skeleton <!DOCTYPE html>, <html>, <head>, <body> and build a merged-cell routine using rowspan and colspan.',
      'Save as result_table.html and verify visual alignment in any modern browser.',
      'Open C IDE, include <stdio.h>, declare integer variables n, i, fact=1, read input via scanf("%d", &n).',
      'Run for(i=1; i<=n; i++) { fact *= i; } and display result using printf.',
      'Compile and verify boundary cases (e.g., n = 0 -> 0! = 1).',
    ],
    procedureStepsBn: [
      'সঠিক HTML5 কাঠামোয় rowspan ও colspan ব্যবহার করে একটি রেজাল্ট টেবিল তৈরি করুন।',
      'ফাইলটি .html এক্সটেনশনে সেভ করে ব্রাউজারে আউটপুট পরীক্ষা করুন।',
      'C কম্পাইলারে <stdio.h> যুক্ত করে ফ্যাক্টোরিয়াল বা মৌলিক সংখ্যা যাচাইয়ের প্রোগ্রাম লিখুন।',
      'n = 0 এবং ধনাত্মক পূর্ণসংখ্যার জন্য প্রোগ্রাম রান করে আউটপুট নিশ্চিত করুন।',
    ],
    observationSummary:
      'Output tested cleanly on GCC C compiler and HTML5 browser DOM inspector without syntax warnings.',
    observationSummaryBn:
      'HTML5 ব্রাউজার ও GCC কম্পাইলারে কোনো সিনট্যাক্স ত্রুটি ছাড়াই সঠিক আউটপুট পাওয়া গেছে।',
    precautions: [
      'Always close paired HTML tags properly in LIFO order.',
      'Use & before non-pointer scalar variables inside scanf().',
    ],
    precautionsBn: [
      'HTML-এর জোড়া ট্যাগগুলো সঠিক ক্রমে বন্ধ করুন।',
      'C প্রোগ্রামে scanf()-এর ভেতরে ভ্যারিয়েবলের আগে & চিহ্ন দিন।',
    ],
    vivaQuestions: [
      {
        q: 'What is the difference between rowspan and colspan in HTML tables?',
        qBn: 'HTML টেবিলে rowspan ও colspan-এর পার্থক্য কী?',
        a: 'rowspan merges vertical cells across multiple rows, whereas colspan merges horizontal cells across multiple columns.',
        aBn: 'rowspan একাধিক সারি এবং colspan একাধিক কলাম একত্রিত করে।',
      },
    ],
  },
  {
    id: 'math-conics-trace',
    subject: 'Higher Math',
    subjectBn: 'উচ্চতর গণিত',
    paper: 'Higher Math 2nd Paper · Practical 01',
    paperBn: 'উচ্চতর গণিত ২য় পত্র · ব্যবহারিক ০১',
    code: 'HM-201',
    title: 'Graph Plotting of Ellipse (x^2/a^2 + y^2/b^2 = 1) & Finding Eccentricity and Foci',
    titleBn: 'উপবৃত্তের লেখচিত্র অঙ্কন এবং উৎকেন্দ্রিকতা ও উপকেন্দ্র নির্ণয়',
    apparatus: [
      'Millimeter Graph Paper, Sharp Pencil, French Curve & Scientific Calculator',
      'Geometry Box (Compass, Ruler)',
    ],
    apparatusBn: [
      'মিলিমিটার গ্রাফ পেপার, পেন্সিল, ফ্রেঞ্চ কার্ভ ও সায়েন্টিফিক ক্যালকুলেটর',
      'জ্যামিতি বক্স (কম্পাস, স্কেল)',
    ],
    theory:
      'For ellipse x^2/a^2 + y^2/b^2 = 1 (a > b), each x in [-a, a] yields symmetric y = +- (b/a) * sqrt(a^2 - x^2), forming a closed conic with e = sqrt(1 - b^2/a^2).',
    theoryBn:
      'উপবৃত্ত x^2/a^2 + y^2/b^2 = 1 (a > b)-এর প্রতিসম বিন্দুসমূহ (-a <= x <= a) গ্রাফে বসিয়ে বক্ররেখা অঙ্কন এবং উৎকেন্দ্রিকতা e ও উপকেন্দ্র (+-ae, 0) নির্ণয়।',
    formula: 'y = +- (b/a) sqrt(a^2 - x^2),   e = sqrt(1 - b^2/a^2),   Foci = (+-ae, 0)',
    procedureSteps: [
      'Given e.g. x^2/25 + y^2/9 = 1, identify semi-major axis a = 5 and semi-minor axis b = 3.',
      'Calculate eccentricity e = sqrt(1 - 9/25) = 4/5 = 0.8 and mark foci (+-4, 0) and directrices x = +-25/4.',
      'Compute a table of (x, y) pairs for x = 0, +-1, +-2, +-3, +-4, +-5.',
      'Choose an appropriate grid scale on graph paper, plot all points, and join with a smooth French curve.',
    ],
    procedureStepsBn: [
      'প্রদত্ত সমীকরণ x^2/25 + y^2/9 = 1 থেকে a = 5 ও b = 3 চিহ্নিত করুন।',
      'e = sqrt(1 - 9/25) = 0.8, উপকেন্দ্র (+-4, 0) ও নিয়ামক রেখা x = +-6.25 নির্ণয় করুন।',
      'x = 0 থেকে +-5 পর্যন্ত y-এর জোড়া মান সারণিবদ্ধ করুন।',
      'উপযুক্ত স্কেল ধরে গ্রাফ পেপারে বিন্দু বসিয়ে মসৃণ বক্ররেখা আঁকুন।',
    ],
    observationSummary:
      'For a=5, b=3: Vertices (+-5,0), Co-vertices (0,+-3), Foci (+-4,0), Latus rectum = 2b^2/a = 3.6 units.',
    observationSummaryBn:
      'a=5, b=3 হলে শীর্ষবিন্দু (+-5,0), উপকেন্দ্র (+-4,0) এবং উপকেন্দ্রিক লম্বের দৈর্ঘ্য ৩.৬ একক।',
    precautions: [
      'State both x-axis and y-axis scales clearly in the top-right corner of the graph sheet.',
      'Use smooth freehand/French curve joining instead of straight line segments.',
    ],
    precautionsBn: [
      'গ্রাফ পেপারের ডান কোণে X ও Y অক্ষের স্কেল অবশ্যই উল্লেখ করুন।',
      'বিন্দুগুলো সরলরেখার বদলে মসৃণ বক্ররেখায় যুক্ত করুন।',
    ],
    vivaQuestions: [
      {
        q: 'What happens to an ellipse as eccentricity e approaches 0?',
        qBn: 'উৎকেন্দ্রিকতা e-এর মান শূন্যের কাছাকাছি গেলে উপবৃত্ত কী আকার ধারণ করে?',
        a: 'Both foci merge at the center and the ellipse becomes a circle (a = b, e = 0).',
        aBn: 'উপকেন্দ্র দুটি কেন্দ্রে মিলে যায় এবং উপবৃত্তটি বৃত্তে (a = b, e = 0) পরিণত হয়।',
      },
    ],
  },
];
