import { prisma } from "@/prisma/clientPrisma";
import LinkTo from "../_components/LinkTo";
import Table from "../_components/forms/Table";

async function IssuePage() {
  const req = await prisma.issue.findMany();

  return (
    <div className={`max-width`}>
      <LinkTo href="/issues/new" marginTop={10}>
        New Issue
      </LinkTo>
      <Table issuesData={req} />
    </div>
  );
}

export default IssuePage;
