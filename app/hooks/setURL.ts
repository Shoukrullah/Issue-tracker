"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

function SetURL(queryName: string, query: string) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathName = usePathname();

  const handelDelete = () => {
    const params = new URLSearchParams(searchParams);
    params.set(queryName, query);
    router.replace(`${pathName}?${params.toString()}`, {
      scroll: false,
    });
  };
  return handelDelete;
}

export default SetURL;
