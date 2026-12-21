import type { ChapterSubjectId } from './hscChapterBank';

export interface FullSyllabusChapter {
  id: string;
  subjectId: ChapterSubjectId;
  paper: '1st Paper' | '2nd Paper' | 'Combined';
  number: number;
  name: string;
  nameBn: string;
  /** Optional mapping to a curated bank chapterId for instant offline/mixed questions */
  bankChapterId?: string;
}

export interface SubjectSyllabusGroup {
  id: ChapterSubjectId;
  label: string;
  labelBn: string;
  papers: Array<'1st Paper' | '2nd Paper' | 'Combined'>;
}

export const FULL_SYLLABUS_SUBJECTS: SubjectSyllabusGroup[] = [
  { id: 'physics', label: 'Physics', labelBn: 'পদার্থবিজ্ঞান', papers: ['1st Paper', '2nd Paper'] },
  { id: 'chemistry', label: 'Chemistry', labelBn: 'রসায়ন', papers: ['1st Paper', '2nd Paper'] },
  { id: 'higher_math', label: 'Higher Math', labelBn: 'উচ্চতর গণিত', papers: ['1st Paper', '2nd Paper'] },
  { id: 'biology', label: 'Biology', labelBn: 'জীববিজ্ঞান', papers: ['1st Paper', '2nd Paper'] },
  { id: 'ict', label: 'ICT', labelBn: 'তথ্য ও যোগাযোগ প্রযুক্তি', papers: ['Combined'] },
  { id: 'bangla', label: 'Bangla', labelBn: 'বাংলা', papers: ['1st Paper', '2nd Paper'] },
  { id: 'english', label: 'English', labelBn: 'ইংরেজি', papers: ['1st Paper', '2nd Paper'] },
];

