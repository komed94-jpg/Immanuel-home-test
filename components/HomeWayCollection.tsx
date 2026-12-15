import Image from "next/image";
import Link from "@/components/PreviewLink";
import { wayArticles } from "@/data/immanuel";
import styles from "./HomeWayCollection.module.css";

export function HomeWayCollection() {
  return (
    <section className={styles.section} aria-labelledby="home-way-title">
      <div className={styles.inner}>
        <div className={styles.heading}>
          <h2 id="home-way-title">임마누엘의 길</h2>
          <p>
            {wayArticles.length}개의 길은 단순한 메뉴가 아니라, 임마누엘교회가 믿고 예배하고
            기도하고 성장하며 세상으로 나아가는 신앙의 고백입니다.
          </p>
        </div>
        <ol className={styles.grid}>
          {wayArticles.map((article) => (
            <li key={article.slug}>
              <Link
                href={`/way/${article.slug}`}
                className={styles.card}
                aria-labelledby={`home-way-${article.slug}`}
              >
                <div className={styles.photo}>
                  <Image src={article.image.url} alt="" fill
                    sizes="(max-width: 520px) 90vw, (max-width: 900px) 45vw, 380px"
                    unoptimized />
                </div>
                <div className={styles.copy}>
                  <h3 id={`home-way-${article.slug}`}>{article.title}</h3>
                  <p>{article.quote}</p>
                  <small>{article.keywords.join(" · ")}</small>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
