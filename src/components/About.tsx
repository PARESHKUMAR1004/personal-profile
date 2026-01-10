import { portfolio } from "../data/portfolio";

export default function About() {
  return (
    <section id="about">
      <h2>About Me</h2>
      <p>{portfolio.about}</p>
    </section>
  );
}
