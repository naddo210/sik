import { useState, useEffect, useRef } from 'react';
import Masonry from 'react-masonry-css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Portfolio.css';

gsap.registerPlugin(ScrollTrigger);

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const headerRef = useRef(null);
  const categoriesRef = useRef(null);
  const portfolioRef = useRef(null);

  // ✅ Portfolio items (videos can now be URLs)
  const portfolioItems = [
    {
      id: 1,
      type: 'video',
      category: 'runway',
      image: 'https://www.w3schools.com/html/mov_bbb.mp4', // external video URL
      title: 'Paris Fashion Week',
      client: 'Luxury Brand',
    },
    {
      id: 2,
      type: 'image',
      category: 'editorial',
      image: '/images/editorial3.WEBP',
      title: 'Vogue Cover',
      client: 'Vogue Magazine',
    },
    {
      id: 3,
      type: 'video',
      category: 'commercial',
      image: 'https://www.w3schools.com/html/movie.mp4', // another video URL
      title: 'Summer Campaign',
      client: 'Fashion Label',
    },
    {
      id: 4,
      type: 'image',
      category: 'runway',
      image: '/images/saaree.jpg',
      title: 'Couture Saree Show',
      client: 'Luxury Designer',
    },
  ];

  const filteredItems =
    activeCategory === 'all'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  const breakpointColumnsObj = {
    default: 3,
    1100: 3,
    700: 2,
    500: 1,
  };

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    );

    gsap.fromTo(
      categoriesRef.current.children,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: 'power3.out', delay: 0.3 }
    );

    gsap.utils.toArray('.portfolio-item').forEach((item) => {
      gsap.fromTo(
        item,
        { y: 80, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  useEffect(() => {
    if (portfolioRef.current) {
      const items = portfolioRef.current.querySelectorAll('.portfolio-item');
      gsap.fromTo(
        items,
        { y: 40, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, stagger: 0.1, duration: 0.8, ease: 'power3.out' }
      );
    }
  }, [activeCategory]);

  return (
    <div className="portfolio-page">
      <div className="container">
        <header className="portfolio-header" ref={headerRef}>
          <h1>Portfolio</h1>
          <p>Explore my professional modeling work across various categories</p>
        </header>

        <div className="portfolio-categories" ref={categoriesRef}>
          {['all', 'runway', 'editorial', 'commercial'].map((cat) => (
            <button
              key={cat}
              className={activeCategory === cat ? 'active' : ''}
              onClick={() => setActiveCategory(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        <div className="portfolio-grid" ref={portfolioRef}>
          <Masonry
            breakpointCols={breakpointColumnsObj}
            className="masonry-grid"
            columnClassName="masonry-grid_column"
          >
            {filteredItems.map((item) => (
              <div className="portfolio-item" key={item.id}>
                <div className="image-hover">
                  {item.type === 'video' ? (
                    <video
                      src={item.image} // now supports URLs
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="portfolio-video"
                    />
                  ) : (
                    <img src={item.image} alt={item.title} />
                  )}

                  <div className="image-overlay">
                    <div className="overlay-content">
                      <h3>{item.title}</h3>
                      <p>{item.client}</p>
                      <span className="category-tag">{item.category}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Masonry>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
