import { BASE, testimonials } from "../data.js";
import TiltCard from "./TiltCard.jsx";
import CardCarousel from "./CardCarousel.jsx";

function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section className="testimonials section-gap" id="testimonials">
      <div className="sec-head"><span className="sec-eyebrow">07 · What People Say</span><h2 className="sec-title">Testimonials</h2></div>
      <CardCarousel
        items={testimonials}
        className="testimonials-carousel"
        renderItem={(t, i) => (
          <TiltCard className="testi-card" key={`${t.name}-${i}`} max={6}>
            <div className="testi-head">
              <img className="testi-avatar" src={`${BASE}${t.avatar}`} alt={t.name} loading="lazy" decoding="async" />
              <div className="testi-meta">
                <h3 className="testi-name">{t.name}</h3>
                <span className="testi-role">{t.role}</span>
              </div>
            </div>
            <p className="testi-text">{t.text}</p>
          </TiltCard>
        )}
      />
    </section>
  );
}

export default Testimonials;
