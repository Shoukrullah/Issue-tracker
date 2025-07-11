import { prisma } from "@/prisma/clientPrisma";
import { NextRequest, NextResponse } from "next/server";

interface Props {
  params: Promise<{ id: string }>;
}

export async function DELETE(request: NextRequest, { params }: Props) {
  const myParams = await params;
  const issue = prisma.issue.findUnique({
    where: { id: parseInt(myParams.id) },
  });
  if (!issue)
    return NextResponse.json({ error: "invalid Request" }, { status: 404 });

  const deleteIssue = await prisma.issue.delete({
    where: { id: parseInt(myParams.id) },
  });

  return NextResponse.json(deleteIssue, { status: 200 });
}
