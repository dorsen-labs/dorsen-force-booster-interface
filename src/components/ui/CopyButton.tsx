"use client";

import { cn } from "@/lib/utils";
import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/components/ui/Toast";

export function CopyButton({
  value,
  label = "Copied to clipboard",
  className,
}: {
  value: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const { notify } = useToast();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      notify(label, "success");
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      notify("Could not access the clipboard", "error");
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label="Copy value"
      className={cn(
        "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white/25 transition hover:bg-white/5 hover:text-cyan-400",
        className,
      )}
    >
      {copied ? <Check className="h-3.5 w-3.5 text-[#00d5a0]" /> : <Copy className="h-3.5 w-3.5" />}
    </button>
  );
}
