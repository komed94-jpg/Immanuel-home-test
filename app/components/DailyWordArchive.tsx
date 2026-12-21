import Link from "next/link";
import { desc, lte } from "drizzle-orm";
import { getDb } from "@/db";
import { dailyWords } from "@/db/schema";
import { getDailyWordSeed, getPublishDateKst, withPassage } from "@/lib/daily-word";

function formatDate(value: string) {
  return new Date(`${value}T00:00:00`).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long"
  });
}

async function readWords(date: string, history: boolean) {
  return getDb().select().from(dailyWords)
    .where(lte(dailyWords.publishedOn, date))
    .orderBy(desc(dailyWords.publishedOn))
    .limit(history ? 100 : 1);
}

export async function DailyWordArchive({ history = false }: { history?: boolean }) {
  const date = getPublishDateKst();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const rows = await Promise.race([
    readWords(date, history),
    new Promise<null>((resolve) => {
      timer = setTimeout(() => resolve(null), history ? 5000 : 1200);
    }),
  ]).catch((error) => {
    console.error("Daily word read failed", error instanceof Error ? error.name : "unknown");
    return null;
  }).finally(() => clearTimeout(timer));

  const today = rows?.[0]?.publishedOn === date
    ? rows[0]
    : { ...getDailyWordSeed(date), publishedOn: date };
  const items = [today, ...(history && rows ? rows.filter(row => row.publishedOn < date) : [])].map(withPassage);

  return (
    <section className="resource-list daily-word-list" aria-label="오늘의 말씀 목록">
      {items.map((item, index) => (
        <article className={`resource-card daily-word-card${index === 0 ? " is-latest" : ""}`} key={item.publishedOn} id={index === 1 ? "history" : undefined}>
          <time dateTime={item.publishedOn}>{formatDate(item.publishedOn)}</time>
          <h2>{item.title}</h2>
          <p className="daily-word-scripture">{item.scripture}</p>
          <div className="daily-word-translations">
            {[
              { label: "개역개정", text: item.revisedKoreanText },
              { label: "새번역", text: item.newKoreanTranslationText },
              { label: "NIV", text: item.nivText },
            ].map(({ label, text }) => text?.trim() && (
              <section className="daily-word-translation" key={label}>
                <h3>{label}</h3>
                <p>{text}</p>
              </section>
            ))}
          </div>
          {(item.revisedKoreanText?.trim() || item.newKoreanTranslationText?.trim()) &&
            <p className="daily-word-translation-notice">한글 성경 본문 © 대한성서공회</p>}
          <div className="daily-word-section"><small>말씀 강해</small><p className="daily-word-message">{item.message}</p></div>
          {item.application && <div className="daily-word-section daily-word-application"><small>오늘의 적용</small><p>{item.application}</p></div>}
          {item.prayer && <div className="daily-word-prayer"><small>함께 드리는 기도</small><p>{item.prayer}</p></div>}
        </article>
      ))}
      {!history ? (
        <Link className="back-link" style={{ justifySelf: "center" }} href="/word?history=1#history" prefetch={false}>지난 말씀 보기</Link>
      ) : items.length === 1 && (
        <p id="history">{rows ? "지난 말씀이 없습니다." : "지난 말씀을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요."}</p>
      )}
    </section>
  );
}
