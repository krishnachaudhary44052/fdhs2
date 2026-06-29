import React, { useState } from 'react';
import '../Styles/AboutSection.css';

// Sample data representing your 3-4 sections
const ABOUT_DATA = [
  {
    id: 1,
    text: "Given our diversified consumer portfolio over decades, in true pioneering spirit, we at Tata Digital are building a world that embraces the digital ecosystem.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600", // Phone/QR payment
    bgOutline: true // Controls whether the thin purple stroke displays
  },
  {
    id: 2,
    text: "Empowering millions of consumers and businesses by connecting them through a unified, seamless digital experience that simplifies daily commerce.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600", // Tech/Data
    bgOutline: false
  },
  {
    id: 3,
    text: "Innovating across retail, travel, financial services, and healthcare to bring India's most trusted brands directly to your fingertips.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600", // Collaboration/Innovation
    bgOutline: true
  }
];

export default function About() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNextSection = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % ABOUT_DATA.length);
  };

  return (
    <section className="about-section">
      <div className="about-container">
        
        {/* Dynamic Left Content: Text Blocks */}
        <div className="about-text-column">
          {ABOUT_DATA.map((section, index) => (
            <div 
              key={section.id} 
              className={`text-block ${index === activeIndex ? 'active' : ''}`}
            >
              <p>{section.text}</p>
            </div>
          ))}
        </div>

        {/* Dynamic Right Content: Images & Blobs */}
        <div className="about-visual-column">
          {ABOUT_DATA.map((section, index) => (
            <div 
              key={section.id} 
              className={`visual-block ${index === activeIndex ? 'active' : ''}`}
            >
              {/* Optional background wavy stroke decoration */}
              {section.bgOutline && <div className="blob-outline-decor"></div>}
              
              {/* Main Organic Blob Image */}
              <div 
                className="main-blob-image" 
                style={{ backgroundImage: `url(${section.image})` }}
              ></div>
            </div>
          ))}

          {/* Fixed Vertical Navigation Dot indicator track on the far right */}
          <div className="vertical-timeline">
            {ABOUT_DATA.map((_, index) => (
              <div 
                key={index} 
                className={`timeline-dot ${index === activeIndex ? 'active' : ''}`}
              />
            ))}
          </div>
        </div>

      </div>

      {/* Fixed Centered Down Arrow Button */}
      <div className="arrow-button-container">
        <button 
          className="scroll-down-btn" 
          onClick={handleNextSection}
          aria-label="Next slide"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <polyline points="19 12 12 19 5 12"></polyline>
          </svg>
        </button>
      </div>
    </section>
  );
}