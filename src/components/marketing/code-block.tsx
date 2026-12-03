"use client";
// Copy-paste code sample for guides (FAQ schema, llms.txt, robots.txt). The code is in the server HTML, so crawlers
// and AI tools read it; the button only adds copying. No toast provider on public pages, so the label changes instead.
import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CodeBlock({ code }: { code: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2500);
  }

  return (
    <div className="not-prose relative overflow-hidden rounded-xl border border-border bg-surface-2">
      <button
        type="button"
        onClick={copy}
        className="absolute right-2 top-2 inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1 text-[0.8125rem] font-medium text-fg-soft hover:text-fg"
      >
        {state === "copied" ? <Check aria-hidden size={14} /> : <Copy aria-hidden size={14} />}
        {state === "copied" ? "Copied" : state === "failed" ? "Select and copy" : "Copy code"}
      </button>
      <pre className="overflow-x-auto p-4 pt-11 text-[0.8125rem] leading-relaxed text-fg">
        <code>{code}</code>
      </pre>
      <span aria-live="polite" className="sr-only">
        {state === "copied" ? "Code copied" : ""}
      </span>
    </div>
  );
}
