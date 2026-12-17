"use client";
import { useMemo, useState } from 'react';
import Image from 'next/image';
import style from './SkillList.module.scss';
import PageHeading from '../../module/PageHeading/PageHeading.jsx';
import Reveal from '../../module/Reveal/Reveal.jsx';
import { skillData } from './data/skillData.js';

const rateLabelList = [
  '学習予定/学習中（実装は限定的）',
  '基礎理解＋既存改修中心',
  '実務 or 制作で使える、調べつつでも実装できる',
  '設計意識＋自走（0→1）＋安定して再現できる',
];

export default function SkillList() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleSectionList = useMemo(() => {
    if (selectedCategory === 'all') return skillData;
    return skillData.filter((section) => section.id === selectedCategory);
  }, [selectedCategory]);

  return (
    <section className={style.skillList}>
      <div className="inner">
        <Reveal>
          <PageHeading numberLabel="03 — SKILLS" title="Skills" description="スキル・全38種" />
        </Reveal>

        <Reveal>
          <ul className={style.rateGuide}>
            {rateLabelList.map((label, rate) => (
              <li key={label}>
                <span className={style.stars} aria-label={`星${rate}つ`}>
                  {'★'.repeat(rate)}
                  <span className={style.emptyStars}>{'★'.repeat(3 - rate)}</span>
                </span>
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className={style.filterList} role="group" aria-label="カテゴリで絞り込む">
          <button
            type="button"
            className={`${style.filterButton} ${selectedCategory === 'all' ? style.active : ''}`}
            onClick={() => setSelectedCategory('all')}
          >
            すべて
          </button>
          {skillData.map((section) => (
            <button
              key={section.id}
              type="button"
              className={`${style.filterButton} ${selectedCategory === section.id ? style.active : ''}`}
              onClick={() => setSelectedCategory(section.id)}
            >
              {section.heading}
            </button>
          ))}
        </div>

        {visibleSectionList.map((section) => (
          <div key={section.id} className={style.section}>
            <Reveal>
              <h3 className={style.sectionHeading}>{section.heading}</h3>
            </Reveal>
            <ul className={style.skillGrid}>
              {section.items.map((item, index) => {
                const rateNumber = Number(item.rate);
                return (
                  <li key={item.key}>
                    <Reveal delay={(index % 2) * 80} className={style.cardReveal}>
                      <article className={style.skillCard}>
                        <span className={style.iconFrame}>
                          <Image loader={({ src }) => src} src={item.icon} alt={item.alt} />
                        </span>
                        <div className={style.skillBody}>
                          <div className={style.skillHead}>
                            <h4>{item.title}</h4>
                            <span className={style.stars} aria-label={`習熟度 星${rateNumber}つ`}>
                              {'★'.repeat(rateNumber)}
                              <span className={style.emptyStars}>{'★'.repeat(3 - rateNumber)}</span>
                            </span>
                          </div>
                          {item.description && <p>{item.description}</p>}
                        </div>
                      </article>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
