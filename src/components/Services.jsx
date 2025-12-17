import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "../styles/services.scss";

gsap.registerPlugin(ScrollTrigger);

const services = [
  { 
    title: "Web Development", 
    desc: "Robust, scalable front- and back-ends.",
    color: "#6dd3ff",
    icon: "🌐",
    features: ["React/Next.js", "Node.js", "Performance"]
  },
  { 
    title: "UI/UX Design", 
    desc: "Designed for clarity and conversion.",
    color: "#ff6d6d",
    icon: "🎨",
    features: ["User Research", "Wireframing", "Prototyping"]
  },
  { 
    title: "Branding", 
    desc: "Identity systems that resonate.",
    color: "#9b6dff",
    icon: "✨",
    features: ["Logo Design", "Typography", "Brand Guide"]
  },
  { 
    title: "Motion Graphics", 
    desc: "Micro-interactions & narrative motion.",
    color: "#6dff9b",
    icon: "🎬",
    features: ["2D Animation", "3D Motion", "Explainer Videos"]
  },
  { 
    title: "3D & AR", 
    desc: "Immersive product and marketing experiences.",
    color: "#ffd36d",
    icon: "🔮",
    features: ["3D Modeling", "AR Apps", "Interactive"]
  },
];

export default function Services() {
  const carouselRef = useRef(null);
  const cardRefs = useRef([]);
  const [rotation, setRotation] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const minSwipeDistance = 50; 

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);

    if (carouselRef.current?.parentElement) {
      gsap.fromTo(
        carouselRef.current.parentElement,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: carouselRef.current.parentElement,
            start: "top 80%",
          },
        }
      );
    }

    return () => {
      window.removeEventListener('resize', checkMobile);
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const handleNext = () => {
    setRotation(prev => prev - 72);
    setActiveIndex(prev => (prev + 1) % services.length);
  };

  const handlePrev = () => {
    setRotation(prev => prev + 72);
    setActiveIndex(prev => (prev - 1 + services.length) % services.length);
  };

  const goToSlide = (index) => {
    setRotation(-index * 72);
    setActiveIndex(index);
  };

  const onTouchStart = (e) => {
    setTouchEnd(null); 
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) handleNext();
    else if (isRightSwipe) handlePrev();
  };

  // FIX: Increased mobile depth to prevent overlapping
  const getTranslateZ = () => {
    if (isMobile) return 190; // Increased from 150 to 190
    if (window.innerWidth < 1024) return 220;
    return 300;
  };

  const handleCardEnter = (index) => {
    const card = cardRefs.current[index];
    if (!card) return;

    const icon = card.querySelector(".item-icon");
    const tags = card.querySelectorAll(".feature-tag");

    gsap.to(card, {
      duration: 0.35,
      y: -14,
      scale: 1.05,
      boxShadow: "0 22px 50px rgba(0,0,0,0.28)",
      transformOrigin: "center center",
      ease: "power3.out",
    });

    if (icon) {
      gsap.to(icon, {
        duration: 0.4,
        y: -6,
        rotate: -6,
        ease: "power3.out",
      });
    }

    if (tags && tags.length) {
      gsap.to(tags, {
        duration: 0.3,
        y: -3,
        opacity: 1,
        stagger: 0.05,
        ease: "power3.out",
      });
    }
  };

  const handleCardLeave = (index) => {
    const card = cardRefs.current[index];
    if (!card) return;

    const icon = card.querySelector(".item-icon");
    const tags = card.querySelectorAll(".feature-tag");

    gsap.to(card, {
      duration: 0.3,
      y: 0,
      scale: 1,
      boxShadow: "0 0 0 rgba(0,0,0,0)",
      ease: "power3.inOut",
    });

    if (icon) {
      gsap.to(icon, {
        duration: 0.3,
        y: 0,
        rotate: 0,
        ease: "power3.inOut",
      });
    }

    if (tags && tags.length) {
      gsap.to(tags, {
        duration: 0.25,
        y: 0,
        ease: "power3.inOut",
      });
    }
  };

  return (
    <section id="services" className="services-3d">
      <div className="container">
        <div className="cases-header">
          <h2>Our Services</h2>
          <p className="services-subtitle">Swipe or rotate to explore</p>
        </div>
        
        <div 
          className="carousel-wrapper"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div 
            className="carousel-3d" 
            ref={carouselRef}
            style={{ 
              transform: `rotateY(${rotation}deg)`,
              transformStyle: 'preserve-3d'
            }}
          >
            {services.map((service, index) => (
              <div 
                key={index}
                className="carousel-item"
                ref={(el) => (cardRefs.current[index] = el)}
                style={{ 
                  // Using calculated Z depth
                  transform: `rotateY(${index * 72}deg) translateZ(${getTranslateZ()}px)`,
                  background: service.color,
                  border: `1px solid ${service.color}44`
                }}
                onMouseEnter={() => handleCardEnter(index)}
                onMouseLeave={() => handleCardLeave(index)}
              >
                <div className="item-content">
                  <div className="item-icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p className="item-desc">{service.desc}</p>
                  
                  <div className="item-features">
                    {service.features.map((feature, idx) => (
                      <span key={idx} className="feature-tag">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="carousel-controls">
            <button className="carousel-btn prev" onClick={handlePrev} aria-label="Previous">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18L9 12L15 6"/>
              </svg>
            </button>
            <button className="carousel-btn next" onClick={handleNext} aria-label="Next">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18L15 12L9 6"/>
              </svg>
            </button>
          </div>
        </div>

        {isMobile && (
          <div className="mobile-swipe-hint">
            <span>← Swipe to rotate →</span>
          </div>
        )}

        <div className="service-indicators">
          {services.map((service, index) => (
            <button
              key={index}
              className={`indicator ${activeIndex === index ? "active" : ""}`}
              onClick={() => goToSlide(index)}
            >
              <div className="indicator-content">
                <div className="indicator-icon" style={{ background: service.color }}>
                  {service.icon}
                </div>
                <div className="indicator-text">
                  <span className="indicator-title">{service.title}</span>
                  
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}