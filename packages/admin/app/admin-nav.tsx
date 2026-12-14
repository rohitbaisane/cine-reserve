"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/movies", label: "Movies" },
  { href: "/theaters", label: "Theaters" },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav>
      {links.map((link) => {
        const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
        return (
          <Link
            key={link.href}
            className={active ? "nav-link active" : "nav-link"}
            href={link.href}
            prefetch
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
