function EachSummary({ label, count }: { label: string; count: number }) {
  return (
    <div>
      <p>{label}</p>
      <p>{count}</p>
    </div>
  );
}
export default EachSummary;
