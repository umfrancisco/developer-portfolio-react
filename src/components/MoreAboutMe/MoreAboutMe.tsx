import computerScience from "../../assets/computer-science.jpg";
import philosophy from "../../assets/philosophy.jpg";
import sociology from "../../assets/sociology.jpg";
import styles from "./MoreAboutMe.module.css";

function MoreAboutMe() {
  return (
    <div className={styles.main}>
      <section className={styles.section}>
        <div className={styles.img}>
          <img src={philosophy} alt="O caminhante sobre o mar de névoa" />
          <span>O caminhante sobre o mar de névoa, de Caspar David Friedrich (1818)</span>
        </div>
        <div className={styles.text}>
          <p>
            O interesse por livros e pela história do pensamento me levou a fazer o curso de graduação em filosofia
            na Universidade Federal de São Carlos (UFSCar).
          </p>
          <p>
            Fiz pesquisa sobre filosofia francesa contemporânea financiada pela agência de pesquisa FAPESP sobre um
            livro clássico, <i>História da loucura</i>, de Michel Foucault. 
          </p>
          <p>
            Durante a graduação me deparei com um problema téorico e prático: as abstrações da filosofia eram muito interessantes, 
            mas pareciam ser sem propósito.
          </p>
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.text}>
          <p>
            Próximo ao final do curso de graduação em filosofia, elaborei um projeto de mestrado
            utilizando jornais digitalizados pela Biblioteca Nacional.
          </p>
          <p>
            Preciso confessar que não tinha muita afinidade com sociologia. Como tinha saído da área de filosofia,
            tive que escolher entre duas opções: sociologia ou antropologia.
          </p>
          <p>
            Por conveniência, foi sociologia. Durante o mestrado, tive a oportunidade de pesquisar no Arquivo Público 
            do Estado de São Paulo e conhecer parte do seu acervo.
          </p>
        </div>
        <div className={styles.img}>
          <img src={sociology} alt="Nighthawks" />
          <span>Nighthawks, de Edward Hopper (1942)</span>
        </div>
      </section>
      <section className={styles.section}>
        <div className={styles.img}>
          <img src={computerScience} alt="DEC PDP 7" />
          <span>DEC PDP 7, minicomputador produzido pela Digital Equipment Corporation</span>
        </div>
        <div className={styles.text}>
          <p>
            Por meio do curso de Desenvolvimento Full Stack Java da EBAC (Escola Britânica de Artes Criativas e Tecnologia),
            desenvolvi meus primeiros projetos e construí uma base em desenvolvimento de software. 
          </p>
          <p>  
            Tenho interesse pelo desenvolvimento de software em geral e gosto de aprofundar meus conhecimentos em 
            fundamentos da computação.
          </p>
          <p>
            Tenho me dedicado a estudar programação em C, estruturas de dados, algoritmos e gerenciamento de memória, 
            além do desenvolvimento web e suas tecnologias.
          </p>
        </div>
      </section>
    </div>
  );
}

export default MoreAboutMe;