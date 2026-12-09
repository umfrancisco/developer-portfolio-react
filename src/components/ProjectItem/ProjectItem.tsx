import type { Project } from "../../types";
import styles from "./ProjectItem.module.css";

type Props = {
  project: Project;
}

function ProjectItem({ project }: Props) {

  return (
    <div className={styles.card}>
      <div className={styles.link}>
        <img src={project.imgUrl} />
        <div>
          {project.deplyUrl && <a href={project.deplyUrl}>Deploy</a>}
          <a href={project.githubUrl}>Github</a>
        </div>
      </div>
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