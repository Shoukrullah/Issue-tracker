"use client";

import { RiArrowLeftDoubleLine, RiArrowRightDoubleLine } from "react-icons/ri";
import { RxCaretLeft, RxCaretRight } from "react-icons/rx";
import styles from "./Pagination.module.css";
import { useRouter, useSearchParams } from "next/navigation";

interface Props {
  totalPages: number;
}

function Pagination({ totalPages }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentPage = Number(searchParams.get("page")) || 1;

  const updatePage = (newPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", newPage.toString());
    router.push(`?${params.toString()}`);
  };
if(totalPages === 1) return;
  return (
    <div className={styles.paginationContainer}>
      <div className={styles.infoPagination}>
        Page {currentPage} of {totalPages}
      </div>
      <div className={styles.btnContainer}>
        <button
          className={`${styles.btn} ${
            currentPage !== 1 ? styles.okay : styles.disabled
          }`}
          disabled={currentPage === 1}
          onClick={() => updatePage(1)}
        >
          <RiArrowLeftDoubleLine />
        </button>
        <button
          className={`${styles.btn} ${
            currentPage !== 1 ? styles.okay : styles.disabled
          }`}
          disabled={currentPage === 1}
          onClick={() => updatePage(currentPage - 1)}
        >
          <RxCaretLeft />
        </button>
        <button
          className={`${styles.btn} ${
            currentPage !== totalPages ? styles.okay : styles.disabled
          }`}
          disabled={currentPage === totalPages}
          onClick={() => updatePage(currentPage + 1)}
        >
          <RxCaretRight />
        </button>
        <button
          className={`${styles.btn} ${
            currentPage !== totalPages ? styles.okay : styles.disabled
          }`}
          disabled={currentPage === totalPages}
          onClick={() => updatePage(totalPages)}
        >
          <RiArrowRightDoubleLine />
        </button>
      </div>
    </div>
  );
}

export default Pagination;
