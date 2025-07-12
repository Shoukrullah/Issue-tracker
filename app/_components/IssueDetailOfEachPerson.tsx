import { Issue } from "../generated/prisma";
import Status from "./forms/Status";
import styles from "@/app/issues/[id]/IssuePageDetails.module.css";

interface Props {
  result: Issue;
}

function IssueDetailOfEachPerson({ result }: Props) {
  const myTitle = result.title.charAt(0).toUpperCase() + result.title.slice(1);
  const myDescription =
    result.description.at(0)?.toUpperCase() + result.description.slice(1);
  return (
    <div>
      <h2 className={styles.h2}>{myTitle}</h2>
      <div className={styles.issueDetails}>
        <Status issue={result} />
        <p>{result.createdAt.toDateString()}</p>
      </div>
      <p className={styles.myDescription}>{myDescription}</p>
    </div>
  );
}

export default IssueDetailOfEachPerson;
