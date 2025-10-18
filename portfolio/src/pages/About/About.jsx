import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';

const About = () => {
  const headerRef = useRef(null);
  const bioRef = useRef(null);
  const statsRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    // Header animation
    gsap.fromTo(
      headerRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    );

    // Bio section animation
    gsap.fromTo(
      bioRef.current,
      { y: 50, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 1, 
        ease: 'power3.out',
        delay: 0.3
      }
    );

    // Stats animation with ScrollTrigger
    ScrollTrigger.create({
      trigger: statsRef.current,
      start: 'top 80%',
      onEnter: () => {
        gsap.fromTo(
          statsRef.current.querySelectorAll('.stat-item'),
          { y: 30, opacity: 0 },
          { 
            y: 0, 
            opacity: 1, 
            stagger: 0.2, 
            duration: 0.8, 
            ease: 'power3.out' 
          }
        );
      },
      once: true
    });

    // Image animation
    ScrollTrigger.create({
      trigger: imageRef.current,
      start: 'top 70%',
      onEnter: () => {
        gsap.fromTo(
          imageRef.current,
          { scale: 0.9, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.2, ease: 'power3.out' }
        );
      },
      once: true
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="about-page">
      <div className="container">
        <header className="about-header" ref={headerRef}>
          <h1>About Me</h1>
          <p>I’m Shikha Shingh, a Mumbai-based fashion model and lifestyle creator.
</p>
        </header>

        <div className="about-content">
          <div className="about-bio" ref={bioRef}>
            <h2>My Journey</h2>
            <p>
             My journey began with a love for fashion editorials, where I discovered how style can transform not just looks  but confidence.

            </p>
            <p>
             Over time, I’ve collaborated with talented photographers, stylists, and brands to tell visual stories that blend elegance with authenticity.

            </p>
            <p>
      Today, I’m building my space as a fashion and lifestyle influencer, sharing moments that inspire individuality, beauty, and modern femininity.

            </p>
            <p>
              When I'm not modeling, I'm passionate about sustainable fashion, art history, and supporting 
              emerging designers. I believe in using my platform to promote positive change in the fashion 
              industry.
            </p>
          </div>

          <div className="about-image" ref={imageRef}>
            <img src="/images/FullSizeRender.jpg" alt="Professional portrait" />
          </div>
        </div>

        <div className="stats-section" ref={statsRef}>
          <div className="stat-item">
            <span className="stat-number">8+</span>
            <span className="stat-label">Years Experience</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">120+</span>
            <span className="stat-label">Fashion Shows</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">50+</span>
            <span className="stat-label">Magazine Covers</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">30+</span>
            <span className="stat-label">Countries Visited</span>
          </div>
        </div>

        <div className="testimonials">
          <h2>Industry Recognition</h2>
          <div className="testimonial-grid">
            <div className="testimonial">
              <p>"One of the most professional models I've had the pleasure to work with. Brings every concept to life."</p>
              <cite>— Alessandro Rossi, Fashion Photographer</cite>
            </div>
            <div className="testimonial">
              <p>"A true professional who understands how to embody a brand's vision and elevate every campaign."</p>
              <cite>— Marie Laurent, Creative Director</cite>
            </div>
            <div className="testimonial">
              <p>"Exceptional presence both on and off camera. A genuine talent in the industry."</p>
              <cite>— Vogue Magazine</cite>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;