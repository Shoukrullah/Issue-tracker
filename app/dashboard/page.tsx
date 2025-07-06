import { prisma } from "@/prisma/clientPrisma";
import LatestIssues from "../_components/Dashboard/LatestIssues";
import Pagination from "../_components/pagination/Pagination";
import IssuesSummary from "../_components/Dashboard/IssuesSummary";

async function Dashboard() {
  const allIssues = await prisma.issue.findMany();
  
  return (
    <div className={`max-width`}>
        <IssuesSummary allIssues={allIssues} />
      <LatestIssues />
    </div>
  );
}

export default Dashboard;
