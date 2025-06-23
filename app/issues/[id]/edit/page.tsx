import Form from "@/app/_components/forms/Form"
import { prisma } from "@/prisma/clientPrisma"
import delay from "delay";
import { notFound } from "next/navigation";

interface Props {
    params: {id: string}
}

async function IssueEditPage({params:{id}}:Props) {
    const req = await prisma.issue.findUnique({
        where : {id: parseInt(id)}
    });

    if(!req) notFound();
    // await delay(2000)
    return (
        <div>
            <Form issueForEdit={req}/>
        </div>
    )
}

export default IssueEditPage
