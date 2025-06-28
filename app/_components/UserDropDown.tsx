"use client";
import { signOut, useSession } from "next-auth/react";
import LinkTo from "./LinkTo";
import styles from "./UserSession.module.css";
import { usePathname } from "next/navigation";
import Button from "./Button";

function UserDropDown() {
  const { data, status } = useSession();
  const pathName = usePathname();
  const id = pathName.split("/").pop();
  const hasID = !!id && !isNaN(Number(id)) && pathName.includes("issues");
  return (
    <div
      className={`${styles.dropDownUnderContainer} ${
        hasID ? styles.ChangeBG : ""
      }`}
    >
      <p>{data?.user?.email}</p>
      <div>
        {status === "authenticated" && (
          <Button width="100%" justifyContent="center"
            onClick={() => {
              if (confirm("Are you sure of signing out?")) {
                signOut();
              }
            }}
          >
            Log Out
          </Button>
        )}
      </div>
    </div>
  );
}

export default UserDropDown;
