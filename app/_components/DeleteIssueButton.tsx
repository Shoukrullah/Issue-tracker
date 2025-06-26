"use client";
import { RiDeleteBin5Line } from "react-icons/ri";
import styles from "./LinkTo.module.css";

import SetURL from "../hooks/setURL";

function DeleteIssueButton({ deleting }: { deleting: boolean }) {
  const handelDelete = SetURL("delete", "isAccepted");
  return (
    <div>
      <button
      disabled={deleting}
        onClick={() => handelDelete()}
        className={`${styles.Link} ${styles.deleteIssueButton} ${
          deleting ? styles.deleting : ""
        }`}
      >
        {!deleting && <RiDeleteBin5Line />}
        {!deleting ? "Delete Issue" : "Deleting..."}
      </button>
    </div>
  );
}

export default DeleteIssueButton;
