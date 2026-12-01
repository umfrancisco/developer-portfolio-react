import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Francisco Guitler</h1>
      <div className={styles.links}>
        <a href="#">Inicio</a>
        <a href="#">Projetos</a>
        <a href="#">Sobre mim</a>
        <a href="#">Contato</a>
      </div>
    </header>
  );
}

export default Header;
