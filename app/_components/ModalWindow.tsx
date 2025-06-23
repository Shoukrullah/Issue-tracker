"use client";
import { usePathname, useRouter } from "next/navigation";
import styles from "./ModalWindow.module.css";
import axios from "axios";

interface Props {
id: number
}

function ModalWindow({id}:Props) {
  const pathName = usePathname();
  const router = useRouter();
  const handelCancel = () => {
    router.replace(pathName, { scroll: false });
  };
  const handelDelete = async () => {
    await axios.delete(`/api/issues/${id}/delete`);
    router.push('/issues');
    router.refresh()
  };
  return (
    <div className={styles.modalWindowContainer}>
      <div>
        <p>Confirm Deletion</p>
        <p>
          Are you sure you want to delete this issue? This action cannot be
          undone.
        </p>
        <div className={styles.modalButtonContainer}>
          <button
            onClick={() => handelCancel()}
            className={styles.cancelButton}
          >
            Cancel
          </button>
          <button className={styles.submitButton} onClick={()=>handelDelete()}>Delete Issue</button>
        </div>
      </div>
    </div>
  );
}

export default ModalWindow;
