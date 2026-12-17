"use client";
import Image from 'next/image';
import style from './MainView.module.scss';
import DecorationPhoto from '../../module/Decoration/DecorationPhoto.jsx';
import mainView_title from '/public/images/mainView/mainView_title.svg';

// Works ページ冒頭のヒーロー。タイトルは3層の重なりで奥行きを出す
export default function MainView() {
  return (
    <section className={style.mainView}>
      <DecorationPhoto photoIndex={6} className={style.orbBeach} />
      <DecorationPhoto photoIndex={0} className={style.orbCastle} />
      <DecorationPhoto photoIndex={2} className={style.orbHalloween} />
      <DecorationPhoto photoIndex={7} className={style.orbStarry} />
      <div className={style.titleStage}>
        <h1 className={style.pageTitle} aria-label="zatty's Portfolio">
          <span className={`${style.titleLayer} ${style.titleLayerBack}`} aria-hidden="true">
            <Image loader={({ src }) => src} src={mainView_title} alt="" />
          </span>
          <span className={`${style.titleLayer} ${style.titleLayerMiddle}`} aria-hidden="true">
            <Image loader={({ src }) => src} src={mainView_title} alt="" />
          </span>
          <span className={`${style.titleLayer} ${style.titleLayerFace}`}>
            <Image loader={({ src }) => src} src={mainView_title} alt="zatty's Portfolio ロゴ" priority />
          </span>
        </h1>
        <p className={style.subTitle}>
          フロントエンドエンジニア <span className={style.subTitleMark}>×</span> デザイン
        </p>
      </div>
      <div className={style.scrollDown} aria-hidden="true">
        <span className={style.scrollText}>SCROLL</span>
        <span className={style.scrollLine} />
      </div>
    </section>
  );
}