export const FULL_HSC_SYLLABUS_CHAPTERS: FullSyllabusChapter[] = [
  // PHYSICS 1ST PAPER
  { id: 'p1-1', subjectId: 'physics', paper: '1st Paper', number: 1, name: 'Physical World and Measurement', nameBn: 'ভৌতজগৎ ও পরিমাপ' },
  { id: 'p1-2', subjectId: 'physics', paper: '1st Paper', number: 2, name: 'Vectors', nameBn: 'ভেক্টর', bankChapterId: 'phy-vector' },
  { id: 'p1-3', subjectId: 'physics', paper: '1st Paper', number: 3, name: 'Dynamics', nameBn: 'গতিবিদ্যা', bankChapterId: 'phy-dynamics' },
  { id: 'p1-4', subjectId: 'physics', paper: '1st Paper', number: 4, name: 'Newtonian Mechanics', nameBn: 'নিউটনিয়ান বলবিদ্যা' },
  { id: 'p1-5', subjectId: 'physics', paper: '1st Paper', number: 5, name: 'Work, Energy and Power', nameBn: 'কাজ, শক্তি ও ক্ষমতা', bankChapterId: 'phy-work-grav' },
  { id: 'p1-6', subjectId: 'physics', paper: '1st Paper', number: 6, name: 'Gravitation and Gravity', nameBn: 'মহাকর্ষ ও অভিকর্ষ', bankChapterId: 'phy-work-grav' },
  { id: 'p1-7', subjectId: 'physics', paper: '1st Paper', number: 7, name: 'Structural Properties of Matter', nameBn: 'পদার্থের গাঠনিক ধর্ম' },
  { id: 'p1-8', subjectId: 'physics', paper: '1st Paper', number: 8, name: 'Periodic Motion', nameBn: 'পর্যাবৃত্তিক গতি' },
  { id: 'p1-9', subjectId: 'physics', paper: '1st Paper', number: 9, name: 'Waves', nameBn: 'তরঙ্গ' },
  { id: 'p1-10', subjectId: 'physics', paper: '1st Paper', number: 10, name: 'Ideal Gas and Kinetic Theory of Gases', nameBn: 'আদর্শ গ্যাস ও গ্যাসের গতিতত্ত্ব' },

  // PHYSICS 2ND PAPER
  { id: 'p2-1', subjectId: 'physics', paper: '2nd Paper', number: 1, name: 'Thermodynamics', nameBn: 'তাপগতিবিদ্যা', bankChapterId: 'phy-thermo-elec' },
  { id: 'p2-2', subjectId: 'physics', paper: '2nd Paper', number: 2, name: 'Electrostatics', nameBn: 'স্থির তড়িৎ' },
  { id: 'p2-3', subjectId: 'physics', paper: '2nd Paper', number: 3, name: 'Current Electricity', nameBn: 'চল তড়িৎ', bankChapterId: 'phy-thermo-elec' },
  { id: 'p2-4', subjectId: 'physics', paper: '2nd Paper', number: 4, name: 'Magnetic Effect of Current and Magnetism', nameBn: 'তড়িৎ প্রবাহের চৌম্বক ক্রিয়া ও চুম্বকত্ব' },
  { id: 'p2-5', subjectId: 'physics', paper: '2nd Paper', number: 5, name: 'Electromagnetic Induction and Alternating Current', nameBn: 'তাড়িতচৌম্বকীয় আবেশ ও পরিবর্তী প্রবাহ' },
  { id: 'p2-6', subjectId: 'physics', paper: '2nd Paper', number: 6, name: 'Geometrical Optics', nameBn: 'জ্যামিতিক আলোকবিজ্ঞান' },
  { id: 'p2-7', subjectId: 'physics', paper: '2nd Paper', number: 7, name: 'Physical Optics', nameBn: 'ভৌত আলোকবিজ্ঞান' },
  { id: 'p2-8', subjectId: 'physics', paper: '2nd Paper', number: 8, name: 'Introduction to Modern Physics', nameBn: 'আধুনিক পদার্থবিজ্ঞানের সূচনা' },
  { id: 'p2-9', subjectId: 'physics', paper: '2nd Paper', number: 9, name: 'Atomic Models and Nuclear Physics', nameBn: 'পরমাণুর মডেল ও নিউক্লিয়ার পদার্থবিজ্ঞান' },
  { id: 'p2-10', subjectId: 'physics', paper: '2nd Paper', number: 10, name: 'Semiconductors and Electronics', nameBn: 'সেমিকন্ডাক্টর ও ইলেকট্রনিক্স' },
  { id: 'p2-11', subjectId: 'physics', paper: '2nd Paper', number: 11, name: 'Astronomy', nameBn: 'জ্যোতির্বিজ্ঞান' },

  // CHEMISTRY 1ST PAPER
  { id: 'c1-1', subjectId: 'chemistry', paper: '1st Paper', number: 1, name: 'Safe Use of Laboratory', nameBn: 'ল্যাবরেটরির নিরাপদ ব্যবহার' },
  { id: 'c1-2', subjectId: 'chemistry', paper: '1st Paper', number: 2, name: 'Qualitative Chemistry', nameBn: 'গুণগত রসায়ন', bankChapterId: 'chem-qualitative' },
  { id: 'c1-3', subjectId: 'chemistry', paper: '1st Paper', number: 3, name: 'Periodic Properties and Chemical Bonding', nameBn: 'মৌলের পর্যায়বৃত্ত ধর্ম ও রাসায়নিক বন্ধন' },
  { id: 'c1-4', subjectId: 'chemistry', paper: '1st Paper', number: 4, name: 'Chemical Changes', nameBn: 'রাসায়নিক পরিবর্তন', bankChapterId: 'chem-changes' },
  { id: 'c1-5', subjectId: 'chemistry', paper: '1st Paper', number: 5, name: 'Vocational Chemistry', nameBn: 'কর্মমুখী রসায়ন' },

  // CHEMISTRY 2ND PAPER
  { id: 'c2-1', subjectId: 'chemistry', paper: '2nd Paper', number: 1, name: 'Environmental Chemistry', nameBn: 'পরিবেশ রসায়ন' },
  { id: 'c2-2', subjectId: 'chemistry', paper: '2nd Paper', number: 2, name: 'Organic Chemistry', nameBn: 'জৈব রসায়ন', bankChapterId: 'chem-organic' },
  { id: 'c2-3', subjectId: 'chemistry', paper: '2nd Paper', number: 3, name: 'Quantitative Chemistry', nameBn: 'পরিমাণগত রসায়ন', bankChapterId: 'chem-electro-quant' },
  { id: 'c2-4', subjectId: 'chemistry', paper: '2nd Paper', number: 4, name: 'Electrochemistry', nameBn: 'তড়িৎ রসায়ন', bankChapterId: 'chem-electro-quant' },
  { id: 'c2-5', subjectId: 'chemistry', paper: '2nd Paper', number: 5, name: 'Economic Chemistry', nameBn: 'অর্থনৈতিক রসায়ন' },

  // HIGHER MATH 1ST PAPER
  { id: 'm1-1', subjectId: 'higher_math', paper: '1st Paper', number: 1, name: 'Matrices and Determinants', nameBn: 'ম্যাট্রিক্স ও নির্ণায়ক', bankChapterId: 'math-matrix-stline' },
  { id: 'm1-2', subjectId: 'higher_math', paper: '1st Paper', number: 2, name: 'Vectors', nameBn: 'ভেক্টর' },
  { id: 'm1-3', subjectId: 'higher_math', paper: '1st Paper', number: 3, name: 'Straight Lines', nameBn: 'সরলরেখা', bankChapterId: 'math-matrix-stline' },
  { id: 'm1-4', subjectId: 'higher_math', paper: '1st Paper', number: 4, name: 'Circles', nameBn: 'বৃত্ত' },
  { id: 'm1-5', subjectId: 'higher_math', paper: '1st Paper', number: 5, name: 'Permutations and Combinations', nameBn: 'বিন্যাস ও সমাবেশ' },
  { id: 'm1-6', subjectId: 'higher_math', paper: '1st Paper', number: 6, name: 'Trigonometric Ratios', nameBn: 'ত্রিকোণমিতিক অনুপাত' },
  { id: 'm1-7', subjectId: 'higher_math', paper: '1st Paper', number: 7, name: 'Trigonometric Ratios of Associated Angles', nameBn: 'সংযুক্ত কোণের ত্রিকোণমিতিক অনুপাত' },
  { id: 'm1-8', subjectId: 'higher_math', paper: '1st Paper', number: 8, name: 'Functions and Graphs of Functions', nameBn: 'ফাংশন ও ফাংশনের লেখচিত্র' },
  { id: 'm1-9', subjectId: 'higher_math', paper: '1st Paper', number: 9, name: 'Differentiation', nameBn: 'অন্তরীকরণ', bankChapterId: 'math-diff-int' },
  { id: 'm1-10', subjectId: 'higher_math', paper: '1st Paper', number: 10, name: 'Integration', nameBn: 'যোগজীকরণ', bankChapterId: 'math-diff-int' },

  // HIGHER MATH 2ND PAPER
  { id: 'm2-1', subjectId: 'higher_math', paper: '2nd Paper', number: 1, name: 'Real Numbers and Inequalities', nameBn: 'বাস্তব সংখ্যা ও অসমতা' },
  { id: 'm2-2', subjectId: 'higher_math', paper: '2nd Paper', number: 2, name: 'Linear Programming', nameBn: 'যোগাশ্রয়ী প্রোগ্রাম' },
  { id: 'm2-3', subjectId: 'higher_math', paper: '2nd Paper', number: 3, name: 'Complex Numbers', nameBn: 'জটিল সংখ্যা', bankChapterId: 'math-complex-poly' },
  { id: 'm2-4', subjectId: 'higher_math', paper: '2nd Paper', number: 4, name: 'Polynomials and Polynomial Equations', nameBn: 'বহুপদী ও বহুপদী সমীকরণ', bankChapterId: 'math-complex-poly' },
  { id: 'm2-5', subjectId: 'higher_math', paper: '2nd Paper', number: 5, name: 'Binomial Expansion', nameBn: 'দ্বিপদী বিস্তৃতি' },
  { id: 'm2-6', subjectId: 'higher_math', paper: '2nd Paper', number: 6, name: 'Conics', nameBn: 'কনিক', bankChapterId: 'math-conics-prob' },
  { id: 'm2-7', subjectId: 'higher_math', paper: '2nd Paper', number: 7, name: 'Inverse Trigonometric Functions & Equations', nameBn: 'বিপরীত ত্রিকোণমিতিক ফাংশন ও সমীকরণ' },
  { id: 'm2-8', subjectId: 'higher_math', paper: '2nd Paper', number: 8, name: 'Statics', nameBn: 'স্থিতিবিদ্যা' },
  { id: 'm2-9', subjectId: 'higher_math', paper: '2nd Paper', number: 9, name: 'Motion of Particles in a Plane', nameBn: 'সমতলে বস্তুকণার গতি' },
  { id: 'm2-10', subjectId: 'higher_math', paper: '2nd Paper', number: 10, name: 'Measures of Dispersion and Probability', nameBn: 'বিস্তার পরিমাপ ও সম্ভাবনা', bankChapterId: 'math-conics-prob' },

  // BIOLOGY 1ST PAPER (BOTANY)
  { id: 'b1-1', subjectId: 'biology', paper: '1st Paper', number: 1, name: 'Cell and Its Structure', nameBn: 'কোষ ও এর গঠন', bankChapterId: 'bio-cell-division' },
  { id: 'b1-2', subjectId: 'biology', paper: '1st Paper', number: 2, name: 'Cell Division', nameBn: 'কোষ বিভাজন', bankChapterId: 'bio-cell-division' },
  { id: 'b1-3', subjectId: 'biology', paper: '1st Paper', number: 3, name: 'Cell Chemistry', nameBn: 'কোষ রসায়ন' },
  { id: 'b1-4', subjectId: 'biology', paper: '1st Paper', number: 4, name: 'Microorganisms', nameBn: 'অণুজীব' },
  { id: 'b1-7', subjectId: 'biology', paper: '1st Paper', number: 7, name: 'Gymnosperms and Angiosperms', nameBn: 'নগ্নবীজী ও আবৃতবীজী উদ্ভিদ' },
  { id: 'b1-8', subjectId: 'biology', paper: '1st Paper', number: 8, name: 'Tissue and Tissue System', nameBn: 'টিস্যু ও টিস্যুতন্ত্র' },
  { id: 'b1-9', subjectId: 'biology', paper: '1st Paper', number: 9, name: 'Plant Physiology', nameBn: 'উদ্ভিদ শারীরতত্ত্ব', bankChapterId: 'bio-physiology' },
  { id: 'b1-10', subjectId: 'biology', paper: '1st Paper', number: 10, name: 'Plant Reproduction', nameBn: 'উদ্ভিদ প্রজনন' },
  { id: 'b1-11', subjectId: 'biology', paper: '1st Paper', number: 11, name: 'Biotechnology', nameBn: 'জীবপ্রযুক্তি' },

  // BIOLOGY 2ND PAPER (ZOOLOGY)
  { id: 'b2-1', subjectId: 'biology', paper: '2nd Paper', number: 1, name: 'Animal Diversity and Classification', nameBn: 'প্রাণীর বিভিন্নতা ও শ্রেণিবিন্যাস' },
  { id: 'b2-2', subjectId: 'biology', paper: '2nd Paper', number: 2, name: 'Introduction to Animals (Hydra, Grasshopper, Rui Fish)', nameBn: 'প্রাণীর পরিচিতি (হাইড্রা, ঘাসফড়িং, রুই মাছ)' },
  { id: 'b2-3', subjectId: 'biology', paper: '2nd Paper', number: 3, name: 'Human Physiology: Digestion and Absorption', nameBn: 'মানব শারীরতত্ত্ব: পরিপাক ও শোষণ' },
  { id: 'b2-4', subjectId: 'biology', paper: '2nd Paper', number: 4, name: 'Human Physiology: Blood and Circulation', nameBn: 'মানব শারীরতত্ত্ব: রক্ত ও সঞ্চালন', bankChapterId: 'bio-human' },
  { id: 'b2-5', subjectId: 'biology', paper: '2nd Paper', number: 5, name: 'Human Physiology: Breathing and Respiration', nameBn: 'মানব শারীরতত্ত্ব: শ্বসন ও শ্বাসক্রিয়া' },
  { id: 'b2-6', subjectId: 'biology', paper: '2nd Paper', number: 6, name: 'Human Physiology: Waste and Excretion', nameBn: 'মানব শারীরতত্ত্ব: বর্জ্য ও নিষ্কাশন' },
  { id: 'b2-7', subjectId: 'biology', paper: '2nd Paper', number: 7, name: 'Human Physiology: Locomotion and Organ Movement', nameBn: 'মানব শারীরতত্ত্ব: চলন ও অঙ্গচালনা' },
  { id: 'b2-8', subjectId: 'biology', paper: '2nd Paper', number: 8, name: 'Human Physiology: Coordination and Control', nameBn: 'মানব শারীরতত্ত্ব: সমন্বয় ও নিয়ন্ত্রণ' },
  { id: 'b2-11', subjectId: 'biology', paper: '2nd Paper', number: 11, name: 'Genetics and Evolution', nameBn: 'জিনতত্ত্ব ও বিবর্তন', bankChapterId: 'bio-genetics' },

  // ICT (COMBINED)
  { id: 'ict-1', subjectId: 'ict', paper: 'Combined', number: 1, name: 'ICT: World and Bangladesh Perspective', nameBn: 'তথ্য ও যোগাযোগ প্রযুক্তি: বিশ্ব ও বাংলাদেশ প্রেক্ষিত' },
  { id: 'ict-2', subjectId: 'ict', paper: 'Combined', number: 2, name: 'Communication Systems and Networking', nameBn: 'কমিউনিকেশন সিস্টেমস ও নেটওয়ার্কিং' },
  { id: 'ict-3', subjectId: 'ict', paper: 'Combined', number: 3, name: 'Number Systems and Digital Devices', nameBn: 'সংখ্যা পদ্ধতি ও ডিজিটাল ডিভাইস', bankChapterId: 'ict-number-logic' },
  { id: 'ict-4', subjectId: 'ict', paper: 'Combined', number: 4, name: 'Introduction to Web Design and HTML', nameBn: 'ওয়েব ডিজাইন পরিচিতি ও HTML', bankChapterId: 'ict-html-sql' },
  { id: 'ict-5', subjectId: 'ict', paper: 'Combined', number: 5, name: 'Programming Language (C)', nameBn: 'প্রোগ্রামিং ভাষা (C)', bankChapterId: 'ict-c-prog' },
  { id: 'ict-6', subjectId: 'ict', paper: 'Combined', number: 6, name: 'Database Management System (SQL)', nameBn: 'ডেটাবেজ ম্যানেজমেন্ট সিস্টেম (SQL)', bankChapterId: 'ict-sql' },

  // BANGLA 1ST & 2ND PAPER
  { id: 'bn1-1', subjectId: 'bangla', paper: '1st Paper', number: 1, name: 'Prose (গদ্য): অপরিচিতা, বিলাসী, আমার পথ, মানব-কল্যাণ, মাসি-পিসি, বায়ান্নর দিনগুলো, রেইনকোট', nameBn: 'গদ্য (অপরিচিতা, বিলাসী, আমার পথ, মাসি-পিসি, বায়ান্নর দিনগুলো, রেইনকোট)', bankChapterId: 'bn-prose' },
  { id: 'bn1-2', subjectId: 'bangla', paper: '1st Paper', number: 2, name: 'Poetry (পদ্য): সোনার তরী, বিদ্রোহী, প্রতিদান, তাহারেই পড়ে মনে, আঠারো বছর বয়স, ফেব্রুয়ারি ১৯৬৯', nameBn: 'পদ্য (সোনার তরী, বিদ্রোহী, প্রতিদান, তাহারেই পড়ে মনে, আঠারো বছর বয়স)', bankChapterId: 'bn-poetry' },
  { id: 'bn1-3', subjectId: 'bangla', paper: '1st Paper', number: 3, name: 'Novel: লালসালু (Lalsalu)', nameBn: 'উপন্যাস: লালসালু' },
  { id: 'bn1-4', subjectId: 'bangla', paper: '1st Paper', number: 4, name: 'Drama: সিরাজউদ্দৌলা (Sirajuddaula)', nameBn: 'নাটক: সিরাজউদ্দৌলা' },
  { id: 'bn2-1', subjectId: 'bangla', paper: '2nd Paper', number: 1, name: 'Bangla Pronunciation Rules (উচ্চারণের নিয়ম)', nameBn: 'বাংলা উচ্চারণের নিয়ম', bankChapterId: 'bn-grammar' },
  { id: 'bn2-2', subjectId: 'bangla', paper: '2nd Paper', number: 2, name: 'Bangla Spelling Rules (বানানের নিয়ম)', nameBn: 'বাংলা বানানের নিয়ম', bankChapterId: 'bn-grammar' },
  { id: 'bn2-3', subjectId: 'bangla', paper: '2nd Paper', number: 3, name: 'Word Formation & Samas (সমাস ও প্রত্যয়)', nameBn: 'ব্যাকরণিক শব্দশ্রেণি, সমাস ও প্রত্যয়', bankChapterId: 'bn-grammar' },
  { id: 'bn2-4', subjectId: 'bangla', paper: '2nd Paper', number: 4, name: 'Syntax & Sentence Transformation (বাক্যতত্ত্ব)', nameBn: 'বাক্যতত্ত্ব ও বাক্য রূপান্তর', bankChapterId: 'bn-writing' },

  // ENGLISH 1ST & 2ND PAPER
  { id: 'en1-1', subjectId: 'english', paper: '1st Paper', number: 1, name: 'Reading Comprehension & Vocabulary', nameBn: 'রিডিং কম্প্রিহেনশন ও ভোকাবুলারি', bankChapterId: 'en-reading' },
  { id: 'en1-2', subjectId: 'english', paper: '1st Paper', number: 2, name: 'Cloze Test (With & Without Clues)', nameBn: 'ক্লোজ টেস্ট ও রিঅ্যারেঞ্জ' },
  { id: 'en2-1', subjectId: 'english', paper: '2nd Paper', number: 1, name: 'Prepositions & Special Phrases', nameBn: 'Prepositions ও Special Phrases', bankChapterId: 'en-prep-phrases' },
  { id: 'en2-2', subjectId: 'english', paper: '2nd Paper', number: 2, name: 'Completing Sentences', nameBn: 'Completing Sentences', bankChapterId: 'en-verbs-modifiers' },
  { id: 'en2-3', subjectId: 'english', paper: '2nd Paper', number: 3, name: 'Right Form of Verbs', nameBn: 'Right Form of Verbs', bankChapterId: 'en-verbs-modifiers' },
  { id: 'en2-4', subjectId: 'english', paper: '2nd Paper', number: 4, name: 'Narration (Direct to Indirect)', nameBn: 'Narration (Direct & Indirect)' },
  { id: 'en2-5', subjectId: 'english', paper: '2nd Paper', number: 5, name: 'Modifiers & Sentence Connectors', nameBn: 'Modifiers ও Sentence Connectors', bankChapterId: 'en-connectors' },
];
