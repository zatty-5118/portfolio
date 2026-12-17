"use client";
import { useEffect, useMemo, useRef, useState } from 'react';
import style from './Numbers.module.scss';
import PageHeading from '../../module/PageHeading/PageHeading.jsx';
import Reveal from '../../module/Reveal/Reveal.jsx';
import { skillData } from '../SkillList/data/skillData.js';
import { skillGroupList } from '../SkillList/SkillList.jsx';

// 画面に入ったら数字をカウントアップする
function CountUpNumber({ targetNumber }) {
  const numberRef = useRef(null);
  const [displayNumber, setDisplayNumber] = useState(0);

  useEffect(() => {
    const element = numberRef.current;
    if (!element) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayNumber(targetNumber);
      return;
    }
    let animationFrameId;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        const startTime = performance.now();
        const duration = 1400;
        const tick = (now) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const easedProgress = 1 - Math.pow(1 - progress, 3);
          setDisplayNumber(Math.round(targetNumber * easedProgress));
          if (progress < 1) animationFrameId = requestAnimationFrame(tick);
        };
        animationFrameId = requestAnimationFrame(tick);
      },
      { threshold: 0.3 }
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, [targetNumber]);

  return <span ref={numberRef}>{displayNumber}</span>;
}

const processList = [
  { title: 'デザインカンプ', text: 'ページのデザインカンプを作成するところから担当します。' },
  { title: 'コーディング', text: 'HTML・CSS・JavaScriptやフレームワークで実装します。' },
  { title: 'テスト', text: '表示や動作を確認し、公開前の品質を担保します。' },
  { title: '公開・運用', text: '公開まで一貫して担当し、その後の更新にも対応します。' },
];

const milestoneList = [
  { date: '2024/04', title: "zatty's Portfolio 開設", text: 'Next.jsベースのポートフォリオを公開しました。' },
  { date: '2024/04', title: "zatty's Blog 開設", text: 'Astro.jsとmicroCMSでブログを公開しました。' },
  { date: '2025/04', title: 'GPT出力制御プロジェクト', text: 'ChatGPTの出力制御構造を設計・検証して公開しました。' },
  { date: '2025/07', title: "zatty's Storybook", text: 'UIコンポーネントのカタログ集を公開しました。' },
  { date: '2025/08', title: 'SentChat', text: 'Firebaseを使ったチャットアプリを公開しました。' },
  { date: '—', title: 'デザインリニューアル 4回', text: 'ポートフォリオのデザインを繰り返し見直してきました。' },
];

// ニュースが取得できない時の内訳（記録済みの32件分）
const fallbackCategoryList = [
  { category: 'Blog', count: 20, color: '#1d9bf0' },
  { category: 'Portfolio', count: 11, color: '#141414' },
  { category: 'Storybook', count: 1, color: '#ff4785' },
];
const fallbackYearList = [
  { year: 2024, count: 13 },
  { year: 2025, count: 18 },
  { year: 2026, count: 1 },
];

const categoryColorMap = {
  Blog: '#1d9bf0',
  Portfolio: '#141414',
  Storybook: '#ff4785',
};

