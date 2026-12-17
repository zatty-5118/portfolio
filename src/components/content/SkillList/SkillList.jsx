"use client";
import { useRef, useState } from 'react';
import Image from 'next/image';
import style from './SkillList.module.scss';
import appStyle from '../PortfolioApp/PortfolioApp.module.scss';
import PageHeading from '../../module/PageHeading/PageHeading.jsx';
import FilterChips from '../../module/FilterChips/FilterChips.jsx';
import Stars from '../../module/Stars/Stars.jsx';
import SkillChart from '../../module/SkillChart/SkillChart.jsx';
import { skillData, skillGroups, skillCategoryColors } from './data/skillData.js';
import { EASE, isReducedMotion, popExtras } from '../../module/Reveal/animation.js';

const legendList = [
  { stars: '☆☆☆', label: '学習予定 / 学習中' },
  { stars: '★☆☆', label: '基礎理解＋既存改修中心' },
  { stars: '★★☆', label: '実務・制作で使える' },
  { stars: '★★★', label: '設計意識＋自走できる' },
];

// スキル一覧。グループで絞り込むとカードが回転しながら現れる
export default function SkillList() {
  const [selectedGroupIndex, setSelectedGroupIndex] = useState(0);
  const cardRefs = useRef([]);
  const selectedGroup = skillGroups[selectedGroupIndex];

  const isShown = (skill) =>
    !selectedGroup.categories || selectedGroup.categories.includes(skill.category);

  const handleSelectGroup = (groupIndex) => {
    setSelectedGroupIndex(groupIndex);
    if (isReducedMotion()) return;
    const categories = skillGroups[groupIndex].categories;
    requestAnimationFrame(() => {
      let shownCount = 0;
      skillData.forEach((skill, index) => {
        const element = cardRefs.current[index];
        if (!element) return;
        const show = !categories || categories.includes(skill.category);
        if (!show) return;
        element.classList.remove('pre');
        element.dataset.done = '1';
        const delay = Math.min(shownCount, 14) * 38;
        element.animate(
          [
            {
              opacity: 0,
              transform:
                'perspective(900px) rotateY(-38deg) translateZ(-160px) translateY(30px) rotate(-3deg)',
            },
            {
              opacity: 1,
              transform:
                'perspective(900px) rotateY(6deg) translateZ(0) translateY(-4px) rotate(.8deg)',
              offset: 0.74,
            },
            {
              opacity: 1,
              transform: 'perspective(900px) rotateY(0) translateZ(0) translateY(0) rotate(0deg)',
            },
          ],
          { duration: 680, delay, easing: EASE, fill: 'backwards' }
        );
        popExtras(element, delay);
        shownCount += 1;
      });
    });
  };

  return (
    <div className={appStyle.wrap}>
      <PageHeading
        numberLabel="03 — SKILLS"
        title="Skills"
        description="スキル一覧・全38種"
      />
      <div className={`${style.legend} rise`} data-anim>
        {legendList.map((legend) => (
          <span key={legend.label}>
            <b>{legend.stars}</b>
            {legend.label}
          </span>
        ))}
      </div>
      <SkillChart />
      <FilterChips
        labelList={skillGroups.map((group) => group.label)}
        selectedIndex={selectedGroupIndex}
        onSelect={handleSelectGroup}
      />
      <div className={style.skillGrid}>
        {skillData.map((skill, index) => (
          <article
            key={skill.name}
            className={`${style.skill} ${isShown(skill) ? '' : style.isHidden}`}
            data-anim
            data-pop="skill"
            style={{ '--sc': skillCategoryColors[skill.category] || '#888' }}
            ref={(element) => {
              cardRefs.current[index] = element;
            }}
          >
            <span className={style.snum}>S.{`0${index + 1}`.slice(-2)}</span>
            <div className={style.catg}>{skill.category}</div>
            <div className={style.top}>
              <span className={style.ic} data-pop-target="skillIcon">
                <Image loader={({ src }) => src} src={skill.icon} alt="" loading="lazy" />
              </span>
              <div>
                <h3>{skill.name}</h3>
                <Stars count={skill.level - 1} label={`レベル${skill.level}`} />
              </div>
            </div>
            <p>{skill.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
