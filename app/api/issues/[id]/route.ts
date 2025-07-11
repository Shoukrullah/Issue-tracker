import issueSchema, { patchIssueSchema } from "@/app/lib/issueSchema";
import { prisma } from "@/prisma/clientPrisma";
import { NextRequest, NextResponse } from "next/server";

interface Props {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, { params }: Props) {
  const myParams = await params;
  const body = await request.json();
  const validation = patchIssueSchema.safeParse(body);
  if (!validation.success)
    return NextResponse.json(validation.error.errors, { status: 400 });

  if (body.assignedToUserId) {
    const user = await prisma.user.findUnique({
      where: { id: body.assignedToUserId },
    });
    if (!user)
      return NextResponse.json({ error: "Invalid User." }, { status: 400 });
  }
  const issue = prisma.issue.findUnique({
    where: { id: parseInt(myParams.id) },
  });
  if (!issue)
    return NextResponse.json({ error: "Invalid issue" }, { status: 404 });

  const updatedIssue = await prisma.issue.update({
    where: { id: parseInt(myParams.id) },
    data: {
      title: body.title,
      description: body.description,
      assignedToUserID: body.assignedToUserId
    },
  });
  return NextResponse.json(updatedIssue, { status: 200 });
}
