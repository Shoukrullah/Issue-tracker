"use client";
import { Status } from "@/app/generated/prisma";
import tableHeadings from "@/app/lib/tableHeadings";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { RxArrowDown, RxArrowUp } from "react-icons/rx";

interface Props {
  searchParams: { status: Status; orderBy: string; order?: "ASC" | "DESC" };
}

function TableHeading({ searchParams }: Props) {
  const [isSorted, setSorted] = useState(0);
  const router = useRouter();

  useEffect(() => {
    if (isSorted > 2) {
      setSorted(0);
    }
  }, [isSorted, searchParams]);
  const params = new URLSearchParams(searchParams);

  return (
    <thead>
      <tr>
        {tableHeadings.map((head) => (
          <th key={head.label}>
            <Link
              onClick={() => {
                if (searchParams.orderBy) {
                  setSorted((pre) => pre + 1);
                }
                if (!params.get("order")) {
                  params.delete("order");
                }
                router.push("/issues" + "?" + params.toString());
              }}
              href={{
                href: "/issues",
                query: {
                  ...searchParams,
                  orderBy: head.value,
                  order:
                    isSorted === 0
                      ? head.order?.asc
                      : isSorted === 1
                      ? head.order?.decs
                      : "none",
                },
              }}
            >
              {head.label}{" "}
              {searchParams.orderBy === head.value ? (
                searchParams.order === "ASC" ? (
                  <RxArrowDown />
                ) : searchParams.order === "DESC" ? (
                  <RxArrowUp />
                ) : (
                  ""
                )
              ) : (
                ""
              )}
            </Link>
          </th>
        ))}
      </tr>
    </thead>
  );
}

export default TableHeading;
