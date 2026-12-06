import Reveal from "./Reveal";
import TypeHeading from "./TypeHeading";

const steps = [
  { n: "01", h: "Understand", p: "We agree the goal, the scope and what done looks like." },
  { n: "02", h: "Plan", p: "I break the work into phases with clear milestones and a fixed or hourly arrangement." },
  { n: "03", h: "Build", p: "Working versions you can click through early and often, not one big reveal." },
  { n: "04", h: "Launch", p: "Deployment, handover and support after release." },
];

export default function How() {
  return (
    <section className="how" id="how">
      <div className="wrap howgrid">
        <TypeHeading text="From first message to launch." />
        <div>
          {steps.map((s) => (
            <Reveal className="step" key={s.n}>
              <b>{s.n}</b>
              <div><h3>{s.h}</h3><p>{s.p}</p></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
