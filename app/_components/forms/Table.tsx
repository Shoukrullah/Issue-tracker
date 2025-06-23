"use client";
import { Issue } from "../../generated/prisma";
import styles from "./Table.module.css";
import Tbody from "../forms/Tbody";

interface Props {
  issuesData: Issue[];
}

function Table({ issuesData }: Props) {
  if (!issuesData.length) return;

  return (
    <div className={`${styles.tableParent} max-width`}>
      <table className={styles.tableContainer}>
        <thead>
          <tr>
            <th>Issue</th>
            <th>Status</th>
            <th>Created</th>
          </tr>
        </thead>
        <Tbody issuesData={issuesData} />
      </table>
    </div>
  );
}
export default Table;
