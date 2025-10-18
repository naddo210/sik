import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Page transition animations
export const pageTransition = (element, direction = 1) => {
  const tl = gsap.timeline();
  
  tl.fromTo(
    element,
    { 
      autoAlpha: 0,
      y: direction * 50
    },
    { 
      autoAlpha: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out'
    }
  );
  
  return tl;
};

// Staggered items animation
export const staggerItems = (elements, delay = 0) => {
  gsap.fromTo(
    elements,
    { y: 30, opacity: 0 },
    { 
      y: 0, 
      opacity: 1, 
      stagger: 0.1, 
      duration: 0.8, 
      ease: 'power3.out',
      delay: delay
    }
  );
};

// Scroll-triggered animations
export const createScrollTrigger = (trigger, elements, options = {}) => {
  return ScrollTrigger.create({
    trigger: trigger,
    start: options.start || 'top 80%',
    onEnter: () => {
      gsap.fromTo(
        elements,
        { 
          y: options.y || 30, 
          opacity: 0,
          scale: options.scale || 1
        },
        { 
          y: 0, 
          opacity: 1,
          scale: 1,
          stagger: options.stagger || 0.1,
          duration: options.duration || 0.8,
          ease: options.ease || 'power3.out'
        }
      );
    },
    once: options.once !== undefined ? options.once : true
  });
};

// Text reveal animation
export const textReveal = (element) => {
  const splitText = new SplitText(element, { type: 'chars, words' });
  
  gsap.fromTo(
    splitText.chars,
    { y: 100, opacity: 0 },
    { 
      y: 0, 
      opacity: 1, 
      stagger: 0.02, 
      duration: 0.8, 
      ease: 'power3.out' 
    }
  );
};

// Image reveal animation
export const imageReveal = (element, direction = 'left') => {
  const tl = gsap.timeline();
  
  // Create overlay
  const parent = element.parentElement;
  const overlay = document.createElement('div');
  overlay.style.position = 'absolute';
  overlay.style.top = '0';
  overlay.style.left = '0';
  overlay.style.width = '100%';
  overlay.style.height = '100%';
  overlay.style.backgroundColor = '#000';
  overlay.style.transformOrigin = direction === 'left' ? 'left' : 'right';
  parent.style.position = 'relative';
  parent.appendChild(overlay);
  
  // Animate image and overlay
  tl.fromTo(
    element,
    { scale: 1.1, opacity: 0 },
    { scale: 1, opacity: 1, duration: 1, ease: 'power3.out' }
  );
  
  tl.fromTo(
    overlay,
    { scaleX: 1 },
    { scaleX: 0, duration: 1, ease: 'power3.inOut' },
    0
  );
  
  return tl;
};

// Parallax scroll effect
export const createParallax = (element, speed = 0.5) => {
  ScrollTrigger.create({
    trigger: element,
    start: 'top bottom',
    end: 'bottom top',
    scrub: true,
    onUpdate: (self) => {
      const yPos = -self.progress * 100 * speed;
      gsap.set(element, { y: yPos });
    }
  });
};

// Initialize all page animations
export const initPageAnimations = () => {
  // Common elements to animate on page load
  const headers = document.querySelectorAll('h1, h2');
  const paragraphs = document.querySelectorAll('p');
  const buttons = document.querySelectorAll('button, .btn');
  const images = document.querySelectorAll('img');
  
  // Animate headers
  headers.forEach(header => {
    createScrollTrigger(header, header);
  });
  
  // Animate paragraphs
  paragraphs.forEach(paragraph => {
    createScrollTrigger(paragraph, paragraph, { delay: 0.2 });
  });
  
  // Animate buttons
  buttons.forEach(button => {
    createScrollTrigger(button, button, { delay: 0.3 });
  });
  
  // Animate images
  images.forEach(image => {
    createScrollTrigger(image, image, { scale: 0.9, duration: 1 });
  });
};