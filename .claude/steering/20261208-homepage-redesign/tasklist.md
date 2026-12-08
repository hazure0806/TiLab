# Tasklist

ブランチ: `feature/homepage-redesign`

## 区切り1: 土台(ビルド通過で停止)
- [x] Chakra / emotion / axios / react-ga4 を削除、@next/third-parties を追加
- [x] 旧 components / assets を削除
- [x] `src/content.ts` に文言を集約
- [x] layout(フォント・メタデータ・GA)と globals.css(テーマ)を作り直し
- [x] 仮のセクション骨組みでビルド通過(lint も通過。turbopack.root を設定)

## 区切り2: 各セクション(npm run dev で目視確認して停止)
- [x] Hero / Services / Products / About / Contact / Footer 実装(ビルド・lint 通過、モバイル幅のスクショで崩れなし)
- [ ] 本人の目視確認(デスクトップ幅・問い合わせ送信)
- [ ] `src/content.ts` の [仮] 文言を本人と確定

## 区切り3: 仕上げ
- [x] 運営者情報(/company/)・プライバシーポリシー(/privacy/)ページ
- [x] OGP 画像(英字のみ)・favicon(icon.svg)・sitemap / robots
- [x] 問い合わせ送信時に GA4 `generate_lead` イベント送信
- [x] 不要な public 画像の削除、trailingSlash 有効化、vercel.json で OGP の Content-Type 指定
- [ ] 運営者情報の所在地(都道府県)を本人確認して反映
- [ ] コミット → ブランチ push で Vercel プレビュー確認 → main へマージで本番反映(main push で自動デプロイ)
- [ ] 本番反映後: Search Console でサイトマップ送信、GA4 で generate_lead をキーイベント指定(本人作業)

## Next Actions
- 所在地の確認、コミット・push の許可待ち
- Lambda の SES 化の変更も未コミット(別コミットにする)
