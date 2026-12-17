import style from './SkillChart.module.scss';
import { skillData, skillGroups, skillCategoryColors } from '../../content/SkillList/data/skillData.js';

// グループごとの平均習熟度（星0〜3）をレーダーチャートで、
// カテゴリごとの平均習熟度をバーで視覚化する
export default function SkillChart() {
  const groupList = skillGroups.slice(1).map((group) => {
    const skillList = skillData.filter((skill) => group.categories.includes(skill.category));
    const average =
      skillList.reduce((sum, skill) => sum + (skill.level - 1), 0) / skillList.length;
    return { label: group.label, average, count: skillList.length };
  });

  const categoryList = Object.keys(skillCategoryColors)
    .map((category) => {
      const skillList = skillData.filter((skill) => skill.category === category);
      if (skillList.length === 0) return null;
      const average =
        skillList.reduce((sum, skill) => sum + (skill.level - 1), 0) / skillList.length;
      return { category, average, count: skillList.length, color: skillCategoryColors[category] };
    })
    .filter(Boolean)
    .sort((a, b) => b.average - a.average);

  const center = 110;
  const radius = 78;
  const pointAt = (index, value) => {
    const angle = (Math.PI * 2 * index) / groupList.length - Math.PI / 2;
    const distance = (radius * value) / 3;
    return [center + Math.cos(angle) * distance, center + Math.sin(angle) * distance];
  };
  const polygonPoints = (valueList) =>
    valueList.map((value, index) => pointAt(index, value).join(',')).join(' ');

  return (
    <div className={`${style.chartCard} rise`} data-anim>
      <div className={style.chartHead}>
        <span className={style.chartChip}>SKILL CHART</span>
        <span className={style.chartNote}>グループ別・カテゴリ別の平均習熟度（★3満点）</span>
      </div>
      <div className={style.chartGrid}>
        <div className={style.radarWrap}>
          <svg viewBox="0 0 220 220" className={style.radar} role="img" aria-label="グループ別スキルレーダーチャート">
            {[1, 2, 3].map((level) => (
              <polygon
                key={level}
                points={polygonPoints(groupList.map(() => level))}
                className={style.radarGrid}
              />
            ))}
            {groupList.map((group, index) => {
              const [x, y] = pointAt(index, 3);
              return <line key={group.label} x1={center} y1={center} x2={x} y2={y} className={style.radarAxis} />;
            })}
            <polygon points={polygonPoints(groupList.map((group) => group.average))} className={style.radarArea} />
            {groupList.map((group, index) => {
              const [x, y] = pointAt(index, group.average);
              return <circle key={group.label} cx={x} cy={y} r="4" className={style.radarDot} />;
            })}
          </svg>
          <ul className={style.radarLegend}>
            {groupList.map((group) => (
              <li key={group.label}>
                <span>{group.label}</span>
                <b>★{group.average.toFixed(1)}</b>
                <small>{group.count}種</small>
              </li>
            ))}
          </ul>
        </div>
        <ul className={style.barList}>
          {categoryList.map((item) => (
            <li key={item.category} style={{ '--bc': item.color }}>
              <span className={style.barLabel}>{item.category}</span>
              <span className={style.barTrack}>
                <span className={style.barFill} style={{ width: `${(item.average / 3) * 100}%` }} />
              </span>
              <b className={style.barValue}>★{item.average.toFixed(1)}</b>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
