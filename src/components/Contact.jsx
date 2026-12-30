import { useEffect, useState } from "react";
import {
  contactInfo,
  CONTACT_ENDPOINT,
  CONTACT_EMAIL,
  gmailComposeUrl,
} from "../data.js";
import TiltCard from "./TiltCard.jsx";

const emptyForm = { name: "", email: "", message: "" };

function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  // Success message 4 second por hide hobe
  useEffect(() => {
    if (!sent) return;
    const t = setTimeout(() => setSent(false), 4000);
    return () => clearTimeout(t);
  }, [sent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSend = async () => {
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      alert("Please fill in all fields!");
      return;
    }

    const subject = `Portfolio message from ${name}`;

    // 1) Formspree endpoint set thakle: direct email chole jabe tomar Gmail e
    if (CONTACT_ENDPOINT) {
      setSending(true);
      try {
        const res = await fetch(CONTACT_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, message, _replyto: email, _subject: subject }),
        });
        if (!res.ok) throw new Error("send failed");
        setSent(true);
        setForm(emptyForm);
      } catch {
        alert(`Sorry, the message could not be sent. Please try again, or email me at ${CONTACT_EMAIL}.`);
      } finally {
        setSending(false);
      }
      return;
    }

    // 2) Endpoint na thakle: Gmail compose message prefilled kore khulbe
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    window.open(gmailComposeUrl(subject, body), "_blank", "noopener,noreferrer");
  };

  return (
    <section className="contact section-gap" id="contact">
      <div className="sec-head"><span className="sec-eyebrow">08 · Get in touch</span><h2 className="sec-title">Contact</h2></div>
      <div className="contact-wrap reveal">
        <div className="contact-info">
          {contactInfo.map((c) => (
            <TiltCard className="contact-item" key={c.text} max={6} lift={4}>
              <i className={c.icon}></i>
              <span>{c.text}</span>
            </TiltCard>
          ))}
        </div>

        <TiltCard className="contact-form-box" max={3} lift={3} glare={false}>
          <h3>
            <i className="fa-solid fa-paper-plane"></i> Send a Message
          </h3>

          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Your email"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="4"
              placeholder="Write your message…"
              value={form.message}
              onChange={handleChange}
            />
          </div>

          <button className="btn-send" onClick={handleSend} disabled={sending}>
            <i className="fa-solid fa-paper-plane"></i>{" "}
            {sending ? "Sending..." : "Send Message"}
          </button>

          <p className="form-success" style={{ display: sent ? "block" : "none" }}>
            Message sent! ✅
          </p>
        </TiltCard>
      </div>
    </section>
  );
}

export default Contact;
