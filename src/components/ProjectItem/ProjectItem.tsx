import type { Project } from "../../types";
import styles from "./ProjectItem.module.css";

type Props = {
  project: Project;
}

function ProjectItem({ project }: Props) {
  return (
    <div className={styles.card}>
      <a href={project.link}>
        <img src="https://placehold.co/600x400" />
      </a>
      <div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <span>{project.language}</span>
      </div>
    </div>
  );
}

export default ProjectItem;