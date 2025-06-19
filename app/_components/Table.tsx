"use client";
import { Issue } from "../generated/prisma";
import styles from "./Table.module.css";
import Tbody from "./Tbody";

interface Props {
  issuesData: Issue[];
}

function Table({ issuesData }: Props) {
 
  return (
    <div className={styles.tableParent}>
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
