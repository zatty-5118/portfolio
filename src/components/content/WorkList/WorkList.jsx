"use client";
import { useState } from 'react';
import Image from 'next/image';
import style from './WorkList.module.scss';
import MainView from '../MainView/MainView.jsx';
import Modal from '../../module/Modal/Modal.jsx';
import Reveal from '../../module/Reveal/Reveal.jsx';
import PageHeading from '../../module/PageHeading/PageHeading.jsx';
import DecorationPhoto from '../../module/Decoration/DecorationPhoto.jsx';
import { workData } from './data/workData.js';

// 各作品行の脇に置く円形写真の割り当て（photoIndex は 0 始まり）
// 行1: 夕日＋地球儀 / 行2: ハワイ海岸 / 行3: マーライオン＋ホテル / 行4: 城 / 行5: ビーチ＋星空
const rowDecorationList = [
  [
    { photoIndex: 1, className: 'orbRow1Main' },
    { photoIndex: 3, className: 'orbRow1Sub' },
  ],
  [{ photoIndex: 4, className: 'orbRow2Main' }],
  [
    { photoIndex: 5, className: 'orbRow3Main' },
    { photoIndex: 8, className: 'orbRow3Sub' },
  ],
  [{ photoIndex: 0, className: 'orbRow4Main' }],
  [
    { photoIndex: 6, className: 'orbRow5Main' },
    { photoIndex: 7, className: 'orbRow5Sub' },
  ],
];

export default function WorkList() {
  const [selectedWork, setSelectedWork] = useState(null);

  return (
    <section className={style.workList}>
      <MainView />
      <div className="wrap">
        <Reveal>
          <PageHeading
            numberLabel="01 — WORKS"
            title="Works"
            description="制作物・全5件（タップで詳細）"
          />
        </Reveal>
        <ul className={style.workRows}>
          {workData.map((work, index) => (
            <li
              key={work.id}
              className={`${style.workRow} ${index % 2 === 1 ? style.reverse : ''}`}
              style={{
                '--work-color': work.color,
                '--work-sub-color': work.subColor,
                '--arrow-color': work.arrowColor,
              }}
            >
              {rowDecorationList[index].map((decoration) => (
                <DecorationPhoto
                  key={decoration.className}
                  photoIndex={decoration.photoIndex}
                  className={style[decoration.className]}
                />
              ))}
              <Reveal className={style.cardReveal}>
                <div className={style.cardWrap}>
                  <button
                    type="button"
                    className={style.workCard}
                    onClick={() => setSelectedWork(work)}
                    aria-label={`${work.buttonLabel}の詳細を開く`}
                  >
                    <span className={style.workChip}>
                      <strong>{work.number}</strong>
                      <span className={style.workChipCategory}>{work.chipLabel}</span>
                    </span>
                    <span className={style.thumbnail}>
                      <Image
                        loader={({ src }) => src}
                        src={work.image}
                        alt={work.title}
                        fill
                        sizes="(min-width: 861px) 660px, 80vw"
                      />
                    </span>
                    <span className={style.arrow} aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 18L18 6M9 6h9v9" />
                      </svg>
                    </span>
                  </button>
                  <div className={style.caption} aria-hidden="true">
                    <span className={style.captionDot} />
                    <span className={style.captionLine} />
                    <h3 className={style.captionText}>{work.buttonLabel}</h3>
                    <span className={style.captionNumber}>{work.number}</span>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
      {selectedWork && <Modal work={selectedWork} onClose={() => setSelectedWork(null)} />}
    </section>
  );
}
