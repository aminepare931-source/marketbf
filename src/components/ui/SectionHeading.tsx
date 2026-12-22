import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

type SectionHeadingProps = {
  title: string;
  href?: string;
  linkLabel?: string;
  children?: ReactNode;
};

export function SectionHeading({
  title,
  href,
  linkLabel = "Tout voir",
  children,
}: SectionHeadingProps) {
  return (
    <div className="mb-3 mt-7 flex items-baseline justify-between gap-3">
      <h2 className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight text-ink">
        <span aria-hidden="true" className="h-5 w-1 rounded-full bg-brand" />
        {title}
      </h2>
      {href ? (
        <Link
          href={href}
          className="inline-flex items-center gap-1 text-sm font-semibold text-link hover:underline"
        >
          {linkLabel}
          <Icon name="chevr" size={14} />
        </Link>
      ) : (
        children
      )}
    </div>
  );
}
