"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function TheaterTabs({ id }: { id: number }) {
  const pathname = usePathname();
  const details = `/theaters/${id}`;
  const screens = `/theaters/${id}/screens`;
  const items = [
    {
      href: details,
      label: "Details",
      active: pathname === details || pathname === `${details}/edit`,
    },
    {
      href: screens,
      label: "Screens",
      active: pathname === screens || pathname.startsWith(`${screens}/`),
    },
  ];

  return (
    <div className="tabs">
      {items.map((item) => (
        <Link
          key={item.href}
          className={item.active ? "tab active" : "tab"}
          href={item.href}
          prefetch
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}

export function TheaterEditLink({ id }: { id: number }) {
  const pathname = usePathname();
  if (pathname === `/theaters/${id}/edit`) return null;
  return (
    <Link className="button secondary" href={`/theaters/${id}/edit`}>
      Edit
    </Link>
  );
}
