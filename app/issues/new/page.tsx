import Form from "@/app/_components/forms/Form";
import { Metadata } from "next";

async function NewIssue() {
  return <Form />;
}

export default NewIssue;
export const metadata: Metadata = {
  title: "Issue Tracker - New issue",
  description: "View the summary of our application.",
};
