"use client";
import styles from "./LinkTo.module.css";
import {RiDeleteBin5Line} from 'react-icons/ri'

import { usePathname, useRouter, useSearchParams } from "next/navigation";

function DeleteIssueButton() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathName = usePathname();

  const handelDelete = () => {
    const params = new URLSearchParams(searchParams);
    params.set("delete", "isAccepted");
    router.replace(`${pathName}?${params.toString()}`, {
      scroll: false,
    });
  };
  return (
    <div>
      <button onClick={handelDelete} className={`${styles.Link} ${styles.deleteIssueButton}`}>
        <RiDeleteBin5Line />
        Delete Issue
      </button>
    </div>
  );
}

export default DeleteIssueButton;
