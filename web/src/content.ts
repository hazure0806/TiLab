// サイトの文言はすべてここに集約する。表示の調整はこのファイルだけで完結させる。

export const site = {
  name: "TiLab",
  business: "t-i-connect",
  owner: "T.I",
  url: "https://t-i-connect.com",
  description:
    "アプリ開発・AWS 構築・IT 導入支援を行う個人事業 TiLab(t-i-connect)の公式サイトです。",
  gaId: "G-8B05S5N2WQ",
  contactEndpoint:
    "https://lgnq6lkbte.execute-api.ap-northeast-1.amazonaws.com/default/homepage_send_mail",
};

// 下層ページからも戻れるよう、アンカーはトップページ基準の絶対パスにする
export const nav = [
  { label: "Services", href: "/#services" },
  { label: "Products", href: "/#products" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export const legalLinks = [
  { label: "運営者情報", href: "/company/" },
  { label: "プライバシーポリシー", href: "/privacy/" },
];

export const sections = {
  services: { label: "Services", title: "できること" },
  products: { label: "Products", title: "つくったもの" },
  about: { label: "About", title: "T.I について" },
  contact: { label: "Contact", title: "お問い合わせ" },
};

export const hero = {
  eyebrow: "TiLab / t-i-connect",
  title: "考えるところから、\nつくって動かすところまで。",
  lead: "何を作るべきかの整理、アプリの開発、AWS での運用。分業せず一人で担うので、話が早く、小さく始められます。",
  primaryCta: { label: "相談する", href: "/#contact" },
  secondaryCta: { label: "できること", href: "/#services" },
};

export type Service = {
  id: string;
  title: string;
  summary: string;
  points: string[];
};

export const services: Service[] = [
  {
    id: "app",
    title: "アプリ開発",
    summary: "企画・画面設計から、ストアへの公開と公開後の改善まで対応します。",
    points: ["Flutter / React Native でのモバイルアプリ", "Next.js での Web アプリ・管理画面", "要件定義・画面設計から対応"],
  },
  {
    id: "aws",
    title: "AWS 構築",
    summary: "サーバーレスを中心に、小さく始めて運用コストを抑えた構成を設計・構築します。",
    points: ["Lambda / API Gateway / RDS / S3 での構築", "既存環境のコスト・構成の見直し", "AWS 認定ソリューションアーキテクト – プロフェッショナル"],
  },
  {
    id: "consulting",
    title: "IT 導入・業務改善の相談",
    summary: "業務を聞き取って課題を整理し、ツールの選び方や進め方を、無理のない形で提案します。",
    points: ["現状業務のヒアリングと課題整理", "ツール選定・導入の進め方の提案", "小規模事業者・個人事業主向け"],
  },
];

export type Product = {
  name: string;
  tagline: string;
  description: string;
  platform: string;
  status: string;
  stack: string[];
  icon: string;
  links: { label: string; href: string }[];
};

export const products: Product[] = [
  {
    name: "Panlog",
    tagline: "パンの記録と、自分だけの図鑑",
    description: "食べたパンの記録を積み上げて、世界に一冊だけのパンのコレクションをつくるアプリ。",
    platform: "iOS / Android",
    status: "公開中",
    stack: ["Flutter", "sqflite", "Supabase"],
    icon: "/products/panlog-icon.png",
    links: [
      { label: "公式サイト", href: "https://panlog-eight.vercel.app" },
      { label: "App Store", href: "https://apps.apple.com/jp/app/panlog/id6760884689" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=jp.panlog.panlog" },
    ],
  },
];

export const about = {
  heading: "管理栄養士から、プロダクトをつくる側へ。",
  body: [
    "医療法人で管理栄養士として働き、在職中は業務システム切り替えの発注者側窓口も担当。2023年にエンジニアへ転身し、自社サービスのフルスタック開発、AWS Lambda を中心としたバックエンド開発を経て、現在は自社プロダクトのプロダクトマネージャー補佐としてチームの進行管理と開発を担っています。",
    "現場の業務を知っていること、要件を言葉にできること、自分で作り切れること。この3つで、小さな事業のデジタル化を支えます。",
  ],
  timeline: [
    { period: "2018 –", label: "管理栄養士(医療法人)" },
    { period: "2023 –", label: "フルスタックエンジニア(自社サービス)" },
    { period: "2023 –", label: "バックエンドエンジニア(AWS Lambda)" },
    { period: "2024 –", label: "ソフトウェアエンジニア(自社プロダクト)" },
    { period: "2025 –", label: "プロダクトマネージャー補佐" },
  ],
  credentials: [
    "AWS Certified Solutions Architect – Professional",
    "AWS Certified Solutions Architect – Associate",
    "AWS Certified Cloud Practitioner",
    "管理栄養士",
  ],
  activities: ["AI 人材育成研修プログラムでの講師"],
};

export const contact = {
  lead: "ご相談・お見積りは、以下のフォームからお気軽にどうぞ。内容を確認のうえ、数日以内にご返信します。",
  success: "送信しました。内容を確認のうえ、ご連絡します。",
  error: "送信できませんでした。時間をおいて再度お試しください。",
};

export const operator = {
  rows: [
    { label: "屋号", value: "t-i-connect(TiLab)" },
    { label: "代表者", value: "T.I" },
    { label: "所在地", value: "愛知県" },
    { label: "事業内容", value: "アプリケーションの受託開発 / AWS を用いたシステム構築 / IT 導入・業務改善の相談" },
    { label: "提供アプリ", value: "Panlog(iOS / Android)" },
    { label: "連絡先", value: "info@t-i-connect.com(お問い合わせフォームもご利用いただけます)" },
  ],
};

export const privacy = {
  updated: "2026年12月8日",
  intro:
    "t-i-connect(以下「当事業者」)は、本ウェブサイト(以下「本サイト」)におけるお客様の個人情報を、以下の方針に基づいて取り扱います。なお、当事業者が提供するアプリ(Panlog)の取り扱いは、各アプリのプライバシーポリシーをご確認ください。",
  sections: [
    {
      title: "1. 取得する情報",
      body: [
        "お問い合わせフォームから送信されたお名前、メールアドレス、お問い合わせ内容。",
        "Google アナリティクスによるアクセス情報(閲覧したページ、参照元、端末やブラウザの種類など)。この情報に個人を特定するものは含まれません。",
      ],
    },
    {
      title: "2. 利用目的",
      body: ["お問い合わせへの回答と、それに伴うご連絡のため。", "本サイトの利用状況を把握し、改善するため。"],
    },
    {
      title: "3. 第三者への提供",
      body: ["法令に基づく場合を除き、ご本人の同意なく個人情報を第三者に提供しません。"],
    },
    {
      title: "4. 外部サービスの利用",
      body: [
        "お問い合わせの送信には Amazon Web Services(AWS)を利用しています。",
        "アクセス解析には Google アナリティクスを利用しています。Google アナリティクスは Cookie を使用してデータを収集します。収集を望まない場合は、ブラウザの設定で Cookie を無効にするか、Google が提供するオプトアウトアドオンをご利用ください。",
      ],
    },
    {
      title: "5. 安全管理",
      body: ["取得した個人情報は、漏えい・紛失・改ざんを防ぐよう適切に管理し、目的を果たした後は速やかに削除します。"],
    },
    {
      title: "6. 開示・訂正・削除のご請求",
      body: ["ご本人からご自身の個人情報の開示・訂正・削除を求められた場合は、本人確認のうえ対応します。下記の窓口までご連絡ください。"],
    },
    {
      title: "7. 改定",
      body: ["本ポリシーは、必要に応じて改定することがあります。改定後の内容は本ページに掲載した時点から効力を生じます。"],
    },
    {
      title: "8. お問い合わせ窓口",
      body: ["t-i-connect 代表 T.I", "info@t-i-connect.com"],
    },
  ],
};
