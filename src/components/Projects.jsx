import { projects, BASE } from "../data.js";
import TiltCard from "./TiltCard.jsx";
import CardCarousel from "./CardCarousel.jsx";

function Projects() {
  return (
    <section className="projects section-gap" id="projects">
      <div className="sec-head"><span className="sec-eyebrow">04 · Work</span><h2 className="sec-title">Projects</h2></div>
      <CardCarousel
        items={projects}
        className="projects-carousel"
        renderItem={(p) => (
          <TiltCard className="project-card" key={p.title} max={9}>
            {p.image ? (
              <div className="project-img-placeholder project-img-has">
                <img className="project-media" src={`${BASE}${p.image}`} alt={p.title} />
              </div>
            ) : (
              <div className="project-img-placeholder">
                <i className={`${p.icon} project-icon`}></i>
              </div>
            )}
            <div className="project-info">
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className="project-tags">
                {p.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <div className="project-links">
                <a href={p.github} className="btn-sm" target="_blank" rel="noreferrer">
                  <i className="fab fa-github"></i> GitHub
                </a>
                {p.live && (
                  <a href={p.live} className="btn-sm btn-live" target="_blank" rel="noreferrer">
                    <i className="fa-solid fa-arrow-up-right-from-square"></i> Live
                  </a>
                )}
              </div>
            </div>
          </TiltCard>
        )}
      />
    </section>
  );
}

export default Projects;
