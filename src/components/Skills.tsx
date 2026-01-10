import { portfolio } from "../data/portfolio";

export default function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <ul style={styles.list}>
        {portfolio.skills.map((skill, index) => (
          <li key={index} style={styles.skill}>
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}

const styles = {
  list: {
    display: "flex",
    flexWrap: "wrap" as const,
    gap: "15px",
    marginTop: "20px",
  },
  skill: {
    padding: "10px 16px",
    background: "#1e293b",
    borderRadius: "8px",
  },
};
