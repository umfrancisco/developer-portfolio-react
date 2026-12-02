import { useState } from "react";
import { projects } from "../../data";
import ProjectItem from "../ProjectItem/ProjectItem";
import styles from "./ProjectList.module.css";

function Projects() {
  const PROJECTS_PER_PAGE = 2;
  const numberPages = Math.ceil(projects.length / PROJECTS_PER_PAGE);
  const [page, setPage] = useState(0);
  const [count, setCount] = useState(1);
  const featured = projects
    .sort((a, b) => a.name.localeCompare(b.name))
    .slice(page, page + PROJECTS_PER_PAGE);

  const scrollTopSmooth = () => {
    window.scrollTo({ behavior: "smooth", top: 0, left: 0 });
  }

  const handleNextPage = () => {
    if (count >= numberPages) return;
    setCount(i => i + 1);
    setPage(i => i + PROJECTS_PER_PAGE);
    scrollTopSmooth();
  }

  const handlePreviousPage = () => {
    if (page <= 0) return;
    setPage(i => i - PROJECTS_PER_PAGE);
    setCount(i => i - 1);
    scrollTopSmooth();
  }

  return (
    <div className={styles.projects}>
      <h3># Projetos selecionados</h3>
      <div className={styles.list}>
        {featured.map(project => <ProjectItem key={project.name} project={project} />)}
      </div>
      <div className={styles.nav}>
        <button className={styles.btn} onClick={handlePreviousPage}>Anterior</button>
        <span>Página {count}</span>
        <button className={styles.btn} onClick={handleNextPage}>Próximo</button>
      </div>
    </div>
  );
}

export default Projects;