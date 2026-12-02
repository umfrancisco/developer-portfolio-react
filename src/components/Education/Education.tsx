import styles from "./Education.module.css";

const education = [
  {
    title: "Graduação em ciência da computação",
    school: "Faculdade Anhanguera",
    status: "Em andamento",
  },
  {
    title: "Desenvolvedor Full Stack Java",
    school: "EBAC - Escola Britânica de Artes Criativas e Tecnologia",
    status: "Formação concluída",
  },
  {
    title: "Mestrado em Sociologia",
    school: "UFSCar - Universidade Federal de São Carlos",
    status: "Formação concluída",
  },
  {
    title: "Graduação em Filosofia",
    school: "UFSCar - Universidade Federal de São Carlos",
    status: "Formação concluída",
  }
];

function Education() {
  return (
    <div className={styles.list}>
      {education.map(e => (
        <div className={styles.item} key={e.title}>
          <h4># {e.title}</h4>
          <p>& {e.school}</p>
          <p>& {e.status}</p>
        </div>
      ))}
    </div>
  );
}

export default Education;