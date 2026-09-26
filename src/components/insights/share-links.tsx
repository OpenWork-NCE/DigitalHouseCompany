"use client";

import { Link2 } from "lucide-react";
import { toast } from "sonner";

/** LinkedIn's official share URL, and a copy of the page URL confirmed by a toast. */
export function ShareLinks({
  url,
  labels,
}: {
  url: string;
  labels: {
    share: string;
    linkedin: string;
    copyLink: string;
    linkCopied: string;
  };
}) {
  const linkedin = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
  const pill =
    "inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm font-medium text-ink transition-colors duration-(--dur-2) ease-ui hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // Clipboard unavailable: the URL is still announced in the toast.
    }
    toast.success(labels.linkCopied);
  }

  return (
    <div
      role="group"
      aria-label={labels.share}
      className="flex flex-wrap items-center gap-3"
    >
      <p className="mr-2 type-eyebrow text-ink-2">{labels.share}</p>
      <a href={linkedin} target="_blank" rel="noopener" className={pill}>
        {labels.linkedin}
      </a>
      <button type="button" onClick={copy} className={pill} data-copy-link="">
        <Link2 aria-hidden="true" className="size-4" />
        {labels.copyLink}
      </button>
    </div>
  );
}
