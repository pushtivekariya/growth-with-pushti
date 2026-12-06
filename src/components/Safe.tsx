import Reveal from "./Reveal";

const cards = [
  { h: "Identity verified by Upwork", p: "A verified ID badge and a Top Rated badge on a profile with a 100% Job Success Score.", d: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5L16 9.5" },
  { h: "React.js certification", p: "Certified by Great Learning in November 2025, on top of a Bachelor of Computer Applications (2020 to 2023).", d: "M12 3l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8z" },
  { h: "Available 30+ hours a week", p: "Average reply within 0 to 4 hours, and open to contract to hire if you want to start small.", d: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2" },
  { h: "Fluent in English", p: "I also speak Hindi and Gujarati, so updates and questions are never lost in translation.", d: "M4 6h16v10H8l-4 4zM8 10h8M8 13h5" },
  { h: "Tested before delivery", p: "Every release is tested first and handed over with clean, maintainable code.", d: "M8 4h8l4 4v12H4V4zM8 13l3 3 5-6" },
  { h: "Full ownership", p: "I can run the project on my own, or work inside your team. Your choice.", d: "M3 12h18M12 3v18M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z" },
  { h: "Production experience", p: "Including a multi tenant voice AI platform for a YC backed automotive AI company.", d: "M5 12l5 5L20 7" },
  { h: "Protected by Upwork", p: "Contracts, milestones and payments all run through Upwork, so both sides are covered.", d: "M4 7h16v12H4zM9 7V5h6v2" },
];

export default function Safe() {
  return (
    <section className="cr" id="safe">
      <div className="wrap">
        <p className="eyebrow">Why it is safe to hire me</p>
        <h2>Checked, certified, available.</h2>
        <div className="cg">
          {cards.map((c) => (
            <Reveal className="cc" key={c.h}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={c.d} /></svg>
              <h3>{c.h}</h3>
              <p>{c.p}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
