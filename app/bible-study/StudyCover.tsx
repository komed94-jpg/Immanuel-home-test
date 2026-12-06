import type { ReactNode } from "react";
import styles from "./StudyCover.module.css";

type Theme = "forest" | "ink" | "clay" | "gold" | "sage" | "paper";

const motifs = {
  folio: <>
    <path d="M36 51h95c18 0 30 12 30 30v116H66c-18 0-30-12-30-30Zm95 0h66v117h-36" strokeWidth="2" />
    <path d="M52 70h73c13 0 22 9 22 22v84H74c-13 0-22-9-22-22Z" strokeWidth="2" />
    <path d="M73 95h48m-48 14h56m-56 14h48m-48 14h37m65-55h12m-12 14h12m-12 14h12m-12 14h12" strokeWidth="1.25" />
    <path d="M96 48v23m-11-11h22" stroke="var(--ink)" strokeWidth="2" />
  </>,
  dawn: <>
    <circle cx="154" cy="70" r="40" fill="var(--accent)" />
    <path d="M37 206V128a81 81 0 0 1 162 0v78" fill="var(--soft)" />
    <path d="M57 206v-75a61 61 0 0 1 122 0v75" fill="var(--paper)" />
    <path d="M78 206v-73a40 40 0 0 1 80 0v73" fill="currentColor" />
    <path d="M23 206h208M200 166l24-21m-16 41 32-13" />
    <circle cx="190" cy="192" r="23" fill="var(--accent)" stroke="var(--paper)" />
  </>,
  book: <>
    <path d="M20 61c39-13 70-10 100 16 29-26 61-29 100-16v126c-39-11-71-8-100 15-30-23-61-26-100-15Z" fill="var(--soft)" />
    <path d="M30 47c36-13 66-7 90 19 24-26 54-32 90-19v126c-36-11-66-4-90 17-24-21-54-28-90-17Z" fill="currentColor" />
    <path d="M120 66v124M47 79c21-6 42-2 54 6m-54 19c21-6 42-2 54 6m-54 19c21-6 42-2 54 6m39-50c12-8 33-12 54-6m-54 31c12-8 33-12 54-6m-54 31c12-8 33-12 54-6" stroke="var(--paper)" />
    <path d="M150 49h23v152l-11-11-12 11Z" fill="var(--accent)" stroke="none" />
  </>,
  page: <>
    <path d="M33 72 142 48l28 139-109 22Z" fill="var(--soft)" stroke="none" />
    <path d="M56 46h105l30 30v114H56Z" fill="currentColor" />
    <path d="M161 46v30h30M79 93h52m-52 24h80m-80 24h64" stroke="var(--paper)" />
    <path d="M130 171l66-71 16 15-67 71-22 8Z" fill="var(--accent)" stroke="var(--paper)" />
    <path d="M31 107v25m-13-12h26m164 28v27m-14-14h28" />
  </>,
  path: <>
    <path d="M133 128V79a39 39 0 0 1 78 0v49" fill="var(--accent)" />
    <path d="M151 128V81a21 21 0 0 1 42 0v47" fill="var(--paper)" />
    <path d="M171 124c-16 27-61 9-78 30s13 29-11 48" stroke="var(--accent)" strokeWidth="5" />
    <path d="m43 207 9-9m16-11 7-7m20-10 10-4m14-7 10-4m16-7 9-4m22-11 8-4m-107 89 7-9m17-10 5-7m23-8 10-5m10-8 9-4m19-8 8-5m18-9 6-4" stroke="var(--soft)" opacity=".85" />
    <path d="M28 166c28-7 56-15 77-21M151 169c28 9 45 8 69 1" />
    <circle cx="104" cy="47" r="8" fill="currentColor" stroke="none" />
  </>,
  lenses: <>
    <path d="M39 56h111v28H39Z" fill="var(--soft)" stroke="none" transform="rotate(-13 39 56)" />
    <path d="M28 120 201 67l9 29L37 149Z" fill="currentColor" />
    <path d="m48 115 4 13m17-19 5 15m17-21 3 10m17-16 5 15m17-21 3 10m17-16 5 15m17-21 3 10" stroke="var(--paper)" />
    <path d="M54 182c22 19 40-16 61-16 19 0 32 30 51 30 21 0 35-22 28-40-6-14-28-17-39-4" stroke="var(--accent)" strokeWidth="7" />
  </>,
  grace: <>
    <path d="M30 55h180v141H30Z" fill="var(--soft)" stroke="none" />
    <path d="M48 72h144v107H48Z" fill="var(--paper)" />
    <path d="M63 91h114m-114 14h114m-114 14h114m-114 14h114m-114 14h114m-114 14h114" stroke="var(--soft)" />
    <path d="M108 62h25v38h42v25h-42v69h-25v-69H67v-25h41Z" fill="var(--accent)" stroke="var(--paper)" strokeWidth="5" />
  </>,
  embrace: <>
    <path d="M31 180c7-78 41-128 85-128 34 0 55 25 58 55-22-20-53-24-82-6-28 17-43 43-50 76Z" fill="var(--soft)" stroke="none" />
    <path d="M212 188c-7-70-43-96-81-93-26 2-52 19-60 46 25-20 53-23 73-10 23 13 35 34 42 55Z" fill="var(--accent)" stroke="none" />
    <path d="M62 181c13-29 35-45 58-45 23 0 43 16 57 45" strokeWidth="5" />
    <path d="M56 188h127M120 146v35" />
    <circle cx="122" cy="114" r="9" fill="currentColor" stroke="none" />
  </>,
  growth: <>
    <path d="M37 189h31v-18h28v-19h28v-19h23v-18h23v-18h18V79h19V60h20" stroke="var(--soft)" strokeWidth="6" />
    <path d="M70 194c52-17 77-51 96-107" stroke="var(--accent)" strokeWidth="4" />
    <path d="M163 98c-17-5-29-22-26-37 21 5 30 20 26 37Zm-7 33c-21 1-39-12-41-27 21-3 36 9 41 27Zm12-38c19-4 38-22 39-46-24 7-39 23-39 46Zm-20 45c22 2 46-8 54-29-26-4-45 7-54 29Z" fill="currentColor" stroke="none" />
    <circle cx="199" cy="38" r="5" fill="var(--accent)" stroke="none" />
  </>,
  fellowship: <>
    <circle cx="90" cy="103" r="53" fill="var(--soft)" stroke="none" />
    <circle cx="150" cy="103" r="53" fill="var(--accent)" stroke="none" />
    <circle cx="120" cy="151" r="53" fill="var(--paper)" />
    <path d="M120 111v64m-23-41h46" strokeWidth="5" />
    <path d="M44 194h152" />
  </>,
  stone: <>
    <path d="M23 161h194m-174 22h142" stroke="var(--soft)" />
    <path d="M40 151v-31l52-44 51 44v31Z" fill="currentColor" />
    <path d="M76 151v-30h31v30Z" fill="var(--paper)" />
    <path d="m30 151 23 32h77l25-32Z" fill="var(--soft)" />
    <path d="m166 145 21-50 20 50Z" fill="var(--accent)" stroke="none" />
    <path d="M179 169h36m-44 17h51" stroke="var(--accent)" />
  </>,
  question: <>
    <path d="M66 55H39v126h27m106-126h28v126h-28" stroke="var(--soft)" strokeWidth="6" />
    <path d="M92 89c4-21 41-28 53-9 12 21-2 30-18 38-9 5-11 13-11 26" stroke="var(--accent)" strokeWidth="9" />
    <circle cx="116" cy="162" r="6" fill="currentColor" stroke="none" />
  </>,
  heart: <>
    <path d="M35 169V86l23-23h66v106Z" fill="var(--soft)" stroke="none" />
    <path d="M52 91h51m-51 18h41m-41 18h38" stroke="var(--paper)" />
    <path d="M145 174c-20-16-49-37-49-62 0-25 33-37 49-10 16-27 49-15 49 10 0 25-29 46-49 62Z" fill="var(--accent)" />
    <path d="m121 129 14 12 28-29" stroke="var(--paper)" strokeWidth="5" />
  </>,
  frames: <>
    <path d="M23 61h83v98H23Zm111 0h83v98h-83Z" fill="var(--soft)" stroke="none" />
    <circle cx="64" cy="110" r="28" stroke="currentColor" strokeWidth="4" />
    <circle cx="64" cy="110" r="16" stroke="currentColor" strokeWidth="3" />
    <path d="M158 118c7-34 41-34 39-4-2 26-33 25-31 0" stroke="var(--accent)" strokeWidth="5" />
    <path d="M31 177h64m49 0h65" />
  </>,
  cross: <>
    <path d="M39 174 93 141m14 48 6-44m47 43-20-39m65 26-45-35m-14-51 37-32" stroke="var(--soft)" strokeWidth="5" />
    <path d="M114 55v92m-36-57h72" stroke="var(--accent)" strokeWidth="10" />
    <circle cx="114" cy="54" r="5" fill="var(--ink)" stroke="none" />
  </>,
  covenant: <>
    <path d="M35 61h78v132H35Zm0 28h78m-78 26h78m-78 26h78m-78 26h78M61 61v132m26-132v132" stroke="var(--soft)" />
    <path d="M205 179h-58v-24l-13-1 4-23-12-7 10-14c0-31 16-47 37-47 21 0 36 20 36 45 0 17-5 34-17 45v26Z" fill="currentColor" />
    <path d="M144 183c11-13 21-15 31-10 13 7 26 0 37-12" stroke="var(--accent)" strokeWidth="6" />
    <circle cx="160" cy="109" r="4" fill="var(--paper)" stroke="none" />
  </>,
  circuit: <>
    <path d="M26 133h67v-24h56v-20h61M26 160h102v14h82M77 133V69h53" stroke="var(--soft)" strokeWidth="4" />
    <circle cx="26" cy="133" r="6" fill="currentColor" /><circle cx="26" cy="160" r="6" fill="currentColor" />
    <circle cx="130" cy="69" r="6" fill="var(--accent)" /><circle cx="210" cy="89" r="6" fill="var(--accent)" />
    <path d="M158 58h41v41h-41Z" fill="var(--accent)" stroke="none" />
    <path d="m164 78 9 9 17-20" stroke="var(--paper)" strokeWidth="4" />
    <path d="M147 126c17-9 31-7 43 4 12-11 26-13 43-4v45c-18-7-31-5-43 4-12-9-25-11-43-4Z" fill="currentColor" stroke="var(--paper)" />
    <path d="M190 130v45" stroke="var(--paper)" />
  </>,
} satisfies Record<string, ReactNode>;

