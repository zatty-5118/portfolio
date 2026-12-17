"use client";
import Image from 'next/image';
import style from './MainView.module.scss';
import DecorationPhoto from '../../module/Decoration/DecorationPhoto.jsx';
import mainView_title from '/public/images/mainView/mainView_title.svg';

// Works ページ冒頭のヒーロー。タイトルが装飾写真より一番前に来る
export default function MainView() {
  return (
    <section className={style.mainView}>
      <DecorationPhoto photoIndex={8} className={style.orbTopLeft} />
      <DecorationPhoto photoIndex={0} className={style.orbTopRight} />
      <DecorationPhoto photoIndex={7} className={style.orbBottomLeft} />
      <DecorationPhoto photoIndex={6} className={style.orbBottomRight} />
      <div className={style.titleStage}>
        <h1 className={style.pageTitle}>
          <Image loader={({ src }) => src} src={mainView_title} alt="zatty's Portfolio ロゴ" priority />
        </h1>
        <p className={style.subTitle}>フロントエンドエンジニア × デザイン</p>
      </div>
      <div className={style.scrollDown} aria-hidden="true">
        <span>SCROLL</span>
      </div>
    </section>
  );
}
