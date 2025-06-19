"use client";
import { useForm } from "react-hook-form";
import styles from "./Form.module.css";
import { z } from "zod";
import issueSchema from "../lib/issueSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import axios, { AxiosError } from "axios";
import { ReactNode, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "./Button";
import ErrorMessage from "./ErrorMessage";
import Spinner from "./Spinner";

type FormShape = z.infer<typeof issueSchema>;
function Form() {
  const [isError, setError] = useState("");
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, touchedFields },
  } = useForm<FormShape>({
    resolver: zodResolver(issueSchema),
    mode: "onChange",
  });

  const onSubmit = async (data: FormShape) => {
    try {
      await axios
        .post<FormShape>("/api/issues", data)
        .catch((err) => setError(err));
      router.push("/issues");
    } catch (error) {
      setError((error as AxiosError).message);
    }
  };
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
        {isSubmitting ? "Submitting..." : "Submit New Issue"}
      </Button>
    </form>
  );
}

export default Form;
