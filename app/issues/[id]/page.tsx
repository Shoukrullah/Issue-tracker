import Status from "@/app/_components/forms/Status";
import { prisma } from "@/prisma/clientPrisma";
import { notFound } from "next/navigation";
import styles from "./IssuePageDetails.module.css";
interface Props {
  params: {
    id: string;
  };
}

async function IssuePageDetails({ params: { id } }: Props) {
  const result = await prisma.issue.findUnique({
    where: {
      id: parseInt(id),
    },
  });
  if (!result) notFound();
  const myTitle = result.title.charAt(0).toUpperCase() + result.title.slice(1);
  const myDescription =
    result.description.at(0)?.toUpperCase() + result.description.slice(1);


  return (
    <div className={`${styles.IssueDetailsContainer} max-width`}>
      <h2>{myTitle}</h2>
      <div>
        <Status issue={result} />
        <p>{result.createdAt.toDateString()}</p>
      </div>
      <p>{myDescription}</p>
    </div>
  );
}

export default IssuePageDetails;
