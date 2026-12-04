import { NavLink } from "react-router-dom";
import styles from "./Home.module.css";

function About() {
  return (
    <div className={styles.about}>
      <h2>&gt;&gt; Bem-vindo, Bienvenido, Welcome, Bienvenue, Willkommen, ようこそ, 欢迎</h2>
      <h4>&gt;&gt; Sobre mim</h4>
      <p>
        Iniciei minha jornada na programação em 2025, por meio dos cursos de Desenvolvimento Full Stack Java da EBAC, 
        onde desenvolvi meus primeiros projetos e construí uma base em desenvolvimento de software.
      </p>
      <p>
        Atualmente, meus interesses vão além de uma stack específica. Tenho curiosidade pelo desenvolvimento de software 
        em geral e gosto de aprofundar meus conhecimentos em fundamentos da computação, como programação em C, estruturas 
        de dados, algoritmos e gerenciamento de memória, além do desenvolvimento web e suas tecnologias.
      </p>
      <div className={styles.links}>
        <li>
          <NavLink to="/mais-sobre">Quem sou eu?</NavLink>
        </li>
        <li>
          <NavLink to="https://github.com/umfrancisco">GitHub</NavLink>
        </li>
        <li>
          <NavLink to="https://www.linkedin.com/in/francisco-guitler/">LinkedIn</NavLink>
        </li>
      </div>
      <div className={styles.tech}>
        <div className={styles.techTrack}>
          {[1, 2].map((group) => (
            <div className={styles.techGroup} key={group}>
              <img src="https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=java&logoColor=white" alt="Java" />
              <img src="https://img.shields.io/badge/Spring-6DB33F?style=for-the-badge&logo=spring&logoColor=white" alt="Spring" />
              <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=000000" alt="JavaScript" />
              <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
              <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=20232A" alt="React" />
              <img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
              <img src="https://img.shields.io/badge/MySQL-00758F?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL" />
              <img src="https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
              <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" />
              <img src="https://img.shields.io/badge/Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white" alt="Postman" />
              <img src="https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black" alt="Linux" />
              <img src="https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white" alt="Git" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;
