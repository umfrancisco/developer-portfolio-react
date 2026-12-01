import styles from "./Profile.module.css";
import avavarImg from "../../assets/profile-linkedin.jpg";

function Profile() {
  return (
    <header className={styles["header"]}>
      <div className={styles["content"]}>
        <img className={styles["avatar"]} src={avavarImg}></img>
        <div>
          <h2>Francisco Guitler</h2>
          <h2>Full Stack Developer</h2>
          <h2>
            <a href="https://github.com/umfrancisco">Github</a>
          </h2>
          <h2 className={styles.title}>
            <a href="https://www.linkedin.com/in/francisco-guitler">Linkedin</a>
          </h2>
        </div>
      </div>
    </header>
  );
}

export default Profile;
