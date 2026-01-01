import styles from "./Navigation.module.css";

const Navigation = () => {
  return (
    <nav className={`${styles.nav} container`}>
      <div className="logo">
        <img src="/images/Frame 2 1.png" alt="do some coding" />
      </div>
      <ul className={styles.navList}>
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
    </nav>
  );
};
export default Navigation;
