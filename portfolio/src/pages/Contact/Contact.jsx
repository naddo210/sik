import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [formStatus, setFormStatus] = useState({
    submitted: false,
    error: false
  });

  const headerRef = useRef(null);
  const formRef = useRef(null);
  const infoRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setFormStatus({
        submitted: true,
        error: false
      });
      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    }, 1000);
  };

  useEffect(() => {
    // Header animation
    gsap.fromTo(
      headerRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    );

    // Form animation
    gsap.fromTo(
      formRef.current,
      { x: -50, opacity: 0 },
      { 
        x: 0, 
        opacity: 1, 
        duration: 1, 
        ease: 'power3.out',
        delay: 0.3
      }
    );

    // Info animation
    gsap.fromTo(
      infoRef.current,
      { x: 50, opacity: 0 },
      { 
        x: 0, 
        opacity: 1, 
        duration: 1, 
        ease: 'power3.out',
        delay: 0.5
      }
    );

    return () => {
      // Cleanup animations
    };
  }, []);

  return (
    <div className="contact-page">
      <div className="container">
        <header className="contact-header" ref={headerRef}>
          <h1>Contact</h1>
          <p>Get in touch for bookings, collaborations, or inquiries</p>
        </header>

        <div className="contact-content">
          <div className="contact-form" ref={formRef}>
            <h2>Send a Message</h2>
            
            {formStatus.submitted ? (
              <div className="success-message">
                <p>Thank you for your message! I'll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    value={formData.name}
                    onChange={handleChange}
                    required 
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    value={formData.email}
                    onChange={handleChange}
                    required 
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input 
                    type="text" 
                    id="subject" 
                    name="subject" 
                    value={formData.subject}
                    onChange={handleChange}
                    required 
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                
                <button type="submit" className="btn-primary">Send Message</button>
              </form>
            )}
          </div>
          
          <div className="contact-info" ref={infoRef}>
            <h2>Contact Information</h2>
            
            <div className="info-item">
              <h3>Booking Inquiries</h3>
              <p>For professional bookings and collaborations</p>
              <a href="mailto:booking@luxurymodel.com">booking@luxurymodel.com</a>
            </div>
            
            <div className="info-item">
              <h3>Management</h3>
              <p>Elite Model Management</p>
              <a href="tel:+1234567890">+1 (234) 567-890</a>
            </div>
            
            <div className="info-item">
              <h3>Press</h3>
              <p>For interviews and press inquiries</p>
              <a href="mailto:press@luxurymodel.com">press@luxurymodel.com</a>
            </div>
            
            <div className="social-links">
              <a href="#" className="social-link">Instagram</a>
              <a href="#" className="social-link">Twitter</a>
              <a href="#" className="social-link">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;