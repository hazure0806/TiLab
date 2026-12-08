import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { privacy } from "@/content";

export const metadata: Metadata = { title: "プライバシーポリシー", alternates: { canonical: "/privacy/" } };

export default function PrivacyPage() {
  return (
    <LegalPage label="Privacy Policy" title="プライバシーポリシー">
      <p className="leading-loose text-mist">{privacy.intro}</p>
      <div className="mt-12 space-y-10">
        {privacy.sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-lg font-bold">{section.title}</h2>
            <div className="mt-3 space-y-2 leading-loose text-mist">
              {section.body.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
      <p className="mt-16 text-sm text-mist">制定日: {privacy.updated}</p>
    </LegalPage>
  );
}
