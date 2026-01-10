import { portfolio } from "../data/portfolio";

export default function Hero() {
  return (
    <section>
      <h1>{portfolio.name}</h1>
      <h2>{portfolio.role}</h2>
    </section>
  );
}
