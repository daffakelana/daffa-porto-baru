// components/ShareButton.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { Share2, Check } from "lucide-react";
import { Button } from "@/components/Button";
import { useLanguage } from "@/components/LanguageProvider";

interface ShareButtonProps {
  title: string;
  text?: string;
  /** Default: URL halaman saat ini. */
  url?: string;
}

export function ShareButton({ title, text, url }: ShareButtonProps) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const flashCopied = () => {
    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    const shareUrl = url ?? window.location.href;

    // Mobile & Safari: share sheet native.
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url: shareUrl });
        return;
      } catch (err) {
        // User menutup sheet — bukan error, jangan fallback ke copy.
        if (err instanceof Error && err.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      flashCopied();
    } catch {
      // clipboard butuh HTTPS / secure context.
    }
  };

  return (
    <Button
      variant="small"
      onClick={handleShare}
      leftIcon={copied ? Check : Share2}
      aria-live="polite"
      className="shrink-0"
    >
      {copied ? t.detail.linkCopied : t.detail.share}
    </Button>
  );
}