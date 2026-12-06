import { PROJECTS } from "@/lib/site";
import Reveal from "./Reveal";

export default function Work() {
  return (
    <section className="work" id="work">
      <div className="wrap">
        <p className="eyebrow">Selected work</p>
        <h2>Things I have built</h2>
        <div className="rows">
          {PROJECTS.map((p) => (
            <Reveal className="row" key={p.n}>
              <span className="no">{p.n}</span>
              <h3>{p.title}</h3>
              <p>{p.text}<small>{p.tags}</small></p>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18L18 6M8 6h10v10" /></svg>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
