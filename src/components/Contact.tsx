import { portfolio } from "../data/portfolio";

export default function Contact() {
  return (
    <section id="contact">
      <h2>Contact</h2>
      <p>Email: {portfolio.contact.email}</p>
      <p>
        GitHub:{" "}
        <a href={portfolio.contact.github} target="_blank">
          {portfolio.contact.github}
        </a>
      </p>
      <p>
        LinkedIn:{" "}
        <a href={portfolio.contact.linkedin} target="_blank">
          {portfolio.contact.linkedin}
        </a>
      </p>
    </section>
  );
}
