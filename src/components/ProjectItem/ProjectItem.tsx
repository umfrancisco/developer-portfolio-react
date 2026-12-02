import type { Project } from "../../types";
import styles from "./ProjectItem.module.css";

type Props = {
  project: Project;
}

function ProjectItem({ project }: Props) {

  return (
    <div className={styles.card}>
      <a className={styles.link} href={project.link}>
        <img src={project.imgUrl} />
        <p>Visitar projeto</p>
      </a>
      <div className={styles.content}>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className={styles.tags}>
          {project.tech.map(t => <span key={t}>{t}</span>)}
        </div>
      </div>
    </div>
  );
}

export default ProjectItem;