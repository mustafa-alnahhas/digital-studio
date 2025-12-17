import React, { useLayoutEffect, useRef } from "react";
import "../styles/cases.scss";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const projects = [
  { 
    title: "Agency Rebuild", 
    category: "Web Development",
    description: "Complete website redesign and development for a creative agency",
    color: "#6dd3ff",
    // Clean code/interface shot
    thumbnail: "https://images.unsplash.com/photo-1547658719-da2b51169166?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  { 
    title: "Product Launch", 
    category: "Branding & Design",
    description: "Full brand identity and marketing materials for a tech startup",
    color: "#ffd36d",
    // Clean stationery/branding shot
    thumbnail: "https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  { 
    title: "Interactive Campaign", 
    category: "3D & Motion",
    description: "Immersive interactive experience for a product marketing campaign",
    color: "#9b6dff",
    // Vibrant abstract/3D shot (lighter than before)
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
];

export default function CaseStudies() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useLayoutEffect(() => {
    const sectionEl = sectionRef.current;
    const cards = cardsRef.current.filter(Boolean);
    if (!sectionEl || !cards.length) return;

    const cardHoverCleanups = [];

    // Keep GSAP scoped and cleaned up correctly, even under React Strict Mode
    const ctx = gsap.context(() => {
      // Animate section entrance
      gsap.from(sectionEl, {
        opacity: 0,
        y: 60,
        duration: 1,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 80%",
        },
      });

      // Animate cards with stagger (Entrance only, no continuous float)
      gsap.from(cards, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: cards[0],
          start: "top 85%",
        },
      });

      // Hover animations logic
      cards.forEach((card, index) => {
        const thumbnail = card.querySelector(".project-thumbnail");
        if (!thumbnail) return;

        const onEnter = () => {
          gsap.to(card, {
            y: -10, // Subtle lift only on hover
            boxShadow: `0 20px 40px -10px ${projects[index].color}30`,
            duration: 0.4,
            ease: "power2.out",
          });

          gsap.to(thumbnail, {
            scale: 1.05,
            duration: 0.6,
            ease: "power2.out",
          });
        };

        const onLeave = () => {
          gsap.to(card, {
            y: 0,
            boxShadow: "none",
            duration: 0.4,
            ease: "power2.out",
          });

          gsap.to(thumbnail, {
            scale: 1,
            duration: 0.6,
            ease: "power2.out",
          });
        };

        card.addEventListener("mouseenter", onEnter);
        card.addEventListener("mouseleave", onLeave);
        cardHoverCleanups.push(() => {
          card.removeEventListener("mouseenter", onEnter);
          card.removeEventListener("mouseleave", onLeave);
        });
      });
    }, sectionEl);

    // Recalculate trigger positions after everything mounts
    ScrollTrigger.refresh();

    return () => {
      cardHoverCleanups.forEach((cleanup) => cleanup());
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <section id="cases" className="case-studies" ref={sectionRef}>
      <div className="container">
        <div className="cases-header">
          <h2>Featured Projects</h2>
          <p className="cases-subtitle">Explore our recent work that blends creativity with technical excellence</p>
        </div>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <article 
              key={index}
              className="project-card"
              ref={el => cardsRef.current[index] = el}
              style={{ '--project-color': project.color }}
            >
              <div className="project-thumbnail-wrapper">
                <div 
                  className="project-thumbnail"
                  style={{ 
                    backgroundImage: `url(${project.thumbnail})`,
                  }}
                >
                  <div className="thumbnail-overlay"></div>
                  <div className="project-category">
                    <span className="category-tag">{project.category}</span>
                  </div>
                </div>
                {/* Lighter gradient for better visibility */}
                <div className="project-gradient" style={{ background: `linear-gradient(180deg, transparent 0%, ${project.color}15 100%)` }}></div>
              </div>
              
              <div className="project-content">
                <div className="project-info">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                </div>
                
                <div className="project-footer">
          
                  <button className="project-view-btn" aria-label={`View ${project.title} project`}>
                    <span>View Case</span>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M4.16666 10H15.8333M15.8333 10L10 4.16666M15.8333 10L10 15.8333" 
                            stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
              </div>
              
              <div className="project-corner">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M7 17L17 7M17 7H8M17 7V16" 
                        stroke="var(--project-color)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </article>
          ))}
        </div>
        
        <div className="cases-footer">
          <a href="#contact" className="cases-cta">
            <span>Start your project</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4.16666 10H15.8333M15.8333 10L10 4.16666M15.8333 10L10 15.8333" 
                    stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}