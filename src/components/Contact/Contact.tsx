import styles from "./Contact.module.css";

function Contact() {
  return (
    <div className={styles.list}>
      <a>
        <span>E-Mail</span>
        <p>francisco.guitler@outlook.com</p>
      </a>
      <a href="https://github.com/umfrancisco">
        <span>GitHub</span>
        <p>@umfrancisco</p>
      </a>
      <a href="https://www.linkedin.com/in/francisco-guitler/">
        <span>LinkedIn</span>
        <p>/in/francisco-guitler</p>
      </a>
    </div>
  );
}

export default Contact;