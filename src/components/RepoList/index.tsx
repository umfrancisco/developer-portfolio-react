import { useState } from "react";
import { getImgUrl } from "../../services/api";
import styles from "./RepoList.module.css";
import { projects } from "../../data";

type Props = {
  onOpen: () => void;
}

const RepoList = ({ onOpen }: Props) => {
  const [filter, setFilter] = useState("");
  const selectByLanguage = filter === "" ? projects : projects.filter((s) => s.language === filter);

  return (
    <div className="container">
      <div className={styles["menu"]}>
        <h4 className={styles["title"]}>Selected Projects</h4>
        <div className={styles["buttons"]}>
          <div>
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="">All languages</option>
              <option value="Go">Go</option>
              <option value="Java">Java</option>
              <option value="JavaScript">JavaScript</option>
              <option value="TypeScript">TypeScript</option>
            </select>
          </div>
          <button onClick={onOpen}>Close</button>
        </div>
      </div>
      <ul className={styles["list"]}>
        {selectByLanguage.map((project) => (
          <li className={styles["listItem"]} key={project.name}>
            <img
              className={styles["langIcon"]}
              src={getImgUrl(project.language)}
              alt={project.language}
            />
            <div className={styles["repoContainer"]}>
              <div className={styles["itemName"]}>
                <b>Name:</b>
                {project.name}
              </div>
              <div className={styles["itemName"]}>
                <b>Description:</b>
                {project.description}
              </div>
              <div className={styles["itemLanguage"]}>
                <b>Language:</b>
                {project.language}
              </div>
            </div>
            <div className={styles["linkContainer"]}>
              <a className={styles["itemLink"]} href={project.link}>
                Visit project
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RepoList;
