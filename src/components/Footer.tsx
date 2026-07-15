import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer section-padding">
      <div className="section-content">
        <div className="footer-top">
          <div className="footer-brand">
            <h2 className="footer-logo">AG</h2>
            <p className="footer-mission">
              I build digital products that are fast, accessible and delightful to use.
            </p>
            <div className="footer-socials">
              <a href="https://github.com/shokusakabe" target="_blank" rel="noopener noreferrer" aria-label="Github"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg></a>
            </div>
          </div>

          <div className="footer-links">
            <h3 className="footer-title">NAVIGATION</h3>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3 className="footer-title">RESOURCES</h3>
            <ul>
              <li><a href="#">GitHub</a></li>
              <li><a href="#">Resume</a></li>
              <li><a href="#">Style Guide</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Use</a></li>
            </ul>
          </div>

          <div className="footer-newsletter">
            <h3 className="footer-title">NEWSLETTER</h3>
            <p>Get updates on new projects and articles.</p>
            <form className="newsletter-form">
              <input type="email" placeholder="Your email address" aria-label="Email Address" required />
              <button type="submit" aria-label="Subscribe">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">© 2024 Arthur General. All rights reserved.</p>
          <p className="built-with">Built with passion & precision.</p>
          <button className="back-to-top" onClick={() => window.scrollTo(0, 0)} aria-label="Back to top">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
