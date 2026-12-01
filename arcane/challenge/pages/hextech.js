import Head from 'next/head';
import Link from 'next/link';

export default function Hextech() {
  const hextechItems = [
    {
      name: "Hextech Crystal",
      type: "Core Component",
      creator: "Jayce & Viktor",
      description: "The foundational element of all Hextech technology. Derived from arcane crystals, these gems harness magical energy and convert it into usable power.",
      danger_level: "Extreme",
      status: "Restricted"
    },
    {
      name: "Hextech Gauntlets",
      type: "Weapon",
      creator: "Jayce",
      description: "Powerful gauntlets that amplify the user's strength and emit powerful energy blasts. Jayce's personal weapon of choice.",
      danger_level: "High",
      status: "Prototype"
    },
    {
      name: "Hextech Gemstone",
      type: "Resource",
      creator: "Natural Formation",
      description: "Rare magical crystals mined from specific locations. When processed, they can be transformed into Hextech Crystals.",
      danger_level: "Medium",
      status: "Regulated"
    },
    {
      name: "Hexcore",
      type: "Experimental Device",
      creator: "Viktor",
      description: "An unstable evolution of Hextech that integrates with organic matter. Has shown signs of consciousness and self-propagation.",
      danger_level: "Unknown",
      status: "Experimental"
    },
    {
      name: "Hextech Gate",
      type: "Transportation",
      creator: "Piltover Scientists",
      description: "Gates that allow for instantaneous travel between connected points. The technology behind the Sun Gates that allow ships to pass through treacherous waters.",
      danger_level: "Low",
      status: "Operational"
    },
    {
      name: "Shimmer",
      type: "Chemical Enhancement",
      creator: "Silco & Singed",
      description: "While not technically Hextech, this chemical compound enhances physical abilities and accelerates healing, but at great cost to the user's mental stability.",
      danger_level: "Very High",
      status: "Illegal"
    }
  ];

  return (
    <div className="arcane-container">
      <Head>
        <title>Arcane | Hextech</title>
        <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=Montserrat:wght@300;400;700&display=swap" rel="stylesheet" />
      </Head>
      
      <div className="content-card">
        <div className="hextech-header">
          <h1><span className="highlight">Hextech</span> Technology</h1>
          <p className="subtitle">The revolutionary fusion of magic and technology that powers Piltover</p>
        </div>
        
        <div className="hextech-intro">
          <h2>What is Hextech?</h2>
          <p>
            Hextech represents the pinnacle of scientific achievement in Piltover—a revolutionary fusion of magic and technology. 
            By harnessing the arcane power contained within rare crystals, Hextech enables inventions that would otherwise be impossible, 
            from weapons and tools to infrastructure and transportation systems.
          </p>
          <p>
            However, with great power comes great responsibility. The Council of Piltover carefully regulates Hextech research and 
            development to prevent catastrophic accidents and misuse. Despite these precautions, the boundary-pushing nature of 
            Hextech innovation remains inherently dangerous.
          </p>
        </div>
        
        <h2 className="inventory-title">Hextech Inventory</h2>
        <div className="hextech-grid">
          {hextechItems.map((item, index) => (
            <div key={index} className={`hextech-card ${item.danger_level.toLowerCase().replace(' ', '-')}`}>
              <div className="card-header">
                <h3>{item.name}</h3>
                <span className={`type-badge ${item.type.toLowerCase().replace(' ', '-')}`}>{item.type}</span>
              </div>
              
              <div className="card-content">
                <p className="item-description">{item.description}</p>
                <div className="item-details">
                  <div className="detail">
                    <span className="detail-label">Creator:</span>
                    <span className="detail-value">{item.creator}</span>
                  </div>
                  <div className="detail">
                    <span className="detail-label">Danger Level:</span>
                    <span className={`detail-value danger ${item.danger_level.toLowerCase().replace(' ', '-')}`}>{item.danger_level}</span>
                  </div>
                  <div className="detail">
                    <span className="detail-label">Status:</span>
                    <span className={`detail-value status ${item.status.toLowerCase()}`}>{item.status}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="hextech-warning">
          <h3>⚠️ Council Warning</h3>
          <p>
            Unauthorized handling of Hextech materials is strictly prohibited by order of the Piltover Council.
            All Hextech research must be registered and approved. Violations will result in immediate confiscation 
            of materials and possible imprisonment.
          </p>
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
          --danger-red: #ff3a47;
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
          border: 1px solid var(--light-blue);
          border-radius: 8px;
          box-shadow: 0 0 20px rgba(100, 160, 255, 0.3);
        }
        
        .hextech-header h1 {
          font-family: 'Cinzel', serif;
          font-size: 3rem;
          margin-bottom: 1rem;
          letter-spacing: 2px;
          text-shadow: 0 0 10px rgba(100, 160, 255, 0.5);
        }
        
        .highlight {
          color: var(--light-blue);
        }
        
        .subtitle {
          font-size: 1.2rem;
          margin-bottom: 2rem;
          font-weight: 300;
          color: #ccc;
        }
        
        .hextech-intro {
          margin: 2rem 0;
          padding: 1.5rem;
          background: rgba(0, 0, 0, 0.2);
          border-radius: 8px;
          text-align: left;
        }
        
        .hextech-intro h2 {
          font-family: 'Cinzel', serif;
          font-size: 1.8rem;
          margin-bottom: 1rem;
          color: var(--light-blue);
        }
        
        .hextech-intro p {
          font-size: 1rem;
          line-height: 1.6;
          margin-bottom: 1rem;
          color: #eee;
        }
        
        .inventory-title {
          font-family: 'Cinzel', serif;
          font-size: 2rem;
          margin: 2rem 0 1.5rem;
          color: var(--piltover-gold);
        }
        
        .hextech-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 2rem;
          margin-bottom: 3rem;
        }
        
        .hextech-card {
          border-radius: 8px;
          overflow: hidden;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          text-align: left;
          background: rgba(15, 12, 22, 0.6);
        }
        
        .hextech-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        }
        
        .hextech-card.extreme {
          border: 1px solid var(--danger-red);
          box-shadow: 0 0 10px rgba(255, 58, 71, 0.2);
        }
        
        .hextech-card.high, .hextech-card.very-high {
          border: 1px solid #ff5722;
          box-shadow: 0 0 10px rgba(255, 87, 34, 0.2);
        }
        
        .hextech-card.medium {
          border: 1px solid #ffc107;
          box-shadow: 0 0 10px rgba(255, 193, 7, 0.2);
        }
        
        .hextech-card.low {
          border: 1px solid var(--piltover-gold);
          box-shadow: 0 0 10px rgba(212, 175, 55, 0.2);
        }
        
        .hextech-card.unknown {
          border: 1px solid var(--light-blue);
          box-shadow: 0 0 10px rgba(100, 160, 255, 0.2);
        }
        
        .card-header {
          padding: 1rem 1.5rem;
          background: rgba(0, 0, 0, 0.2);
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .card-header h3 {
          font-family: 'Cinzel', serif;
          font-size: 1.3rem;
          margin: 0;
        }
        
        .type-badge {
          font-size: 0.8rem;
          padding: 0.3rem 0.6rem;
          border-radius: 20px;
          background-color: rgba(100, 160, 255, 0.2);
          color: var(--light-blue);
        }
        
        .type-badge.weapon {
          background-color: rgba(255, 58, 71, 0.2);
          color: #ff3a47;
        }
        
        .type-badge.core-component {
          background-color: rgba(212, 175, 55, 0.2);
          color: var(--piltover-gold);
        }
        
        .type-badge.resource {
          background-color: rgba(0, 168, 107, 0.2);
          color: var(--zaun-green);
        }
        
        .type-badge.experimental-device {
          background-color: rgba(186, 104, 200, 0.2);
          color: #ba68c8;
        }
        
        .type-badge.transportation {
          background-color: rgba(79, 195, 247, 0.2);
          color: #4fc3f7;
        }
        
        .type-badge.chemical-enhancement {
          background-color: rgba(255, 87, 34, 0.2);
          color: #ff5722;
        }
        
        .card-content {
          padding: 1.5rem;
        }
        
        .item-description {
          font-size: 0.95rem;
          line-height: 1.5;
          color: #ddd;
          margin-bottom: 1.5rem;
        }
        
        .item-details {
          display: grid;
          gap: 0.8rem;
        }
        
        .detail {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
        }
        
        .detail-label {
          color: #aaa;
        }
        
        .detail-value.danger {
          font-weight: bold;
        }
        
        .detail-value.danger.extreme {
          color: var(--danger-red);
        }
        
        .detail-value.danger.very-high, .detail-value.danger.high {
          color: #ff5722;
        }
        
        .detail-value.danger.medium {
          color: #ffc107;
        }
        
        .detail-value.danger.low {
          color: #8bc34a;
        }
        
        .detail-value.danger.unknown {
          color: var(--light-blue);
        }
        
        .detail-value.status.restricted, .detail-value.status.illegal {
          color: var(--danger-red);
        }
        
        .detail-value.status.prototype, .detail-value.status.experimental {
          color: #ff9800;
        }
        
        .detail-value.status.regulated {
          color: #ffc107;
        }
        
        .detail-value.status.operational {
          color: var(--zaun-green);
        }
        
        .hextech-warning {
          background: rgba(255, 58, 71, 0.1);
          border: 1px solid var(--danger-red);
          border-radius: 8px;
          padding: 1.5rem;
          margin: 2rem 0;
          text-align: left;
        }
        
        .hextech-warning h3 {
          font-family: 'Cinzel', serif;
          font-size: 1.3rem;
          color: var(--danger-red);
          margin-bottom: 1rem;
        }
        
        .hextech-warning p {
          font-size: 0.95rem;
          line-height: 1.5;
          color: #eee;
        }
        
        .nav-button {
          display: inline-block;
          padding: 0.8rem 1.5rem;
          background: transparent;
          border: 2px solid var(--light-blue);
          color: var(--light-blue);
          font-family: 'Cinzel', serif;
          font-size: 1rem;
          text-decoration: none;
          border-radius: 4px;
          transition: all 0.3s ease;
          margin-top: 1rem;
        }
        
        .nav-button:hover {
          background-color: var(--light-blue);
          color: var(--dark-purple);
          box-shadow: 0 0 15px rgba(100, 160, 255, 0.5);
          transform: translateY(-3px);
        }
      `}</style>
    </div>
  );
}