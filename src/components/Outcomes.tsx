import Reveal from "./Reveal";

const cols = [
  { h: "Shipped end to end", p: "One developer from database to interface, so nothing gets lost between teams.", d: "M5 19c2-6 6-10 14-14-1 8-5 12-11 14zM9 15l-4 4" },
  { h: "Built for real use", p: "Authentication, row level security and tested flows, ready for real users.", d: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5L16 9.5" },
  { h: "Ready to grow", p: "Multi tenant structure and clean code that your next developer can extend.", d: "M3 17l6-6 4 4 8-9M15 6h6v6" },
];

export default function Outcomes() {
  return (
    <section className="out">
      <div className="big" aria-hidden="true">OUTCOMES</div>
      <div className="wrap cols">
        {cols.map((c) => (
          <Reveal className="col" key={c.h}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={c.d} /></svg>
            <h3>{c.h}</h3>
            <p>{c.p}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
