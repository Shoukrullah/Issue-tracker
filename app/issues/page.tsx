import styles from "@/app/_components/IssuePage.module.css";
import { prisma } from "@/prisma/clientPrisma";
import { RiPenNibLine } from "react-icons/ri";
import LinkTo from "../_components/LinkTo";
import Table from "../_components/forms/Table";
import Pagination from "../_components/pagination/Pagination";
import DropDownStructure from "../_components/reactDropDown/DropDownStructure";
import { Status } from "../generated/prisma";
import { SearchParamsIssuePage } from "../lib";
import filterData from "../lib/filteringData";
import tableHeadings from "../lib/tableHeadings";
import { Metadata } from "next";

const LIMIT = 10;
const validOrderBy = tableHeadings.map((head) => head.value);
const validOrder = ["ASC", "DESC"];

async function IssuePage({ searchParams }: SearchParamsIssuePage) {
  const myParams = await searchParams;
  const page = myParams.page && myParams.page > 0 ? myParams.page : 1;

  const status = Object.values(Status).includes(myParams.status)
    ? myParams.status
    : undefined;

  const isValidOrder = validOrder.includes(myParams.order);

  const orderBy =
    validOrderBy.includes(myParams.orderBy) && isValidOrder
      ? {
          [myParams.orderBy]: myParams.order.toLowerCase() as "asc" | "desc",
        }
      : undefined;

  const skip = (page - 1) * LIMIT;

  const [issues, totalCount] = await Promise.all([
    prisma.issue.findMany({
      where: { status },
      orderBy,
      skip,
      take: LIMIT,
    }),
    prisma.issue.count({ where: { status } }),
  ]);

  const totalPages = Math.ceil(totalCount / LIMIT);

  return (
    <div className="max-width">
      <div className={styles.issuePageContainer}>
        <DropDownStructure options={filterData} heightForButton="2.7rem" />
        <LinkTo href="/issues/new">
          <RiPenNibLine /> New Issue
        </LinkTo>
      </div>
      <Table issuesData={issues} searchParams={myParams} />
      <Pagination totalPages={totalPages} />
    </div>
  );
}

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Issue Tracker - Issues List",
  description: "View the Issues which is been made it.",
};
export default IssuePage;
