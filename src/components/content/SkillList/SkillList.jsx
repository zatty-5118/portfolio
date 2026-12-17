"use client";
import { useMemo, useState } from 'react';
import Image from 'next/image';
import style from './SkillList.module.scss';
import PageHeading from '../../module/PageHeading/PageHeading.jsx';
import Reveal from '../../module/Reveal/Reveal.jsx';
import { skillData } from './data/skillData.js';

// 17カテゴリを5つのグループへまとめる（5 / 6 / 13 / 8 / 6 種）
export const skillGroupList = [
  { id: 'frontend', label: 'フロントエンド', sectionIdList: ['frontend'] },
  { id: 'libraryFramework', label: 'ライブラリ・フレームワーク', sectionIdList: ['library', 'framework'] },
  {
    id: 'development',
    label: '開発まわり',
    sectionIdList: ['version', 'devTool', 'package', 'execute', 'hosting', 'project', 'chatTool'],
  },
  { id: 'designCmsAi', label: 'デザイン・CMS・AI', sectionIdList: ['designTool', 'cms', 'aiTool'] },
  { id: 'other', label: 'その他', sectionIdList: ['ui', 'backend', 'baas', 'os'] },
];

const rateLabelList = [
  '学習予定/学習中（実装は限定的）',
  '基礎理解＋既存改修中心',
  '実務 or 制作で使える、調べつつでも実装できる',
  '設計意識＋自走（0→1）＋安定して再現できる',
];

function StarRating({ rateNumber }) {
  return (
    <span className={style.stars} aria-label={`習熟度 星${rateNumber}つ`}>
      {'★'.repeat(rateNumber)}
      <span className={style.emptyStars}>{'★'.repeat(3 - rateNumber)}</span>
    </span>
  );
}

export default function SkillList() {
  const [selectedGroup, setSelectedGroup] = useState('all');

  // 全スキルに通し番号 S.01〜 と所属カテゴリ名を付ける
  const allSkillList = useMemo(() => {
    let skillIndex = 0;
    return skillData.flatMap((section) =>
      section.items.map((item) => {
        skillIndex += 1;
        const group = skillGroupList.find((candidate) =>
          candidate.sectionIdList.includes(section.id)
        );
        return {
          ...item,
          number: `S.${String(skillIndex).padStart(2, '0')}`,
          categoryLabel: section.heading,
          groupId: group ? group.id : 'other',
        };
      })
    );
  }, []);

  const visibleSkillList =
    selectedGroup === 'all'
      ? allSkillList
      : allSkillList.filter((item) => item.groupId === selectedGroup);

  return (
    <section className={style.skillList}>
      <div className="wrap">
        <Reveal>
          <PageHeading numberLabel="03 — SKILLS" title="Skills" description="スキル一覧・全38種" />
        </Reveal>

        <Reveal>
          <ul className={style.rateGuide}>
            {rateLabelList.map((label, rate) => (
              <li key={label}>
                <StarRating rateNumber={rate} />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className={style.filterList} role="group" aria-label="グループで絞り込む">
          <button
            type="button"
            className={`${style.filterButton} ${selectedGroup === 'all' ? style.active : ''}`}
            onClick={() => setSelectedGroup('all')}
          >
            すべて
          </button>
          {skillGroupList.map((group) => (
            <button
              key={group.id}
              type="button"
              className={`${style.filterButton} ${selectedGroup === group.id ? style.active : ''}`}
              onClick={() => setSelectedGroup(group.id)}
            >
              {group.label}
            </button>
          ))}
        </div>

        <ul className={style.skillGrid}>
          {visibleSkillList.map((item, index) => (
            <li key={item.key}>
              <Reveal delay={(index % 2) * 70} className={style.cardReveal}>
                <article className={style.skillCard}>
                  <span className={style.skillNumber}>{item.number}</span>
                  <span className={style.categoryChip}>{item.categoryLabel}</span>
                  <div className={style.skillHead}>
                    <span className={style.iconFrame}>
                      <Image loader={({ src }) => src} src={item.icon} alt={item.alt} />
                    </span>
                    <div>
                      <h3>{item.title}</h3>
                      <StarRating rateNumber={Number(item.rate)} />
                    </div>
                  </div>
                  {item.description && <p className={style.description}>{item.description}</p>}
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
