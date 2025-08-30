![alt text](image.png)# LLACハウス LP デザイン改善（Setouchi × Glass）

目的: LP_structure.md に準拠しつつ、安っぽくない瀬戸内カラーと半透明ガラス調で、Appleサイトの透明感・余白感・モーション品位に寄せる。

## デザイン北極星（North Star）
- 透明感: フロストガラス（blur + saturate + 2層ボーダー）で上質に
- 瀬戸内の色: 薄い空×エメラルドの控えめグラデ。高彩度は避ける
- 情報設計: セクションの階層と余白で呼吸感を確保
- モーション: ゆるやかなフェード/スライド。reduced-motion尊重

## カラーシステム（HSL基準）
```css
:root{
  --sea-emerald: hsl(176 60% 52%);  /* #1EC8C4 */
  --sky-blue:   hsl(205 78% 60%);  /* #53B7FF */
  --ink:        hsl(207 63% 16%);  /* #0F2940 */
  --mist:       hsl(205 100% 97%); /* #F4FBFF */
  --glass:      hsla(0 0% 100% / .55);
  --hairline:   hsla(207 63% 16% / .08);
  --grad-primary: linear-gradient(135deg, var(--sea-emerald), var(--sky-blue));
}
```
方針: 「彩度を抑えた明度高め」。派手な青は避け、白に近いレイヤー上で淡く使う。

## Glassコンポーネント設計
```css
.glass{
  background: var(--glass);
  backdrop-filter: blur(16px) saturate(1.2);
  border: 1px solid hsla(0 0% 100% / .6);
  outline: 1px solid var(--hairline);
  border-radius: 20px;
  box-shadow: 0 8px 24px rgba(15,41,64,.06);
}
```
適用: ヘッダー/ヒーロー内パネル/カード/FAQ/タブ。

## タイポグラフィ
- 英字: Inter、和文: Noto Sans JP（既存構成に合わせる）
- 階層: H1 48/36/28, H2 32/28/24, H3 20/18
- ウェイト: H系 800–900, 本文 400–600。字間はややタイトに

## アイコン（絵文字→SVG）
`v-icon`にインラインSVGを使用。例: 24時間/椅子/鍵。
```html
<div class="v-icon glass">
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/>
    <path d="M12 6v6l4 2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
  </svg>
</div>
```
```css
.v-icon{display:grid;place-items:center;width:56px;height:56px;border-radius:14px;color:var(--ink)}
```

## セクション別改善（LP_structure準拠）
1. ヒーロー: `llac_010.JPG`。白ガラスの内側カードでコピー/CTA。`sublead`追加。OGPは同画像で統一
2. 価値提案: 3カード（24時間/プロ環境/スマートアクセス）。SVGアイコン＋短文。カードは`.glass`
3. プラン比較: Maxを`.plan--highlight`で薄いアウトライン強調。スマホ/カードキー文言を明記
4. 施設紹介: 交互レイアウトで `030/040/036`。画像は角丸＋ヘアライン。ホバーで1.03ズーム
5. ユースケース: タブUIを`.tabs`で。ヘッダはピル型ボタン、アクティブはグラデ塗り
6. ロケーション＆アクセス: 「地図風の淡い背景」＋生活利便3カード＋アクセス情報
7. 料金詳細: アコーディオンを`.glass`化し読みやすく
8. Final CTA: `llac_050.JPG`（暗処理）上に白文字＋2CTA
9. フッター: ダーク基調（濃紺）でコントラスト確保

## モーション設計
- エントランス: `.card, .alt-row {opacity:0; transform:translateY(16px)}` → `.animate-in`で0.6s
- タブ切替: `tab-pane`に0.2–0.3sのフェード
- prefers-reduced-motion: 動きを無効化
```css
@media (prefers-reduced-motion: reduce){
  *{animation:none!important;transition:none!important}
}
```

## アクセシビリティ
- コントラスト: 文字はWCAG AA以上（背景ガラス上は濃紺テキスト）
- フォーカス: `:focus-visible`で2pxアウトライン（シアン系）
- 画像代替: すべての`img`に意味のある`alt`を付与済み
- キーボード操作: タブUIはボタン要素＋ARIA不要のシンプル制御

## パフォーマンス最適化（推奨）
1. 画像最適化
   - WebP生成: 400/800/1200/1600px。ヒーローは1600–2000px
   - `srcset`/`sizes`適用、`loading="lazy"`（Above the fold除く）
   - 例:
```html
<img src="../llac-images/llac_030.JPG"
     srcset="../llac-images/llac_030_800.webp 800w, ../llac-images/llac_030_1200.webp 1200w, ../llac-images/llac_030_1600.webp 1600w"
     sizes="(max-width:720px) 100vw, 50vw" alt="高級チェアと窓際デスク">
```
2. 先読み/接続
   - `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`
   - ヒーロー画像を`<link rel="preload" as="image">`（必要に応じて）
3. JS最小化
   - `script.js`はdefer（済）。依存ゼロを維持
4. CSS
   - クリティカルCSSはインライン検討、残りは1ファイルに集約

## SEO/メタ
- 構造化データ: `CoworkingSpace`（済）に `image`/`geo` 追加検討
- OGP/Twitter: タイトル/説明/画像（ヒーロー写真）統一
- 見出し階層: H1×1、各セクションH2、カード内H3

## 実装チェックリスト
- [ ] 絵文字→SVGアイコンへ置換（`#value`セクション）
- [ ] `.glass`ユーティリティを導入し、カード/FAQ/タブに適用
- [ ] `.plan--highlight`のアウトライン/微スケールで主従表現
- [ ] 施設画像に`srcset`適用＋WebP生成
- [ ] prefers-reduced-motion対応
- [ ] フォーカスリング/コントラスト最終確認（AA）

## スニペット集
ボタン（ピル＋上品グラデ）
```css
.btn{border-radius:9999px;border:1px solid rgba(15,41,64,.15);background:linear-gradient(180deg,#fff .85,#fff .7)}
.btn--primary{background:var(--grad-primary);color:#fff;border:0;box-shadow:0 8px 20px rgba(83,183,255,.25)}
```
タブ（アクティブ下線）
```css
.tab-btn{position:relative}
.tab-btn::after{content:"";position:absolute;left:50%;bottom:-2px;width:0;height:2px;background:var(--grad-primary);transform:translateX(-50%);transition:width .25s}
.tab-btn.active::after{width:100%}
```

---

このドキュメントは、既存の `lp/index.html`, `lp/styles.css`, `lp/script.js` を前提に、瀬戸内×ガラスの世界観を保ちながら、品のあるApple風に仕上げるための実装ガイドです。必要なら、画像最適化用のスクリプト追加や`srcset`適用まで実装を進めます。 
