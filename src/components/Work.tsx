import { PROJECTS } from "@/lib/site";
import Reveal from "./Reveal";
import Showcase from "./Showcase";
import VideoShowcase from "./VideoShowcase";

export default function Work() {
  return (
    <section className="work" id="work">
      <div className="wrap">
        <p className="eyebrow">Selected work</p>
        <h2>Things I have built</h2>
        <div className="pjs">
          {PROJECTS.map((p) => {
            const media = p.video ? (
              <VideoShowcase title={p.title} video={p.video} />
            ) : p.images && p.images.length > 0 ? (
              <Showcase title={p.title} images={p.images} />
            ) : null;
            return (
              <Reveal className={`pj${media ? "" : " solo"}`} key={p.n}>
                <div className="pj-text">
                  <span className="no">{p.n}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <small>{p.tags}</small>
                </div>
                {media && <div className="pj-media">{media}</div>}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
