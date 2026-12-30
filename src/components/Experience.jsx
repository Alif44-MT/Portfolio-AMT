import { experience } from "../data.js";
import TiltCard from "./TiltCard.jsx";

function Experience() {
  return (
    <section className="experience section-gap" id="experience">
      <div className="sec-head"><span className="sec-eyebrow">02 · Journey</span><h2 className="sec-title">Experience</h2></div>
      <div className="experience-timeline reveal">
        {experience.map((item) => (
          <div className="exp-item" key={item.title}>
            <div className="exp-dot"></div>
            <TiltCard className="exp-card" max={6} lift={4}>
              <h3>{item.title}</h3>
              {item.company && <span className="exp-company">{item.company}</span>}
              <span className="exp-date">{item.date}</span>
              <p>{item.description}</p>
              {item.certificate && (
                <a href={item.certificate} className="btn-sm exp-cert" target="_blank" rel="noreferrer">
                  <i className="fa-solid fa-award"></i> {item.certLinkText || "View certificate"}
                </a>
              )}
            </TiltCard>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
