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
  width?: string;
  justifyContent?: 'flex-start' | 'center' | 'flex-end'
  bgColor?: string
  disabled?: boolean
}
function Button({ children, type = "button", isSubmitting,height=0, onClick,width,justifyContent,bgColor,disabled}: Props) {
  const newStyles:CSSProperties = {
    marginTop: height + 'px',
    width,
    justifyContent,
    backgroundColor:bgColor
  }
  return (
    <button
    onClick={onClick}
      style={newStyles}
      type={type}
      disabled={isSubmitting || disabled}
      className={`${styles.button} ${isSubmitting ? styles.isSubmitting : ""}`}
    >
      {children}
      {isSubmitting && <Spinner width={20} height={20}  /> }
    </button>
  );
}

export default Button;
