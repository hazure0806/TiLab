import { Footer } from "./Footer";
import { Header } from "./Header";

// 運営者情報・プライバシーポリシーなど、読み物の下層ページ用の枠
export function LegalPage({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-6 pt-32 pb-24">
        <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-star">
          <span aria-hidden className="h-px w-8 bg-star/60" />
          {label}
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">{title}</h1>
        <div className="mt-12">{children}</div>
      </main>
      <Footer />
    </>
  );
}
