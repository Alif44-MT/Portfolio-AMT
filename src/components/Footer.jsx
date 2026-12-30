import { visibleNavLinks, socialLinks, gmailComposeUrl, WHATSAPP_URL, BASE } from "../data.js";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <img
          className="footer-logo"
          src={`${BASE}logo.png`}
          alt="Alif logo"
          width="64"
          height="64"
          draggable="false"
        />

        {/* Email + WhatsApp: logo-r thik pore (mobile-e logo-r niche) */}
        <div className="footer-icons">
          <a href={gmailComposeUrl()} target="_blank" rel="noreferrer" aria-label="Email">
            <i className="fa-solid fa-envelope"></i>
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="WhatsApp">
            <i className="fab fa-whatsapp"></i>
          </a>
        </div>

        <div className="footer-nav">
          {visibleNavLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="footer-social">
          {socialLinks.map((s) => (
            <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noreferrer">
              <i className={s.icon}></i>
            </a>
          ))}
        </div>

        <p className="footer-copy">© {new Date().getFullYear()} Alif Mahmud Talha</p>
      </div>
    </footer>
  );
}

export default Footer;
