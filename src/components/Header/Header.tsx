import { useState } from "react";
import { NavLink } from "react-router-dom";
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
        <li>
          <NavLink to="/">Inicio</NavLink>
        </li>
        <li>
          <NavLink to="/projetos">Projetos</NavLink>
        </li>
        <li>
          <NavLink to="/formacao">Formação</NavLink>
        </li>
        <li>
          <NavLink to="/contato">Contato</NavLink>
        </li>
      </div>
    </header>
  );
}

export default Header;
