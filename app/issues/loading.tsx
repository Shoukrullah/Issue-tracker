import MySkelton from "../_components/Skeletons/MySkelton";
import TableSkelton from "../_components/Skeletons/TableSkelton";

function loading() {
  return (
    <div className="max-width">
      <div className="flexLoading">
        <MySkelton
          borderRadius={3}
          width="9.1rem"
          height="2.6rem"
          marginTop={10}
        />
        <MySkelton
          borderRadius={3}
          width="9.1rem"
          height="2.6rem"
          marginTop={10}
        />
      </div>
      <TableSkelton reqNum={8} />
      <MySkelton
        borderRadius={3}
        width="20rem"
        height="1.5rem"
        marginTop={10}
      />
    </div>
  );
}

export default loading;
