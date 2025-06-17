import styles from './Button.module.css'
interface Props {
    children : React.ReactNode
    type?:  "submit" | "reset" | 'button'
    disabled?: boolean
}

function Button({children,type= 'button',disabled}:Props ) {
    return (
        <button type={type} disabled={disabled} className={styles.button}>{children}</button>
    )
}

export default Button
