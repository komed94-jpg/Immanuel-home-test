import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Layout } from "@/components/Layout";
import styles from "../BibleLearning.module.css";

export const metadata: Metadata = {
  title: "성경공부 | 임마누엘교회",
  description: "임마누엘교회의 성경공부 교재와 말씀 도구"
};

const materials = [
  { category: "주일의 의미 · 5주", title: "주일은 무엇을 하는 날인가", description: "말씀과 교제와 섬김을 배우는 학생용 성경공부입니다. 5과의 본문과 질문, 한 주의 순종과 7일 실천을 웹에서 읽고 기록합니다.", href: "/bible-study/sunday", status: "5주 성경공부 시작", cover: "/images/study-thumbnails/sunday-fellowship.webp", position: "center" },
  { category: "365일 · 66권", title: "성경읽기", description: "하루 3~4장씩 성경 전체를 읽고 진도를 기록합니다. 각 장은 대한성서공회 개역개정 본문으로 연결됩니다.", href: "/bible-reading", status: "성경읽기 시작", cover: "/images/study-thumbnails/daily-scripture.webp", position: "center" },
  { category: "말씀 습관 · 8주", title: "예수님을 사랑한다고 말했다", description: "예수님을 사랑한다는 고백을 말씀을 읽고·묻고·기록하고·순종하는 생활로 옮기는 8주 습관 프로젝트입니다.", href: "/bible-study/loving-jesus", status: "8주 성경공부 시작", cover: "/images/study-thumbnails/shared-study.webp", position: "center" },
  { category: "핵심과정 · 12과", title: "임마누엘의 길", description: "12개 신앙고백을 핵심 본문과 참조 말씀으로 확인하고, 본문 관찰·해설·분별·실천·기도로 이어 가는 웹 성경공부입니다.", href: "/way", status: "12개 개론과 성경공부 보기", cover: "/images/study/immanuel-way.webp", position: "center 54%" },
  { category: "영적 분별 · 1~10과", title: "분별에서 사랑으로", description: "외적인 현상과 잘못된 잣대에서 자유로워져 정죄가 아닌 사랑으로 나아가며, AI 시대의 분별과 책임 있는 사용까지 배우는 성경공부입니다.", href: "/bible-study/discernment-to-love#study-content", status: "1~10과 성경공부 열기", cover: "/images/study-thumbnails/quiet-listening.webp", position: "center" },
  { category: "제자훈련 · 1권", title: "그럼에도 불구하고, 여전히 하나님은 나를 사랑하신다", description: "행위가 아니라 사랑 위에 서는 법. 8과와 부록을 웹에서 읽고, 로그인하면 답변·공부 날짜·진도·수료를 기록할 수 있습니다.", href: "/bible-study/immanuel-basic#study-content", status: "1권 웹 교재 열기", cover: "/images/study-thumbnails/personal-reading.webp", position: "center" },
  { category: "제자훈련 · 2권", title: "그럼에도 불구하고, 여전히 하나님은 나를 사랑하신다 Ⅱ", description: "부끄러움이 아니라 아버지의 시선으로 나를 보는 법. 8과·26쪽의 웹 교재와 인도자 가이드를 함께 제공합니다.", href: "/bible-study/immanuel-basic-2#study-content", status: "2권 웹 교재 열기", cover: "/images/study-thumbnails/family-walk.webp", position: "center" },
  { category: "성장", title: "사람이 어떻게 변화되는가", description: "말씀과 성령 안에서 삶 전체가 새로워지는 변화의 흐름을 배우는 훈련 자료입니다.", href: "/discipleship", status: "훈련 보기", cover: "/images/study-thumbnails/everyday-growth.webp", position: "center" }
];

export default function BibleStudyPage() {
  return <Layout polished className={styles.learning}>
    <section className={styles.studyIntro}>
      <div className={styles.introCopy}>
        <p className="section-kicker">BIBLE STUDY</p>
        <h1>말씀을 배우고,<br />삶으로 살아냅니다.</h1>
        <p>성경공부 교재와 개인 묵상, 목장 나눔 도구를 한 흐름 안에서 만날 수 있습니다.</p>
        <div className="hero-actions"><Link href="#study-materials-title" className="primary-link">교재 둘러보기 <span aria-hidden="true">↓</span></Link></div>
      </div>
      <div className={styles.introImage}><Image src="/images/study-thumbnails/daily-scripture.webp" alt="자연광이 드는 책상에 펼친 성경" fill priority sizes="(max-width: 719px) 100vw, 48vw" /></div>
    </section>
    <section className="study-section" aria-labelledby="study-materials-title">
      <div className="study-section-heading"><p className="section-kicker">STUDY MATERIALS</p><h2 id="study-materials-title">성경공부 교재</h2><p>교재는 웹에서 누구나 읽을 수 있습니다. 로그인한 교인은 답변과 공부 날짜를 남기고, 과정을 모두 마치면 수료 관리로 이어집니다.</p></div>
      <div className="study-material-grid">
        {materials.map((item, index) => <article className="study-material-card" key={item.title}>
          <Link href={item.href} className={styles.materialCover} aria-label={`${item.title} 보기`}>
            <Image src={item.cover} alt="" fill
              sizes="(max-width: 719px) 90vw, (max-width: 1099px) 43vw, 390px"
              loading={index < 3 ? "eager" : "lazy"}
              style={{ objectPosition: item.position }} />
          </Link>
          <div className={styles.materialCopy}>
            <small>{item.category}</small><h3>{item.title}</h3><p>{item.description}</p>
            <Link href={item.href} className="primary-link">{item.status} <span aria-hidden="true">→</span></Link>
          </div>
        </article>)}
      </div>
    </section>
    <section className="study-tools" aria-labelledby="study-tools-title">
      <div className="study-section-heading"><p className="section-kicker">BIBLE TOOLS</p><h2 id="study-tools-title">말씀을 내 삶과 공동체에 연결하는 두 도구</h2></div>
      <div className="study-tool-grid">
        <article><span>01</span><h3>공감성경</h3><p>개인의 말씀 읽기가 오늘의 마음과 삶으로 이어지도록 돕는 묵상 도구입니다.</p><Link href="/empathy-bible" className="primary-link">공감성경 열기</Link></article>
        <article><span>02</span><h3>목자성경</h3><p>목자와 리더가 본문을 준비하고, 목장 안에서 말씀을 함께 나누도록 돕는 인도 도구입니다.</p><Link href="/shepherd-bible" className="primary-link">목자성경 열기</Link></article>
      </div>
    </section>
  </Layout>;
}

