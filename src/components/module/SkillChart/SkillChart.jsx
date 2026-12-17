import style from './SkillChart.module.scss';
import { skillData, skillCategoryColors } from '../../content/SkillList/data/skillData.js';

// レーダーチャート用のグループ。開発まわりからバックエンドだけ独立させる
const radarGroupList = [
  { label: 'フロントエンド', categories: ['フロントエンド'] },
  { label: 'ライブラリ・\nフレームワーク', categories: ['ライブラリ', 'フレームワーク'] },
  {
    label: '開発まわり',
    categories: ['バージョン管理', '開発環境', 'パッケージ管理', '実行環境', 'ホスティング', 'BaaS', 'UIツール'],
  },
  { label: 'バックエンド', categories: ['バックエンド'] },
  { label: 'デザイン・\nCMS・AI', categories: ['デザインツール', 'CMS', 'AIツール'] },
  { label: 'その他', categories: ['OS', 'プロジェクト管理', 'チャットツール'] },
];

// 左はグループ別の平均習熟度レーダーチャート（項目名と平均を表示）、
// 右はカテゴリ別のスキル数バー
export default function SkillChart() {
  const groupList = radarGroupList.map((group) => {
    const skillList = skillData.filter((skill) => group.categories.includes(skill.category));
    const average =
      skillList.reduce((sum, skill) => sum + (skill.level - 1), 0) / skillList.length;
    return { ...group, average, count: skillList.length };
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
    .sort((a, b) => b.count - a.count || b.average - a.average);

  const maxCategoryCount = Math.max(...categoryList.map((item) => item.count));
  const center = 150;
  const radius = 82;
  const pointAt = (index, value) => {
    const angle = (Math.PI * 2 * index) / groupList.length - Math.PI / 2;
    const distance = (radius * value) / 3;
    return [center + Math.cos(angle) * distance, center + Math.sin(angle) * distance];
  };
  const polygonPoints = (valueList) =>
    valueList.map((value, index) => pointAt(index, value).join(',')).join(' ');
  const labelAnchor = (index) => {
    const [x] = pointAt(index, 3.55);
    if (x < center - 24) return 'end';
    if (x > center + 24) return 'start';
    return 'middle';
  };

  return (
    <div className={`${style.chartCard} rise`} data-anim>
      <div className={style.chartHead}>
        <span className={style.chartChip}>SKILL CHART</span>
        <span className={style.chartNote}>グループ別の平均習熟度とカテゴリ別のスキル数</span>
      </div>
      <div className={style.chartGrid}>
        <div className={style.radarWrap}>
          <svg viewBox="-55 0 410 300" className={style.radar} role="img" aria-label="グループ別スキルレーダーチャート">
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
              const [rawLabelX, labelY] = pointAt(index, 3.55);
              const labelX = rawLabelX + (rawLabelX > center ? -14 : rawLabelX < center ? 14 : 0);
              return (
                <g key={group.label}>
                  <circle cx={x} cy={y} r="4.5" className={style.radarDot} />
                  <text x={labelX} y={labelY - 4} textAnchor={labelAnchor(index)} className={style.radarLabel}>
                    {group.label.split('\n').map((line, lineIndex) => (
                      <tspan key={line} x={labelX} dy={lineIndex === 0 ? (group.label.includes('\n') ? -13 : 0) : 15}>
                        {line}
                      </tspan>
                    ))}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        <ul className={style.barList}>
          {categoryList.map((item) => (
            <li key={item.category} style={{ '--bc': item.color }}>
              <span className={style.barLabel}>{item.category}</span>
              <span className={style.barTrack}>
                <span
                  className={style.barFill}
                  style={{ width: `${(item.count / maxCategoryCount) * 100}%` }}
                />
              </span>
              <b className={style.barValue}>{item.count}種</b>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
