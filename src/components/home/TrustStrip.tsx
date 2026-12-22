import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { TRUST_ITEMS } from "@/lib/data/home";

export function TrustStrip() {
  return (
    <ul className="grid grid-cols-2 overflow-hidden rounded-md border border-line bg-surface md:grid-cols-4">
      {TRUST_ITEMS.map((item, index) => (
        <li
          key={item.title}
          className={cn(
            "flex items-center gap-2.5 px-3 py-2.5 md:px-4",
            index % 2 === 0 && "border-r border-line",
            index < 2 && "border-b border-line md:border-b-0",
            index === 1 && "md:border-r",
            index === 2 && "md:border-r",
          )}
        >
          <Icon
            name={item.icon}
            size={22}
            className="shrink-0 text-brand-strong"
          />
          <span className="text-[11px] leading-tight text-muted md:text-xs">
            <b className="block text-[13px] font-bold text-ink md:text-sm">
              {item.title}
            </b>
            {item.text}
          </span>
        </li>
      ))}
    </ul>
  );
}
