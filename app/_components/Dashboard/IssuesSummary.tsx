"use client";
import { Issue } from "@/app/generated/prisma";
import EachSummary from "./EachSummary";
import styles from "./IssuesSummary.module.css";

function IssuesSummary({ allIssues }: { allIssues: Issue[] }) {
  const inProgressUsers = allIssues.filter(
    (user) => user.status === "IN_PROGRESS"
  );
  const closedUsers = allIssues.map((user) => user.status === "CLOSED");
  const openUsers = allIssues.filter((user) => user.status === "OPEN");
  return (
    <div className={styles.eachSummaryContainer}>
      <EachSummary label="Open Issues" count={openUsers.length} />
      <EachSummary label="In_progress Issues" count={inProgressUsers.length} />
      <EachSummary label="Closed Issues" count={closedUsers.length} />
    </div>
  );
}

export default IssuesSummary;
