import MySkelton from "./_components/Skeletons/MySkelton";
import styles from "./page.module.css";

function loading() {
  return (
    <div className={`${styles.issuePageContainer} max-width ${styles.marginForLoading}`}>
      <div>
        <MySkelton
          height="7.3rem"
          width="12.4rem"
          count={3}
          display="inline-block"
          marginRight="1rem"
          borderRadius={5}
          
        />
        <MySkelton width="100%" height="400px" marginTop={10} borderRadius={5}/>
      </div>
      <div>
        <MySkelton width="100%" height="100%" borderRadius={5} />
      </div>
    </div>
  );
}

export default loading;
