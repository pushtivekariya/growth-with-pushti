import { UPWORK_URL } from "@/lib/site";

export default function FinalCta() {
  return (
    <section className="final">
      <div className="wrap">
        <h2>Have something to build?</h2>
        <p>Send me the brief on Upwork. I reply with a plan, not a pitch.</p>
        <a className="btn" href={UPWORK_URL} target="_blank" rel="noopener">Hire me on Upwork</a>
      </div>
    </section>
  );
}
