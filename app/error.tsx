"use client";

import LinkTo from "./_components/LinkTo";
import styles from "./not-found.module.css";

function error() {
  return (
    <div className={styles.notFoundContainer}>
      <p>Unexpected error happened.</p>
      <LinkTo href="/">Go to Home Page</LinkTo>
    </div>
  );
}

export default error;
