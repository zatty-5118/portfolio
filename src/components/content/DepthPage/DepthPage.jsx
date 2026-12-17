'use client';

import { useEffect } from 'react';
import { depthMarkup } from './depthMarkup.js';
import { runDepth } from './depthScript.js';

// 完全再現優先: 本体HTMLのマークアップとスクリプトをそのまま実行する。
// newsList（Notion）は現時点では使わず、本体同梱のニュース32件を表示する。
export default function DepthPage({ newsList }) {
  useEffect(() => {
    if (window.__depthRan) return;
    window.__depthRan = true;
    document.documentElement.dataset.mode = 'light';
    document.body.dataset.theme = 'works';
    runDepth();
  }, []);

  return (
    <div
      style={{ display: 'contents' }}
      dangerouslySetInnerHTML={{ __html: depthMarkup }}
    />
  );
}
