import styles from './ErrorMessage.module.css'
import { PropsWithChildren } from "react"

function ErrorMessage({children}:PropsWithChildren) {
    return (
        <p className={styles.errorSubmit}>{children}</p>
    )
}

export default ErrorMessage
