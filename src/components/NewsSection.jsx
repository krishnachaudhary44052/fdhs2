import '../Styles/NewsSection.css';
import React, { useState, useEffect, useRef } from 'react';

const NAV_TABS = [
  { id: "highlights", label: "The week's highlights" },
  { id: "events", label: "Events" },
  { id: "newsletters", label: "Newsletters" },
  { id: "interviews", label: "Interviews" },
  { id: "books", label: "McKinsey on Books" },
  { id: "quarterly", label: "McKinsey Quarterly" },
  { id: "institutes", label: "McKinsey Institutes" },
  { id: "brainteasers", label: "Brainteasers" }
];

export default function Insights() {
  const [activeTab, setActiveTab] = useState("highlights");
  const isClickScrolling = useRef(false);

  // Smooth Scroll Trigger Function
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      isClickScrolling.current = true;
      setActiveTab(id);
      
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });

      // Reset block check after animation finishes
      setTimeout(() => {
        isClickScrolling.current = false;
      }, 800);
    }
  };

  // Intersection Observer to highlight tabs automatically when user scrolls the page
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -50% 0px', // Triggers when section passes mid-view region
      threshold: 0
    };

    const handleIntersection = (entries) => {
      if (isClickScrolling.current) return; // Prevent layout jitter during active click scroll

      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveTab(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);
    
    NAV_TABS.forEach((tab) => {
      const element = document.getElementById(tab.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="insights-container">
      {/* Upper Hero Banner Section */}
      <div className="insights-hero">
        <div className="insights-hero-content">
          <a href="#home" className="back-home-link">
            <span className="back-arrow">‹</span> Back to Home
          </a>
          <h1 className="insights-main-title">Our Insights</h1>
          <p className="insights-subtitle">
            Our latest thinking on the issues that matter most in business and management.
          </p>
          <div className="insights-socials">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-item">
              <span className="social-icon">in</span> LinkedIn
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer" className="social-item">
              <span className="social-icon standard-font">X</span> X
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-item">
              <span className="social-icon">f</span> Facebook
            </a>
          </div>
        </div>
        <div className="insights-hero-image-wrapper">
          <div className="glowing-orb-overlay"></div>
          <img 
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800" 
            alt="Abstract digital banner visual" 
            className="insights-hero-img"
          />
        </div>
      </div>

      {/* Main Continuous Feed Layout */}
      <div className="insights-feed-layout">
        
        {/* Sticky Sidebar Navigation */}
        <aside className="insights-sidebar">
          <div className="sidebar-nav-list">
            {NAV_TABS.map((tab) => (
              <button
                key={tab.id}
                className={`sidebar-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => scrollToSection(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </aside>

        {/* Scrollable Content Stream */}
        <main className="insights-feed-main">

          {/* Section 1: Highlights */}
          <section id="highlights" className="feed-content-section scroll-margin-adjust">
            <div className="section-header-label">THE WEEK'S HIGHLIGHTS</div>
            <article className="featured-article-card">
              <div className="featured-image-wrapper">
                <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600" alt="Highlights" className="featured-img" />
              </div>
              <div className="featured-info-wrapper">
                <span className="content-type-tag">Article</span>
                <h2 className="featured-title">Collective action, collective success: A CEO's role in transformations <span className="blue-arrow">›</span></h2>
                <p className="featured-excerpt"><strong>June 15, 2026</strong> – Successful transformations require everyone in the organization to move in the same direction.</p>
              </div>
            </article>
          </section>

          {/* Section 2: Events */}
          <section id="events" className="feed-content-section scroll-margin-adjust">
            <div className="section-header-label">EVENTS</div>
            <div className="simple-stub-card">
              <span className="content-type-tag">Upcoming Event</span>
              <h3 className="editorial-title">Global Infrastructure and Tech Summit 2026 <span className="blue-arrow">›</span></h3>
              <p className="standard-excerpt">Join top executives across ecosystem variants analyzing global trends.</p>
            </div>
          </section>

          {/* Section 3: Newsletters */}
          <section id="newsletters" className="feed-content-section scroll-margin-adjust">
            <div className="section-header-label">FEATURED NEWSLETTER</div>
            <div className="newsletter-row-box">
              <div className="newsletter-graphic-abstract">
                <div className="abstract-curves-pattern"></div>
              </div>
              <div className="newsletter-signup-action">
                <h2 className="newsletter-headline">The Weekend Read <span className="blue-arrow">›</span></h2>
                <p className="newsletter-sub">Curated picks for your downtime</p>
                <div className="input-inline-group">
                  <input type="email" placeholder="Email address" className="newsletter-email-field" />
                  <button className="newsletter-submit-btn">Subscribe</button>
                </div>
              </div>
            </div>
          </section>

          {/* Section 4: Interviews */}
          <section id="interviews" className="feed-content-section scroll-margin-adjust">
            <div className="section-header-label">INTERVIEWS</div>
            <div className="editorial-cards-list">
              <div className="horizontal-author-card">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150" alt="Leader" className="author-circle-avatar" />
                <div>
                  <span className="content-type-tag">Interview</span>
                  <h3 className="editorial-title">What corporate leaders can learn from start-up founders <span className="blue-arrow">›</span></h3>
                  <p className="standard-excerpt">Analyzing paths how corporate leaders can build systemic confidence with specialized artificial intelligence models.</p>
                </div>
              </div>
              <div className="horizontal-author-card elevation-highlight">
                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150" alt="Leader" className="author-circle-avatar" />
                <div>
                  <span className="content-type-tag">Interview</span>
                  <h3 className="editorial-title">The rise of the agentic shopper: ASOS's AI investment <span className="blue-arrow">›</span></h3>
                  <p className="standard-excerpt">Exploring structural adaptations shifting interactive modern e-commerce channels.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 5: Books */}
          <section id="books" className="feed-content-section scroll-margin-adjust">
            <div className="section-header-label">MCKINSEY ON BOOKS</div>
            <div className="books-horizontal-grid">
              <div className="book-item-card">
                <div className="book-mock-cover yellow-theme">Talks: Testing AI's limits</div>
                <h4 className="book-card-title">Talks: Testing AI's limits—A year experiment <span className="blue-arrow">›</span></h4>
              </div>
              <div className="book-item-card elevation-highlight">
                <div className="book-mock-cover blue-theme">Valuation, 8th Edition</div>
                <h4 className="book-card-title">Valuation: Measuring and Managing Companies <span className="blue-arrow">›</span></h4>
              </div>
              <div className="book-item-card">
                <div className="book-mock-cover dark-theme">REWIRED</div>
                <h4 className="book-card-title">Rewired, second edition <span className="blue-arrow">›</span></h4>
              </div>
            </div>
          </section>

          {/* Section 6: Quarterly */}
          <section id="quarterly" className="feed-content-section scroll-margin-adjust">
            <div className="section-header-label">MCKINSEY QUARTERLY</div>
            <div className="simple-stub-card">
              <span className="content-type-tag">Quarterly Report</span>
              <h3 className="editorial-title">The Strategy Playbook for Turbulent Times <span className="blue-arrow">›</span></h3>
            </div>
          </section>

          {/* Section 7: Institutes */}
          <section id="institutes" className="feed-content-section deep-navy-theme-block scroll-margin-adjust">
            <div className="section-header-label light-text">MCKINSEY INSTITUTES</div>
            <div className="institutes-three-column-grid">
              <div className="institute-column-card">
                <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=300" alt="Crane" className="institute-card-img" />
                <h4 className="institute-title">Scaling up manufacturing in the US? <span className="blue-arrow">›</span></h4>
              </div>
              <div className="institute-column-card focal-white-card">
                <img src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=300" alt="Robot" className="institute-card-img" />
                <div className="pad-box">
                  <span className="content-type-tag">Report - MGI Research</span>
                  <h4 className="institute-title dark-text">Agents, robots, and us: How AI reshapes work <span className="blue-arrow">›</span></h4>
                </div>
              </div>
              <div className="institute-column-card">
                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=300" alt="Team" className="institute-card-img" />
                <h4 className="institute-title">The Great Ownership Transfer: Business stewardship <span className="blue-arrow">›</span></h4>
              </div>
            </div>
          </section>

          {/* Section 8: Brainteasers */}
          <section id="brainteasers" className="feed-content-section scroll-margin-adjust">
            <div className="section-header-label">BRAINTEASERS</div>
            <div className="simple-stub-card">
              <span className="content-type-tag">Weekly Puzzle</span>
              <h3 className="editorial-title">The Logic of Scale: Riddles in Matrix Structuring <span className="blue-arrow">›</span></h3>
            </div>
          </section>

        </main>
      </div>
    </section>
  );
}