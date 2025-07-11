"use client";
import EachSummary from "./EachSummary";
import styles from "./IssuesSummary.module.css";

interface Props {
  inProgress: number;
  closed: number;
  open: number
}

function IssuesSummary({closed,inProgress,open}:Props) {
  return (
    <div className={styles.eachSummaryContainer}>
      <EachSummary label="Open Issues" count={open} />
      <EachSummary label="In_progress Issues" count={inProgress} />
      <EachSummary label="Closed Issues" count={closed} />
    </div>
  );
}

export default IssuesSummary;
