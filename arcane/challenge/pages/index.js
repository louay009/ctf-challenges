import Link from 'next/link';
import Head from 'next/head';

export default function Home() {
  return (
    <div className="arcane-root">
      <Head>
        <title>Arcane | Welcome to Piltover & Zaun</title>
        <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=Montserrat:wght@300;400;700&display=swap" rel="stylesheet" />
      </Head>
      
      {/* Top Navigation Bar */}
      <nav className="top-nav">
        <div className="nav-logo">
          <Link href="/">
            <span className="logo-text">Arcane</span>
          </Link>
        </div>
        
        <div className="nav-links">
          <Link href="/characters" className="nav-link">Characters</Link>
          <Link href="/locations" className="nav-link">Locations</Link>
          <Link href="/hextech" className="nav-link">Hextech</Link>
          <Link href="/login" className="nav-link login">Login</Link>
        </div>
      </nav>
      
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="title-top">Welcome to the World of</span>
            <span className="title-main">Arcane</span>
          </h1>
          
          <p className="hero-subtitle">this is the ugliest arcane website ever enjoy :)))</p>
          <p className="hero-subtitle">make sure to login to access some top secret hextech technologies</p>
          <div className="hero-cta">
            <Link href="/characters" className="cta-button piltover">
              Explore Characters
            </Link>
            <Link href="/locations" className="cta-button zaun">
              Discover Locations
            </Link>
          </div>
        </div>
      </div>

      
      {/* Featured Content Section */}
      <div className="featured-section">
        <h2 className="section-title">Featured Content</h2>
        
        <div className="featured-cards">
          <div className="featured-card piltover-card">
            <div className="card-content">
              <h3>The City of Progress</h3>
              <p>Discover the technological marvels and political intrigue of Piltover, where innovation thrives and the wealthy elite govern from above.</p>
              <Link href="/locations" className="card-link">Visit Piltover</Link>
            </div>
          </div>
          
          <div className="featured-card hextech-card">
            <div className="card-content">
              <h3>Hextech Revolution</h3>
              <p>Explore the dangerous fusion of magic and technology that's changing the world - for better or worse.</p>
              <Link href="/hextech" className="card-link">Learn about Hextech</Link>
            </div>
          </div>
          
          <div className="featured-card zaun-card">
            <div className="card-content">
              <h3>The Undercity</h3>
              <p>Venture into the depths of Zaun, where chemtech and resilience flourish amidst toxic fumes and desperate dreams.</p>
              <Link href="/locations" className="card-link">Explore Zaun</Link>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <footer className="footer">
        <p>Based on the League of Legends series "Arcane"</p>
      </footer>
      
      <style jsx global>{`
        :root {
          --piltover-gold: #d4af37;
          --zaun-green: #00a86b;
          --dark-purple: #1e1a2b;
          --light-blue: #64a0ff;
          --dark-blue: #282e3e;
        }
        
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        
        body {
          font-family: 'Montserrat', sans-serif;
          background-color: var(--dark-purple);
          color: white;
          margin: 0;
          padding: 0;
        }
        
        .arcane-root {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }
        
        /* Top Navigation */
        .top-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 3rem;
          background-color: rgba(30, 26, 43, 0.9);
          backdrop-filter: blur(10px);
          position: sticky;
          top: 0;
          z-index: 100;
          border-bottom: 1px solid rgba(212, 175, 55, 0.3);
        }
        
        .nav-logo {
          font-family: 'Cinzel', serif;
          font-size: 1.8rem;
          font-weight: 700;
        }
        
        .logo-text {
          background: linear-gradient(45deg, var(--piltover-gold), var(--zaun-green));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          cursor: pointer;
        }
        
        .nav-links {
          display: flex;
          gap: 2rem;
          align-items: center;
        }
        
        .nav-link {
          color: white;
          text-decoration: none;
          font-size: 1rem;
          font-weight: 400;
          position: relative;
          padding: 0.5rem 0;
          transition: all 0.3s ease;
        }
        
        .nav-link:after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: 0;
          left: 0;
          background-color: var(--light-blue);
          transition: width 0.3s ease;
        }
        
        .nav-link:hover {
          color: var(--light-blue);
        }
        
        .nav-link:hover:after {
          width: 100%;
        }
        
        .nav-link.login {
          padding: 0.5rem 1.5rem;
          background: transparent;
          border: 1px solid var(--light-blue);
          border-radius: 4px;
          color: var(--light-blue);
          transition: all 0.3s ease;
        }
        
        .nav-link.login:hover {
          background-color: var(--light-blue);
          color: var(--dark-purple);
          box-shadow: 0 0 10px rgba(100, 160, 255, 0.5);
        }
        
        .nav-link.login:after {
          display: none;
        }
        
        /* Hero Section */
        .hero-section {
          height: 85vh;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          background-image: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.8)), url('/arcane-bg.png');
          background-size: cover;
          background-position: center;
          overflow: hidden;
        }
        
        .hero-content {
          text-align: center;
          max-width: 800px;
          padding: 2rem;
          z-index: 2;
        }
        
        .hero-title {
          display: flex;
          flex-direction: column;
          margin-bottom: 1.5rem;
        }
        
        .title-top {
          font-family: 'Montserrat', sans-serif;
          font-size: 1.5rem;
          font-weight: 300;
          margin-bottom: 1rem;
          color: rgba(255, 255, 255, 0.8);
        }
        
        .title-main {
          font-family: 'Cinzel', serif;
          font-size: 6rem;
          font-weight: 700;
          letter-spacing: 10px;
          background: linear-gradient(45deg, var(--piltover-gold), var(--zaun-green));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-shadow: 0 0 20px rgba(0, 0, 0, 0.5);
        }
        
        .hero-subtitle {
          font-size: 1.3rem;
          font-weight: 300;
          margin-bottom: 3rem;
          color: rgba(255, 255, 255, 0.8);
        }
        
        .hero-cta {
          display: flex;
          gap: 1rem;
          justify-content: center;
        }
        
        .cta-button {
          padding: 1rem 2rem;
          border-radius: 4px;
          font-family: 'Cinzel', serif;
          font-size: 1.1rem;
          font-weight: 700;
          text-decoration: none;
          transition: all 0.3s ease;
          border: none;
          position: relative;
          overflow: hidden;
          z-index: 1;
        }
        
        .cta-button:before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 0;
          height: 100%;
          transition: all 0.5s ease;
          z-index: -1;
        }
        
        .cta-button:hover:before {
          width: 100%;
        }
        
        .cta-button.piltover {
          background-color: var(--piltover-gold);
          color: var(--dark-blue);
          box-shadow: 0 0 15px rgba(212, 175, 55, 0.5);
        }
        
        .cta-button.piltover:before {
          background-color: #f0d78a;
        }
        
        .cta-button.zaun {
          background-color: var(--zaun-green);
          color: var(--dark-blue);
          box-shadow: 0 0 15px rgba(0, 168, 107, 0.5);
        }
        
        .cta-button.zaun:before {
          background-color: #4cd6a0;
        }
        
        /* Featured Section */
        .featured-section {
          padding: 4rem 2rem;
          background-color: rgba(30, 26, 43, 0.95);
        }
        
        .section-title {
          font-family: 'Cinzel', serif;
          font-size: 2.5rem;
          text-align: center;
          margin-bottom: 3rem;
          position: relative;
          display: inline-block;
          left: 50%;
          transform: translateX(-50%);
        }
        
        .section-title:after {
          content: '';
          position: absolute;
          width: 50%;
          height: 3px;
          bottom: -10px;
          left: 25%;
          background: linear-gradient(45deg, var(--piltover-gold), var(--zaun-green));
        }
        
        .featured-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        
        .featured-card {
          height: 350px;
          border-radius: 8px;
          overflow: hidden;
          position: relative;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          display: flex;
          align-items: flex-end;
          background-size: cover;
          background-position: center;
        }
        
        .featured-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
        }
        
        .piltover-card {
          background-image: linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.7)), url('/piltover.png');
          border: 1px solid var(--piltover-gold);
        }
        
        .hextech-card {
          background-image: linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.7)), url('/hextech.png');
          border: 1px solid var(--light-blue);
        }
        
        .zaun-card {
          background-image: linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.7)), url('/zaun.jpg');
          border: 1px solid var(--zaun-green);
        }
        
        .card-content {
          background: linear-gradient(transparent, rgba(0, 0, 0, 0.8) 30%);
          padding: 2rem;
          width: 100%;
        }
        
        .card-content h3 {
          font-family: 'Cinzel', serif;
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
        }
        
        .piltover-card h3 {
          color: var(--piltover-gold);
        }
        
        .hextech-card h3 {
          color: var(--light-blue);
        }
        
        .zaun-card h3 {
          color: var(--zaun-green);
        }
        
        .card-content p {
          font-size: 0.9rem;
          margin-bottom: 1rem;
          line-height: 1.4;
          color: rgba(255, 255, 255, 0.8);
        }
        
        .card-link {
          display: inline-block;
          padding: 0.5rem 1rem;
          border-radius: 4px;
          font-family: 'Montserrat', sans-serif;
          font-size: 0.9rem;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
          background: rgba(0, 0, 0, 0.5);
        }
        
        .piltover-card .card-link {
          color: var(--piltover-gold);
          border: 1px solid var(--piltover-gold);
        }
        
        .piltover-card .card-link:hover {
          background-color: var(--piltover-gold);
          color: var(--dark-blue);
        }
        
        .hextech-card .card-link {
          color: var(--light-blue);
          border: 1px solid var(--light-blue);
        }
        
        .hextech-card .card-link:hover {
          background-color: var(--light-blue);
          color: var(--dark-blue);
        }
        
        .zaun-card .card-link {
          color: var(--zaun-green);
          border: 1px solid var(--zaun-green);
        }
        
        .zaun-card .card-link:hover {
          background-color: var(--zaun-green);
          color: var(--dark-blue);
        }
        
        /* Footer */
        .footer {
          background-color: rgba(20, 16, 33, 0.95);
          padding: 1.5rem;
          text-align: center;
          margin-top: auto;
          border-top: 1px solid rgba(212, 175, 55, 0.3);
        }
        
        .footer p {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.9rem;
        }
        
        /* Responsive Adjustments */
        @media (max-width: 768px) {
          .top-nav {
            padding: 1rem;
            flex-direction: column;
            gap: 1rem;
          }
          
          .nav-links {
            width: 100%;
            justify-content: space-between;
            gap: 0.5rem;
          }
          
          .title-main {
            font-size: 4rem;
            letter-spacing: 5px;
          }
          
          .hero-cta {
            flex-direction: column;
            gap: 1rem;
          }
          
          .section-title {
            font-size: 2rem;
          }
        }
      `}</style>
    </div>
  );
}