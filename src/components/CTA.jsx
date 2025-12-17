import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "../styles/cta.scss";

export default function CTA() {
  const el = useRef(null);
  useEffect(() => {
    gsap.from(el.current, { scale: 0.98, opacity: 0, duration: 0.7, ease: "power2.out", delay: 0.2 });
    // subtle pulsing CTA attention
    const tl = gsap.to(el.current.querySelector(".cta-btn"), {
      scale: 1.03,
      duration: 1.4,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
      paused: false,
    });
    return () => tl.kill();
  }, []);

  return (
    <section id="contact" className="contact-cta" ref={el}>
      <div className="cases-header">
        <h2>Let's build something amazing</h2>
        <p className="sub">Tell us about your project — we’ll help you scope, design and build.</p>
        <div>
          <a className="btn primary cta-btn" href="mailto:hello@digitalstudio.example">Contact Us</a>
        </div>
      </div>
    </section>
  );
}
