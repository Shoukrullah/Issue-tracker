import MySkelton from "../_components/Skeletons/MySkelton"
import TableSkelton from "../_components/Skeletons/TableSkelton"

function loading() {
    return (
        <div className="max-width">
        <MySkelton borderRadius={3} width="9.1rem"
        height="2.8rem" marginTop={10}/>
        <TableSkelton reqNum={6} />
        </div>
    )
}

export default loading
