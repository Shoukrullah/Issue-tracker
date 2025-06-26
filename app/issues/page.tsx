import { prisma } from "@/prisma/clientPrisma";
import LinkTo from "../_components/LinkTo";
import Table from "../_components/forms/Table";
import { RiPenNibLine } from "react-icons/ri";
import delay from "delay";

async function IssuePage() {
  const req = await prisma.issue.findMany();
  // await delay(3000)

  return (
    <div className={`max-width`}>
      <LinkTo href="/issues/new" marginTop={10}>
        <RiPenNibLine /> New Issue
      </LinkTo>
      <Table issuesData={req} />
    </div>
  );
}
export const dynamic = "force-dynamic";

export default IssuePage;
