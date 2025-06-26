import LinkTo from "./LinkTo";
import styles from "@/app/issues/[id]/IssuePageDetails.module.css";
import { RxPencil2 } from "react-icons/rx";
import { Issue } from "../generated/prisma";
import DeleteIssueButton from "./DeleteIssueButton";

interface Props {
  result: Issue;
  deleting: boolean
}

function EditButtons({ result,deleting }: Props) {
  return (
    <div>
      <LinkTo href={`/issues/${result.id}/edit`} width="12rem" marginTop={10}>
        <RxPencil2 className={styles.pencilSVG} />
        Edit issue
      </LinkTo>
      <DeleteIssueButton deleting={deleting} />
    </div>
  );
}

export default EditButtons;
