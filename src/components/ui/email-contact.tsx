"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

export function EmailContact() {
  const email = site.socialLinks.find((link) => link.label === "Email")!.href.replace("mailto:", "");
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => {
      setCopied(false);
      setStatus("");
    }, 2500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setStatus("Email address copied to clipboard.");
    } catch {
      setCopied(false);
      setStatus("Unable to copy automatically. Select and copy the email address above.");
    }
  }

  return (
    <div className="min-w-0">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-blue-100/75">
        Direct email
      </p>
      <a
        href={`mailto:${email}`}
        className="mt-2 inline-flex max-w-full items-center gap-2.5 break-all text-base font-medium text-white underline decoration-white/35 underline-offset-4 transition-colors hover:decoration-white sm:text-xl"
      >
        <Mail size={18} className="shrink-0 text-blue-100" aria-hidden="true" />
        <span>{email}</span>
      </a>

      <div className="mt-4 flex flex-wrap gap-2.5 text-sm">
        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex min-h-10 items-center gap-2 rounded-md border border-white/30 bg-white/10 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-white hover:bg-white/20"
        >
          {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
          {copied ? "Copied!" : "Copy email"}
        </button>

        <a
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-10 items-center gap-2 rounded-md border border-white/25 bg-transparent px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-white hover:bg-white/10"
        >
          Open in Gmail
        </a>
      </div>

      <p role="status" aria-live="polite" className="mt-2 min-h-5 text-xs text-blue-100/85">
        {status}
      </p>
    </div>
  );
}
