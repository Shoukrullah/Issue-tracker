import LinkTo from "./_components/LinkTo"
import styles from './not-found.module.css'

function notFound() {
    return (
        <div className={styles.notFoundContainer}>
            <p>This page does not exist.</p>
            <LinkTo href="/" >Go to Home Page</LinkTo>
        </div>
    )
}

export default notFound
