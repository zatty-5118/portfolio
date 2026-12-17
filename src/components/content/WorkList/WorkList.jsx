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

// 各作品行の横に置く大きな円形写真の割り当て
const rowDecorationList = [4, 5, 2, 8, 6];

export default function WorkList() {
  const [selectedWork, setSelectedWork] = useState(null);

  return (
    <section className={style.workList}>
      <MainView />
      <div className="inner">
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
              <DecorationPhoto
                photoIndex={rowDecorationList[index]}
                className={style.rowOrb}
              />
              <Reveal className={style.cardReveal}>
                <button
                  type="button"
                  className={style.workCard}
                  onClick={() => setSelectedWork(work)}
                  aria-label={`${work.buttonLabel}の詳細を開く`}
                >
                  <span className={style.workChip}>
                    <strong>{work.number}</strong>
                    <span>{work.chipLabel}</span>
                  </span>
                  <span className={style.thumbnail}>
                    <Image
                      loader={({ src }) => src}
                      src={work.image}
                      alt={work.title}
                      fill
                      sizes="(min-width: 768px) 680px, 88vw"
                    />
                  </span>
                  <span className={style.arrow} aria-hidden="true">↗</span>
                </button>
              </Reveal>
              <div className={style.caption}>
                <span className={style.captionDot} aria-hidden="true" />
                <span className={style.captionLine} aria-hidden="true" />
                <span className={style.captionText}>{work.buttonLabel}</span>
                <span className={style.captionNumber}>{work.number}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
      {selectedWork && <Modal work={selectedWork} onClose={() => setSelectedWork(null)} />}
    </section>
  );
}
