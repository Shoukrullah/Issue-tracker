import EditButtons from "@/app/_components/EditButtons";
import { prisma } from "@/prisma/clientPrisma";
import { notFound } from "next/navigation";
import styles from "./IssuePageDetails.module.css";
import IssueDetailOfEachPerson from "@/app/_components/IssueDetailOfEachPerson";
import ModalWindow from "@/app/_components/ModalWindow";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
interface Props {
  params: {
    id: string;
  };
  searchParams: {
    delete: string;
  };
}

async function IssuePageDetails({ params: { id }, searchParams }: Props) {
  const result = await prisma.issue.findUnique({
    where: {
      id: parseInt(id),
    },
  });
  const session = await getServerSession(authOptions);
  if (!result) notFound();

  // await delay(4000);
  return (
    <>
      {searchParams.delete === "isAccepted" && (
        <ModalWindow id={parseInt(id)} />
      )}
      <div className={`${styles.IssueDetailsContainer} max-width`}>
        <IssueDetailOfEachPerson result={result} />
        {session?.user && (
          <EditButtons
            deleting={searchParams.delete === "deleting"}
            result={result}
          />
        )}
      </div>
    </>
  );
}

export default IssuePageDetails;