export default function Numbers({ newsList = [] }) {
  const skillItemList = useMemo(() => skillData.flatMap((section) => section.items), []);
  const hasNewsData = newsList.length > 0;
  const newsCount = hasNewsData ? newsList.length : 32;

  const rateCountList = useMemo(() => {
    return [3, 2, 1, 0].map((rate) => ({
      rate,
      count: skillItemList.filter((item) => Number(item.rate) === rate).length,
    }));
  }, [skillItemList]);

  const groupCountList = useMemo(() => {
    return skillGroupList.map((group) => ({
      label: group.label,
      count: skillData
        .filter((section) => group.sectionIdList.includes(section.id))
        .reduce((total, section) => total + section.items.length, 0),
    }));
  }, []);

  const categoryCountList = useMemo(() => {
    if (!hasNewsData) return fallbackCategoryList;
    const categoryMap = new Map();
    newsList.forEach((news) => {
      categoryMap.set(news.category, (categoryMap.get(news.category) || 0) + 1);
    });
    return Array.from(categoryMap.entries()).map(([category, count]) => ({
      category,
      count,
      color: categoryColorMap[category] || '#7050f0',
    }));
  }, [newsList, hasNewsData]);

  const yearCountList = useMemo(() => {
    if (!hasNewsData) return fallbackYearList;
    const yearMap = new Map();
    newsList.forEach((news) => {
      const year = new Date(news.date).getFullYear();
      if (!Number.isNaN(year)) yearMap.set(year, (yearMap.get(year) || 0) + 1);
    });
    return Array.from(yearMap.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([year, count]) => ({ year, count }));
  }, [newsList, hasNewsData]);

  const maxRateCount = Math.max(...rateCountList.map((item) => item.count), 1);
  const maxGroupCount = Math.max(...groupCountList.map((item) => item.count), 1);
  const maxYearCount = Math.max(...yearCountList.map((item) => item.count), 1);
  const categoryTotal = categoryCountList.reduce((total, item) => total + item.count, 0);

  const bigNumberList = [
    {
      number: 'N.01',
      value: 5,
      unit: '件',
      label: '制作物',
      note: '公開中の作品',
      color: '#2b3a55',
      subColor: '#1d9bf0',
      rotation: -1.1,
      spanClass: 'statSpan5',
      ghost: '5',
    },
    {
      number: 'N.02',
      value: skillItemList.length,
      unit: '種',
      label: 'スキル',
      note: `${skillData.length}カテゴリ／星3つ ${rateCountList[0].count}種`,
      color: '#7050f0',
      subColor: '#1d9bf0',
      rotation: 0.8,
      spanClass: 'statSpan7',
      ghost: '38',
    },
    {
      number: 'N.03',
      value: newsCount,
      unit: '件',
      label: '更新履歴',
      note: 'ニュースとして記録した更新の数',
      color: '#ff4785',
      subColor: '#f5a623',
      rotation: -0.7,
      spanClass: 'statSpan5',
      ghost: '32',
    },
    {
      number: 'N.04',
      value: 300,
      unit: 'ページ規模',
      label: 'Astro.jsでの構築',
      note: 'ブログの静的ページ生成の規模',
      color: '#10a070',
      subColor: '#0ea5b7',
      rotation: 1,
      spanClass: 'statSpan7',
      ghost: '300',
    },
  ];

  const marqueeText = '5 WORKS — 38 SKILLS — 32 UPDATES — 17 CATEGORIES — 4 RENEWALS — ';

  return (
    <section className={style.numbers}>
      <div className="wrap">
        <Reveal>
          <PageHeading numberLabel="04 — NUMBERS" title="Numbers" description="数字で見る実績" />
        </Reveal>

        <Reveal>
          <p className={style.intro}>
            このサイトに載っている実績を、数字でまとめました。制作物・スキル・更新履歴の件数は、サイト内のデータから集計しています。
          </p>
        </Reveal>

        <ul className={style.statGrid}>
          {bigNumberList.map((item, index) => (
            <li key={item.number} className={style[item.spanClass]}>
              <Reveal delay={index * 90} className={style.cardReveal}>
                <article
                  className={style.statCard}
                  style={{
                    '--card-color': item.color,
                    '--card-sub-color': item.subColor,
                    '--card-rotation': `${item.rotation}deg`,
                  }}
                >
                  <span className={style.statGhost} aria-hidden="true">{item.ghost}</span>
                  <span className={style.numberChip}>{item.number}</span>
                  <p className={style.statNumber}>
                    <CountUpNumber targetNumber={item.value} />
                    <span className={style.statUnit}>{item.unit}</span>
                  </p>
                  <p className={style.statLabel}>{item.label}</p>
                  <p className={style.statNote}>{item.note}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className={style.barGrid}>
          <Reveal>
            <article className={style.barCard}>
              <h3>スキルの習熟度別</h3>
              <ul>
                {rateCountList.map((item) => (
                  <li key={item.rate}>
                    <span className={`${style.barLabel} ${style.starLabel}`}>
                      {'★'.repeat(item.rate)}
                      <span className={style.emptyStars}>{'★'.repeat(3 - item.rate)}</span>
                    </span>
                    <span className={style.barTrack}>
                      <span className={style.barFill} style={{ width: `${(item.count / maxRateCount) * 100}%` }} />
                    </span>
                    <span className={style.barCount}>{item.count}種</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal delay={100}>
            <article className={style.barCard}>
              <h3>スキルの分野別</h3>
              <ul>
                {groupCountList.map((item) => (
                  <li key={item.label}>
                    <span className={style.barLabel}>{item.label}</span>
                    <span className={style.barTrack}>
                      <span className={style.barFill} style={{ width: `${(item.count / maxGroupCount) * 100}%` }} />
                    </span>
                    <span className={style.barCount}>{item.count}種</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal>
            <article className={style.barCard}>
              <h3>更新履歴の対象サイト別</h3>
              <div className={style.stackedBar} aria-hidden="true">
                {categoryCountList.map((item) => (
                  <span
                    key={item.category}
                    className={style.stackedSegment}
                    style={{
                      width: `${(item.count / categoryTotal) * 100}%`,
                      background: item.color,
                    }}
                  />
                ))}
              </div>
              <ul className={style.legendList}>
                {categoryCountList.map((item) => (
                  <li key={item.category}>
                    <span className={style.legendDot} style={{ background: item.color }} />
                    {item.category}
                    <strong>{item.count}件</strong>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal delay={100}>
            <article className={style.barCard}>
              <h3>更新履歴の年別</h3>
              <ul>
                {yearCountList.map((item) => (
                  <li key={item.year}>
                    <span className={style.barLabel}>{item.year}年</span>
                    <span className={style.barTrack}>
                      <span className={style.barFill} style={{ width: `${(item.count / maxYearCount) * 100}%` }} />
                    </span>
                    <span className={style.barCount}>{item.count}件</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>

        <Reveal>
          <h3 className={style.sectionHeading}>これまでの歩み</h3>
        </Reveal>
        <ol className={style.milestoneList}>
          {milestoneList.map((milestone, index) => (
            <li key={milestone.title}>
              <Reveal delay={(index % 3) * 80} className={style.cardReveal}>
                <article className={style.milestoneCard}>
                  <p className={style.milestoneDate}>{milestone.date}</p>
                  <h4>{milestone.title}</h4>
                  <p className={style.milestoneText}>{milestone.text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal>
          <h3 className={style.sectionHeading}>一貫して担当する4工程</h3>
        </Reveal>
        <ol className={style.processList}>
          {processList.map((process, index) => (
            <li key={process.title}>
              <Reveal delay={index * 90} className={style.cardReveal}>
                <article className={style.processCard}>
                  <span className={style.processNumber}>{String(index + 1).padStart(2, '0')}</span>
                  <h4>{process.title}</h4>
                  <p>{process.text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      <div className={style.marquee} aria-hidden="true">
        <div className={style.marqueeTrack}>
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
        </div>
      </div>
    </section>
  );
}