// Original two-ink abstract plates. Korean titles remain live type.
const jacketMarks = {
  week: <>
    <path className={styles.tint} d="M46 158a83 83 0 0 1 166 0Z" />
    <path className={styles.inkShape} d="M68 158a61 61 0 0 1 122 0Z" />
    <path className={styles.negative} d="M39 152h182v11H39Z" />
    <path className={styles.fine} d="M19 168h206m-184 10h169m-127 13h106" />
    <circle cx="129" cy="92" r="3" className={styles.accentShape} />
  </>,
  canon: <>
    <path className={styles.tint} d="m36 177 55-128 95 42-49 123Z" />
    <path className={styles.inkShape} d="m43 168 69-111 86 57-67 107Z" />
    <path className={styles.negative} d="m52 172 66-104 8 6-65 104Z" />
    <path className={styles.cut} d="m69 184 67-106m-52 114 66-105m-52 114 66-105m-53 115 66-105" />
    <path className={styles.accentShape} d="m154 89 13 9-36 58 1-15-13 6Z" />
  </>,
  journal: <>
    <path className={styles.tint} d="M48 42h125v163H48Z" />
    <path className={styles.fine} d="M55 174h134m-134 10h134m-134 10h134" />
    <path className={styles.inkShape} d="M29 193c26-38 55-38 79-46 29-10 55-32 83-77l8 5c-23 45-52 74-83 89-32 15-56 17-76 41Z" />
    <path className={styles.fine} d="M31 206c27-26 64-33 85-45 37-22 57-48 77-83" />
    <circle cx="190" cy="57" r="5" className={styles.accentShape} />
  </>,
  pilgrimage: <>
    <path className={styles.tint} d="M112 47c49-9 82 20 88 54s-29 69-72 68-66-18-66-40 21-35 36-35 23 6 25 15Z" />
    <path className={styles.fine} d="M108 36c58-13 103 23 109 62 7 53-38 86-91 85-59-1-93-30-93-58 0-27 30-55 62-55 17 0 36 7 40 23M95 55c62-19 100 9 106 45 7 40-26 65-76 63-41-2-62-16-62-34s18-32 41-30" />
    <path className={styles.accentLine} d="M45 216c26-35 75-16 105-40 26-20 26-42 5-56-24-17-57-1-48 13" />
    <circle cx="107" cy="133" r="3" className={styles.accentShape} />
  </>,
  discern: <>
    <ellipse cx="94" cy="119" rx="48" ry="75" transform="rotate(-18 94 119)" className={styles.inkShape} />
    <ellipse cx="151" cy="119" rx="48" ry="75" transform="rotate(18 151 119)" className={styles.tint} />
    <path className={styles.negative} d="M120 62c21 31 27 81 0 114-22-33-22-80 0-114Z" />
    <path className={styles.fine} d="M121 46v145m-7 0h14" />
    <circle cx="121" cy="120" r="5" className={styles.accentShape} />
  </>,
  first: <>
    <path className={styles.inkShape} d="M39 53h167v135H39Z" />
    <path className={styles.negative} d="M113 54h14v132h-14ZM40 104h164v14H40Z" />
    <path className={styles.fine} d="M39 199h168m-147 9h127" />
    <path className={styles.accentShape} d="M113 103h14v15h-14Z" />
  </>,
  second: <>
    <path className={styles.tint} d="M45 188v-79a78 78 0 0 1 156 0v79Z" />
    <path className={styles.inkShape} d="M63 186v-70a60 60 0 0 1 120 0v70h-22v-70a38 38 0 0 0-76 0v70Z" />
    <path className={styles.fine} d="M95 187v-69a27 27 0 0 1 54 0v69M44 198h163" />
    <path className={styles.accentShape} d="M118 169h5v18h-5Z" />
  </>,
  stages: <>
    <path className={styles.tint} d="M45 156c-3-32 17-52 27-64 18-18 37-43 62-54 18-7 40 9 50 28 14 30-4 82-35 101-42 26-95 32-104-11Z" />
    <path className={styles.fine} d="M43 163c-10-24 11-52 29-71 23-24 37-43 63-54 23-10 43 9 53 31 12 28-3 72-32 95-34 27-102 31-113-1Zm25-13c-5-21 10-37 24-52 15-17 26-28 43-36 14-7 30 6 35 20 8 23-5 56-28 69-24 14-65 22-74-1Zm22-10c-4-12 6-26 14-35 13-15 20-19 31-24 12-5 19 4 21 16 3 16-8 32-22 41-15 10-38 15-44 2Z" />
    <path className={styles.accentLine} d="M76 199c13-15 22-30 32-47 10-19 19-36 32-50" />
  </>,
};

