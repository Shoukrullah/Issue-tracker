import { Status } from "../generated/prisma";

export interface SearchParamsIssuePage {
  searchParams: Promise<{
    status: Status;
    orderBy: string;
    order: "ASC" | "DESC";
    page: number
  }>;
}