"use client";

import { useState } from "react";
import { sendGAEvent } from "@next/third-parties/google";
import { FiCheckCircle, FiAlertCircle } from "react-icons/fi";
import { contact, site } from "@/content";

type Status = "idle" | "sending" | "success" | "error";

const fieldClass =
  "w-full rounded-xl border border-line bg-ink/60 px-4 py-3 text-snow placeholder:text-mist/60 outline-none transition focus:border-star/70 focus:ring-2 focus:ring-star/20";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus("sending");
    try {
      const res = await fetch(site.contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.name, email: data.email, comment: data.comment }),
      });
      // API Gateway(非プロキシ統合)は Lambda の失敗も HTTP 200 で返すため、本文の statusCode も見る
      const body = await res.json().catch(() => null);
      const ok = res.ok && (body?.statusCode ?? 200) === 200;
      setStatus(ok ? "success" : "error");
      if (ok) {
        form.reset();
        // GA4 の推奨イベント。管理画面でキーイベント(コンバージョン)に指定して問い合わせ数を測る
        sendGAEvent("event", "generate_lead", { method: "contact_form" });
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm text-mist">お名前</span>
          <input name="name" required autoComplete="name" className={fieldClass} />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm text-mist">メールアドレス</span>
          <input name="email" type="email" required autoComplete="email" className={fieldClass} />
        </label>
      </div>
      <label className="block">
        <span className="mb-2 block text-sm text-mist">ご相談内容</span>
        <textarea name="comment" required rows={6} className={`${fieldClass} resize-y`} />
      </label>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p aria-live="polite" className="min-h-6 text-sm">
          {status === "success" && (
            <span className="flex items-center gap-2 text-emerald-300">
              <FiCheckCircle /> {contact.success}
            </span>
          )}
          {status === "error" && (
            <span className="flex items-center gap-2 text-rose-300">
              <FiAlertCircle /> {contact.error}
            </span>
          )}
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-full bg-snow px-8 py-3 font-medium text-ink transition hover:bg-star disabled:opacity-60"
        >
          {status === "sending" ? "送信中…" : "送信する"}
        </button>
      </div>
    </form>
  );
}
