import { useState } from "react";
import { projects } from "../../data";
import ProjectItem from "../ProjectItem/ProjectItem";
import styles from "./ProjectList.module.css";

function Projects() {
  const numberPages = Math.floor((projects.length / 3) + (projects.length % 3));
  const [page, setPage] = useState(0);
  const [count, setCount] = useState(1);
  const featured = projects.slice(page, page + 3);

  const handleNextPage = () => {
    if (count >= numberPages) return;
    setCount(i => i + 1);
    setPage(i => i + 3);
  }

  const handlePreviousPage = () => {
    if (page <= 0) return;
    setPage(i => i - 3);
    setCount(i => i - 1);
  }

  return (
    <div className={styles.projects}>
      <h2>Projetos selecionados</h2>
      <div>
        <button onClick={handlePreviousPage}>Anterior</button>
        {<button onClick={handleNextPage}>Próximo</button>}
      </div>
      <div className={styles.list}>
        {featured.map(project => <ProjectItem key={project.name} project={project} />)}
      </div>
    </div>
  );
}

export default Projects;