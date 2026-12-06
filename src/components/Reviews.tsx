import { REVIEWS } from "@/lib/site";
import Reveal from "./Reveal";

export default function Reviews() {
  return (
    <section className="rev" id="reviews">
      <div className="wrap">
        <p className="eyebrow">What clients wrote</p>
        <h2>Reviews from real contracts.</h2>
        <div className="qg">
          {REVIEWS.map((r, i) => (
            <Reveal as="blockquote" className="q" key={i}>
              <p>{r.text}</p>
              <div className="tg">{r.tags.map((t) => <i key={t}>{t}</i>)}</div>
              <footer>
                <span className="st" role="img" aria-label="5 out of 5 stars">★★★★★</span>
                <small>Client review · {r.job}</small>
              </footer>
            </Reveal>
          ))}
        </div>
        <p className="src">Quoted from the client reviews on my Upwork profile, shortened to complete sentences. Each one belongs to a paid, completed contract.</p>
      </div>
    </section>
  );
}
