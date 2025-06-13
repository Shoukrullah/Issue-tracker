import Link from "next/link";
import navigationItems from "../static/navigation";

function NavItems() {
  return (
    <nav>
      <ul>
        {navigationItems.map((nav) => (
          <li key={nav.id}>{<Link href={nav.href}>{nav.label}</Link>}</li>
        ))}
      </ul>
    </nav>
  );
}

export default NavItems;
