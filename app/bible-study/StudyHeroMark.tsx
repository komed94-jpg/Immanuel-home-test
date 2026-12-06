import styles from "./StudyHeroMark.module.css";

export function StudyHeroMark() {
  return (
    <div className={styles.panel} data-study-hero-mark="scripture-bookplate" aria-hidden="true">
      <svg className={styles.mark} focusable="false" viewBox="0 0 228 174" fill="currentColor" aria-hidden="true">
        <path d="M31 36v88c28-2 55 5 79 23V58C88 42 60 34 31 36Z"/>
        <path fillRule="evenodd" d="M118 58v89c24-18 51-25 79-23V36c-29-2-57 6-79 22Zm33-1 5-1v15l13-3v5l-13 3v24l-5 1V77l-12 3v-5l12-3V57Z"/>
        <path d="M19 48h5v87c31-2 61 5 90 22 29-17 59-24 90-22V48h5v92c-33-3-65 5-95 23-30-18-62-26-95-23V48Z"/>
      </svg>
    </div>
  );
}
