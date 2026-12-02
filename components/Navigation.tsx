"use client";

import { useEffect, useState } from "react";
import { Briefcase, Home, LayoutGrid } from "lucide-react";

const NAV_ITEMS = [
  { href: "#about", label: "About", Icon: Home },
  { href: "#experience", label: "Experience", Icon: Briefcase },
  { href: "#projects", label: "Projects", Icon: LayoutGrid },
];

export function Navigation() {
  const [activeSection, setActiveSection] = useState(NAV_ITEMS[0].href);

  useEffect(() => {
    const sections = NAV_ITEMS.flatMap(({ href }) => {
      const element = document.getElementById(href.slice(1));
      return element ? [{ href, element }] : [];
    }).reverse();

    function updateActiveSection() {
      // Match the section near the top, including after an anchor jump.
      const active = sections.find(({ element }) => element.getBoundingClientRect().top <= 80);
      setActiveSection(active?.href ?? NAV_ITEMS[0].href);
    }

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <>
      <nav className="sidebar" aria-label="Portfolio sections">
        {NAV_ITEMS.map(({ href, label, Icon }) => (
          <a
            key={href}
            href={href}
            className="sidebar-btn"
            aria-current={activeSection === href ? "location" : undefined}
          >
            <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
            <span className="sidebar-label">{label}</span>
          </a>
        ))}
      </nav>
      <nav className="tabbar" aria-label="Portfolio sections">
        {NAV_ITEMS.map(({ href, label, Icon }) => (
          <a
            key={href}
            href={href}
            className="tab-btn"
            aria-current={activeSection === href ? "location" : undefined}
          >
            <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
            <span>{label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
