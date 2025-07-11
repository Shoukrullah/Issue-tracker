import Logo from "./Logo";
import NavItems from "./NavItems";
import styles from "./Navbar.module.css";
import UserSession from "./UserSession";

function Navbar() {
  return (
    <div className={styles.borderBottom}>
      <div className={`${styles.navbarWrapper} max-width`}>
        <div className={`${styles.NavbarContainer}`}>
          <Logo />
          <NavItems />
        </div>
        <div className={styles.userHandle}>
          <UserSession />
        </div>
      </div>
    </div>
  );
}

export default Navbar;
