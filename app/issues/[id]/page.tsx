import EditButtons from "@/app/_components/EditButtons";
import IssueDetailOfEachPerson from "@/app/_components/IssueDetailOfEachPerson";
import ModalWindow from "@/app/_components/ModalWindow";
import authOptions from "@/app/api/auth/[...nextauth]/authOptions";
import { prisma } from "@/prisma/clientPrisma";
import { getServerSession } from "next-auth";
import { notFound } from "next/navigation";
import styles from "./IssuePageDetails.module.css";
interface Props {
  params: Promise<{
    id: string;
  }>;
  searchParams: Promise<{
    delete: string;
  }>;
}

async function IssuePageDetails({ params, searchParams }: Props) {
  const myParams = await params;
  const mySearchParams = await searchParams;
  const result = await prisma.issue.findUnique({
    where: {
      id: parseInt(myParams.id),
    },
  });
  const session = await getServerSession(authOptions);
  if (!result) notFound();

  return (
    <>
      {mySearchParams.delete === "isAccepted" && (
        <ModalWindow id={parseInt(myParams.id)} />
      )}
      <div className={`${styles.IssueDetailsContainer} max-width`}>
        <IssueDetailOfEachPerson result={result} />
        <EditButtons
          deleting={mySearchParams.delete === "deleting"}
          result={result}
        />
      </div>
    </>
  );
}
export async function generateMetadata({ params }: Props) {
  const myParams = await params;
  const issue = await prisma.issue.findUnique({
    where: { id: parseInt(myParams.id) },
  });
  return {
    title: "Issue of:" + " " + issue?.title,
    description: "Details of issue" + issue?.id,
  };
}
export default IssuePageDetails;
