import { prisma } from "@/prisma/clientPrisma";
import styles from "./LatestIssues.module.css";
import EachIssue from "./EachIssue";

async function LatestIssues() {
  const limit = 5;
  const latestIssues = await prisma.issue.findMany({
    orderBy: { createdAt: "desc" },
    take: limit,
    include: {
      assignedToUser: true,
    },
  });
  return (
    <div className={styles.latestIssuesContainer}>
      <h3>Latest Issues</h3>
      <div>
        {latestIssues.map((issue, index) => (
          <EachIssue
            key={issue.id}
            issue={issue}
            assignedUser={issue.assignedToUser!}
            limit={limit}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}

export default LatestIssues;
