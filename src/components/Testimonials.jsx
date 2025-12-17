import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "../styles/testimonials.scss";

const quotes = [
  { 
    text: "Amazing work! Truly transformed our product experience. The team exceeded all expectations with their attention to detail.", 
    author: "Sarah Johnson, CEO at TechCo",
    role: "Technology Partner"
  },
  { 
    text: "Fast, creative, and reliable. Highly recommended. Their solutions increased our conversion rate by 42% in just 3 months.", 
    author: "Michael Chen, CMO at Marketly",
    role: "Marketing Partner"
  },
  { 
    text: "A team that gets product and polish right. Their technical expertise combined with design thinking delivered exceptional results.", 
    author: "Emma Rodriguez, Founder at Shoply",
    role: "Product Partner"
  },
];

export default function Testimonials() {
  const containerRef = useRef(null);
  const testimonialsRef = useRef([]);

  useEffect(() => {
    // Animation for the whole section
    gsap.fromTo(containerRef.current, 
      { opacity: 0, y: 50 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 1, 
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        }
      }
    );

    // Animate each testimonial in sequence
    testimonialsRef.current.forEach((testimonial, index) => {
      if (testimonial) {
        gsap.fromTo(testimonial,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: index * 0.3,
            ease: "back.out(1.2)",
            scrollTrigger: {
              trigger: testimonial,
              start: "top 85%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }
    });

    // Optional: Auto-rotate testimonials
    let currentIndex = 0;
    const autoRotate = () => {
      testimonialsRef.current.forEach((testimonial, index) => {
        if (testimonial) {
          gsap.to(testimonial, {
            opacity: index === currentIndex ? 1 : 0,
            scale: index === currentIndex ? 1 : 0.95,
            duration: 0.5,
            ease: "power2.inOut"
          });
        }
      });
      
      currentIndex = (currentIndex + 1) % quotes.length;
    };

    // Only auto-rotate on desktop
    if (window.innerWidth >= 768) {
      const interval = setInterval(autoRotate, 5000);
      return () => clearInterval(interval);
    }
  }, []);

  return (
    <section className="testimonials" ref={containerRef}>
      <div className="container">
        <div className="cases-header">
          <h2>Client Success Stories</h2>
          <p className="testimonials-subtitle">Trusted by innovative companies worldwide</p>
        </div>
        
        <div className="testimonials-grid">
          {quotes.map((quote, index) => (
            <div 
              key={index}
              className="testimonial-card"
              ref={el => testimonialsRef.current[index] = el}
            >
              <div className="testimonial-quote">
                <svg className="quote-icon" width="40" height="40" viewBox="0 0 40 40" fill="none">
                  <path d="M10 20C10 13.3726 15.3726 8 22 8H24V12H22C18.6863 12 16 14.6863 16 18V22H24V30H12V20H10ZM28 20C28 13.3726 33.3726 8 40 8V12C36.6863 12 34 14.6863 34 18V22H40V30H30V20H28Z" 
                        fill="url(#gradient)" />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="var(--accent)" />
                      <stop offset="100%" stopColor="var(--accent-2)" />
                    </linearGradient>
                  </defs>
                </svg>
                <p className="quote-text">{quote.text}</p>
              </div>
              
              <div className="testimonial-author">
                <div className="author-info">
                  <div className="author-avatar" style={{ 
                    background: `linear-gradient(135deg, ${index === 0 ? '#6dd3ff' : index === 1 ? '#ff6d6d' : '#9b6dff'}, ${index === 0 ? '#9b6dff' : index === 1 ? '#ffd36d' : '#6dff9b'})`
                  }}>
                    {quote.author.charAt(0)}
                  </div>
                  <div className="author-details">
                    <h4 className="author-name">{quote.author}</h4>
                    <p className="author-role">{quote.role}</p>
                  </div>
                </div>
                <div className="company-rating">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="star">★</span>
                    ))}
                  </div>
                  <span className="rating-text">5.0 Rating</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="testimonials-stats">
          <div className="stat">
            <span className="stat-number">98%</span>
            <span className="stat-label">Client Satisfaction</span>
          </div>
          <div className="stat">
            <span className="stat-number">150+</span>
            <span className="stat-label">Projects Delivered</span>
          </div>
          <div className="stat">
            <span className="stat-number">4.9/5</span>
            <span className="stat-label">Average Rating</span>
          </div>
        </div>
      </div>
    </section>
  );
}