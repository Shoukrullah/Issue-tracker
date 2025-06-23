import Form from "@/app/_components/forms/Form";
import delay from "delay";
async function NewIssue() {
  await delay(2000)
  return <Form />;
}

export default NewIssue;
