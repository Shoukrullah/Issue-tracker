"use client";
import Link from "next/link";
import navigationItems from "../lib/navigation";
import { usePathname } from "next/navigation";
function NavItems() {
  const pathName = usePathname();
  const isInIssue = pathName.includes('/issues');
  return (
    <nav>
      <ul>
        {navigationItems.map((nav) => (
          <li
            key={nav.id}
            className={`${pathName.includes("/issues") ? "active-link" : ""}`}
          >
            {
              <Link
                href={nav.href}
                className={`${pathName === nav.href ? "active-link" : ""} ${
                  pathName.includes(nav.label.toLowerCase()) ? 'active-link': ''
                }`}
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
