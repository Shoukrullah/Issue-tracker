"use client";
import axios, { AxiosError } from "axios";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import styles from "./ModalWindow.module.css";
import Spinner from "./Spinners/Spinner";

interface Props {
  id: number;
}

function ModalWindow({ id }: Props) {
  const [isError, setError] = useState("");
  const [isDeleting, setDeleting] = useState(false);
  const pathName = usePathname();
  const router = useRouter();
  const handelCancel = () => {
    router.replace(pathName, { scroll: false });
  };
  const handelDelete = async () => {
    try {
      setDeleting(true);
      await axios.delete(`/api/issues/${id}/delete`);
      setDeleting(false);
      router.push("/issues");
      router.refresh();
    } catch (error) {
      setError((error as AxiosError).message);
    }
  };
  if (isDeleting)
    return (
      <div className={styles.modalWindowContainer}>
        <Spinner />
      </div>
    );
  return (
    <div className={styles.modalWindowContainer}>
      <div>
        {!isError ? (
          <>
            <p>Confirm Deletion</p>
            <p>
              Are you sure you want to delete this issue? This action cannot be
              undone.
            </p>
          </>
        ) : (
          <p>This issue could not be deleted.</p>
        )}

        <div className={styles.modalButtonContainer}>
          <button
            onClick={() => handelCancel()}
            className={styles.cancelButton}
          >
            Cancel
          </button>
          {!isError && (
            <button
              className={styles.submitButton}
              onClick={() => handelDelete()}
            >
              Delete Issue
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ModalWindow;
