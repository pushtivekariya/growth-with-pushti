import { JOBS, TRAITS } from "@/lib/site";
import Reveal from "./Reveal";

export default function Record() {
  return (
    <section className="rec" id="record">
      <div className="wrap">
        <p className="eyebrow">Track record</p>
        <h2>Six completed jobs. Six five star ratings.</h2>
        <div className="rg">
          <div>
            {JOBS.map((j, i) => (
              <Reveal className="job" key={i}>
                <b>{j.title}</b>
                <small>{j.meta}</small>
                <div className="r">5.0<span>/ 5</span></div>
              </Reveal>
            ))}
          </div>
          <div className="ins">
            <h3>What clients say about working with me</h3>
            {TRAITS.map((t) => (
              <Reveal className="bar" key={t.label}>
                <div><span>{t.label}</span><span>{t.count}</span></div>
                <i style={{ ["--w" as string]: `${(t.count / 3) * 100}%` }} />
              </Reveal>
            ))}
            <p>Number of clients who picked each trait. Source: Upwork insights from completed jobs.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
