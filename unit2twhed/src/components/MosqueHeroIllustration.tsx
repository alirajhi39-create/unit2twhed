"use client";

import {
  calcPercent,
  calcStars,
  formatDateGregorianAr,
  formatDateHijriAr,
  getGradeLabel,
  GRADE_TITLE,
  HERO_TITLE_BADGE,
  LESSON_SHORT_TITLE,
  SUBJECT_TITLE,
  UNIT_LABEL,
} from "@/lib/lesson-data";

export function MosqueHeroIllustration({ className = "" }: { className?: string }) {
  const PILLARS = [
    { icon: "☝️", label: "الشَّهَادَتَانِ", color: "#0b4f3f", bg: "#ffd56a" },
    { icon: "🕌", label: "الصَّلَاةُ", color: "#ffffff", bg: "#14959c" },
    { icon: "💰", label: "الزَّكَاةُ", color: "#0b4f3f", bg: "#e9b949" },
    { icon: "🌙", label: "صَوْمُ رَمَضَانَ", color: "#ffffff", bg: "#0f766e" },
    { icon: "🕋", label: "الحَجُّ", color: "#0b4f3f", bg: "#f6d38b" },
  ];

  return (
    <svg
      viewBox="0 0 800 560"
      className={className}
      role="img"
      aria-label="رسم توضيحي لمسجد بقبة ذهبية وأمامه خمسة أعمدة ترمز إلى أركان الإسلام الخمسة"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="u2-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e0f7f6" />
          <stop offset="60%" stopColor="#fffbf0" />
          <stop offset="100%" stopColor="#fef0c7" />
        </linearGradient>
        <linearGradient id="u2-teal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#14959c" />
          <stop offset="100%" stopColor="#0f766e" />
        </linearGradient>
        <linearGradient id="u2-deep" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f766e" />
          <stop offset="100%" stopColor="#0b4f3f" />
        </linearGradient>
        <linearGradient id="u2-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffd56a" />
          <stop offset="100%" stopColor="#d4a017" />
        </linearGradient>
      </defs>

      <rect width="800" height="560" rx="40" fill="url(#u2-sky)" />

      {/* نجوم متلألئة */}
      {[70, 150, 240, 340, 460, 560, 650, 740, 100, 700].map((x, i) => {
        const y = 40 + (i % 4) * 30;
        return (
          <path
            key={i}
            d={`M${x} ${y} l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z`}
            fill="#d4a017"
          >
            <animate
              attributeName="opacity"
              values="0.3;1;0.3"
              dur="2.6s"
              begin={`${(i % 5) * 0.5}s`}
              repeatCount="indefinite"
            />
          </path>
        );
      })}

      {/* هلال */}
      <path d="M640 56 A56 56 0 1 0 640 168 A62 62 0 0 1 640 56 Z" fill="url(#u2-gold)" />

      {/* مسجد بقبة ذهبية */}
      <g>
        <rect x="130" y="215" width="42" height="185" rx="8" fill="url(#u2-teal)" />
        <path d="M126 217 A25 27 0 0 1 176 217 Z" fill="url(#u2-deep)" />
        <circle cx="151" cy="188" r="5" fill="#d4a017" />
        <rect x="628" y="215" width="42" height="185" rx="8" fill="url(#u2-teal)" />
        <path d="M624 217 A25 27 0 0 1 674 217 Z" fill="url(#u2-deep)" />
        <circle cx="649" cy="188" r="5" fill="#d4a017" />

        <rect x="175" y="275" width="450" height="125" rx="12" fill="url(#u2-teal)" />
        <rect x="190" y="264" width="420" height="14" rx="6" fill="#d4a017" />
        <path d="M190 268 A210 140 0 0 1 610 268 Z" fill="url(#u2-gold)" />
        <line x1="400" y1="104" x2="400" y2="132" stroke="#b8860b" strokeWidth="5" />
        <path d="M400 88 A12 12 0 1 0 400 112 A13 13 0 0 1 400 88 Z" fill="#d4a017" />
        <path d="M368 400 V338 A32 32 0 0 1 432 338 V400 Z" fill="#0b4f3f" />
        <path d="M376 400 V342 A24 24 0 0 1 424 342 V400 Z" fill="#e9b949" />
      </g>

      {/* أرضية */}
      <ellipse cx="400" cy="415" rx="330" ry="14" fill="#0b4f3f" opacity="0.1" />
      <rect x="0" y="400" width="800" height="160" fill="#fdf3d8" />
      <path d="M0 400 H800 V418 Q600 406 400 414 T0 410 Z" fill="#f7e3b0" />

      {/* خمسة أعمدة: أركان الإسلام */}
      <g fontFamily="Cairo, sans-serif" fontWeight="900" textAnchor="middle">
        {PILLARS.map((p, i) => {
          const x = 105 + i * 148;
          return (
            <g key={p.label}>
              {/* قاعدة وعمود */}
              <rect x={x - 52} y="418" width="104" height="20" rx="6" fill="#0b4f3f" />
              <rect x={x - 42} y="438" width="84" height="86" rx="8" fill={p.bg} stroke="#b8860b" strokeWidth="2.5" />
              <rect x={x - 50} y="524" width="100" height="16" rx="6" fill="#0b4f3f" />
              {/* الرقم والأيقونة والاسم */}
              <circle cx={x} cy="462" r="17" fill="#ffffff" stroke={p.bg} strokeWidth="2.5" />
              <text x={x} y="468" fontSize="18">{p.icon}</text>
              <text x={x} y="500" fontSize="14.5" fill={p.color}>
                {p.label}
              </text>
              <text x={x} y="516" fontSize="11" fill={p.color} opacity="0.85">
                الرُّكْنُ {["الأَوَّلُ", "الثَّانِي", "الثَّالِثُ", "الرَّابِعُ", "الخَامِسُ"][i]}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

export function MosqueCertificate({
  name,
  classroom,
  score,
  maxScore,
  date,
  schoolName,
  teacherName,
  subjectTitle = SUBJECT_TITLE,
  gradeTitle = GRADE_TITLE,
  unitLabel = UNIT_LABEL,
  lessonShortTitle = LESSON_SHORT_TITLE,
  heroBadge = HERO_TITLE_BADGE,
}: {
  name: string;
  classroom: string;
  score: number;
  maxScore: number;
  date: Date;
  schoolName: string;
  teacherName: string;
  subjectTitle?: string;
  gradeTitle?: string;
  unitLabel?: string;
  lessonShortTitle?: string;
  heroBadge?: string;
}) {
  const percent = calcPercent(score, maxScore);
  const stars = calcStars(score, maxScore);
  const hijri = formatDateHijriAr(date);
  const gregorian = formatDateGregorianAr(date);

  return (
    <div id="certificate-wrap" className="w-full">
      <style>{`
        @media print {
          @page { size: A4 landscape; margin: 8mm; }
          #certificate-wrap { width: 272mm !important; max-width: 272mm !important; margin: 0 auto !important; }
          #certificate { box-shadow: none !important; }
        }
      `}</style>

      <div
        id="certificate"
        dir="rtl"
        className="relative mx-auto aspect-[1.414/1] w-full overflow-hidden rounded-3xl border-8 border-[#d49b1f] bg-[#fffbf2] text-[#0b4f3f] shadow-2xl"
        style={{
          printColorAdjust: "exact",
          WebkitPrintColorAdjust: "exact",
        }}
      >
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="u2-cert-geo"
              width="64"
              height="64"
              patternUnits="userSpaceOnUse"
            >
              <g
                fill="none"
                stroke="#d49b1f"
                strokeOpacity="0.22"
                strokeWidth="1.2"
              >
                <rect x="16" y="16" width="32" height="32" />
                <rect
                  x="16"
                  y="16"
                  width="32"
                  height="32"
                  transform="rotate(45 32 32)"
                />
                <circle cx="32" cy="32" r="6" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#u2-cert-geo)" />
        </svg>

        <div className="pointer-events-none absolute inset-3 rounded-2xl border-2 border-[#d49b1f]" />
        <div className="pointer-events-none absolute inset-5 rounded-xl border border-[#0f766e]/40" />

        <div className="relative z-10 flex h-full flex-col items-center justify-between px-8 py-6 text-center sm:px-14 sm:py-10">
          <div>
            <p className="text-base font-black text-[#0f766e] sm:text-xl">
              🕌 {schoolName}
            </p>
            <p className="text-xs font-bold text-slate-500 sm:text-sm">
              {subjectTitle} • {gradeTitle} • {unitLabel}
            </p>
          </div>

          <div className="space-y-1 sm:space-y-2">
            <h2 className="font-amiri text-3xl font-bold text-[#b87e1b] sm:text-5xl">
              شَهَادَةُ شُكْرٍ وَتَقْدِيرٍ
            </h2>
            <p className="text-sm font-bold text-[#0b4f3f] sm:text-lg">
              تَفْخَرُ إِدَارَةُ المَدْرَسَةِ وَمُعَلِّمُ المَادَّةِ بِتَكْرِيمِ الطَّالِبِ:
            </p>
            <p className="mx-auto inline-block rounded-2xl border-2 border-[#d49b1f]/60 bg-white/90 px-8 py-2 font-amiri text-2xl font-bold text-[#0b4f3f] shadow-sm sm:text-4xl">
              {name || "بطل أركان الإسلام"}
            </p>
            <p className="text-xs font-extrabold text-slate-600 sm:text-base">
              الفصل: <span className="text-[#0f766e]">{classroom}</span> • لإتقانه
              درس {unitLabel}:{" "}
              <span className="font-black text-[#0b4f3f]">
                «{lessonShortTitle}»
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="rounded-full bg-[#e6f7f5] px-4 py-1.5 text-xs font-black text-[#0b4f3f] sm:text-base">
              🏅 اللقب: {heroBadge}
            </span>
            <span className="rounded-full bg-[#fef3db] px-4 py-1.5 text-xs font-black text-[#92600e] sm:text-base">
              📊 النتيجة: {score} / {maxScore} ({percent}% — {getGradeLabel(percent)})
            </span>
            <span className="text-lg sm:text-2xl">{"⭐".repeat(stars)}</span>
          </div>

          <div className="flex w-full items-end justify-between border-t border-[#d49b1f]/30 pt-3 text-xs font-bold text-slate-600 sm:text-sm">
            <div className="text-right">
              <p>📅 التاريخ الهجري: {hijri}</p>
              <p>🗓️ الموافق: {gregorian}</p>
            </div>
            <div className="text-left">
              <p className="font-black text-[#0b4f3f]">إشراف المعلم</p>
              <p className="text-[#0f766e]">{teacherName}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
