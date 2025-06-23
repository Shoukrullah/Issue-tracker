import MySkelton from "@/app/_components/Skeletons/MySkelton";
import styles from "./IssuePageDetails.module.css";

function loading() {
  return (
    <div className={`${styles.IssueDetailsContainer} max-width`}>
      <div>
        <MySkelton width="50%" borderRadius={2} height="2.9rem" />
        <div className={styles.issueDetails}>
          <MySkelton width="4rem" height="1.8rem" borderRadius={2} />
          <MySkelton width="14%" height="1.5rem" borderRadius={1} />
        </div>
        <div className={styles.myDescription}>
          <MySkelton
            height="1.2rem"
            count={3}
            width="100%"
            marginBottom={4}
            borderRadius={2}
          />
        </div>
      </div>

      <div>
        <MySkelton borderRadius={3} height="2.8rem" width="8rem"  />
      </div>
    </div>
  );
}

export default loading;

{
  /* <div className={`${styles.IssueDetailsContainer} max-width`}>
      <MySkelton width="50%" borderRadius={2} height="2.9rem" />
      <div></div> */
}

// <div className={some}>
//       <MySkelton width="4rem" height="1.8rem" borderRadius={2} />
//       <MySkelton width="14%" height="1.5rem" borderRadius={1} />
//     </div>
{
  /* <MySkelton
          height="1.2rem"
          count={3}
          width="100%"
          marginBottom={4}
          borderRadius={2} /> */
}
