
import { Link } from 'react-router-dom'
import './Welcome.css'

function Welcome() {
  return (
    <main className="welcome-page">

      {/* HERO SECTION */}
      <nav className="welcome-navbar">
        <Link to="/" className="welcome-logo">
          Estate<span>Hub.</span>
        </Link>

        <span className="welcome-tagline">
          YOUR PROPERTY, YOUR FUTURE
        </span>

        <div className="welcome-nav-actions">
          <Link to="/login">Login</Link>
          <Link to="/signup">Get Started ↗</Link>
        </div>
      </nav>

      <section className="welcome-hero">
        <div className="welcome-hero-content">

          <span className="welcome-label">
            FIND YOUR PLACE
          </span>

          <h1>
            Discover a Home
            <br />
            That Feels <span>Like You.</span>
          </h1>

          <p>
            Your dream home is more than just a property.
            It is where your story begins. Explore beautiful
            homes, discover new possibilities and find the
            perfect place to call your own with EstateHub.
          </p>

          <div className="welcome-buttons">
            <Link to="/login" className="welcome-login-btn">
              Explore EstateHub ↗
            </Link>

            <Link to="/signup" className="welcome-signup-btn">
              Create Account
            </Link>
          </div>

          <div className="welcome-trust-note">
            <span>✓</span>
            Your journey to the perfect home starts here.
          </div>

        </div>

        <div className="welcome-hero-visual">
          <div className="welcome-image-frame">
            <img
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85"
              alt="Beautiful modern luxury home"
            />
          </div>

          <div className="welcome-image-caption">
            <span>DISCOVER YOUR DREAM HOME</span>
            <strong>Live Beautifully.</strong>
          </div>

          <div className="welcome-floating-card">
            <span>YOUR NEXT CHAPTER</span>
            <strong>Starts at Home.</strong>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="welcome-intro">
        <div className="welcome-section-heading">
          <span>WELCOME TO ESTATEHUB</span>
          <h2>
            More Than Properties.
            <br />
            <em>A Place to Belong.</em>
          </h2>
        </div>

        <p>
          Finding the right property should feel exciting,
          not complicated. EstateHub brings property
          discovery closer to you with an easy way to explore
          homes and take your next step with confidence.
        </p>
      </section>

      {/* WHY CHOOSE US */}
      <section className="welcome-benefits">
        <div className="welcome-section-title">
          <span>THE ESTATEHUB EXPERIENCE</span>
          <h2>Why Choose EstateHub?</h2>
          <p>
            Everything you need to make your property journey
            simpler and more convenient.
          </p>
        </div>

        <div className="welcome-benefit-grid">

          <article className="welcome-benefit-card">
            <div className="welcome-benefit-icon">⌂</div>
            <h3>Explore Properties</h3>
            <p>
              Discover different properties and explore
              spaces that match your lifestyle and preferences.
            </p>
          </article>

          <article className="welcome-benefit-card">
            <div className="welcome-benefit-icon">◇</div>
            <h3>Simple Experience</h3>
            <p>
              Browse property information through a clean,
              simple and user-friendly platform.
            </p>
          </article>

          <article className="welcome-benefit-card">
            <div className="welcome-benefit-icon">♡</div>
            <h3>Your Perfect Space</h3>
            <p>
              Find a place that feels right for your needs,
              your lifestyle and your future.
            </p>
          </article>

        </div>
      </section>

      {/* PROPERTY CATEGORIES */}
      <section className="welcome-categories">
        <div className="welcome-section-title">
          <span>EXPLORE POSSIBILITIES</span>
          <h2>Find Your Kind of Place.</h2>
          <p>
            From comfortable apartments to beautiful family
            homes, discover spaces worth exploring.
          </p>
        </div>

        <div className="welcome-category-grid">

          <Link to="/properties" className="welcome-category-card">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85"
              alt="Modern apartment"
            />
            <div>
              <span>EXPLORE</span>
              <h3>Modern Apartments</h3>
              <strong>View Properties ↗</strong>
            </div>
          </Link>

          <Link to="/properties" className="welcome-category-card">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85"
              alt="Beautiful family home"
            />
            <div>
              <span>EXPLORE</span>
              <h3>Beautiful Homes</h3>
              <strong>View Properties ↗</strong>
            </div>
          </Link>

          <Link to="/properties" className="welcome-category-card">
            <img
              src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=85"
              alt="Luxury villa"
            />
            <div>
              <span>EXPLORE</span>
              <h3>Luxury Living</h3>
              <strong>View Properties ↗</strong>
            </div>
          </Link>

        </div>
      </section>

      {/* SERVICES */}
      <section className="welcome-services">
        <div className="welcome-services-image">
          <img
            src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85"
            alt="Elegant property interior"
          />
        </div>

        <div className="welcome-services-content">
          <span>WHAT WE OFFER</span>
          <h2>
            Your Property Journey,
            <em> Made Simpler.</em>
          </h2>

          <p>
            Whether you are looking to discover a new home,
            explore property opportunities or connect with
            our team, EstateHub is here to help you move forward.
          </p>

          <ul>
            <li>✓ Explore available properties</li>
            <li>✓ Discover spaces that suit your lifestyle</li>
            <li>✓ Connect with us about your property interests</li>
          </ul>

          <Link to="/service" className="welcome-service-btn">
            Explore Our Services ↗
          </Link>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="welcome-cta">
        <span>YOUR NEXT CHAPTER STARTS HERE</span>
        <h2>
          Ready to Find
          <br />
          Your <em>Perfect Place?</em>
        </h2>
        <p>
          Join EstateHub and start exploring the possibilities
          of finding a place you can truly call home.
        </p>

        <div className="welcome-buttons">
          <Link to="/signup" className="welcome-cta-primary">
            Create Your Account ↗
          </Link>

          <Link to="/login" className="welcome-cta-secondary">
            Already a Member? Login
          </Link>
        </div>
      </section>

    </main>
  )
}

export default Welcome
