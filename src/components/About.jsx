import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "../styles/about.scss";

export default function About() {
  const counterRef = useRef(null);

  useEffect(() => {
    const el = counterRef.current;
    const targets = el.querySelectorAll(".counter-number");

    targets.forEach((node) => {
      const end = parseInt(node.dataset.end, 10);
      gsap.fromTo(
        node,
        { innerText: 0 },
        {
          innerText: end,
          duration: 1.6,
          ease: "power1.out",
          snap: { innerText: 1 },
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
          onUpdate: function () {
            node.textContent = Math.floor(node.innerText).toLocaleString();
          },
        }
      );
    });
  }, []);

  return (
    <section id="about" className="about">
      <div className="container about-grid">
        <div className="about-copy">
          <h2 className="headline">Who we are</h2>
          <p className="sub">
            We fuse design and engineering to craft delightful digital products and
            experiences. Our team focuses on performance, accessibility, and motion-driven clarity.
          </p>
        </div>

        <div className="capabilities" ref={counterRef}>
          <div className="cap">
            <div className="counter-number" data-end="128">0</div>
            <div className="label">Projects</div>
          </div>
          <div className="cap">
            <div className="counter-number" data-end="46">0</div>
            <div className="label">Clients</div>
          </div>
          <div className="cap">
            <div className="counter-number" data-end="12">0</div>
            <div className="label">Awards</div>
          </div>
        </div>
      </div>
    </section>
  );
}
