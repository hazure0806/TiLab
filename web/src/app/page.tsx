import Image from "next/image";
import { FiArrowDown, FiArrowUpRight, FiCheck, FiCloud, FiCompass, FiSmartphone } from "react-icons/fi";
import { about, contact, hero, products, sections, services } from "@/content";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { StarField } from "@/components/StarField";

const serviceIcons = { app: FiSmartphone, aws: FiCloud, consulting: FiCompass } as const;

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Products />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function Hero() {
  return (
    <section id="home" className="relative flex min-h-svh items-center overflow-hidden">
      <StarField />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[36rem] w-[36rem] rounded-full bg-glow/20 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-20%] left-[-10%] h-[30rem] w-[30rem] rounded-full bg-star/10 blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-6 pt-24 pb-16">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-night/60 px-4 py-1.5 text-xs tracking-widest text-mist backdrop-blur">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-star" />
            {hero.eyebrow}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="mt-8 whitespace-pre-line text-4xl leading-tight font-bold tracking-tight sm:text-6xl md:text-7xl">
            {hero.title}
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-mist md:text-lg">{hero.lead}</p>
        </Reveal>
        <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-4">
          <a
            href={hero.primaryCta.href}
            className="rounded-full bg-snow px-7 py-3 font-medium text-ink transition hover:bg-star"
          >
            {hero.primaryCta.label}
          </a>
          <a
            href={hero.secondaryCta.href}
            className="rounded-full border border-line px-7 py-3 font-medium text-snow transition hover:border-star/60"
          >
            {hero.secondaryCta.label}
          </a>
        </Reveal>
      </div>

      <a
        href="#services"
        aria-label="下へスクロール"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-mist motion-reduce:animate-none"
      >
        <FiArrowDown size={20} />
      </a>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="border-t border-line/60 bg-night py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading {...sections.services} />
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.id as keyof typeof serviceIcons] ?? FiCompass;
            return (
              <Reveal key={s.id} delay={i * 0.1} className="h-full">
                <article className="group flex h-full flex-col rounded-2xl border border-line bg-panel/60 p-8 transition duration-300 hover:-translate-y-1 hover:border-star/40 hover:shadow-[0_20px_60px_-30px_var(--color-star)]">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-star/10 text-star">
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-6 text-xl font-bold">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-mist">{s.summary}</p>
                  <ul className="mt-6 space-y-3 border-t border-line pt-6 text-sm">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <FiCheck className="mt-0.5 shrink-0 text-star" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section id="products" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading {...sections.products} />
        {products.map((p) => (
          <Reveal key={p.name}>
            <article className="grid overflow-hidden rounded-3xl border border-line bg-panel/40 md:grid-cols-5">
              <div className="flex items-center justify-center bg-[#f7f4ee] p-10 md:col-span-2">
                <Image
                  src={p.icon}
                  alt={`${p.name} のアプリアイコン`}
                  width={240}
                  height={240}
                  className="rounded-[22%] shadow-[0_24px_60px_-20px_rgba(60,40,20,0.45)]"
                />
              </div>
              <div className="p-8 md:col-span-3 md:p-12">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-3xl font-bold">{p.name}</h3>
                  <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-medium text-emerald-300">
                    {p.status}
                  </span>
                  <span className="text-sm text-mist">{p.platform}</span>
                </div>
                <p className="mt-3 text-lg text-star">{p.tagline}</p>
                <p className="mt-5 leading-relaxed text-mist">{p.description}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.stack.map((t) => (
                    <li key={t} className="rounded-md border border-line px-2.5 py-1 text-xs text-mist">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  {p.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-line px-5 py-2.5 text-sm transition hover:border-star/60 hover:text-star"
                    >
                      {l.label}
                      <FiArrowUpRight />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="border-t border-line/60 bg-night py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading {...sections.about} />
        <div className="grid gap-16 md:grid-cols-5">
          <Reveal className="md:col-span-3">
            <h3 className="text-2xl leading-snug font-bold md:text-3xl">{about.heading}</h3>
            <div className="mt-8 space-y-5 leading-loose text-mist">
              {about.body.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>

            <h4 className="mt-12 text-sm font-medium tracking-widest text-mist">資格</h4>
            <ul className="mt-4 flex flex-wrap gap-2">
              {about.credentials.map((c) => (
                <li key={c} className="rounded-full border border-line bg-panel/60 px-4 py-2 text-sm">
                  {c}
                </li>
              ))}
            </ul>

            <h4 className="mt-10 text-sm font-medium tracking-widest text-mist">その他の活動</h4>
            <ul className="mt-4 space-y-2 text-sm">
              {about.activities.map((a) => (
                <li key={a} className="flex gap-3">
                  <FiCheck className="mt-0.5 shrink-0 text-star" />
                  {a}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15} className="md:col-span-2">
            <ol className="relative border-l border-line pl-8">
              {about.timeline.map((t, i) => (
                <li key={t.label} className="relative pb-10 last:pb-0">
                  <span
                    aria-hidden
                    className={`absolute top-1.5 -left-[37px] h-2.5 w-2.5 rounded-full ring-4 ring-night ${
                      i === about.timeline.length - 1 ? "bg-star shadow-[0_0_12px_var(--color-star)]" : "bg-mist/60"
                    }`}
                  />
                  {t.period && <p className="text-xs tracking-widest text-mist">{t.period}</p>}
                  <p className="mt-1 font-medium">{t.label}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 h-[30rem] w-[50rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow/10 blur-[140px]"
      />
      <div className="relative mx-auto max-w-3xl px-6">
        <SectionHeading {...sections.contact} />
        <Reveal>
          <p className="mb-10 leading-relaxed text-mist">{contact.lead}</p>
          <div className="rounded-3xl border border-line bg-panel/60 p-6 backdrop-blur md:p-10">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

