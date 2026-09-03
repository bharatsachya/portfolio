"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Briefcase, Home, LayoutGrid } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "About", Icon: Home },
  { href: "/projects", label: "Projects", Icon: LayoutGrid },
  { href: "/work", label: "Experience", Icon: Briefcase },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <>
      {/* DESKTOP FIXED SIDEBAR NAV */}
      <nav className="sidebar" aria-label="Sidebar Navigation">
        {NAV_ITEMS.map(({ href, label, Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className="sidebar-btn"
              aria-current={isActive ? "page" : undefined}
              aria-label={label}
            >
              <Icon size={20} strokeWidth={1.5} />
              <span className="sidebar-label">{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* MOBILE BOTTOM TABBAR */}
      <nav className="tabbar" aria-label="Mobile Navigation">
        {NAV_ITEMS.map(({ href, label, Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className="tab-btn"
              aria-current={isActive ? "page" : undefined}
              aria-label={label}
            >
              <Icon size={20} strokeWidth={1.5} />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
