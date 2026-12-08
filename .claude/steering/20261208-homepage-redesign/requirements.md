# TiLab ホームページ刷新 要件

## 目的
個人事業 t-i-connect の公式サイトとして作り直す(旧: エンジニア T.I のポートフォリオ)。
D-U-N-S / アプリストアの開発者サイトとしても使える状態にする。

## 前提(2026-12-08 決定)
- 名前表記はイニシャル T.I と屋号(TiLab / t-i-connect)のみ。実名は出さない
- Chakra UI を廃止し Tailwind CSS v4 に統一
- 公開先は Vercel(静的出力 `out/`)。問い合わせは既存 API Gateway → Lambda → SES を流用
- t-n-lab.com(ブログ)はエックスサーバー解約で消えるためリンクしない

## セクション
Hero / Services / Products / About / Contact / Footer

## Services(仮文言、区切り2で確定)
- アプリ開発の受託
- AWS 構築
- IT 導入・業務改善の相談(小規模事業者、飲食・食品分野。IT コンサルの実践の場)

## Products(2026-12-08 確定)
- Panlog のみ掲載(公開済み、App Store / Google Play リンクあり)。Beanday・Keiba-AI は載せない

## 未確定
- Vercel が main への push で自動デプロイされるか
