import Form from "@/app/_components/forms/Form"
import { prisma } from "@/prisma/clientPrisma"
import delay from "delay";
import { Metadata } from "next";
import { notFound } from "next/navigation";

interface Props {
    params: Promise<{id: string}>
}

async function IssueEditPage({params}:Props) {
    const myParams = await params
    const req = await prisma.issue.findUnique({
        where : {id: parseInt(myParams.id)}
    });

    if(!req) notFound();
    // await delay(2000)
    return (
        <div>
            <Form issueForEdit={req}/>
        </div>
    )
}
export const metadata: Metadata = {
  title: "Issue Tracker - Edit issue",
  description: "View the summary of our application.",
};
export default IssueEditPage;
