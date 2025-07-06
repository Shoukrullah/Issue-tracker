
import { Issue, User } from "@/app/generated/prisma";
import toTextFormat from "@/app/lib/textFormat";
import Link from "next/link";
import { CSSProperties } from "react";
import Status from "../forms/Status";
import styles from "./LatestIssues.module.css";

interface Props {
  issue: Issue;
  limit?: number;
  index?: number;
  assignedUser:User
}

async function EachIssue({ issue, limit, index = 0,assignedUser }: Props) {
  // const assigned = await prisma.user.findUnique({
  //   where: {id:'cmcdff50c0000tlpw210wusv2'}
  // });
  // console.log(issue.)
  const newStyles: CSSProperties = {
    borderBottom: 0,
  };
  return (
    <div
      className={styles.eachIssueContainer}
      style={index + 1 === limit ? newStyles : {}}
    >
      <div>
        <Link href={`/issues/${issue.id}`}>{toTextFormat(issue.title)}</Link>
        <Status issue={issue} />
      </div>
      {issue.assignedToUserID && (
        <div className={styles.userSessionContainer}>
          <div className={styles.userFirstLetterPara}>
            {assignedUser.name?.charAt(0)}
          </div>
        </div>
      )}
    </div>
  );
}

export default EachIssue;
