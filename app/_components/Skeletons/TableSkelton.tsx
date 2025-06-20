import styles from "./TableSkelton.module.css";
function TableSkelton({ reqNum }: { reqNum: number }) {
  const mySkelton = Array.from(
    { length: reqNum },
    (_, i) => i + 1
  );

  return (
    <table className={`${styles.SkeltonTable}`}>
      <thead>
        <tr>
          <th>Issue</th>
          <th>Status</th>
          <th>Created</th>
        </tr>
      </thead>
      <tbody>
        {mySkelton.map((ske) => (
          <tr key={ske}>
            <td></td>
            <td></td>
            <td></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TableSkelton;
