import type { CuratedPdfPack } from '../types';

export const HSC_CURATED_PDF_PACKS: CuratedPdfPack[] = [
  {
    id: 'pack-phy-formula-master',
    title: 'HSC Physics 1st & 2nd Paper Complete Formula & CQ Revision Sheet',
    titleBn: 'HSC পদার্থবিজ্ঞান ১ম ও ২য় পত্র সম্পূর্ণ সূত্র ও সৃজনশীল রিভিশন শিট',
    subject: 'Physics',
    subjectBn: 'পদার্থবিজ্ঞান',
    stream: 'Science',
    paper: '1st & 2nd Paper Combined',
    paperBn: '১ম ও ২য় পত্র সম্মিলিত',
    edition: 'NCTB HSC 2026-2027 Edition',
    pagesCount: 18,
    highlights: [
      'Vectors, Projectile, Rotational Dynamics, Gravitation & SHM rapid solver patterns',
      'Thermodynamics Carnot cycles, Kirchhoff circuits, Young interference & Modern Physics',
      'Board CQ (c) and (d) mathematical verification checklists',
    ],
    highlightsBn: [
      'ভেক্টর, প্রাস, ঘূর্ণন গতি, মহাকর্ষ ও সরল ছন্দিত স্পন্দনের দ্রুত সমাধান কৌশল',
      'তাপগতিবিদ্যা, কার্নো ইঞ্জিন, কির্শফের সূত্র, ব্যতিচার ও আধুনিক পদার্থবিজ্ঞান',
      'বোর্ড সৃজনশীল (গ) ও (ঘ) প্রশ্নের গাণিতিক প্রমাণ চেকলিস্ট',
    ],
    sections: [
      {
        heading: 'Physics 1st Paper: Vectors, Kinematics & Newtonian Mechanics',
        keyPoints: [
          'Separate horizontal (vx = v0 cos theta) and vertical (vy = v0 sin theta - gt) projectile velocity components cleanly.',
          'For river-boat shortest distance, steer upstream at cos(alpha) = -u/v so net drift x = 0.',
          'Use conservation of angular momentum L1 = L2 (I1*w1 = I2*w2) whenever no external torque acts.',
        ],
        formulas: [
          'R = sqrt(P^2 + Q^2 + 2PQ cos(alpha))',
          'H = (v0^2 sin^2(theta)) / (2g),   Range = (v0^2 sin(2*theta)) / g',
          'tan(theta_bank) = v^2 / (r * g)',
        ],
        examTip: 'Always convert km/h to m/s by multiplying 1000/3600 (or / 3.6) before plugging into banking or collision equations.',
      },
      {
        heading: 'Physics 2nd Paper: Thermodynamics, Electricity & Optics',
        keyPoints: [
          'Distinguish isothermal work W = nRT ln(V2/V1) from adiabatic work W = nR(T1 - T2)/(gamma - 1).',
          'Apply Kirchhoff junction rule sum(I) = 0 and loop rule sum(Delta V) = 0 with consistent sign conventions.',
          'In YDSE interference, bright fringe condition is path difference Delta x = n * lambda.',
        ],
        formulas: [
          'eta = (1 - T2/T1) x 100%,   Delta S = m*s*ln(T2/T1) + m*Lf/T',
          'F = k*q1*q2 / r^2,   P/Q = R/S (Balanced Bridge)',
          'beta = (lambda * D) / (2 * a),   h*f = phi0 + (1/2)m*v_max^2',
        ],
        examTip: 'Kelvin conversion T(K) = C + 273 is mandatory in Carnot and Entropy problems.',
      },
    ],
    sectionsBn: [
      {
        heading: 'পদার্থবিজ্ঞান ১ম পত্র: ভেক্টর, গতিবিদ্যা ও নিউটনীয় বলবিদ্যা',
        keyPoints: [
          'নদী-নৌকা ন্যূনতম দূরত্বে পারাপারের জন্য স্রোতের বিপরীতে cos(alpha) = -u/v কোণে নৌকা চালাতে হয়।',
          'প্রাসের অনুভূমিক বেগ সর্বদা ধ্রুব থাকে এবং সর্বোচ্চ উচ্চতায় উল্লম্ব বেগ শূন্য হয়।',
          'বাহ্যিক টর্ক শূন্য হলে কৌণিক ভরবেগ I1*w1 = I2*w2 সংরক্ষিত থাকে।',
        ],
        formulas: [
          'R = sqrt(P^2 + Q^2 + 2PQ cos(alpha))',
          'H = (v0^2 sin^2(theta)) / (2g)',
          'tan(theta) = v^2 / (r * g)',
        ],
        examTip: 'অঙ্ক করার আগে বেগকে km/h থেকে m/s এবং সময়কে সেকেন্ড এককে রূপান্তর করে নিন।',
      },
    ],
  },
  {
    id: 'pack-chem-organic-master',
    title: 'HSC Chemistry Named Reactions, Buffer pH & Electrochemistry Guide',
    titleBn: 'HSC রসায়ন জৈব বিক্রিয়া, বাফার pH ও তড়িৎ রসায়ন মাস্টার গাইড',
    subject: 'Chemistry',
    subjectBn: 'রসায়ন',
    stream: 'Science',
    paper: '1st & 2nd Paper Combined',
    paperBn: '১ম ও ২য় পত্র',
    edition: 'NCTB HSC 2026-2027 Edition',
    pagesCount: 16,
    highlights: [
      'SN1 vs SN2 mechanisms, Aldol condensation, Cannizzaro & Haloform reactions',
      'Solubility product (Ksp) precipitation decision rules & Henderson-Hasselbalch pH',
      'Oxidation-reduction titration & Faraday electrolysis numerical shortcuts',
    ],
    highlightsBn: [
      'SN1 ও SN2 কৌশল, অ্যালডল ঘনীভবন, ক্যানিজারো ও হ্যালোফর্ম বিক্রিয়া',
      'দ্রাব্যতা গুণফল (Ksp) ও আয়নিক গুণফল (Kip) তুলনার নিয়ম',
      'জারণ-বিজারণ টাইট্রেশন ও ফ্যারাডের তড়িৎ বিশ্লেষণ অঙ্কের সহজ কৌশল',
    ],
    sections: [
      {
        heading: 'Chemistry 1st Paper: Equilibrium, Ksp & Buffer Solutions',
        keyPoints: [
          'Precipitation occurs only when Ionic Product (Kip) > Solubility Product (Ksp).',
          'Acidic buffer pH = pKa + log([Salt]/[Acid]); basic buffer pOH = pKb + log([Salt]/[Base]).',
          'According to Le Chatelier principle, higher pressure shifts gaseous equilibrium toward fewer moles.',
        ],
        formulas: [
          'Kp = Kc * (RT)^(Delta n)',
          'pH + pOH = 14 (at 25 deg C)',
          'Kw = [H+][OH-] = 1.0 x 10^-14',
        ],
        examTip: 'Compare Kip vs Ksp explicitly in the final line of Qualitative Chemistry (d) CQ answers.',
      },
      {
        heading: 'Chemistry 2nd Paper: Organic Chemistry & Electrochemistry',
        keyPoints: [
          'Aldehydes with alpha-H undergo Aldol condensation in dilute NaOH; those without alpha-H (HCHO, C6H5CHO) undergo Cannizzaro reaction in conc. NaOH.',
          'Lucas reagent (anhydrous ZnCl2 + conc. HCl) differentiates 3 deg (instant), 2 deg (5-10 min), and 1 deg (only on heating) alcohols.',
          'Spontaneous galvanic cell requires positive E0_cell = E0_cathode(red) - E0_anode(red) > 0.',
        ],
        formulas: [
          'W = (M * I * t) / (n * F)',
          'E_cell = E0_cell - (0.0591 / n) * log10(Q)',
        ],
        examTip: 'Show partial charges and arrow electron movement in organic mechanism questions.',
      },
    ],
    sectionsBn: [
      {
        heading: 'রসায়ন ১ম ও ২য় পত্র: সাম্যাবস্থা, বাফার ও জৈব রসায়ন',
        keyPoints: [
          'আয়নিক গুণফল Kip > দ্রাব্যতা গুণফল Ksp হলে তবেই লবণের অধঃক্ষেপ পড়বে।',
          'আলফা-হাইড্রোজেন যুক্ত অ্যালডিহাইড লঘু ক্ষারে অ্যালডল এবং আলফা-H বিহীন অ্যালডিহাইড গাঢ় ক্ষারে ক্যানিজারো বিক্রিয়া দেয়।',
          'তড়িৎ কোষের স্বতঃস্ফূর্ত বিক্রিয়ার জন্য E0_cell-এর মান ধনাত্মক (> 0) হতে হবে।',
        ],
        formulas: [
          'Kp = Kc * (RT)^(Delta n)',
          'W = (M * I * t) / (n * F)',
        ],
        examTip: 'জৈব রসায়নের রূপান্তর (Conversion) প্রশ্নে প্রভাবক ও তাপমাত্রা পরিষ্কারভাবে লিখুন।',
      },
    ],
  },
  {
    id: 'pack-math-calculus-conics',
    title: 'HSC Higher Math Calculus, Matrices & Conics Formula Compendium',
    titleBn: 'HSC উচ্চতর গণিত ক্যালকুলাস, ম্যাট্রিক্স ও কণিক সূত্র সংকলন',
    subject: 'Higher Math',
    subjectBn: 'উচ্চতর গণিত',
    stream: 'Science',
    paper: '1st & 2nd Paper Combined',
    paperBn: '১ম ও ২য় পত্র',
    edition: 'NCTB HSC 2026-2027 Edition',
    pagesCount: 15,
    highlights: [
      'Complete Differentiation & Integration standard pairs + LIATE rule',
      'Straight Lines, Circle tangents, Complex Numbers & Polynomial root relations',
      'Parabola, Ellipse & Hyperbola foci, latus rectum & directrix reference table',
    ],
    highlightsBn: [
      'অন্তরীকরণ ও যোগজীকরণের পূর্ণাঙ্গ সূত্র এবং LIATE নিয়ম',
      'সরলরেখা, বৃত্তের স্পর্শক, জটিল সংখ্যা ও বহুপদীর মূল-সহগ সম্পর্ক',
      'পরাবৃত্ত, উপবৃত্ত ও অধিবৃত্তের উপকেন্দ্র, উপকেন্দ্রিক লম্ব ও নিয়ামক সারণি',
    ],
    sections: [
      {
        heading: 'Calculus & Analytical Geometry (1st Paper)',
        keyPoints: [
          'At local maximum/minimum, f\'(x) = 0; f"(x) < 0 gives maximum, f"(x) > 0 gives minimum.',
          'Two lines a1x+b1y+c1=0 and a2x+b2y+c2=0 are perpendicular when a1*a2 + b1*b2 = 0.',
          'Use the substitution integral f\'(x)/f(x) dx = ln|f(x)| + C to save MCQ time.',
        ],
        formulas: [
          'int(1 / (x^2 + a^2)) dx = (1/a) arctan(x/a) + C',
          'd/dx(tan^-1 x) = 1 / (1 + x^2)',
          'Equation of tangent to x^2+y^2=a^2 with slope m: y = mx +- a*sqrt(1+m^2)',
        ],
      },
      {
        heading: 'Complex Numbers & Conics (2nd Paper)',
        keyPoints: [
          'Roots of cubic ax^3+bx^2+cx+d=0 satisfy sum = -b/a, pairwise sum = c/a, product = -d/a.',
          'For parabola y^2 = 4ax: vertex (0,0), focus (a,0), directrix x = -a, latus rectum = 4a.',
        ],
        formulas: [
          '1 + omega + omega^2 = 0,   omega^3 = 1',
          'e_hyperbola = sqrt(1 + b^2/a^2)',
        ],
      },
    ],
  },
  {
    id: 'pack-ict-digital-c-sql',
    title: 'HSC ICT Complete Digital Logic, HTML5, C Programming & SQL Workbook',
    titleBn: 'HSC ICT ডিজিটাল লজিক, HTML5, C প্রোগ্রামিং ও SQL ওয়ার্কবুক',
    subject: 'HSC ICT',
    subjectBn: 'তথ্য ও যোগাযোগ প্রযুক্তি',
    stream: 'Common',
    paper: 'Compulsory Single Paper (Code 275)',
    paperBn: 'আবশ্যিক একক পত্র (কোড ২৭৫)',
    edition: 'NCTB HSC 2026-2027 Edition',
    pagesCount: 14,
    highlights: [
      '2s complement binary arithmetic & Universal Gate (NAND/NOR) truth tables',
      'Board-ready HTML table rowspan/colspan templates',
      'C programming flowcharts, series sums & SQL SELECT/JOIN clauses',
    ],
    highlightsBn: [
      '২-এর পরিপূরক বাইনারি বিয়োগ ও সর্বজনীন গেট (NAND/NOR) রূপান্তর',
      'বোর্ড পরীক্ষার উপযোগী HTML টেবিল rowspan/colspan টেমপ্লেট',
      'C প্রোগ্রামিং ফ্লোচার্ট, ধারা যোগফল ও SQL SELECT কুয়েরি গাইড',
    ],
    sections: [
      {
        heading: 'Ch 3 & 4: Number Conversion, Logic Gates & HTML5',
        keyPoints: [
          'Convert subtraction A - B into addition A + (-B) using 8-bit 2s complement: invert bits + add 1.',
          'In HTML, <ol type="A"> starts uppercase alphabetic list, and <a href="url"> creates hyperlinks.',
        ],
        formulas: [
          'Half Adder: S = A XOR B,   C = A . B',
          '(A + B)\' = A\' . B\',   (A . B)\' = A\' + B\'',
        ],
        examTip: 'Draw neat truth tables with all 2^n input rows clearly aligned before writing Boolean simplification.',
      },
      {
        heading: 'Ch 5 & 6: C Programming & Relational Database (SQL)',
        keyPoints: [
          'Difference between while (entry-controlled) and do-while (executes at least once) loops.',
          'Primary Key must be UNIQUE and NOT NULL; Foreign Key links child table to parent table.',
        ],
        formulas: [
          'SELECT Name, GPA FROM Students WHERE Stream = "Science" ORDER BY GPA DESC;',
        ],
      },
    ],
  },
  {
    id: 'pack-commerce-accounting-fin',
    title: 'HSC Accounting Financial Statements, Depreciation & Capital Budgeting Pack',
    titleBn: 'HSC হিসাববিজ্ঞান আর্থিক বিবরণী, অবচয় ও মূলধন বাজেটিং প্যাক',
    subject: 'Accounting & Finance',
    subjectBn: 'হিসাববিজ্ঞান ও ফিন্যান্স',
    stream: 'Commerce',
    paper: 'Accounting 1st & 2nd Paper',
    paperBn: 'হিসাববিজ্ঞান ১ম ও ২য় পত্র',
    edition: 'NCTB HSC 2026-2027 Edition',
    pagesCount: 12,
    highlights: [
      'Income Statement & Statement of Financial Position adjustments checklist',
      'Bank Reconciliation Statement & Straight-Line / Reducing Balance depreciation',
      'NPV, Payback Period & ARR capital budgeting decision models',
    ],
    highlightsBn: [
      'আয় বিবরণী ও আর্থিক অবস্থার বিবরণীর সমন্বয় এন্ট্রি চেকলিস্ট',
      'ব্যাংক সমন্বয় বিবরণী ও সরলরৈখিক/ক্রমহ্রাসমান জের অবচয় পদ্ধতি',
      'NPV, পরিশোধকাল (Payback) ও গড় মুনাফার হার (ARR) নির্ণয়',
    ],
    sections: [
      {
        heading: 'Financial Statements & Bank Reconciliation',
        keyPoints: [
          'Adjust closing stock, outstanding expenses, prepaid expenses, and provision for doubtful debts on both statements.',
          'Unpresented cheques are added back or deducted consistently depending on cash-book vs passbook starting balance.',
        ],
        formulas: [
          'Net Sales = Gross Sales - Returns - Trade Discount',
          'Annual Depreciation (SLM) = (Cost - Salvage Value) / Useful Life',
        ],
      },
    ],
  },
  {
    id: 'pack-english-bangla-compulsory',
    title: 'HSC Bangla & English Grammar, Modifiers & Formal Writing Blueprint',
    titleBn: 'HSC বাংলা ও ইংরেজি ব্যাকরণ, মডিফায়ার ও নির্মিতি ব্লুপ্রিন্ট',
    subject: 'Bangla & English',
    subjectBn: 'বাংলা ও ইংরেজি',
    stream: 'Common',
    paper: 'Compulsory 1st & 2nd Papers',
    paperBn: 'আবশ্যিক ১ম ও ২য় পত্র',
    edition: 'NCTB HSC 2026-2027 Edition',
    pagesCount: 14,
    highlights: [
      'English 2nd Paper: Modifiers, Sentence Connectors, Right Form of Verbs & Narration rules',
      'English 1st Paper: Flowchart box formatting & summary condensation strategy',
      'Bangla 2nd Paper: প্রমিত বানান, সমাস, উপসর্গ ও আবেদনপত্র/প্রতিবেদন কাঠামো',
    ],
    highlightsBn: [
      'ইংরেজি ২য় পত্র: Modifiers, Connectors, Right Form of Verbs ও Narration',
      'ইংরেজি ১ম পত্র: ফ্লোচার্ট লেখার নিয়ম ও Summary সংকোচন কৌশল',
      'বাংলা ২য় পত্র: প্রমিত বানান রীতি, সমাস, উপসর্গ ও প্রতিবেদন কাঠামো',
    ],
    sections: [
      {
        heading: 'English 2nd Paper Board Scoring Strategy',
        keyPoints: [
          'For Modifiers, read the exact bracket cue: "pre-modify the noun" (use adjective/noun-adjective) vs "post-modify with an infinitive" (to + V1).',
          'For Flowcharts in English 1st Paper, keep all 6 boxes concise noun/gerund/infinitive phrases inside numbered boxes.',
        ],
        formulas: [
          'No sooner had + S + V3 ... than + S + V2',
          'Scarcely/Hardly had + S + V3 ... when + S + V2',
        ],
        examTip: 'Never exceed 1/3rd of the passage length in Summary Writing and avoid copying full sentences verbatim.',
      },
    ],
  },
];
