
import { Link } from 'react-router-dom'

function Footer({ hideContactButton = false }) {
  return (
    <footer className="site-footer" id="footer">

      <div className="footer-container">

        {/* Brand Section */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            Estate<span>Hub.</span>
          </Link>

          <p>
            Discover exceptional properties and find a place
            that truly feels like home. Your next chapter
            begins with EstateHub.
          </p>

          <div className="footer-socials">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">ig</a>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">f</a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>
          <Link to="/home">Home</Link>
          <Link to="/properties">Properties</Link>
          <Link to="/about">About Us</Link>
          <Link to="/service">Our Services</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Property Links */}
        <div className="footer-column">
          <h3>Explore Properties</h3>
          <Link to="/properties">Apartments</Link>
          <Link to="/properties">Luxury Homes</Link>
          <Link to="/properties">Villas</Link>
          <Link to="/properties">Commercial Spaces</Link>
          <Link to="/properties">New Listings</Link>
        </div>

        {/* Contact Section */}
        <div className="footer-contact">
          <h3>Let's Find Your Place</h3>
          <p>
            Looking for your dream property?
            Get in touch with our team today.
          </p>

          {!hideContactButton && (
            <Link to="/contact" className="footer-cta">
              Get in Touch <span>↗</span>
            </Link>
          )}
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} EstateHub. All rights reserved.
        </p>

        <div className="footer-bottom-links">
          <Link to="/contact">Contact Us</Link>
          <Link to="/about">About EstateHub</Link>
        </div>
      </div>

    </footer>
  )
}

export default Footer
