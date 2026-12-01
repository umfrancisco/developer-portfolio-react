import { useState } from "react";
import styles from "./Header.module.css";

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  console.log(isOpen);

  return (
    <header className={styles.header}>
      <div className={styles.menu}>
        <h1 className={styles.title}>Francisco Guitler</h1>
        <span className={styles.toggle} onClick={() => setIsOpen(o => !o)}>|||</span>
      </div>
      <div className={`${styles.links} ${isOpen ? styles.open : styles.hidden}`}>
        <a href="#">Inicio</a>
        <a href="#">Projetos</a>
        <a href="#">Formação</a>
        <a href="#">Contato</a>
      </div>
    </header>
  );
}

export default Header;
