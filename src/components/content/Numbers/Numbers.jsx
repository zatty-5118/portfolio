"use client";
import { useEffect, useMemo, useRef, useState } from 'react';
import style from './Numbers.module.scss';
import PageHeading from '../../module/PageHeading/PageHeading.jsx';
import Reveal from '../../module/Reveal/Reveal.jsx';
import { workData } from '../WorkList/data/workData.js';
import { skillData } from '../SkillList/data/skillData.js';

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

export default function Numbers({ newsList = [] }) {
  const skillItemList = useMemo(
    () => skillData.flatMap((section) => section.items),
    []
  );
  const newsCount = newsList.length > 0 ? newsList.length : 32;

  const rateCountList = useMemo(() => {
    return [3, 2, 1, 0].map((rate) => ({
      rate,
      count: skillItemList.filter((item) => Number(item.rate) === rate).length,
    }));
  }, [skillItemList]);

  const categoryCountList = useMemo(() => {
    const categoryMap = new Map();
    newsList.forEach((news) => {
      categoryMap.set(news.category, (categoryMap.get(news.category) || 0) + 1);
    });
    return Array.from(categoryMap.entries()).map(([category, count]) => ({ category, count }));
  }, [newsList]);

  const yearCountList = useMemo(() => {
    const yearMap = new Map();
    newsList.forEach((news) => {
      const year = new Date(news.date).getFullYear();
      if (!Number.isNaN(year)) yearMap.set(year, (yearMap.get(year) || 0) + 1);
    });
    return Array.from(yearMap.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([year, count]) => ({ year, count }));
  }, [newsList]);

  const maxRateCount = Math.max(...rateCountList.map((item) => item.count), 1);
  const maxSectionCount = Math.max(...skillData.map((section) => section.items.length), 1);
  const maxCategoryCount = Math.max(...categoryCountList.map((item) => item.count), 1);
  const maxYearCount = Math.max(...yearCountList.map((item) => item.count), 1);

  const bigNumberList = [
    {
      value: workData.length,
      unit: '件',
      label: '制作物',
      note: `公開中 ${workData.filter((work) => work.status === 'open').length}件`,
      wide: false,
    },
    {
      value: skillItemList.length,
      unit: '種',
      label: 'スキル',
      note: `${skillData.length}カテゴリ／星3つ ${rateCountList[0].count}種`,
      wide: false,
    },
    {
      value: newsCount,
      unit: '件',
      label: '更新履歴',
      note: 'ニュースとして記録した更新の数',
      wide: false,
    },
    {
      value: 300,
      unit: 'ページ規模',
      label: 'Astro.jsでの構築',
      note: 'ブログの静的ページ生成の規模',
      wide: true,
    },
  ];

  return (
    <section className={style.numbers}>
      <div className="inner">
        <Reveal>
          <PageHeading numberLabel="04 — NUMBERS" title="Numbers" description="数字で見る実績" />
        </Reveal>

        <ul className={style.bigNumberGrid}>
          {bigNumberList.map((item, index) => (
            <li key={item.label} className={item.wide ? style.wideCard : ''}>
              <Reveal delay={index * 90} className={style.cardReveal}>
                <article className={style.bigNumberCard}>
                  {item.wide && (
                    <span className={style.pageStack} aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </span>
                  )}
                  <p className={style.bigNumber}>
                    <CountUpNumber targetNumber={item.value} />
                    <span className={style.unit}>{item.unit}</span>
                  </p>
                  <p className={style.bigLabel}>{item.label}</p>
                  <p className={style.bigNote}>{item.note}</p>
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
                      <span
                        className={style.barFill}
                        style={{ width: `${(item.count / maxRateCount) * 100}%` }}
                      />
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
                {skillData.map((section) => (
                  <li key={section.id}>
                    <span className={style.barLabel}>{section.heading}</span>
                    <span className={style.barTrack}>
                      <span
                        className={style.barFill}
                        style={{ width: `${(section.items.length / maxSectionCount) * 100}%` }}
                      />
                    </span>
                    <span className={style.barCount}>{section.items.length}種</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          {categoryCountList.length > 0 && (
            <Reveal>
              <article className={style.barCard}>
                <h3>更新履歴の対象サイト別</h3>
                <ul>
                  {categoryCountList.map((item) => (
                    <li key={item.category}>
                      <span className={style.barLabel}>{item.category}</span>
                      <span className={style.barTrack}>
                        <span
                          className={style.barFill}
                          style={{ width: `${(item.count / maxCategoryCount) * 100}%` }}
                        />
                      </span>
                      <span className={style.barCount}>{item.count}件</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          )}

          {yearCountList.length > 0 && (
            <Reveal delay={100}>
              <article className={style.barCard}>
                <h3>更新履歴の年別</h3>
                <ul>
                  {yearCountList.map((item) => (
                    <li key={item.year}>
                      <span className={style.barLabel}>{item.year}年</span>
                      <span className={style.barTrack}>
                        <span
                          className={style.barFill}
                          style={{ width: `${(item.count / maxYearCount) * 100}%` }}
                        />
                      </span>
                      <span className={style.barCount}>{item.count}件</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          )}
        </div>

        <Reveal>
          <h3 className={style.processHeading}>一貫して担当する4工程</h3>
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
    </section>
  );
}
