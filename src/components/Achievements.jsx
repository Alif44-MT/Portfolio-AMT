import { achievements, BASE } from "../data.js";
import TiltCard from "./TiltCard.jsx";
import CardCarousel from "./CardCarousel.jsx";

function Achievements() {
  return (
    <section className="achievements section-gap" id="achievements">
      <div className="sec-head"><span className="sec-eyebrow">06 · Milestones</span><h2 className="sec-title">Achievements</h2></div>
      <CardCarousel
        items={achievements}
        className="achievements-carousel"
        renderItem={(a) => (
          <TiltCard className="achievement-card" key={a.title} max={11}>
            <div className="ach-icon">
              {a.image ? (
                <img className="ach-img" src={`${BASE}${a.image}`} alt="" />
              ) : (
                <i className={a.icon}></i>
              )}
            </div>
            <h3>{a.title}</h3>
            <a href={a.link} className="btn-sm" target="_blank" rel="noreferrer">
              {a.linkText}
            </a>
            <span className="ach-date">{a.year}</span>
          </TiltCard>
        )}
      />
    </section>
  );
}

export default Achievements;
