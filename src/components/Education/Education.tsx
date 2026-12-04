import styles from "./Education.module.css";

const education = [
  {
    title: "Graduação em ciência da computação",
    school: "Faculdade Anhanguera",
    status: "Em andamento (2026 - 2029)",
  },
  {
    title: "Desenvolvedor Full Stack Java",
    school: "EBAC - Escola Britânica de Artes Criativas e Tecnologia",
    status: "Formação concluída (2026)",
  },
  {
    title: "Mestrado em Sociologia",
    school: "UFSCar - Universidade Federal de São Carlos",
    status: "Formação concluída (2024 - 2026)",
  },
  {
    title: "Graduação em Filosofia",
    school: "UFSCar - Universidade Federal de São Carlos",
    status: "Formação concluída (2019 - 2023)",
  }
];

function Education() {
  return (
    <div className={styles.list}>
      {education.map(e => (
        <div className={styles.item} key={e.title}>
          <h4># {e.title}</h4>
          <p>&gt; {e.school}</p>
          <p>&gt; {e.status}</p>
        </div>
      ))}
    </div>
  );
}

export default Education;