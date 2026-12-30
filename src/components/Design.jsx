import { BASE, designWork } from "../data.js";
import TiltCard from "./TiltCard.jsx";
import CardCarousel from "./CardCarousel.jsx";

// Full URL hole seta-i, naile public/ er file dhore BASE add kore
const getImageSrc = (image) => (image.startsWith("http") ? image : `${BASE}${image}`);

function Design() {
  if (!designWork.length) return null;
  return (
    <section className="design section-gap" id="design">
      <div className="sec-head"><span className="sec-eyebrow">05 · UI-UX Design</span><h2 className="sec-title">Design</h2></div>
      <CardCarousel
        items={designWork}
        className="design-carousel"
        renderItem={(d) => (
          <TiltCard className="design-card" key={d.title} max={9}>
            {d.image ? (
              <img className="design-media" src={getImageSrc(d.image)} alt={d.title} />
            ) : (
              <div className="design-media design-media-placeholder">
                <i className={d.icon}></i>
              </div>
            )}

            <div className="design-body">
              <h3>{d.title}</h3>
              <p>{d.description}</p>
              <div className="project-tags">
                {d.tags.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
              {d.link && (
                <a href={d.link} className="btn-sm" target="_blank" rel="noreferrer">
                  <i className="fab fa-figma"></i> {d.linkText}
                </a>
              )}
            </div>
          </TiltCard>
        )}
      />
    </section>
  );
}

export default Design;
