"use client";
import { RiDeleteBin5Line } from "react-icons/ri";
import styles from "./LinkTo.module.css";

import { usePathname } from "next/navigation";
import Link from "next/link";

function DeleteIssueButton({ deleting }: { deleting: boolean }) {
  const pathName = usePathname();
  console.log(pathName);
  return (
    <div>
      <Link
        href={`${pathName}?delete=isAccepted`}
        className={`${styles.Link} ${styles.deleteIssueButton} ${
          deleting ? styles.deleting : ""
        }`}
      >
        {!deleting && <RiDeleteBin5Line />}
        {!deleting ? "Delete Issue" : "Deleting..."}
      </Link>
    </div>
  );
}

export default DeleteIssueButton;
