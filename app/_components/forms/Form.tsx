"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import axios, { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { date, z } from "zod";
import issueSchema from "@/app/lib/issueSchema";
import Button from "../Button";
import ErrorMessage from "../ErrorMessage";
import styles from "./Form.module.css";
import { Issue } from "@/app/generated/prisma";
import { FaPencilAlt } from "react-icons/fa";
import { AiOutlineSend } from "react-icons/ai";

interface Props {
  issueForEdit?: Issue;
}

type FormShape = z.infer<typeof issueSchema>;
function Form({ issueForEdit }: Props) {
  const [isError, setError] = useState("");
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, touchedFields },
  } = useForm<FormShape>({
    resolver: zodResolver(issueSchema),
    mode: "onChange",
    defaultValues: {
      title: issueForEdit?.title,
      description: issueForEdit?.description,
    },
  });

  const onSubmit = async (data: FormShape) => {
    const isEqual =
      data.title === issueForEdit?.title &&
      data.description === issueForEdit.description;
    try {
      if (issueForEdit) {
        if (isEqual) return;
        await axios
          .patch(`/api/issues/${issueForEdit?.id}`, data)
          .catch((err) => setError((err as AxiosError).message));
      } else await axios.post<FormShape>("/api/issues", data);
      router.push("/issues");
      router.refresh()
    } catch (error) {
      setError((error as AxiosError).message);
    }
  };
  // const submitMyData = issueForEdit?.id ? handleSubmit(onUpdate) : handleSubmit(onSubmit)

  return (
    <form
      className={`${styles.formContainer} max-width`}
      onSubmit={handleSubmit(onSubmit)}
    >
      {isError && <ErrorMessage>Something went wrong!</ErrorMessage>}
      <div>
        <input
          type="text"
          placeholder="Title"
          {...register("title")}
          autoFocus
          className={`${styles.inputs} ${
            errors.title
              ? styles.error
              : touchedFields.description
              ? styles.green
              : ""
          }`}
        />
        {/* {errors.title && <p>{errors.title.message}</p>} */}
      </div>
      <div>
        <textarea
          {...register("description")}
          rows={5}
          placeholder="Description"
          className={`${styles.inputs} ${
            errors.description
              ? styles.error
              : touchedFields.description
              ? styles.green
              : ""
          }`}
        ></textarea>
        {/* {errors.description && <p>{errors.description.message}</p>} */}
      </div>
      <Button isSubmitting={isSubmitting} type="submit">
        {issueForEdit
          ? isSubmitting
            ? "Updating"
            : "Update the Issue"
          : isSubmitting
          ? "Submitting..."
          : " Submit New Issue"}
      </Button>
    </form>
  );
}
export default Form;
