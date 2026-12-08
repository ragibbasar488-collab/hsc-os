import type { MockTestSubjectId } from '../types';

export interface MockTestSubjectConfig {
  id: MockTestSubjectId;
  name: string;
  nameBn: string;
  stream: string;
  defaultMinutes: number;
}

export interface MockTestQuestion {
  id: string;
  subjectId: MockTestSubjectId;
  difficulty: 'Board Standard' | 'Core Concept' | 'Admission Level';
  question: string;
  questionBn: string;
  options: [string, string, string, string];
  optionsBn: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  explanationBn: string;
}

export const MOCK_TEST_SUBJECTS: MockTestSubjectConfig[] = [
  {
    id: 'all_science',
    name: 'Combined HSC Science Mock',
    nameBn: 'সমন্বিত বিজ্ঞান মক টেস্ট',
    stream: 'Science Mixed',
    defaultMinutes: 10,
  },
  {
    id: 'physics',
    name: 'Physics 1st & 2nd Paper',
    nameBn: 'পদার্থবিজ্ঞান ১ম ও ২য় পত্র',
    stream: 'Science',
    defaultMinutes: 6,
  },
  {
    id: 'chemistry',
    name: 'Chemistry 1st & 2nd Paper',
    nameBn: 'রসায়ন ১ম ও ২য় পত্র',
    stream: 'Science',
    defaultMinutes: 6,
  },
  {
    id: 'higher_math',
    name: 'Higher Math 1st & 2nd Paper',
    nameBn: 'উচ্চতর গণিত ১ম ও ২য় পত্র',
    stream: 'Science',
    defaultMinutes: 6,
  },
  {
    id: 'biology',
    name: 'Biology 1st & 2nd Paper',
    nameBn: 'জীববিজ্ঞান ১ম ও ২য় পত্র',
    stream: 'Science',
    defaultMinutes: 5,
  },
  {
    id: 'ict',
    name: 'HSC ICT (Compulsory)',
    nameBn: 'তথ্য ও যোগাযোগ প্রযুক্তি (ICT)',
    stream: 'Common',
    defaultMinutes: 5,
  },
  {
    id: 'commerce',
    name: 'Accounting, Finance & Business',
    nameBn: 'হিসাববিজ্ঞান ও ফিন্যান্স',
    stream: 'Business Studies',
    defaultMinutes: 5,
  },
  {
    id: 'humanities',
    name: 'Economics, Civics & Humanities',
    nameBn: 'অর্থনীতি ও পৌরনীতি',
    stream: 'Humanities',
    defaultMinutes: 5,
  },
  {
    id: 'english_bangla',
    name: 'Bangla & English Compulsory',
    nameBn: 'বাংলা ও ইংরেজি আবশ্যিক',
    stream: 'Common',
    defaultMinutes: 5,
  },
];

