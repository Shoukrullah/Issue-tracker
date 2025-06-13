"use client";

import Link from "next/link";
import navigationItems from "../static/navigation";
import { usePathname } from "next/navigation";

function NavItems() {
  const pathName = usePathname();
  return (
    <nav>
      <ul>
        {navigationItems.map((nav) => (
          <li key={nav.id}>
            {
              <Link
                href={nav.href}
                className={`${pathName === nav.href ? "active-link" : ""}`}
              >
                {nav.label}
              </Link>
            }
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default NavItems;