export type CoverSpec = {
  theme: Theme;
  motif: keyof typeof motifs;
  lines: readonly string[];
  detail?: string;
  label?: string;
  compact?: boolean;
  jacket?: keyof typeof jacketMarks;
};

const seriesTitle = ["그럼에도 불구하고,", "여전히 하나님은", "나를 사랑하신다"] as const;

export const courseCovers = {
  sunday: { jacket: "week", theme: "ink", motif: "dawn", lines: ["주일은", "무엇을 하는", "날인가"], detail: "부활 · 말씀 · 교제 · 섬김", label: "5과 · 학생용" },
  reading: { jacket: "canon", theme: "sage", motif: "book", lines: ["성경읽기"], detail: "창세기부터 요한계시록까지", label: "365일 · 66권" },
  practice: { jacket: "journal", theme: "clay", motif: "page", lines: ["예수님을", "사랑한다고", "말했다"], detail: "읽기 · 질문 · 기록 · 순종", label: "8주 말씀 습관" },
  way: { jacket: "pilgrimage", theme: "forest", motif: "path", lines: ["임마누엘의 길"], detail: "우리와 함께하시는 하나님", label: "12개 신앙고백" },
  discernment: { jacket: "discern", theme: "gold", motif: "lenses", lines: ["분별에서", "사랑으로"], detail: "정죄가 아닌 사랑의 분별", label: "10과 성경공부" },
  grace: { jacket: "first", theme: "paper", motif: "grace", lines: seriesTitle, detail: "행위가 아니라 사랑 위에", label: "1권 · 은혜", compact: true },
  beloved: { jacket: "second", theme: "clay", motif: "embrace", lines: seriesTitle, detail: "아버지의 시선으로 나를 보다", label: "2권 · 회복", compact: true },
  growth: { jacket: "stages", theme: "sage", motif: "growth", lines: ["사람이 어떻게", "변화되는가"], detail: "인식에서 사명 회복까지", label: "성장과 제자훈련" },
} satisfies Record<string, CoverSpec>;

