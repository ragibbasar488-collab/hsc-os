import {
  AlertCircle,
  CheckCircle2,
  Download,
  ExternalLink,
  FileCheck2,
  Loader2,
  Printer,
  RefreshCw,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { timedFetch } from '../lib/perfDiagnostics';

export interface BoardSubjectRow {
  code: string;
  name: string;
  theory: string;
  practical: string;
  mcq: string;
  total: string;
  grade: string;
}

export interface OfficialBoardRecord {
  exam: string;
  year: string;
  boardCode: string;
  boardName: string;
  rollNo: string;
  regNo: string;
  name: string;
  fatherName: string;
  motherName: string;
  group: string;
  studentType: string;
  gender: string;
  result: string;
  gpa: string;
  dob: string;
  session: string;
  instituteName: string;
  eiin: string;
  showMarks: boolean;
  totalOnly: boolean;
  subjects: BoardSubjectRow[];
  continuousAssessment: BoardSubjectRow[];
  fetchedAt: string;
}

interface BoardResultPortalProps {
  isBn?: boolean;
  defaultExam?: 'hsc' | 'ssc';
}

const EXAM_OPTIONS: Array<{ value: 'hsc' | 'ssc' | 'jsc' | 'dibs'; en: string; bn: string }> = [
  { value: 'hsc', en: 'HSC / Alim / Equivalent', bn: 'HSC / আলিম / সমমান' },
  { value: 'ssc', en: 'SSC / Dakhil / Equivalent', bn: 'SSC / দাখিল / সমমান' },
  { value: 'jsc', en: 'JSC / JDC', bn: 'JSC / JDC' },
  { value: 'dibs', en: 'DIBS (Diploma in Business Studies)', bn: 'DIBS (ডিপ্লোমা ইন বিজনেস স্টাডিজ)' },
];

const BOARD_OPTIONS: Array<{ value: string; en: string; bn: string }> = [
  { value: 'dhaka', en: 'Dhaka', bn: 'ঢাকা' },
  { value: 'chittagong', en: 'Chattogram', bn: 'চট্টগ্রাম' },
  { value: 'rajshahi', en: 'Rajshahi', bn: 'রাজশাহী' },
  { value: 'comilla', en: 'Cumilla', bn: 'কুমিল্লা' },
  { value: 'jessore', en: 'Jashore', bn: 'যশোর' },
  { value: 'sylhet', en: 'Sylhet', bn: 'সিলেট' },
  { value: 'barisal', en: 'Barishal', bn: 'বরিশাল' },
  { value: 'dinajpur', en: 'Dinajpur', bn: 'দিনাজপুর' },
  { value: 'mymensingh', en: 'Mymensingh', bn: 'ময়মনসিংহ' },
  { value: 'madrasah', en: 'Madrasah', bn: 'মাদ্রাসা বোর্ড' },
  { value: 'tec', en: 'Technical (BTEB)', bn: 'কারিগরি শিক্ষা বোর্ড' },
];

function examDisplayLabel(examCode: string): string {
  const found = EXAM_OPTIONS.find((x) => x.value === examCode.toLowerCase());
  return found ? found.en : examCode.toUpperCase();
}

export function BoardResultPortal({ isBn = false, defaultExam = 'hsc' }: BoardResultPortalProps) {
  const currentYear = new Date().getFullYear();
  const yearOptions = useMemo(() => {
    const arr: string[] = [];
    for (let y = currentYear; y >= 1996; y -= 1) {
      arr.push(String(y));
    }
    return arr;
  }, [currentYear]);

  const [exam, setExam] = useState<'hsc' | 'ssc' | 'jsc' | 'dibs'>(defaultExam);
  const [year, setYear] = useState<string>(String(currentYear - 1 >= 1996 ? currentYear - 1 : currentYear));
  const [board, setBoard] = useState<string>('dhaka');
  const [roll, setRoll] = useState<string>('');
  const [reg, setReg] = useState<string>('');
  const [captchaInput, setCaptchaInput] = useState<string>('');

  const [sessionId, setSessionId] = useState<string>('');
  const [captchaDataUrl, setCaptchaDataUrl] = useState<string>('');
  const [officialOrigin, setOfficialOrigin] = useState<string>('https://www.educationboardresults.gov.bd');
  const [captchaLoading, setCaptchaLoading] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [noticeMsg, setNoticeMsg] = useState<string>('');
  const [record, setRecord] = useState<OfficialBoardRecord | null>(null);
  const [pdfNotice, setPdfNotice] = useState<string>('');

  const loadCaptchaSession = useCallback(async (existingSessionId?: string) => {
    setCaptchaLoading(true);
    setErrorMsg('');
    try {
      const qs = existingSessionId
        ? `?refreshSession=${encodeURIComponent(existingSessionId)}`
        : '';
      const res = await timedFetch(`/api/board-result/session${qs}`, {
        method: 'GET',
        headers: { Accept: 'application/json' },
      });
      const data = (await res.json()) as {
        ok?: boolean;
        sessionId?: string;
        captchaDataUrl?: string;
        officialOrigin?: string;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.sessionId || !data.captchaDataUrl) {
        setCaptchaDataUrl('');
        setSessionId('');
        setErrorMsg(
          data.error ||
            (isBn
              ? 'সরকারি শিক্ষা বোর্ডের ক্যাপচা লোড করা যায়নি। পুনরায় চেষ্টা করুন।'
              : 'Could not load CAPTCHA from official Bangladesh Education Board server.')
        );
        return;
      }
      setSessionId(data.sessionId);
      setCaptchaDataUrl(data.captchaDataUrl);
      if (data.officialOrigin) setOfficialOrigin(data.officialOrigin);
      setCaptchaInput('');
    } catch {
      setErrorMsg(
        isBn
          ? 'বোর্ড সার্ভারের সাথে সংযোগ স্থাপন করা যায়নি। কিছুক্ষণ পর চেষ্টা করুন।'
          : 'Unable to reach official Education Board result servers right now. Please try again.'
      );
    } finally {
      setCaptchaLoading(false);
    }
  }, [isBn]);

  useEffect(() => {
    void loadCaptchaSession();
  }, [loadCaptchaSession]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setNoticeMsg('');
    setPdfNotice('');

    const cleanRoll = roll.trim();
    const cleanReg = reg.trim();
    const cleanCaptcha = captchaInput.trim();

    if (!sessionId) {
      setErrorMsg(
        isBn
          ? 'ক্যাপচা সেশন প্রস্তুত নয়। অনুগ্রহ করে ক্যাপচা রিফ্রেশ করুন।'
          : 'CAPTCHA session not ready. Please reload the CAPTCHA image first.'
      );
      return;
    }
    if (!/^\d{4,12}$/.test(cleanRoll)) {
      setErrorMsg(
        isBn
          ? 'সঠিক ডিজিটের রোল নম্বর দিন (৪–১২ সংখ্যা)।'
          : 'Please enter a valid numeric Roll Number (4–12 digits).'
      );
      return;
    }
    if (Number(year) >= 2012 && !/^\d{4,16}$/.test(cleanReg)) {
      setErrorMsg(
        isBn
          ? 'সঠিক রেজিস্ট্রেশন নম্বর দিন (৪–১৬ সংখ্যা)।'
          : 'Please enter your valid Registration Number (4–16 digits).'
      );
      return;
    }
    if (!/^[a-zA-Z0-9]{3,10}$/.test(cleanCaptcha)) {
      setErrorMsg(
        isBn
          ? 'ছবিতে প্রদর্শিত ক্যাপচা কোডটি সঠিকভাবে লিখুন।'
          : 'Please enter the CAPTCHA characters shown in the verification image.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await timedFetch('/api/board-result/lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          sessionId,
          board,
          exam,
          year,
          roll: cleanRoll,
          reg: cleanReg,
          captcha: cleanCaptcha,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        officialOrigin?: string;
        captchaDataUrl?: string;
        notice?: string;
        record?: OfficialBoardRecord;
        error?: string;
      };

      if (data.captchaDataUrl) {
        setCaptchaDataUrl(data.captchaDataUrl);
      }
      setCaptchaInput('');

      if (!res.ok || !data.ok || !data.record) {
        setRecord(null);
        setErrorMsg(
          data.error ||
            (isBn
              ? 'ফলাফল পাওয়া যায়নি বা ক্যাপচা মিলেনি। অনুগ্রহ করে তথ্য ও ক্যাপচা যাচাই করে আবার চেষ্টা করুন।'
              : 'No official result matched those credentials or CAPTCHA expired. Please verify Roll, Reg & CAPTCHA.')
        );
        return;
      }

      if (data.officialOrigin) setOfficialOrigin(data.officialOrigin);
      setNoticeMsg(data.notice || '');
      setRecord(data.record);
    } catch {
      setErrorMsg(
        isBn
          ? 'বোর্ড সার্ভার থেকে ফলাফল আনার সময় নেটওয়ার্ক সমস্যা হয়েছে।'
          : 'Network error while querying official Education Board server.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDownloadMarksheetPdf = async () => {
    if (!record) return;
    setPdfNotice('');
    try {
      const { jsPDF } = await import('jspdf');
      const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 14;
      let y = 16;

      // Clean Official Header Frame
      doc.setFillColor(24, 24, 27);
      doc.rect(margin, y, pageWidth - margin * 2, 22, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      doc.text('MINISTRY OF EDUCATION · BANGLADESH EDUCATION BOARD', pageWidth / 2, y + 8.5, {
        align: 'center',
      });
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.text(
        `${examDisplayLabel(record.exam)} Official Result Copy — Passing Year ${record.year}`,
        pageWidth / 2,
        y + 15.5,
        { align: 'center' }
      );
      y += 28;

      // Candidate Information Grid
      doc.setTextColor(24, 24, 27);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.text('Candidate Summary', margin, y);
      y += 4;

      const infoRows: Array<[string, string, string, string]> = [
        ['Roll No', record.rollNo, 'Registration No', record.regNo || 'N/A'],
        ['Student Name', record.name, 'Board', record.boardName],
        ['Father Name', record.fatherName || 'N/A', 'Mother Name', record.motherName || 'N/A'],
        ['Group', record.group, 'Session', record.session],
        ['Type', record.studentType, 'Gender', record.gender],
        ['Date of Birth', record.dob || 'N/A', 'Result', record.gpa ? `${record.result} (GPA ${record.gpa})` : record.result],
      ];

      doc.setFontSize(8.5);
      const colWidths = [28, 63, 28, 63];
      for (const [k1, v1, k2, v2] of infoRows) {
        doc.setDrawColor(212, 212, 216);
        doc.rect(margin, y, colWidths[0], 7);
        doc.rect(margin + colWidths[0], y, colWidths[1], 7);
        doc.rect(margin + colWidths[0] + colWidths[1], y, colWidths[2], 7);
        doc.rect(margin + colWidths[0] + colWidths[1] + colWidths[2], y, colWidths[3], 7);

        doc.setFont('helvetica', 'bold');
        doc.text(k1, margin + 2, y + 4.7);
        doc.setFont('helvetica', 'normal');
        doc.text(String(v1 || 'N/A').slice(0, 34), margin + colWidths[0] + 2, y + 4.7);

        doc.setFont('helvetica', 'bold');
        doc.text(k2, margin + colWidths[0] + colWidths[1] + 2, y + 4.7);
        doc.setFont('helvetica', 'normal');
        doc.text(
          String(v2 || 'N/A').slice(0, 34),
          margin + colWidths[0] + colWidths[1] + colWidths[2] + 2,
          y + 4.7
        );
        y += 7;
      }

      // Institute Row
      doc.rect(margin, y, colWidths[0], 8);
      doc.rect(margin + colWidths[0], y, colWidths[1] + colWidths[2] + colWidths[3], 8);
      doc.setFont('helvetica', 'bold');
      doc.text('Institute', margin + 2, y + 5.2);
      doc.setFont('helvetica', 'normal');
      doc.text(String(record.instituteName || 'N/A').slice(0, 86), margin + colWidths[0] + 2, y + 5.2);
      y += 14;

      const drawSubjectSection = (title: string, rows: BoardSubjectRow[]) => {
        if (rows.length === 0) return;
        if (y > pageHeight - 36) {
          doc.addPage();
          y = 18;
        }
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10.5);
        doc.text(title, margin, y);
        y += 4;

        const showDetailed = record.showMarks && !record.totalOnly;
        const headers = showDetailed
          ? ['Code', 'Subject Name', 'Theory', 'Prac.', 'MCQ', 'Total', 'Grade']
          : record.showMarks
            ? ['Code', 'Subject Name', 'Total Marks', 'Grade']
            : ['Code', 'Subject Name', 'Grade'];
        const widths = showDetailed
          ? [22, 80, 18, 16, 16, 16, 14]
          : record.showMarks
            ? [24, 114, 24, 20]
            : [26, 132, 24];

        const drawHeaderRow = () => {
          doc.setFillColor(244, 244, 245);
          doc.setDrawColor(212, 212, 216);
          let x = margin;
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(8.2);
          headers.forEach((h, idx) => {
            doc.rect(x, y, widths[idx], 7, 'FD');
            doc.text(h, x + 2, y + 4.7);
            x += widths[idx];
          });
          y += 7;
        };

        drawHeaderRow();

        for (const r of rows) {
          if (y > pageHeight - 20) {
            doc.addPage();
            y = 16;
            drawHeaderRow();
          }
          const cells = showDetailed
            ? [r.code, r.name, r.theory || '-', r.practical || '-', r.mcq || '-', r.total || '-', r.grade || '-']
            : record.showMarks
              ? [r.code, r.name, r.total || '-', r.grade || '-']
              : [r.code, r.name, r.grade || '-'];

          let x = margin;
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(8);
          cells.forEach((val, idx) => {
            doc.rect(x, y, widths[idx], 6.5);
            const clipped = String(val || '-').slice(0, idx === 1 ? 52 : 14);
            if (idx === cells.length - 1) doc.setFont('helvetica', 'bold');
            doc.text(clipped, x + 2, y + 4.4);
            if (idx === cells.length - 1) doc.setFont('helvetica', 'normal');
            x += widths[idx];
          });
          y += 6.5;
        }
        y += 8;
      };

      drawSubjectSection('Subject-wise Grade / Marks Sheet', record.subjects);
      drawSubjectSection('Continuous Assessment', record.continuousAssessment);

      // Footer
      const footerY = pageHeight - 12;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(113, 113, 122);
      doc.text(
        `Source: ${officialOrigin} | Retrieved via HSC Ultimate OS at ${new Date(record.fetchedAt).toLocaleString()}`,
        margin,
        footerY
      );

      const safeFilename = `HSC-OS-${record.exam.toUpperCase()}-${record.year}-${record.boardCode}-${record.rollNo}-Marksheet.pdf`;
      doc.save(safeFilename);
      setPdfNotice(
        isBn
          ? `অফিসিয়াল রেজাল্ট PDF ডাউনলোড হয়েছে (${safeFilename})`
          : `Official result PDF saved (${safeFilename})`
      );
    } catch {
      setErrorMsg(
        isBn
          ? 'PDF তৈরি করতে সমস্যা হয়েছে। প্রিন্ট বাটন ব্যবহার করে PDF সেভ করুন।'
          : 'Unable to export PDF automatically. Use the Print button to save as PDF.'
      );
    }
  };

  return (
    <section className="space-y-6">
      {/* Header Panel */}
      <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/50 p-5 sm:p-7 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <p className="font-mono text-xs font-semibold text-violet-600 dark:text-violet-400 flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4" />
              <span>
                {isBn
                  ? 'সরাসরি বাংলাদেশ শিক্ষাবোর্ড সার্ভার (Verified Live Lookup)'
                  : 'Official Bangladesh Education Board Live Result Portal'}
              </span>
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              {isBn
                ? 'HSC ও SSC বোর্ড রেজাল্ট চেক এবং মার্কশিট ডাউনলোড'
                : 'HSC & SSC Board Result Checker + Marksheet PDF Download'}
            </h2>
          </div>
          <a
            href={officialOrigin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:border-violet-500"
          >
            <span>{officialOrigin.replace(/^https?:\/\//, '')}</span>
            <ExternalLink className="h-3.5 w-3.5 text-violet-500" />
          </a>
        </div>
        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-3xl">
          {isBn
            ? 'এখানে কোনো ভুয়া বা কাল্পনিক ফলাফল দেখানো হয় না। আপনার আসল রোল, রেজিস্ট্রেশন, বোর্ড এবং সরকারি ক্যাপচা দিয়ে সরাসরি শিক্ষাবোর্ডের অফিসিয়াল রেজাল্ট দেখে PDF মার্কশিট ডাউনলোড করুন।'
            : 'Every lookup queries the live Ministry of Education Bangladesh Web Based Result system with an authentic CAPTCHA check. Never simulated—only verified official results with full subject-wise PDF export.'}
        </p>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 sm:p-7 space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <label className="space-y-1.5 block">
            <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              {isBn ? 'পরীক্ষা (Examination) *' : 'Examination *'}
            </span>
            <select
              value={exam}
              onChange={(e) => setExam(e.target.value as 'hsc' | 'ssc' | 'jsc' | 'dibs')}
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2.5 text-sm text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500"
            >
              {EXAM_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {isBn ? opt.bn : opt.en}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1.5 block">
            <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              {isBn ? 'পাশের সাল (Year) *' : 'Passing Year *'}
            </span>
            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2.5 text-sm font-mono tabular-nums text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500"
            >
              {yearOptions.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1.5 block">
            <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              {isBn ? 'শিক্ষা বোর্ড (Board) *' : 'Education Board *'}
            </span>
            <select
              value={board}
              onChange={(e) => setBoard(e.target.value)}
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2.5 text-sm text-zinc-950 dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-violet-500"
            >
              {BOARD_OPTIONS.map((b) => (
                <option key={b.value} value={b.value}>
                  {isBn ? b.bn : b.en}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1.5 block">
            <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              {isBn ? 'রোল নম্বর (Roll No) *' : 'Roll Number *'}
            </span>
            <input
              type="text"
              inputMode="numeric"
              value={roll}
              onChange={(e) => setRoll(e.target.value.replace(/[^\d]/g, '').slice(0, 12))}
              placeholder={isBn ? 'যেমন: 123456' : 'e.g. 123456'}
              required
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2.5 text-sm font-mono tabular-nums text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </label>

          <label className="space-y-1.5 block">
            <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              {isBn ? 'রেজিস্ট্রেশন নম্বর (Reg No) *' : 'Registration Number *'}
            </span>
            <input
              type="text"
              inputMode="numeric"
              value={reg}
              onChange={(e) => setReg(e.target.value.replace(/[^\d]/g, '').slice(0, 16))}
              placeholder={isBn ? 'যেমন: 1910123456' : 'e.g. 1910123456'}
              required={Number(year) >= 2012}
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2.5 text-sm font-mono tabular-nums text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </label>

          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block">
              {isBn ? 'বোর্ড ক্যাপচা যাচাই (Security Key) *' : 'Official Board CAPTCHA *'}
            </span>
            <div className="flex items-center gap-2">
              <div className="h-[42px] min-w-[116px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white flex items-center justify-center overflow-hidden px-1">
                {captchaLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin text-violet-500" />
                ) : captchaDataUrl ? (
                  <img
                    src={captchaDataUrl}
                    alt="Official Education Board CAPTCHA code"
                    className="h-9 w-auto object-contain"
                  />
                ) : (
                  <span className="text-[11px] text-zinc-500">Unavailable</span>
                )}
              </div>
              <button
                type="button"
                onClick={() => void loadCaptchaSession(sessionId || undefined)}
                disabled={captchaLoading}
                title={isBn ? 'নতুন ক্যাপচা আনুন' : 'Refresh CAPTCHA'}
                className="btn-press h-[42px] px-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 hover:border-violet-500 disabled:opacity-50"
              >
                <RefreshCw className={`h-4 w-4 ${captchaLoading ? 'animate-spin' : ''}`} />
              </button>
              <input
                type="text"
                value={captchaInput}
                onChange={(e) => setCaptchaInput(e.target.value.replace(/[^a-zA-Z0-9]/g, '').slice(0, 10))}
                placeholder={isBn ? 'কোড লিখুন' : 'Enter digits'}
                required
                className="min-w-0 flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2.5 text-sm font-mono tabular-nums text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>
          </div>
        </div>

        {errorMsg && (
          <div className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/30 px-4 py-3 text-xs sm:text-sm text-rose-700 dark:text-rose-300 flex items-start gap-2.5">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
            {isBn
              ? 'ক্যাপচা না বুঝলে ডানপাশের রিফ্রেশ বাটনে চাপ দিন। আপনার কোনো রোল/রেজিস্ট্রেশন ডেটা সংরক্ষণ করা হয় না।'
              : 'Press refresh if the CAPTCHA image is unclear. Your Roll & Registration numbers are never stored.'}
          </p>
          <button
            type="submit"
            disabled={submitting || captchaLoading}
            className="btn-press inline-flex items-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-60 px-5 py-2.5 text-sm font-semibold text-white shadow-sm"
          >
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Search className="h-4 w-4" />
            )}
            <span>
              {submitting
                ? isBn
                  ? 'বোর্ড সার্ভার থেকে রেজাল্ট আনা হচ্ছে...'
                  : 'Fetching Official Result...'
                : isBn
                  ? 'অফিসিয়াল রেজাল্ট দেখুন'
                  : 'Get Official Result'}
            </span>
          </button>
        </div>
      </form>

      {/* Official Result Output + Downloadable Marksheet */}
      {record && (
        <article className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
            <div className="space-y-1">
              <p className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                <FileCheck2 className="h-4 w-4" />
                <span>
                  {examDisplayLabel(record.exam)} · {record.year} · {record.boardName}
                </span>
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-zinc-950 dark:text-zinc-50">
                {record.name}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadMarksheetPdf}
                className="btn-press inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-white"
              >
                <Download className="h-4 w-4" />
                <span>{isBn ? 'মার্কশিট PDF ডাউনলোড' : 'Download Marksheet PDF'}</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="btn-press inline-flex items-center gap-2 rounded-xl border border-zinc-300 dark:border-zinc-700 px-4 py-2.5 text-xs font-semibold text-zinc-800 dark:text-zinc-100 hover:border-violet-500"
              >
                <Printer className="h-4 w-4" />
                <span>{isBn ? 'প্রিন্ট' : 'Print'}</span>
              </button>
            </div>
          </div>

          {pdfNotice && (
            <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50 dark:bg-emerald-950/30 px-4 py-2.5 text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{pdfNotice}</span>
            </div>
          )}

          {noticeMsg && (
            <div className="rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50 dark:bg-amber-950/20 px-4 py-2.5 text-xs text-amber-800 dark:text-amber-300">
              {noticeMsg}
            </div>
          )}

          {/* Candidate Info Summary Table */}
          <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800">
            <table className="w-full text-left text-xs sm:text-sm">
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                <tr>
                  <th className="bg-zinc-50 dark:bg-zinc-900/70 px-3.5 py-2.5 font-semibold text-zinc-600 dark:text-zinc-300 w-36">
                    Roll No
                  </th>
                  <td className="px-3.5 py-2.5 font-mono tabular-nums font-semibold">
                    {record.rollNo}
                  </td>
                  <th className="bg-zinc-50 dark:bg-zinc-900/70 px-3.5 py-2.5 font-semibold text-zinc-600 dark:text-zinc-300 w-36">
                    Registration No
                  </th>
                  <td className="px-3.5 py-2.5 font-mono tabular-nums font-semibold">
                    {record.regNo}
                  </td>
                </tr>
                <tr>
                  <th className="bg-zinc-50 dark:bg-zinc-900/70 px-3.5 py-2.5 font-semibold text-zinc-600 dark:text-zinc-300">
                    Board
                  </th>
                  <td className="px-3.5 py-2.5">{record.boardName}</td>
                  <th className="bg-zinc-50 dark:bg-zinc-900/70 px-3.5 py-2.5 font-semibold text-zinc-600 dark:text-zinc-300">
                    Session
                  </th>
                  <td className="px-3.5 py-2.5 font-mono tabular-nums">{record.session}</td>
                </tr>
                {(record.fatherName || record.motherName) && (
                  <tr>
                    <th className="bg-zinc-50 dark:bg-zinc-900/70 px-3.5 py-2.5 font-semibold text-zinc-600 dark:text-zinc-300">
                      Father&apos;s Name
                    </th>
                    <td className="px-3.5 py-2.5">{record.fatherName || 'N/A'}</td>
                    <th className="bg-zinc-50 dark:bg-zinc-900/70 px-3.5 py-2.5 font-semibold text-zinc-600 dark:text-zinc-300">
                      Mother&apos;s Name
                    </th>
                    <td className="px-3.5 py-2.5">{record.motherName || 'N/A'}</td>
                  </tr>
                )}
                <tr>
                  <th className="bg-zinc-50 dark:bg-zinc-900/70 px-3.5 py-2.5 font-semibold text-zinc-600 dark:text-zinc-300">
                    Group
                  </th>
                  <td className="px-3.5 py-2.5">{record.group}</td>
                  <th className="bg-zinc-50 dark:bg-zinc-900/70 px-3.5 py-2.5 font-semibold text-zinc-600 dark:text-zinc-300">
                    Type / Gender
                  </th>
                  <td className="px-3.5 py-2.5">
                    {record.studentType} · {record.gender}
                  </td>
                </tr>
                <tr>
                  <th className="bg-zinc-50 dark:bg-zinc-900/70 px-3.5 py-2.5 font-semibold text-zinc-600 dark:text-zinc-300">
                    Result
                  </th>
                  <td className="px-3.5 py-2.5 font-bold text-emerald-600 dark:text-emerald-400 font-mono tabular-nums">
                    {record.gpa ? `${record.result} (GPA ${record.gpa})` : record.result}
                  </td>
                  <th className="bg-zinc-50 dark:bg-zinc-900/70 px-3.5 py-2.5 font-semibold text-zinc-600 dark:text-zinc-300">
                    Date of Birth
                  </th>
                  <td className="px-3.5 py-2.5 font-mono tabular-nums">{record.dob}</td>
                </tr>
                <tr>
                  <th className="bg-zinc-50 dark:bg-zinc-900/70 px-3.5 py-2.5 font-semibold text-zinc-600 dark:text-zinc-300">
                    Institute
                  </th>
                  <td colSpan={3} className="px-3.5 py-2.5 font-medium">
                    {record.instituteName}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Subject-wise Grade / Marks Sheet */}
          {record.subjects.length > 0 && (
            <div className="space-y-2.5">
              <h4 className="font-display text-base font-bold">
                {isBn ? 'বিষয়ভিত্তিক গ্রেড ও নম্বরপত্র' : 'Subject-wise Grade / Marks Sheet'}
              </h4>
              <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-zinc-50 dark:bg-zinc-900/70 text-zinc-700 dark:text-zinc-200">
                    <tr>
                      <th className="px-3.5 py-2.5 font-semibold">Code</th>
                      <th className="px-3.5 py-2.5 font-semibold">Subject</th>
                      {record.showMarks && !record.totalOnly && (
                        <>
                          <th className="px-3 py-2.5 font-semibold text-right">Theory</th>
                          <th className="px-3 py-2.5 font-semibold text-right">Practical</th>
                          <th className="px-3 py-2.5 font-semibold text-right">MCQ</th>
                        </>
                      )}
                      {record.showMarks && (
                        <th className="px-3 py-2.5 font-semibold text-right">Total</th>
                      )}
                      <th className="px-3.5 py-2.5 font-semibold text-center">Grade</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                    {record.subjects.map((sub, idx) => (
                      <tr key={`${sub.code}-${idx}`} className="hover:bg-zinc-50/70 dark:hover:bg-zinc-900/40">
                        <td className="px-3.5 py-2.5 font-mono tabular-nums text-zinc-600 dark:text-zinc-300">
                          {sub.code}
                        </td>
                        <td className="px-3.5 py-2.5 font-medium">{sub.name}</td>
                        {record.showMarks && !record.totalOnly && (
                          <>
                            <td className="px-3 py-2.5 font-mono tabular-nums text-right">
                              {sub.theory || '—'}
                            </td>
                            <td className="px-3 py-2.5 font-mono tabular-nums text-right">
                              {sub.practical || '—'}
                            </td>
                            <td className="px-3 py-2.5 font-mono tabular-nums text-right">
                              {sub.mcq || '—'}
                            </td>
                          </>
                        )}
                        {record.showMarks && (
                          <td className="px-3 py-2.5 font-mono tabular-nums text-right font-semibold">
                            {sub.total || '—'}
                          </td>
                        )}
                        <td className="px-3.5 py-2.5 text-center font-mono tabular-nums font-bold text-violet-700 dark:text-violet-300">
                          {sub.grade || '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {record.continuousAssessment.length > 0 && (
            <div className="space-y-2.5">
              <h4 className="font-display text-base font-bold">
                {isBn ? 'ধারাবাহিক মূল্যায়ন (Continuous Assessment)' : 'Continuous Assessment'}
              </h4>
              <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-zinc-50 dark:bg-zinc-900/70 text-zinc-700 dark:text-zinc-200">
                    <tr>
                      <th className="px-3.5 py-2.5 font-semibold">Code</th>
                      <th className="px-3.5 py-2.5 font-semibold">Subject</th>
                      {record.showMarks && (
                        <th className="px-3 py-2.5 font-semibold text-right">Total</th>
                      )}
                      <th className="px-3.5 py-2.5 font-semibold text-center">Grade</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                    {record.continuousAssessment.map((sub, idx) => (
                      <tr key={`ca-${sub.code}-${idx}`}>
                        <td className="px-3.5 py-2.5 font-mono tabular-nums text-zinc-600 dark:text-zinc-300">
                          {sub.code}
                        </td>
                        <td className="px-3.5 py-2.5 font-medium">{sub.name}</td>
                        {record.showMarks && (
                          <td className="px-3 py-2.5 font-mono tabular-nums text-right">
                            {sub.total || '—'}
                          </td>
                        )}
                        <td className="px-3.5 py-2.5 text-center font-mono tabular-nums font-bold text-violet-700 dark:text-violet-300">
                          {sub.grade || '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </article>
      )}
    </section>
  );
}
