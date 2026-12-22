import type { ReactNode } from "react";

type EmptyStateProps = {
  title: string;
  text: string;
  action?: ReactNode;
};

export function EmptyState({ title, text, action }: EmptyStateProps) {
  return (
    <div className="grid justify-items-center gap-3 rounded-md border border-line bg-surface px-5 py-12 text-center">
      <svg
        viewBox="0 0 130 110"
        className="w-28"
        aria-hidden="true"
        focusable="false"
      >
        <ellipse cx="65" cy="92" rx="48" ry="8" fill="var(--color-brand-soft)" />
        <path
          d="M65 14 108 36v38L65 96 22 74V36z"
          fill="var(--color-brand-soft)"
          stroke="var(--color-brand-strong)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M22 36 65 58l43-22M65 58v38"
          fill="none"
          stroke="var(--color-brand-strong)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle cx="104" cy="22" r="6" fill="var(--color-gold)" />
      </svg>
      <h2 className="text-lg font-extrabold text-ink">{title}</h2>
      <p className="max-w-[38ch] text-sm text-muted">{text}</p>
      {action}
    </div>
  );
}