export function StudyCover({ theme, motif, lines, detail, jacket, label, compact = false }: CoverSpec) {
  if (jacket) {
    return (
      <div className={styles.printCover} data-study-cover={motif} data-jacket={jacket} data-print-cover={jacket} aria-hidden="true">
        <div className={styles.printArt}>
          {/* Decorative artwork; the owning link already exposes the exact title. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/images/study-prints/${jacket}.webp`} alt="" width={740} height={491} loading="lazy" decoding="async" />
        </div>
        <div className={styles.printPane}>
          {label && <span className={styles.printLabel}>{label}</span>}
          <div className={`${styles.printTitle} ${compact ? styles.printTitleLong : ""}`}>
            {lines.map((line) => <span key={line}>{line}</span>)}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={`${styles.cover} ${styles[theme]}`} data-study-cover={motif} data-jacket={jacket} aria-hidden="true">
      <div className={styles.copy}>
        {label && <span className={styles.label}>{label}</span>}
        <div className={`${styles.title}${compact ? ` ${styles.compactTitle}` : ""}`}>
          {lines.map((line) => <span className={styles.line} key={line}>{line}</span>)}
        </div>
        {detail && <span className={styles.detail}>{detail}</span>}
      </div>
      <svg className={styles.art} viewBox="0 0 240 240" fill="none" stroke="currentColor"
        strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" focusable="false">
        {jacket ? jacketMarks[jacket] : motifs[motif]}
      </svg>
    </div>
  );
}
