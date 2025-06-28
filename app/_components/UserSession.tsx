"use client";
import { useSession } from "next-auth/react";
import { useEffect, useRef, useState } from "react";
import MySkelton from "./Skeletons/MySkelton";
import UserDropDown from "./UserDropDown";
import styles from "./UserSession.module.css";
import LinkTo from "./LinkTo";
import { usePathname } from "next/navigation";

function UserSession() {
  const [isClicked, setClicked] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const { status, data } = useSession();
  useEffect(() => {
    const handelClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) {
        setClicked(false);
      }
    };
    document.addEventListener("click", handelClick);
    return () => document.removeEventListener("click", handelClick);
  }, [isClicked]);

  if (status === "loading")
    return <MySkelton width="3rem" height="3rem" borderRadius={50} />;
  if (status === "unauthenticated")
    return <LinkTo href="/api/auth/signin">Log in</LinkTo>;
  return (
    <div
      ref={ref}
      className={`${styles.userSessionContainer} ${
        isClicked ? styles.activeUserSession : ""
      }`}
      onClick={() => setClicked((pre) => !pre)}
    >
      <p className={styles.userFirstLetterPara} >
        {data?.user?.name?.at(0)?.toUpperCase()}
      </p>
      {isClicked && <UserDropDown />}
    </div>
  );
}

export default UserSession;
