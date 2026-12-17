import Image from "next/image";
import { WayCoverTransition } from "./WayCoverTransition";
import { wayArticles } from "@/data/immanuel";
import styles from "./HomeWayCollection.module.css";

export function HomeWayCollection() {
  return (
    <section className={styles.section} id="immanuel-ways" tabIndex={-1} aria-labelledby="home-way-title">
      <WayCoverTransition />
      <div className={styles.inner}>
        <div className={styles.heading}>
          <h2 id="home-way-title">임마누엘의 길</h2>
          <p>
            {wayArticles.length}개의 길은 단순한 메뉴가 아니라, 임마누엘교회가 믿고 예배하고
            기도하고 성장하며 세상으로 나아가는 신앙의 고백입니다.
          </p>
        </div>
        <ol className={styles.grid}>
          {wayArticles.map((article, index) => (
            <li key={article.slug} data-home-reveal>
              {/* A document navigation lets the browser animate the same cover on Back. */}
              <a
                data-way-card
                href={`/way/${article.slug}`}
                className={styles.card}
                aria-labelledby={`home-way-${article.slug}`}
              >
                <div className={styles.photo} style={{ viewTransitionName: `way-${article.slug}` }}>
                  <Image src={article.image.url} alt="" fill
                    sizes="(max-width: 600px) 90vw, (max-width: 970px) 45vw, 400px"
                    unoptimized />
                </div>
                <span className={styles.arrow} aria-hidden="true"><span>읽기 </span>↗</span>
                <div className={styles.copy}>
                  <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <h3 id={`home-way-${article.slug}`}>{article.title}</h3>
                  <p>{article.quote}</p>
                  <small>{article.keywords.join(" · ")}</small>
                </div>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
