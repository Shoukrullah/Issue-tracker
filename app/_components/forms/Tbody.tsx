import Link from "next/link";
import { Issue } from "../../generated/prisma";
import styles from "./Table.module.css";
import Status from "./Status";

interface Props {
  issuesData: Issue[];
}

function Tbody({ issuesData }: Props) {
  return (
    <tbody>
      {issuesData.map((issue) => (
        <tr key={issue.id}>
          <td className={styles.titleActive}>
            <Link href={`/issues/${issue.id}`}>{issue.title}</Link>
          </td>
          <td>
            <Status issue={issue} />
          </td>
          <td>{issue.createdAt.toDateString()}</td>
        </tr>
      ))}
    </tbody>
  );
}

export default Tbody;
