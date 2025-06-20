import { Issue } from "@/app/generated/prisma";
import styles from "./Status.module.css";
interface Props {
  issue: Issue;
}
function Status({ issue }: Props) {
  const stateMap: { [key: string]: string } = {
    OPEN: "Open",
    CLOSED: "Closed",
    IN_PROGRESS: "In Progress",
  };
  return (
    <div className={styles.StatusContainer}>
      <div className={styles[stateMap[issue.status.replace(" ", "")]]}>
        <span>{stateMap[issue.status || null]}</span>
      </div>
    </div>
  );
}

export default Status;
