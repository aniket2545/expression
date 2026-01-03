import { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState(""); // success | error | loading | message

  const submit = async (e) => {
    e.preventDefault();

    if (!name || !email || !message) {
      setStatus("Please fill all fields.");
      return;
    }

    try {
      setStatus("loading");

      const res = await fetch("http://localhost:4000/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      let data = {};
      try {
        data = await res.json();
      } catch {
        throw new Error("Invalid server response");
      }

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to send");
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");

    } catch (err) {
      console.error("Submit error:", err);
      setStatus("error");
    }
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="text-center" data-reveal>
          <p className="section-subtitle">Stay In The Loop</p>
          <h2 className="section-title">Contact & Queries</h2>
          <div className="section-divider"></div>
          <p className="muted">
            Have questions about events, registrations, or performances? Reach
            out to the Exnovicta core team.
          </p>
        </div>

        <div className="contact-grid" style={{ marginTop: "3.2rem" }}>
          <div className="contact-card" data-reveal="left">
            <div className="contact-line">
              <div className="contact-icon">📍</div>
              <div>
                <p className="contact-label">Venue</p>
                <p className="contact-value">
                  Sport Arena, Medhavi Skill University, Singtam, Gangtok,
                  Sikkim – 737134, India
                </p>
              </div>
            </div>

            <div className="contact-line">
              <div className="contact-icon">📞</div>
              <div>
                <p className="contact-label">Core Team Contact</p>
                <p className="contact-value">+91 98765 43210</p>
              </div>
            </div>

            <div className="contact-line">
              <div className="contact-icon">📧</div>
              <div>
                <p className="contact-label">Email</p>
                <p className="contact-value">exnovicta@msu.edu.in</p>
              </div>
            </div>
          </div>

          <div className="contact-card" data-reveal="right">
            <form className="contact-form" onSubmit={submit}>
              <div className="field">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  placeholder="Ask us about passes, events, performances, or sponsorships."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                ></textarea>
              </div>

              <button className="btn-primary" type="submit" disabled={status === "loading"}>
                {status === "loading" ? "Sending..." : "Send Message"}
              </button>

              {status === "success" && (
                <p style={{ color: "lightgreen", marginTop: "1rem" }}>
                  Message sent successfully!
                </p>
              )}

              {status === "error" && (
                <p style={{ color: "salmon", marginTop: "1rem" }}>
                  Failed to send message. Try again later.
                </p>
              )}

              {status && status !== "success" && status !== "error" && status !== "loading" && (
                <p style={{ color: "salmon", marginTop: "1rem" }}>{status}</p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
