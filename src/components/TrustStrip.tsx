const items = [
  { big: "Top Rated", small: "Upwork badge" },
  { big: "100%", small: "Job Success Score" },
  { big: "ID", small: "Verified identity" },
  { big: "488", small: "Hours billed on Upwork" },
  { big: "5.0", small: "On all 6 completed jobs" },
  { big: "0-4 hrs", small: "Average response time" },
];

export default function TrustStrip() {
  return (
    <section className="tstrip" aria-label="Verified on Upwork">
      <div className="wrap tgrid">
        {items.map((i) => (
          <div className="ti" key={i.small}>
            <b>{i.big}</b>
            <span>{i.small}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
