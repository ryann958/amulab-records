"use client";

import type { MouseEvent } from "react";

type NavigationItem = {
  href: string;
  label: string;
};

type MobileNavigationProps = {
  action: NavigationItem;
  links: NavigationItem[];
};

export default function MobileNavigation({
  action,
  links,
}: MobileNavigationProps) {
  const closeMenu = (event: MouseEvent<HTMLAnchorElement>) => {
    event.currentTarget.closest("details")?.removeAttribute("open");
  };

  return (
    <details className="mobile-nav">
      <summary aria-label="Navigasi utama">
        <span aria-hidden="true" className="mobile-nav__open-icon">
          ☰
        </span>
        <span aria-hidden="true" className="mobile-nav__close-icon">
          ×
        </span>
      </summary>
      <nav aria-label="Navigasi mobile" className="mobile-nav__links">
        {links.map((item) => (
          <a href={item.href} key={item.href} onClick={closeMenu}>
            {item.label}
          </a>
        ))}
        <a href={action.href} onClick={closeMenu}>
          {action.label} <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </details>
  );
}
