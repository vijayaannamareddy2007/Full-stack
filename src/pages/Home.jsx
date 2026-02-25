import "../styles/main.css";

export default function Home() {
  return (
    <div className="page-center">
      <div className="container">

        {/* Navbar */}
        <div className="navbar">
          <h3>🌱 Sustainable Platform</h3>
          <div>
            <button>Admin</button>
            <button>User</button>
          </div>
        </div>

        {/* Heading */}
        <h2 className="title">Sustainable Living Education</h2>

        {/* Top Cards */}
        <div className="card-row">

          <div className="card">
            <div className="icon">🌿</div>
            <p>Renewable Energy</p>
          </div>

          <div className="card">
            <div className="icon">🌿</div>
            <p>Waste Reduction</p>
          </div>

          <div className="card">
            <div className="icon">🌿</div>
            <p>Eco Lifestyle</p>
          </div>

          <div className="card">
            <div className="icon">🌿</div>
            <p>Projects</p>
          </div>

        </div>

        {/* Bottom Section — ONLY Project Ideas */}
        <div className="bottom-section">
          <div className="ideas-box full-width">
            <h3>Project Ideas</h3>

            <ul>
              <li>Solar Energy Model</li>
              <li>Plastic Recycling</li>
              <li>Tree Plantation</li>
              <li>Rain Water Harvesting</li>
              <li>Eco Friendly Lifestyle Tips</li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}