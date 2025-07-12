"use client";
import axios, { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { RiCheckFill } from "react-icons/ri";
import { RxChevronDown } from "react-icons/rx";
import { Issue } from "../generated/prisma";
import useUsers from "../hooks/useUsers";
import styles from "./AssigneeSelect.module.css";
import Button from "./Button";
import MySkelton from "./Skeletons/MySkelton";
import { toast, Toaster } from "react-hot-toast";

function AssigneeSelect({ result }: { result: Issue }) {
  const { data, isError, isLoading } = useUsers();
  const [isOpen, setOpen] = useState(false);
  const [isAssigned, setAssigned] = useState(false);
  const [isChanging, setChanging] = useState(false);
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    document.addEventListener("click", (e) => {
      if (!ref.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    });
  }, [isOpen]);
  const users =
    data?.find((user) => user.id === result.assignedToUserID) || null;

  useEffect(() => {
    if (users) setAssigned(true);
    else {
      setAssigned(false);
    }
  }, [isAssigned, users]);

  if (isLoading)
    return (
      <div className={styles.AssigneeSelectContainer}>
        <MySkelton width="100%" height="100%" borderRadius={3} />
      </div>
    );

  if (isError) return;

  return (
    <>
      <div
        ref={ref}
        className={styles.AssigneeSelectContainer}
        onClick={() => {
          setOpen(true);
        }}
      >
        <div>
          <p>{isAssigned ? users?.name : "Unassigned"}</p>
          <RxChevronDown
            className={`${isOpen ? styles.rotate : styles.comeBack}`}
          />
        </div>
        {isOpen && (
          <div>
            <p>{isChanging ? "Assigning..." : "Suggestions"}</p>
            <ul>
              {data?.map((user) => (
                <li key={user.id}>
                  <Button
                    justifyContent="center"
                    bgColor="transparent"
                    width="100%"
                    disabled={!isAssigned}
                    onClick={async () => {
                      try {
                        setChanging(true);
                        await axios.patch(`/api/issues/${result.id}`, {
                          assignedToUserId: null,
                        });
                        setOpen(false);
                        setAssigned(false);
                        setChanging(false);
                        router.refresh();
                      } catch (error) {
                        setChanging(false);
                        setOpen(false);
                        toast.error((error as AxiosError).message);
                      }
                    }}
                  >
                    {!isAssigned && <RiCheckFill color="green" />}
                    Unassigned
                  </Button>

                  <Button
                    justifyContent="center"
                    bgColor="transparent"
                    width="100%"
                    disabled={isAssigned}
                    onClick={async () => {
                      try {
                        setChanging(true);
                        await axios.patch(`/api/issues/${result.id}`, {
                          assignedToUserId: user.id,
                        });
                        setOpen(false);
                        setAssigned(true);
                        setChanging(false);
                        router.refresh();
                      } catch (error) {
                        setOpen(false);
                        setChanging(false);

                        toast.error((error as AxiosError).message);
                      }
                    }}
                  >
                    {isAssigned && <RiCheckFill color="green" />} {user?.name}
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <Toaster />
    </>
  );
}

export default AssigneeSelect;
