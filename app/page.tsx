import { prisma } from "@/prisma/clientPrisma";
import styles from "./page.module.css";
import Chart from "./_components/_Dashboard/Chart";
import IssuesSummary from "./_components/_Dashboard/IssuesSummary";
import LatestIssues from "./_components/_Dashboard/LatestIssues";
import { Metadata } from "next";
import delay from "delay";

async function Dashboard() {
  const allIssues = await prisma.issue.findMany();
  const inProgressUsers = allIssues.filter(
    (user) => user.status === "IN_PROGRESS"
  ).length;
  const closedUsers = allIssues.map((user) => user.status === "CLOSED").length;
  const openUsers = allIssues.filter((user) => user.status === "OPEN").length;

  return (
    <div className={`max-width ${styles.issuePageContainer}`}>
      <div>
        <IssuesSummary
          closed={closedUsers}
          inProgress={inProgressUsers}
          open={openUsers}
        />
        <Chart
          closed={closedUsers}
          inProgress={inProgressUsers}
          open={openUsers}
        />
      </div>
      <div>
        <LatestIssues />
      </div>
    </div>
  );
}

export default Dashboard;
export const metadata: Metadata = {
  title: "Issue Tracker - Dashboard",
  description: "View the summary of our application.",
};