const MOCK_QUESTION_BANK: MockTestQuestion[] = [
  // PHYSICS
  {
    id: 'mt-phy-1',
    subjectId: 'physics',
    difficulty: 'Board Standard',
    question: 'If A = 2i + 3j - k and B = i - 2j - 4k, what is the dot product A · B?',
    questionBn: 'যদি A = 2i + 3j - k এবং B = i - 2j - 4k হয়, তবে A · B এর মান কত?',
    options: ['0', '4', '-8', '12'],
    optionsBn: ['0', '4', '-8', '12'],
    correctIndex: 0,
    explanation: 'A · B = (2)(1) + (3)(-2) + (-1)(-4) = 2 - 6 + 4 = 0, so the vectors are orthogonal.',
    explanationBn: 'A · B = (2)(1) + (3)(-2) + (-1)(-4) = 2 - 6 + 4 = 0, অর্থাৎ ভেক্টর দুটি পরস্পর লম্ব।',
  },
  {
    id: 'mt-phy-2',
    subjectId: 'physics',
    difficulty: 'Core Concept',
    question: 'What is the escape velocity from Earth if its radius is R and surface gravity is g?',
    questionBn: 'পৃথিবীর ব্যাসার্ধ R ও অভিকর্ষজ ত্বরণ g হলে মুক্তিবেগের সূত্র কোনটি?',
    options: ['sqrt(gR)', 'sqrt(2gR)', '2gR', 'gR / 2'],
    optionsBn: ['sqrt(gR)', 'sqrt(2gR)', '2gR', 'gR / 2'],
    correctIndex: 1,
    explanation: 'Escape velocity ve = sqrt(2GM/R) = sqrt(2gR), approximately 11.2 km/s on Earth.',
    explanationBn: 'মুক্তিবেগ ve = sqrt(2GM/R) = sqrt(2gR), যা পৃথিবী পৃষ্ঠে প্রায় ১১.২ কিমি/সেকেন্ড।',
  },
  {
    id: 'mt-phy-3',
    subjectId: 'physics',
    difficulty: 'Board Standard',
    question: 'A simple pendulum completes 30 oscillations in 60 seconds. What is its approximate length (g = 9.8 m/s^2)?',
    questionBn: 'একটি সরল দোলক ৬০ সেকেন্ডে ৩০টি দোলন সম্পন্ন করে। এর কার্যকরী দৈর্ঘ্য প্রায় কত (g = 9.8 m/s^2)?',
    options: ['0.25 m', '0.50 m', '0.99 m', '1.98 m'],
    optionsBn: ['০.২৫ মি', '০.৫০ মি', '০.৯৯ মি', '১.৯৮ মি'],
    correctIndex: 2,
    explanation: 'Time period T = 60/30 = 2 s (seconds pendulum). L = g*T^2 / (4*pi^2) = 9.8 * 4 / 39.48 ~ 0.993 m.',
    explanationBn: 'দোলনকাল T = ৬০/৩০ = ২ সেকেন্ড। L = gT^2/(4*pi^2) ~ ০.৯৯৩ মিটার।',
  },
  {
    id: 'mt-phy-4',
    subjectId: 'physics',
    difficulty: 'Board Standard',
    question: 'In an adiabatic compression of an ideal gas, which physical quantity increases?',
    questionBn: 'আদর্শ গ্যাসের রুদ্ধতাপীয় সংকোচনে কোন ভৌত রাশি বৃদ্ধি পায়?',
    options: ['Internal energy & Temperature', 'Entropy only', 'Heat exchange dQ', 'Specific heat ratio gamma'],
    optionsBn: ['অভ্যন্তরীণ শক্তি ও তাপমাত্রা', 'শুধুমাত্র এন্ট্রপি', 'তাপ বিনিময় dQ', 'আপেক্ষিক তাপের অনুপাত gamma'],
    correctIndex: 0,
    explanation: 'Since dQ = 0 in an adiabatic process, work done ON the gas (-dW) increases internal energy dU and temperature.',
    explanationBn: 'রুদ্ধতাপীয় প্রক্রিয়ায় dQ = 0 হওয়ায় সংকুচিত করলে কাজ অভ্যন্তরীণ শক্তি dU ও তাপমাত্রা বাড়ায়।',
  },
  {
    id: 'mt-phy-5',
    subjectId: 'physics',
    difficulty: 'Admission Level',
    question: 'In Young’s double-slit experiment, if slit separation is halved and screen distance is doubled, fringe width becomes:',
    questionBn: 'ইয়ং-এর দ্বি-চিড় পরীক্ষায় চিড় দুটির দূরত্ব অর্ধেক ও পর্দার দূরত্ব দ্বিগুণ করলে ডোরা প্রস্থ কতগুণ হবে?',
    options: ['Half', 'Twice', 'Four times', 'Unchanged'],
    optionsBn: ['অর্ধেক', 'দ্বিগুণ', 'চারগুণ', 'অপরিবর্তিত'],
    correctIndex: 2,
    explanation: 'Fringe width beta proportional to D/d. Doubling D and halving d gives 2 / (1/2) = 4 times.',
    explanationBn: 'ডোরা প্রস্থ D/d-এর সমানুপাতিক; তাই ২ / (১/২) = ৪ গুণ হবে।',
  },

  // CHEMISTRY
  {
    id: 'mt-chem-1',
    subjectId: 'chemistry',
    difficulty: 'Core Concept',
    question: 'Which series of hydrogen atomic spectrum falls inside the visible region?',
    questionBn: 'হাইড্রোজেন পরমাণুর কোন বর্ণালি সিরিজ দৃশ্যমান অঞ্চলে অবস্থান করে?',
    options: ['Lyman series', 'Balmer series', 'Paschen series', 'Brackett series'],
    optionsBn: ['লাইম্যান সিরিজ', 'বামার সিরিজ', 'প্যাশ্চেন সিরিজ', 'ব্র্যাকেট সিরিজ'],
    correctIndex: 1,
    explanation: 'Electron transitions ending at n1 = 2 produce the Balmer series (410 nm to 656 nm visible wavelengths).',
    explanationBn: 'n1 = ২ শক্তিস্তরে ইলেকট্রনের ধাপান্তরের ফলে সৃষ্ট বামার সিরিজ দৃশ্যমান আলো দেয়।',
  },
  {
    id: 'mt-chem-2',
    subjectId: 'chemistry',
    difficulty: 'Board Standard',
    question: 'For the reaction N2(g) + 3H2(g) <=> 2NH3(g), what is the unit of Kp when pressure is in atm?',
    questionBn: 'N2(g) + 3H2(g) <=> 2NH3(g) বিক্রিয়ায় চাপ atm এককে হলে Kp-এর একক কী?',
    options: ['atm^2', 'atm^-2', 'atm^-1', 'Unitless'],
    optionsBn: ['atm^2', 'atm^-2', 'atm^-1', 'এককবিহীন'],
    correctIndex: 1,
    explanation: 'Delta n = 2 - (1 + 3) = -2, so unit of Kp is (atm)^(-2).',
    explanationBn: 'Delta n = 2 - 4 = -2 হওয়ায় Kp-এর একক atm^-2।',
  },
  {
    id: 'mt-chem-3',
    subjectId: 'chemistry',
    difficulty: 'Board Standard',
    question: 'Which compound gives a positive Iodoform (yellow CHI3 precipitate) test?',
    questionBn: 'নিচের কোন যৌগটি আয়োডোফর্ম বিক্রিয়ায় হলুদ অধঃক্ষেপ দেয়?',
    options: ['Methanol (CH3OH)', 'Ethanol (CH3CH2OH)', 'Methanal (HCHO)', 'Benzaldehyde (C6H5CHO)'],
    optionsBn: ['মিথানল (CH3OH)', 'ইথানল (CH3CH2OH)', 'মিথান্যাল (HCHO)', 'বেনজালডিহাইড'],
    correctIndex: 1,
    explanation: 'Ethanol possesses the CH3-CH(OH)- group required to form yellow triiodomethane crystals with I2/NaOH.',
    explanationBn: 'ইথানলে CH3-CH(OH)- মূলক থাকায় এটি I2 ও NaOH-এর সাথে হলুদ CHI3 অধঃক্ষেপ দেয়।',
  },
  {
    id: 'mt-chem-4',
    subjectId: 'chemistry',
    difficulty: 'Board Standard',
    question: 'At 25 deg C, a salt AB has solubility S mol/L. What is its solubility product Ksp?',
    questionBn: '২৫°C তাপমাত্রায় AB লবণের দ্রাব্যতা S mol/L হলে এর দ্রাব্যতা গুণফল Ksp কত?',
    options: ['S', 'S^2', '4S^3', '27S^4'],
    optionsBn: ['S', 'S^2', '4S^3', '27S^4'],
    correctIndex: 1,
    explanation: 'AB <-> A+ + B- gives [A+] = S and [B-] = S, therefore Ksp = S * S = S^2.',
    explanationBn: 'AB <-> A+ + B- বিয়োজনে Ksp = [A+][B-] = S * S = S^2।',
  },

  // HIGHER MATH
  {
    id: 'mt-math-1',
    subjectId: 'higher_math',
    difficulty: 'Board Standard',
    question: 'What is the slope of a line perpendicular to 3x - 4y + 7 = 0?',
    questionBn: '3x - 4y + 7 = 0 সরলরেখার ওপর লম্ব রেখার ঢাল কত?',
    options: ['3/4', '-3/4', '-4/3', '4/3'],
    optionsBn: ['3/4', '-3/4', '-4/3', '4/3'],
    correctIndex: 2,
    explanation: 'Slope of 3x - 4y + 7 = 0 is m1 = 3/4. Perpendicular slope m2 = -1/m1 = -4/3.',
    explanationBn: 'প্রদত্ত রেখার ঢাল ৩/৪; তাই লম্ব রেখার ঢাল m2 = -১/m1 = -৪/৩।',
  },
  {
    id: 'mt-math-2',
    subjectId: 'higher_math',
    difficulty: 'Core Concept',
    question: 'What is the principal argument of the complex number z = -1 + i?',
    questionBn: 'z = -1 + i জটিল সংখ্যার মুখ্য আর্গুমেন্ট কত?',
    options: ['pi/4', '3*pi/4', '-pi/4', '-3*pi/4'],
    optionsBn: ['pi/4', '3*pi/4', '-pi/4', '-3*pi/4'],
    correctIndex: 1,
    explanation: '(-1, 1) lies in the 2nd quadrant, so arg(z) = pi - arctan(1/1) = 3*pi/4.',
    explanationBn: '(-1, 1) বিন্দুটি ২য় চতুর্ভাগে অবস্থিত, তাই মুখ্য আর্গুমেন্ট = pi - pi/4 = 3*pi/4।',
  },
  {
    id: 'mt-math-3',
    subjectId: 'higher_math',
    difficulty: 'Board Standard',
    question: 'Evaluate the definite integral from 0 to pi/2 of cos(x) dx:',
    questionBn: '0 থেকে pi/2 সীমায় cos(x) dx-এর নির্দিষ্ট যোগজের মান কত?',
    options: ['0', '1', '-1', 'pi/2'],
    optionsBn: ['0', '1', '-1', 'pi/2'],
    correctIndex: 1,
    explanation: '[sin(x)] from 0 to pi/2 = sin(pi/2) - sin(0) = 1 - 0 = 1.',
    explanationBn: '[sin(x)]_0^(pi/2) = sin(pi/2) - sin(0) = 1 - 0 = 1।',
  },
  {
    id: 'mt-math-4',
    subjectId: 'higher_math',
    difficulty: 'Admission Level',
    question: 'What is the eccentricity of the hyperbola x^2/16 - y^2/9 = 1?',
    questionBn: 'x^2/16 - y^2/9 = 1 অধিবৃত্তের উৎকেন্দ্রিকতা কত?',
    options: ['5/4', '4/5', 'sqrt(7)/4', '5/3'],
    optionsBn: ['5/4', '4/5', 'sqrt(7)/4', '5/3'],
    correctIndex: 0,
    explanation: 'e = sqrt(1 + b^2/a^2) = sqrt(1 + 9/16) = sqrt(25/16) = 5/4.',
    explanationBn: 'e = sqrt(1 + 9/16) = sqrt(25/16) = 5/4।',
  },

  // BIOLOGY
  {
    id: 'mt-bio-1',
    subjectId: 'biology',
    difficulty: 'Core Concept',
    question: 'Which cell organelle contains circular DNA and 70S ribosomes in eukaryotic cells?',
    questionBn: 'প্রকৃতকোষের কোন অঙ্গাণুতে বৃত্তাকার DNA ও 70S রাইবোসোম থাকে?',
    options: ['Golgi Body', 'Mitochondria & Chloroplast', 'Lysosome', 'Endoplasmic Reticulum'],
    optionsBn: ['গলজি বডি', 'মাইটোকন্ড্রিয়া ও ক্লোরোপ্লাস্ট', 'লাইসোসোম', 'এন্ডোপ্লাজমিক রেটিকুলাম'],
    correctIndex: 1,
    explanation: 'Semi-autonomous organelles (Mitochondria & Chloroplasts) retain prokaryotic-like circular DNA and 70S ribosomes.',
    explanationBn: 'মাইটোকন্ড্রিয়া ও ক্লোরোপ্লাস্টে নিজস্ব বৃত্তাকার DNA ও 70S রাইবোসোম থাকে।',
  },
  {
    id: 'mt-bio-2',
    subjectId: 'biology',
    difficulty: 'Board Standard',
    question: 'Which structure acts as the natural pacemaker of the human heart?',
    questionBn: 'মানুষের হৃৎপিণ্ডের প্রাকৃতিক পেসমেকার কোনটি?',
    options: ['AV Node', 'SA Node', 'Bundle of His', 'Purkinje Fibers'],
    optionsBn: ['AV নোড', 'SA নোড', 'বান্ডেল অব হিজ', 'পার্কিনজি তন্তু'],
    correctIndex: 1,
    explanation: 'The Sinoatrial (SA) node in the upper right atrium initiates rhythmic electrical impulses (70-75/min).',
    explanationBn: 'ডান অলিন্দের প্রাচীরে অবস্থিত সাইনো-অ্যাট্রিয়াল (SA) নোড স্বয়ংক্রিয়ভাবে হৃৎস্পন্দন শুরু করে।',
  },
  {
    id: 'mt-bio-3',
    subjectId: 'biology',
    difficulty: 'Board Standard',
    question: 'In a monohybrid lethal gene cross (Aa x Aa), what ratio of surviving offspring is observed?',
    questionBn: 'মারণ জিন বা লিথাল জিনের ক্ষেত্রে একসংকর ক্রসে (Aa x Aa) জীবিত অপত্যের অনুপাত কত?',
    options: ['3 : 1', '2 : 1', '9 : 3 : 3 : 1', '1 : 2 : 1'],
    optionsBn: ['৩ : ১', '২ : ১', '৯ : ৩ : ৩ : ১', '১ : ২ : ১'],
    correctIndex: 1,
    explanation: 'Homozygous dominant (AA) individuals fail to survive, leaving 2 Aa : 1 aa (2:1).',
    explanationBn: 'হোমোজাইগাস প্রকট (AA) জীব মারা যাওয়ায় বেঁচে থাকা অপত্যের অনুপাত ২ : ১ হয়।',
  },

  // ICT
  {
    id: 'mt-ict-1',
    subjectId: 'ict',
    difficulty: 'Core Concept',
    question: 'Which number comes immediately after (77)_8 in the octal number system?',
    questionBn: 'অক্টাল সংখ্যা পদ্ধতিতে (77)_8-এর ঠিক পরবর্তী সংখ্যা কোনটি?',
    options: ['(78)_8', '(80)_8', '(100)_8', '(101)_8'],
    optionsBn: ['(78)_8', '(80)_8', '(100)_8', '(101)_8'],
    correctIndex: 2,
    explanation: 'Octal uses digits 0-7 only. Adding 1 to 77_8 rolls over two columns to (100)_8 (64 in decimal).',
    explanationBn: 'অক্টালে ৭-এর পর কোনো অঙ্ক না থাকায় 77_8-এর পরের সংখ্যাটি (100)_8।',
  },
  {
    id: 'mt-ict-2',
    subjectId: 'ict',
    difficulty: 'Board Standard',
    question: 'How many inputs and outputs does a Full Adder circuit have?',
    questionBn: 'একটি ফুল অ্যাডার সার্কিটে কয়টি ইনপুট ও কয়টি আউটপুট থাকে?',
    options: ['2 inputs, 2 outputs', '3 inputs, 2 outputs', '2 inputs, 3 outputs', '4 inputs, 2 outputs'],
    optionsBn: ['২টি ইনপুট, ২টি আউটপুট', '৩টি ইনপুট, ২টি আউটপুট', '২টি ইনপুট, ৩টি আউটপুট', '৪টি ইনপুট, ২টি আউটপুট'],
    correctIndex: 1,
    explanation: 'A Full Adder adds three bits (A, B, Carry-in) and produces two outputs (Sum and Carry-out).',
    explanationBn: 'ফুল অ্যাডার ৩টি বিট (A, B, Cin) যোগ করে Sum ও Carry-out নামে ২টি আউটপুট দেয়।',
  },
  {
    id: 'mt-ict-3',
    subjectId: 'ict',
    difficulty: 'Board Standard',
    question: 'In C programming, what format specifier reads/prints a floating-point number (float)?',
    questionBn: 'C প্রোগ্রামিংয়ে float ডেটা টাইপের জন্য কোন ফরম্যাট স্পেসিফায়ার ব্যবহৃত হয়?',
    options: ['%d', '%c', '%f', '%s'],
    optionsBn: ['%d', '%c', '%f', '%s'],
    correctIndex: 2,
    explanation: '%d is for int, %c for char, %f for float, and %s for character string.',
    explanationBn: '%d পূর্ণসংখ্যা, %c বর্ণ, %f দশমিক (float) এবং %s স্ট্রিং-এর জন্য ব্যবহৃত হয়।',
  },

  // COMMERCE
  {
    id: 'mt-com-1',
    subjectId: 'commerce',
    difficulty: 'Core Concept',
    question: 'Which financial statement summarizes Assets, Liabilities, and Owner’s Equity at a specific date?',
    questionBn: 'কোন আর্থিক বিবরণী একটি নির্দিষ্ট তারিখে সম্পদ, দায় ও মালিকানাস্বত্ব প্রকাশ করে?',
    options: ['Income Statement', 'Statement of Financial Position', 'Bank Reconciliation', 'Trial Balance'],
    optionsBn: ['বিশদ আয় বিবরণী', 'আর্থিক অবস্থার বিবরণী', 'ব্যাংক সমন্বয় বিবরণী', 'রেওয়ামিল'],
    correctIndex: 1,
    explanation: 'The Statement of Financial Position (Balance Sheet) reflects Assets = Liabilities + Equity on a specific reporting date.',
    explanationBn: 'আর্থিক অবস্থার বিবরণী নির্দিষ্ট তারিখে প্রতিষ্ঠানের সম্পদ = দায় + মালিকানাস্বত্ব প্রদর্শন করে।',
  },
  {
    id: 'mt-com-2',
    subjectId: 'commerce',
    difficulty: 'Board Standard',
    question: 'Using the Rule of 72, approximately how many years will it take for an investment to double at 9% p.a.?',
    questionBn: 'বিধি-৭২ অনুযায়ী বার্ষিক ৯% চক্রবৃদ্ধি সুদে কোনো বিনিয়োগ প্রায় কত বছরে দ্বিগুণ হবে?',
    options: ['6 years', '8 years', '9 years', '12 years'],
    optionsBn: ['৬ বছর', '৮ বছর', '৯ বছর', '১২ বছর'],
    correctIndex: 1,
    explanation: '72 / 9 = 8 years.',
    explanationBn: '৭২ / ৯ = ৮ বছর।',
  },
  {
    id: 'mt-com-3',
    subjectId: 'commerce',
    difficulty: 'Board Standard',
    question: 'Which error does NOT cause a Trial Balance total mismatch?',
    questionBn: 'কোন ভুলটির কারণে রেওয়ামিলের দুই পাশের যোগফল অমিল হয় না?',
    options: ['Posting wrong amount to one side only', 'Error of Complete Omission', 'Wrong balancing of cash book', 'Double posting to credit'],
    optionsBn: ['একদিকে ভুল অঙ্ক বসানো', 'বাদ পড়ার ভুল (সম্পূর্ণ)', 'নগদান বইয়ের জের ভুল', 'ক্রেডিটে দুইবার লেখা'],
    correctIndex: 1,
    explanation: 'If an entire transaction is omitted from both debit and credit, the Trial Balance still agrees.',
    explanationBn: 'সম্পূর্ণ বাদ পড়ার ভুলে ডেবিট ও ক্রেডিট উভয় দিকই বাদ থাকে, তাই রেওয়ামিল মিলে যায়।',
  },

  // HUMANITIES
  {
    id: 'mt-hum-1',
    subjectId: 'humanities',
    difficulty: 'Core Concept',
    question: 'According to the Law of Diminishing Marginal Utility, as additional units of a good are consumed:',
    questionBn: 'ক্রমহ্রাসমান প্রান্তিক উপযোগ বিধি অনুযায়ী একটি পণ্যের ভোগ বাড়তে থাকলে প্রান্তিক উপযোগ কী হয়?',
    options: ['Increases continuously', 'Remains constant', 'Eventually diminishes', 'Always stays negative from unit 1'],
    optionsBn: ['ক্রমাগত বাড়ে', 'স্থির থাকে', 'ক্রমশ হ্রাস পায়', '১ম একক থেকেই ঋণাত্মক হয়'],
    correctIndex: 2,
    explanation: 'Each successive unit consumed yields less additional satisfaction than the preceding unit, assuming tastes remain constant.',
    explanationBn: 'অন্যান্য অবস্থা অপরিবর্তিত থাকলে অতিরিক্ত প্রতিটি একক থেকে প্রাপ্ত প্রান্তিক উপযোগ ক্রমশ কমে যায়।',
  },
  {
    id: 'mt-hum-2',
    subjectId: 'humanities',
    difficulty: 'Board Standard',
    question: 'In Economics, when Total Cost (TC) = Fixed Cost + Variable Cost, Marginal Cost (MC) equals:',
    questionBn: 'মোট ব্যয় (TC) থেকে প্রান্তিক ব্যয় (MC) নির্ণয়ের সূত্র কোনটি?',
    options: ['TC / Q', 'd(TC) / dQ', 'TFC / Q', 'TVC + TFC'],
    optionsBn: ['TC / Q', 'd(TC) / dQ', 'TFC / Q', 'TVC + TFC'],
    correctIndex: 1,
    explanation: 'Marginal Cost is the derivative (rate of change) of Total Cost with respect to output quantity Q.',
    explanationBn: 'উৎপাদনের পরিমাণ ১ একক বাড়াতে মোট ব্যয়ের পরিবর্তনই প্রান্তিক ব্যয়, অর্থাৎ d(TC)/dQ।',
  },
  {
    id: 'mt-hum-3',
    subjectId: 'humanities',
    difficulty: 'Board Standard',
    question: 'Which feature is central to Parliamentary Democracy in Bangladesh Civics & Good Governance?',
    questionBn: 'সংসদীয় গণতন্ত্রে শাসন বিভাগ কার নিকট দায়বদ্ধ থাকে?',
    options: ['Central Bank', 'Legislature (Parliament)', 'Municipal Councils', 'Private Guilds'],
    optionsBn: ['কেন্দ্রীয় ব্যাংক', 'আইনসভা (জাতীয় সংসদ)', 'পৌরসভা', 'বেসরকারি সংস্থা'],
    correctIndex: 1,
    explanation: 'In a parliamentary cabinet system, the executive council of ministers is collectively accountable to the elected Parliament.',
    explanationBn: 'সংসদীয় শাসনব্যবস্থায় মন্ত্রিপরিষদ যৌথভাবে নির্বাচিত আইনসভার নিকট দায়বদ্ধ থাকে।',
  },

  // ENGLISH & BANGLA
  {
    id: 'mt-eb-1',
    subjectId: 'english_bangla',
    difficulty: 'Board Standard',
    question: 'Complete accurately: "Walk fast lest you ___ miss the board exam hall entry."',
    questionBn: 'সঠিক রূপ বেছে নিন: "Walk fast lest you ___ miss the board exam hall entry."',
    options: ['will', 'would', 'should', 'can'],
    optionsBn: ['will', 'would', 'should', 'can'],
    correctIndex: 2,
    explanation: 'In HSC English 2nd Paper grammar, the conjunction "lest" is followed by "subject + should/might + V1".',
    explanationBn: '"lest"-এর পর সর্বদা subject + should/might + মূল ক্রিয়ার base form (V1) বসে।',
  },
  {
    id: 'mt-eb-2',
    subjectId: 'english_bangla',
    difficulty: 'Core Concept',
    question: 'বাংলা ব্যাকরণ অনুযায়ী "উপকূল" শব্দটি কোন সমাসের উদাহরণ?',
    questionBn: 'বাংলা ব্যাকরণ অনুযায়ী "উপকূল" শব্দটি কোন সমাসের উদাহরণ?',
    options: ['দ্বন্দ্ব সমাস', 'অব্যয়ীভাব সমাস', 'তৎপুরুষ সমাস', 'বহুব্রীহি সমাস'],
    optionsBn: ['দ্বন্দ্ব সমাস', 'অব্যয়ীভাব সমাস', 'তৎপুরুষ সমাস', 'বহুব্রীহি সমাস'],
    correctIndex: 1,
    explanation: 'কূলের সমীপে = উপকূল; সামীপ্য অর্থে উপসর্গ বা অব্যয় পূর্বপদে যুক্ত হওয়ায় এটি অব্যয়ীভাব সমাস।',
    explanationBn: 'কূলের সমীপে = উপকূল; সামীপ্য অর্থে পূর্বপদে উপসর্গ থাকায় এটি অব্যয়ীভাব সমাস।',
  },
  {
    id: 'mt-eb-3',
    subjectId: 'english_bangla',
    difficulty: 'Board Standard',
    question: 'Identify the correct indirect narration of: He said, "Let us solve the physics problem together."',
    questionBn: 'সঠিক পরোক্ষ উক্তি কোনটি: He said, "Let us solve the physics problem together."',
    options: [
      'He proposed that we should solve the physics problem together.',
      'He asked us if we solved the physics problem.',
      'He ordered us to solving the physics problem.',
      'He told that let us solve the physics problem.',
    ],
    optionsBn: [
      'He proposed that we should solve the physics problem together.',
      'He asked us if we solved the physics problem.',
      'He ordered us to solving the physics problem.',
      'He told that let us solve the physics problem.',
    ],
    correctIndex: 0,
    explanation: '"Let us" proposals report with "proposed/suggested + that + we/they + should + V1".',
    explanationBn: '"Let us" দ্বারা প্রস্তাব বোঝালে proposed/suggested + that + we/they + should + V1 ব্যবহৃত হয়।',
  },
];

export function getAllMockTestQuestions(): MockTestQuestion[] {
  return [...MOCK_QUESTION_BANK];
}

export function getQuestionsForSubject(subjectId: MockTestSubjectId): MockTestQuestion[] {
  if (subjectId === 'all_science') {
    return MOCK_QUESTION_BANK.filter(
      (q) =>
        q.subjectId === 'physics' ||
        q.subjectId === 'chemistry' ||
        q.subjectId === 'higher_math' ||
        q.subjectId === 'biology' ||
        q.subjectId === 'ict'
    );
  }
  return MOCK_QUESTION_BANK.filter((q) => q.subjectId === subjectId);
}
