import { Issue, Status } from "../../generated/prisma";
import styles from "./Table.module.css";
import Tbody from "../forms/Tbody";
import TableHeading from "./TableHeading";
interface Props {
  issuesData: Issue[];
  searchParams: { status: Status; orderBy: string };
}

function Table({ issuesData, searchParams }: Props) {
  if (!issuesData.length) return;
  return (
    <div className={`${styles.tableParent} max-width`}>
      <table className={styles.tableContainer}>
        <TableHeading searchParams={searchParams} />
        <Tbody issuesData={issuesData} />
      </table>
    </div>
  );
}
export default Table;
