import CountUp from "./CountUp";
import Reveal from "./Reveal";

export default function Proof() {
  return (
    <section className="proof" id="proof">
      <div className="wrap">
        <h2>Nobody hires a stranger.</h2>
        <div className="stats">
          <Reveal className="stat"><b>Top Rated</b><span>Badge on my Upwork profile</span></Reveal>
          <Reveal className="stat"><b><CountUp to={100} suffix="%" /></b><span>Job Success Score</span></Reveal>
          <Reveal className="stat"><b><CountUp to={488} /></b><span>Hours billed on Upwork</span></Reveal>
          <Reveal className="stat"><b>5.0</b><span>On all 6 completed jobs</span></Reveal>
        </div>
        <p className="src">All figures are shown on my Upwork profile.</p>
      </div>
    </section>
  );
}
