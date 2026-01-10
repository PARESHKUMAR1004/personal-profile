import { portfolio } from "../data/portfolio";

export default function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>
      <div style={styles.grid}>
        {portfolio.projects.map((project, index) => (
          <div key={index} style={styles.card}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.link} target="_blank">
              View Project →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    marginTop: "30px",
  },
  card: {
    padding: "20px",
    background: "#1e293b",
    borderRadius: "12px",
  },
};
