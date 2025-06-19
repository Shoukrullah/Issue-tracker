import issueSchema from "@/app/lib/issueSchema";
import { prisma } from "@/prisma/clientPrisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const myRequest = await request.json();
  const validation = issueSchema.safeParse(myRequest);
  if (!validation.success)
    return NextResponse.json(
      { error: validation.error.errors },
      { status: 400 }
    );
  const newIssue = await prisma.issue.create({
    data: { title: myRequest.title, description: myRequest.description },
  });
  return NextResponse.json(newIssue,{status:201})
}

