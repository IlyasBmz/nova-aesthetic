import { ChevronRight, Home } from "lucide-react";
import { Link } from "@/i18n/navigation";

export interface Crumb {
  label: string;
  href?: ComponentPropsHref;
}

type ComponentPropsHref = React.ComponentProps<typeof Link>["href"];

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="border-b border-hairline bg-blush-soft/40">
      <div className="container-nova flex flex-wrap items-center gap-2 py-4 text-xs text-taupe">
        <Link href="/" aria-label="Home" className="flex items-center hover:text-ink">
          <Home className="h-3.5 w-3.5" strokeWidth={1.5} />
        </Link>
        {items.map((item, index) => (
          <span key={index} className="flex items-center gap-2">
            <ChevronRight className="h-3 w-3 text-hairline" strokeWidth={1.5} />
            {item.href ? (
              <Link href={item.href} className="hover:text-ink">
                {item.label}
              </Link>
            ) : (
              <span className="text-ink" aria-current="page">
                {item.label}
              </span>
            )}
          </span>
        ))}
      </div>
    </nav>
  );
}
