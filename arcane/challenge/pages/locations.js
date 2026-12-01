import Head from 'next/head';
import Link from 'next/link';

export default function Locations() {
  const locations = [
    {
      name: "Piltover",
      nickname: "The City of Progress",
      description: "A wealthy, utopian city where hextech-powered technology thrives. Home to brilliant inventors and merchants, Piltover represents the pinnacle of progress and innovation.",
      key_areas: ["The Hextech Academy", "The Council Hall", "The Sun Gates"]
    },
    {
      name: "Zaun",
      nickname: "The Undercity",
      description: "Located beneath Piltover, Zaun is a city of polluted air, toxic chemicals, and desperate people. Despite the harsh conditions, innovation still flourishes, though often with dangerous consequences.",
      key_areas: ["The Last Drop", "The Lanes", "Shimmer Production Facilities"]
    },
    {
      name: "The Hextech Academy",
      nickname: "Piltover's Prestigious Institute",
      description: "A center for scientific research and innovation where the brightest minds collaborate on hextech developments. Jayce and Viktor conducted much of their groundbreaking research here.",
      key_areas: ["Research Laboratories", "The Workshop", "The Archives"]
    },
    {
      name: "The Council Hall",
      nickname: "The Center of Power",
      description: "The political heart of Piltover where the ruling council meets to make decisions that affect both Piltover and Zaun. An opulent building showcasing the city's wealth and power.",
      key_areas: ["Council Chambers", "The Great Hall", "Diplomatic Offices"]
    }
  ];

  return (
    <div className="arcane-container">
      <Head>
        <title>Arcane | Locations</title>
        <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=Montserrat:wght@300;400;700&display=swap" rel="stylesheet" />
      </Head>
      
      <div className="content-card">
        <h1>Locations of <span className="highlight">Arcane</span></h1>
        <p className="subtitle">Explore the contrasting worlds of Piltover and Zaun</p>
        
        <div className="locations-container">
          {locations.map((location, index) => (
            <div key={index} className={`location-card ${location.name === "Piltover" || location.name === "The Council Hall" || location.name === "The Hextech Academy" ? "piltover" : "zaun"}`}>
              <h2>{location.name}</h2>
              <h3 className="nickname">{location.nickname}</h3>
              <p className="location-description">{location.description}</p>
              
              <div className="key-areas">
                <h4>Key Areas:</h4>
                <ul>
                  {location.key_areas.map((area, i) => (
                    <li key={i}>{area}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        
        <Link href="/" className="nav-button">
          Return to Home
        </Link>
      </div>
      
      <style jsx global>{`
        :root {
          --piltover-gold: #d4af37;
          --zaun-green: #00a86b;
          --dark-purple: #1e1a2b;
          --light-blue: #64a0ff;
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
          background-image: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('/arcane-bg.jpg');
          background-size: cover;
          background-position: center;
          min-height: 100vh;
        }
        
        .arcane-container {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
        }
        
        .content-card {
          text-align: center;
          max-width: 1200px;
          padding: 3rem;
          background: rgba(30, 26, 43, 0.8);
          border: 1px solid var(--piltover-gold);
          border-radius: 8px;
          box-shadow: 0 0 20px rgba(212, 175, 55, 0.3);
        }
        
        h1 {
          font-family: 'Cinzel', serif;
          font-size: 3rem;
          margin-bottom: 1rem;
          letter-spacing: 2px;
          text-shadow: 0 0 10px rgba(212, 175, 55, 0.5);
        }
        
        .highlight {
          color: var(--piltover-gold);
        }
        
        .subtitle {
          font-size: 1.2rem;
          margin-bottom: 3rem;
          font-weight: 300;
          color: #ccc;
        }
        
        .locations-container {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(500px, 1fr));
          gap: 2rem;
          margin-bottom: 3rem;
        }
        
        .location-card {
          padding: 2rem;
          border-radius: 8px;
          text-align: left;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        
        .location-card:hover {
          transform: translateY(-5px);
        }
        
        .location-card.piltover {
          background: linear-gradient(135deg, rgba(30, 26, 43, 0.9), rgba(30, 26, 43, 0.7));
          border: 1px solid var(--piltover-gold);
          box-shadow: 0 0 15px rgba(212, 175, 55, 0.2);
        }
        
        .location-card.piltover:hover {
          box-shadow: 0 0 20px rgba(212, 175, 55, 0.4);
        }
        
        .location-card.zaun {
          background: linear-gradient(135deg, rgba(30, 26, 43, 0.9), rgba(30, 26, 43, 0.7));
          border: 1px solid var(--zaun-green);
          box-shadow: 0 0 15px rgba(0, 168, 107, 0.2);
        }
        
        .location-card.zaun:hover {
          box-shadow: 0 0 20px rgba(0, 168, 107, 0.4);
        }
        
        .location-card h2 {
          font-family: 'Cinzel', serif;
          font-size: 2rem;
          margin-bottom: 0.5rem;
          color: white;
        }
        
        .location-card.piltover h2 {
          color: var(--piltover-gold);
        }
        
        .location-card.zaun h2 {
          color: var(--zaun-green);
        }
        
        .location-card .nickname {
          font-size: 1.1rem;
          font-style: italic;
          color: #ccc;
          margin-bottom: 1.5rem;
        }
        
        .location-description {
          font-size: 1rem;
          line-height: 1.6;
          color: #eee;
          margin-bottom: 1.5rem;
        }
        
        .key-areas {
          background: rgba(0, 0, 0, 0.2);
          padding: 1rem;
          border-radius: 6px;
        }
        
        .key-areas h4 {
          font-family: 'Cinzel', serif;
          margin-bottom: 0.5rem;
          font-size: 1.1rem;
        }
        
        .key-areas ul {
          list-style: none;
        }
        
        .key-areas li {
          padding: 0.3rem 0;
          font-size: 0.95rem;
          color: #ddd;
        }
        
        .key-areas li:before {
          content: "• ";
          color: var(--light-blue);
        }
        
        .nav-button {
          display: inline-block;
          padding: 0.8rem 1.5rem;
          background: transparent;
          border: 2px solid var(--piltover-gold);
          color: var(--piltover-gold);
          font-family: 'Cinzel', serif;
          font-size: 1rem;
          text-decoration: none;
          border-radius: 4px;
          transition: all 0.3s ease;
          margin-top: 1rem;
        }
        
        .nav-button:hover {
          background-color: var(--piltover-gold);
          color: var(--dark-purple);
          box-shadow: 0 0 15px rgba(212, 175, 55, 0.5);
          transform: translateY(-3px);
        }
      `}</style>
    </div>
  );
}