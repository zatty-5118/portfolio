import style from './SkillChart.module.scss';
import { skillData } from '../../content/SkillList/data/skillData.js';

// 既存カテゴリを5項目に集約する
const chartGroupList = [
  {
    label: 'フロントエンド',
    color: '#1d9bf0',
    categories: ['フロントエンド', 'ライブラリ', 'フレームワーク', 'UIツール'],
  },
  { label: 'デザイン', color: '#d6336c', categories: ['デザインツール'] },
  {
    label: 'バックエンド',
    color: '#f08a1d',
    categories: [
      'バックエンド',
      'BaaS',
      'CMS',
      '実行環境',
      'ホスティング',
      'バージョン管理',
      '開発環境',
      'パッケージ管理',
    ],
  },
  { label: 'AI', color: '#5f3dc4', categories: ['AIツール'] },
  {
    label: 'タスク管理',
    color: '#1971c2',
    categories: ['プロジェクト管理', 'チャットツール', 'OS'],
  },
];

// 星の数ごとの色（★3〜☆）
const levelColorList = ['#f5a623', '#1d9bf0', '#10a070', '#c9c9c9'];
const levelLabelList = ['★★★', '★★☆', '★☆☆', '☆☆☆'];

// 左は項目別の平均習熟度レーダーチャート、
// 右は項目別の習熟度分布（星ごとの件数）の積み上げバー
export default function SkillChart() {
  const groupList = chartGroupList.map((group) => {
    const skillList = skillData.filter((skill) => group.categories.includes(skill.category));
    const average =
      skillList.reduce((sum, skill) => sum + (skill.level - 1), 0) / skillList.length;
    const levelCountList = [4, 3, 2, 1].map(
      (level) => skillList.filter((skill) => skill.level === level).length
    );
    return { ...group, average, count: skillList.length, levelCountList };
  });
  const maxCount = Math.max(...groupList.map((group) => group.count));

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
        <span className={style.chartNote}>5項目に集約した平均習熟度と習熟度分布</span>
      </div>
      <div className={style.chartGrid}>
        <div className={style.radarWrap}>
          <svg viewBox="-25 0 350 300" className={style.radar} role="img" aria-label="項目別スキルレーダーチャート">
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
              const [labelX, labelY] = pointAt(index, 3.55);
              return (
                <g key={group.label}>
                  <circle cx={x} cy={y} r="4.5" fill="#fff" stroke={group.color} strokeWidth="2.5" />
                  <text x={labelX} y={labelY - 4} textAnchor={labelAnchor(index)} className={style.radarLabel}>
                    {group.label}
                  </text>
                  <text x={labelX} y={labelY + 13} textAnchor={labelAnchor(index)} className={style.radarValue}>
                    ★{group.average.toFixed(1)}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        <div>
          <ul className={style.barList}>
            {groupList.map((group) => (
              <li key={group.label}>
                <span className={style.barLabel} style={{ color: group.color }}>
                  {group.label}
                </span>
                <span className={style.barTrack} style={{ width: `${(group.count / maxCount) * 100}%` }}>
                  {group.levelCountList.map((count, levelIndex) =>
                    count > 0 ? (
                      <span
                        key={levelIndex}
                        className={style.barSegment}
                        style={{
                          width: `${(count / group.count) * 100}%`,
                          background: levelColorList[levelIndex],
                        }}
                      >
                        {count}
                      </span>
                    ) : null
                  )}
                </span>
                <b className={style.barValue}>{group.count}種</b>
              </li>
            ))}
          </ul>
          <ul className={style.levelLegend}>
            {levelLabelList.map((label, index) => (
              <li key={label}>
                <span className={style.legendSwatch} style={{ background: levelColorList[index] }} />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
