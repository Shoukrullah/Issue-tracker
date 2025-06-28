"use client";
import { useSession } from "next-auth/react";
import LinkTo from "./LinkTo";
import styles from "./UserSession.module.css";
import { usePathname } from "next/navigation";

function UserDropDown() {
  const { data, status } = useSession();
   const pathName = usePathname();
    const id = pathName.split('/').pop();
    const hasID = !!id && !isNaN(Number(id)) && pathName.includes('issues');
  return (
    <div className={`${styles.dropDownUnderContainer} ${hasID ? styles.ChangeBG: ''}`}>
      <p>{data?.user?.email}</p>
      <div>
        {status === "authenticated" && (
          <LinkTo href="/api/auth/signout" width="100%">
            Log Out
          </LinkTo>
        )}
      </div>
    </div>
  );
}

export default UserDropDown;
