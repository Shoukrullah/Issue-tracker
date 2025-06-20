'use client'
import { CSSProperties } from "react";
import styles from "./Button.module.css";
import Spinner from "./Spinners/Spinner";
interface Props {
  children: React.ReactNode;
  type?: "submit" | "reset" | "button";
  isSubmitting?: boolean;
  height?: number;
  onClick?: ()=> void;
}
function Button({ children, type = "button", isSubmitting,height=0, onClick}: Props) {
  const newStyles:CSSProperties = {
    marginTop: height + 'px'
  }
  return (
    <button
    onClick={onClick}
      style={newStyles}
      type={type}
      disabled={isSubmitting}
      className={`${styles.button} ${isSubmitting ? styles.isSubmitting : ""}`}
    >
      {children}
      {isSubmitting && <Spinner width={20} height={20}  /> }
    </button>
  );
}

export default Button;
