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

// Cover plates are original, intentionally flat two-ink artwork.
const jacketMarks = {
  week: <>
    <path className={styles.secondary} d="M9 176h222M9 193h222M9 210h222" strokeWidth="1" />
    <circle cx="126" cy="90" r="52" className={styles.wash} />
    <path d="M50 189v-37a76 76 0 0 1 152 0v37" className={styles.field} />
    <path d="M83 188v-34a43 43 0 0 1 86 0v34" className={styles.void} />
    <path d="M9 190h222" strokeWidth="2" />
  </>,
  canon: <>
    <path d="M36 58c39-12 69-6 84 13 16-19 47-25 84-13v118c-38-10-65-4-84 12-20-16-47-22-84-12Z" className={styles.field} />
    <path d="M120 72v114M52 87q29-7 50 8m-50 16q29-7 50 8m36-24q21-15 50-8m-50 32q21-15 50-8" className={styles.cut} />
    <path d="M157 57h15v88l-8-7-7 7Z" className={styles.wash} />
    <path d="M36 196h168M36 204h168" className={styles.secondary} />
  </>,
  journal: <>
    <path d="M53 57h138v134H53Z" className={styles.field} transform="rotate(-10 53 57)" />
    <path d="M63 51h119v139H63Z" className={styles.void} strokeWidth="2" />
    <path d="M83 75h79m-79 25h79m-79 25h79m-79 25h79m-79 25h79" className={styles.secondary} />
    <path d="M125 170l56-78 12 9-56 78-18 10Z" className={styles.wash} />
  </>,
  pilgrimage: <>
    <path className={styles.secondary} d="M9 49h222M9 82h222M9 115h222M9 148h222M9 181h222" />
    <path d="M168 46h58v153h-58Z" className={styles.field} />
    <path d="M187 66h21v114h-21Z" className={styles.void} />
    <path d="M25 221C26 156 115 210 124 141s24-63 74-64" fill="none" strokeWidth="3" />
    <circle cx="26" cy="221" r="5" className={styles.wash} />
  </>,
  discern: <>
    <path d="M42 38v165m17-165v165m17-165v165" className={styles.secondary} />
    <path d="M85 91c37 1 57-11 82-49a59 59 0 0 1 0 118c-25-38-45-50-82-49Z" className={styles.field} />
    <path d="M87 101h83" strokeWidth="3" />
    <path d="M171 102c0-21 17-37 36-37-4 18-16 33-36 37Z" className={styles.wash} />
    <path d="M171 102c0 21 17 37 36 37-4-18-16-33-36-37Z" className={styles.wash} />
  </>,
  first: <>
    <path d="M37 207h174" className={styles.secondary} />
    <path d="M61 207v-86a65 65 0 0 1 130 0v86" className={styles.field} />
    <path d="M83 207v-80a43 43 0 0 1 86 0v80" className={styles.void} />
    <path d="M126 118v71m-24-49h48" strokeWidth="4" />
    <path d="M103 199h46" strokeWidth="2" />
  </>,
  second: <>
    <path d="M38 201V85a55 55 0 0 1 110 0v116" className={styles.field} />
    <path d="M99 201V85a55 55 0 0 1 110 0v116" className={styles.wash} />
    <path d="M73 201v-86a51 51 0 0 1 102 0v86" className={styles.void} />
    <circle cx="124" cy="129" r="14" className={styles.field} />
    <path d="M103 183v-17a21 21 0 0 1 42 0v17" className={styles.field} />
    <path d="M28 201h191" />
  </>,
  stages: <>
    <path d="M32 206h24v-19h23v-19h23v-19h23v-19h23v-19h23V92h23V73h23" strokeWidth="3" />
    <path d="M69 205c66-12 104-65 106-123" fill="none" strokeWidth="2.5" />
    <path d="M174 99c-24-3-35-19-34-40 23 7 35 22 34 40Zm3-13c1-25 16-44 40-47-3 25-19 43-40 47Z" className={styles.wash} />
    <path d="M152 143c-23-2-34-13-39-33 22 2 35 15 39 33Zm6-4c10-19 29-28 48-23-12 18-27 25-48 23Z" className={styles.field} />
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
  sunday: { jacket: "week", theme: "ink", motif: "dawn", lines: ["주일은 무엇을", "하는 날인가"], detail: "부활 · 말씀 · 교제 · 섬김", label: "5과 · 학생용" },
  reading: { jacket: "canon", theme: "sage", motif: "book", lines: ["성경읽기"], detail: "창세기부터 요한계시록까지", label: "365일 · 66권" },
  practice: { jacket: "journal", theme: "clay", motif: "page", lines: ["예수님을", "사랑한다고", "말했다"], detail: "읽기 · 질문 · 기록 · 순종", label: "8주 말씀 습관" },
  way: { jacket: "pilgrimage", theme: "forest", motif: "path", lines: ["임마누엘의 길"], detail: "우리와 함께하시는 하나님", label: "12개 신앙고백" },
  discernment: { jacket: "discern", theme: "gold", motif: "lenses", lines: ["분별에서", "사랑으로"], detail: "정죄가 아닌 사랑의 분별", label: "10과 성경공부" },
  grace: { jacket: "first", theme: "paper", motif: "grace", lines: seriesTitle, detail: "행위가 아니라 사랑 위에", label: "제자훈련 1권 · 8과", compact: true },
  beloved: { jacket: "second", theme: "clay", motif: "embrace", lines: seriesTitle, detail: "아버지의 시선으로 나를 보다", label: "제자훈련 2권 · 8과", compact: true },
  growth: { jacket: "stages", theme: "sage", motif: "growth", lines: ["사람이 어떻게", "변화되는가"], detail: "인식에서 사명 회복까지", label: "성장과 제자훈련" },
} satisfies Record<string, CoverSpec>;

export function StudyCover({ theme, motif, lines, detail, jacket, label, compact = false }: CoverSpec) {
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
