import MySkelton from "@/app/_components/Skeletons/MySkelton";

 function loading() {
    return (
    <div className={`max-width marginFormContainer`}>
      <MySkelton
        height="2.9rem"
        width="50%"
        borderRadius={3}
        marginBottom={6}
      />
      <MySkelton height="9rem" width="50%" borderRadius={3} marginBottom={5} />
      <MySkelton
        height="2.7rem"
        width="11.7rem"
        borderRadius={3}
        marginBottom={9}
      />
    </div>
  );
}

export default loading
