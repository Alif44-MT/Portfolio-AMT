import { aboutText } from "../data.js";
import AvatarStage from "./AvatarStage.jsx";
import TiltCard from "./TiltCard.jsx";

// Lomba text ke 2-2 sentence kore chhoto paragraph e bhag kora (content same)
const paragraphs = (aboutText || "")
  .split(/(?<=\.)\s+/)
  .reduce((acc, s, i) => {
    const idx = Math.floor(i / 2);
    acc[idx] = acc[idx] ? acc[idx] + " " + s : s;
    return acc;
  }, []);

// About card er niche chhoto tag (sob ta aboutText theke - nothing new added)
const aboutTags = ["Web Development", "Software Engineering", "Frontend", "UI/UX", "Problem Solving"];

function About() {
  return (
    <section className="about section-gap" id="about">
      <div className="sec-head"><span className="sec-eyebrow">01 · Who I am</span><h2 className="sec-title">About Me</h2></div>
      <div className="reveal">
        <TiltCard className="about-card" max={3} lift={3}>
          <div className="about-text">
            <h3 className="about-title">Readme</h3>
            {paragraphs.map((t, i) => (
              <p key={i}>{t}</p>
            ))}
            <div className="project-tags about-tags">
              {aboutTags.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="about-avatar">
            <AvatarStage />
          </div>
        </TiltCard>
      </div>
    </section>
  );
}

export default About;
