import { Issue } from "../generated/prisma";
import styles from "./Table.module.css";

interface Props {
  issuesData: Issue[];
}

function Tbody({ issuesData }: Props) {
  const stateMap: { [key: string]: string } = {
    OPEN: "Open",
    CLOSED: "Closed",
    IN_PROGRESS: "In Progress",
  };
  return (
    <tbody>
      {issuesData.map((issue) => (
        <tr key={issue.id}>
          <td>{issue.title}</td>
          <td className={styles[stateMap[issue.status.replace(' ','')]]}>
            <span>
              {stateMap[issue.status || null ]}
            </span>
          </td>
          <td>{issue.createdAt.toDateString()}</td>
        </tr>
      ))}
    </tbody>
  );
}

export default Tbody;
