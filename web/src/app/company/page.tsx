import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { operator } from "@/content";

export const metadata: Metadata = { title: "運営者情報", alternates: { canonical: "/company/" } };

export default function CompanyPage() {
  return (
    <LegalPage label="Company" title="運営者情報">
      <dl className="divide-y divide-line border-y border-line">
        {operator.rows.map((row) => (
          <div key={row.label} className="grid gap-2 py-5 sm:grid-cols-4 sm:gap-6">
            <dt className="text-sm text-mist">{row.label}</dt>
            <dd className="leading-relaxed sm:col-span-3">{row.value}</dd>
          </div>
        ))}
      </dl>
    </LegalPage>
  );
}
