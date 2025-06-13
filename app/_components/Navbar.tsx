import Logo from "./Logo";
import NavItems from "./NavItems";
import styles from "./Navbar.module.css";

function Navbar() {
  return (
    <div className={styles.borderBottom}>
      <div className={`${styles.NavbarContainer} max-width`}>
        <Logo />
        <NavItems />
      </div>
    </div>
  );
}

export default Navbar;
