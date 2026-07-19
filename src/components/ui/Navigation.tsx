"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "Home" },
  { href: "/organizations", label: "Organizations" },
  { href: "/design-system", label: "Design system" }
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary navigation" className="navigation">
      {items.map((item) => {
        const isCurrent = item.href === "/" ? pathname === item.href : pathname.startsWith(item.href);

        return (
          <Link aria-current={isCurrent ? "page" : undefined} className="navigation-link" href={item.href} key={item.href}>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
