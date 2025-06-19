import Link from "next/link";
import styles from "./LinkTo.module.css";
import { CSSProperties } from "react";

interface Props {
  children: React.ReactNode;
  href: string;
  marginTop?: number;
}

function LinkTo({ children, href, marginTop }: Props) {
  const newStyles: CSSProperties = {
    marginTop: marginTop + "px",
  };
  return (
    <Link href={href} className={styles.Link} style={newStyles}>
      {children}
    </Link>
  );
}

export default LinkTo;
