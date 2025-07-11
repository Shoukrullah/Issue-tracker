import Link from "next/link";
import { AiFillBug } from "../../node_modules/react-icons/ai";

function Logo() {
  return (
    <Link href="/">
      <AiFillBug />
    </Link>
  );
}

export default Logo;
