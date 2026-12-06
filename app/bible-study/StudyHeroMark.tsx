import styles from "./StudyHeroMark.module.css";

export function StudyHeroMark() {
  return (
    <div className={styles.panel} data-study-hero-mark="open-scripture" aria-hidden="true">
      <svg className={styles.mark} viewBox="0 0 256 208" fill="none" focusable="false">
        {/* The shared fold, edges and a page ribbon form one continuous book silhouette. */}
        <path className={styles.folioLines} d="M22 63v96c33-8 69-8 99 6h14c30-14 66-14 99-6V63M16 75v92c34-8 72-8 104 7h16c32-15 70-15 104-7V75" />
        <path className={styles.paper} d="M31 52c31-8 68-5 97 9v96c-29-14-66-17-97-9V52Z" />
        <path className={styles.paper} d="M225 52c-31-8-68-5-97 9v96c29-14 66-17 97-9V52Z" />
        <path className={styles.folioLines} d="M55 112c17-1 34 1 51 6m-51 9c17-1 34 1 51 6m44-47c14-4 25-6 38-7m-38 22c14-4 25-6 38-7m-38 22c14-4 25-6 38-7m-38 22c14-4 25-6 38-7" />
        <path className={styles.gilt} d="M76 67v29M66 77h20" />
        <path className={styles.ribbon} d="M198 49c4-.3 8-.2 12 .1v81l-6-4-6 5V49Z" />
      </svg>
    </div>
  );
}
