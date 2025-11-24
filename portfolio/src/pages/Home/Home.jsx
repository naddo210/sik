import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Home.css';

const Home = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonRef = useRef(null);
  const featuredRef = useRef(null);
  const scaleImageRef = useRef(null);

  useEffect(() => {
    // Hero animations
    const heroTl = gsap.timeline();
    
    heroTl.fromTo(
      titleRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    ).fromTo(
      subtitleRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' },
      '-=0.7'
    ).fromTo(
      buttonRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.5'
    );

    // Featured section animations
    ScrollTrigger.create({
      trigger: featuredRef.current,
      start: 'top 80%',
      animation: gsap.fromTo(
        featuredRef.current.querySelector('.section-title'),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
      ),
      once: true
    });

    // Featured items animations
    const featuredItems = featuredRef.current.querySelectorAll('.featured-item');
    
    featuredItems.forEach((item, index) => {
      ScrollTrigger.create({
        trigger: item,
        start: 'top 85%',
        animation: gsap.fromTo(
          item,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, delay: index * 0.2, ease: 'power3.out' }
        ),
        once: true
      });
    });

    // Image scale up effect
  // IMAGE SCALE-UP EFFECT ON SCROLL
if (scaleImageRef.current) {
  gsap.fromTo(
    scaleImageRef.current,
    { scale: 0.8 }, // ✅ Start smaller
    {
      scale: 1.2, // ✅ Expand slightly on scroll
      ease: 'power2.out',
      scrollTrigger: {
        trigger: scaleImageRef.current,
        start: 'top 80%',
        end: 'bottom top',
        scrub: true,
      },
    }
  );
}


    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section with Video Background */}
      <section className="hero" ref={heroRef}>
        <div className="video-background">
          <video autoPlay muted loop playsInline preload="auto">
            <source src="/videos/Untitled video - Made with Clipchamp.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="overlay"></div>
        </div>
        
        <div className="hero-content">
          <h1 ref={titleRef}>SHIKHA SINGH</h1>
          <p ref={subtitleRef}>Luxury Model Portfolio</p>
          <Link to="/portfolio" className="btn-primary" ref={buttonRef}>
            View Portfolio
          </Link>
        </div>
      </section>

<section className="imagescleup">
        <div className="container">
          <h2 className="section-title">Luxury Experience</h2>
          <div className="scale-image-container">
            <img src="/images/a0be0122-53a0-4c93-948b-4a51be43f98a.jpg" alt="Luxury fashion" className="scale-image" ref={scaleImageRef} />
          </div>
        </div>
      </section>
      {/* Featured Work Section */}
      <section className="featured-work" ref={featuredRef}>
        <div className="container">
          <h2 className="section-title">Featured Work</h2>
          
          <div className="featured-grid">
            <div className="featured-item">
              <div className="image-hover">
                <img src="/images/a0be0122-53a0-4c93-948b-4a51be43f98a.jpg" />
                <div className="image-overlay">
                  <Link to="/portfolio" className="btn-secondary">View</Link>
                </div>
              </div>
              <h3>Paris Fashion Week</h3>
              <p>Runway Collection</p>
            </div>
            
            <div className="featured-item">
              <div className="image-hover">
                <img src="/images/saaree2.JPG" alt="Editorial photoshoot" />
                <div className="image-overlay">
                  <Link to="/portfolio" className="btn-secondary">View</Link>
                </div>
              </div>
              <h3>Vogue Italia</h3>
              <p>Editorial</p>
            </div>
            
            <div className="featured-item">
              <div className="image-hover">
                <img src="/images/commercial.WEBP" alt="Commercial campaign" />
                <div className="image-overlay">
                  <Link to="/portfolio" className="btn-secondary">View</Link>
                </div>
              </div>
              <h3>Luxury Brand</h3>
              <p>Commercial</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;