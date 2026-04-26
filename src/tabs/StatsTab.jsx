import { useState } from "react";

export default function StatsTab() {
  const [claimed, setClaimed] = useState(false);
  const [credits, setCredits] = useState(45);

  const handleClaim = () => {
    if (claimed) return;
    setClaimed(true);

    let current = 45;
    const interval = setInterval(() => {
      current -= 1;
      if (current <= 0) {
        current = 0;
        clearInterval(interval);
      }
      setCredits(current);
    }, 20);
  };

  return (
    <div className="page-layout hide-scrollbar">
      <h2 className="page-title">Your Impact</h2>

      <div className="wallet-card">
        <p>Available Ride Credits</p>
        <h1>{credits} <span>mins</span></h1>
        <button className="btn-white" onClick={handleClaim}>
          {claimed ? "✓ Sent to Beryl Wallet" : "Claim Credits"}
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-box">
          <p>Bikes Rebalanced</p>
          <h3>12</h3>
        </div>
        <div className="stat-box">
          <p>Bikes Rescued</p>
          <h3>2</h3>
        </div>
        <div className="stat-box">
          <p>Total Mins Earned</p>
          <h3>120</h3>
        </div>
        <div className="stat-box">
          <p>CO₂e Avoided</p>
          <h3 className="text-green flex-center gap-2">8.4 kg <span className="emoji" style={{fontSize: '20px'}}>🌳</span></h3>
        </div>
      </div>

      <h3 className="section-title mt-4">Badges</h3>
      <div className="badges-grid">
        <div className="badge-card unlocked">
          <div className="b-icon">🌟</div>
          <h4>First Detour</h4>
          <p>Unlocked</p>
        </div>
        <div className="badge-card locked">
          <div className="b-icon">⚖️</div>
          <h4>Rebalancer</h4>
          <p>3/10 bikes</p>
          <div className="progress"><div style={{width:'30%'}}></div></div>
        </div>
        <div className="badge-card unlocked">
          <div className="b-icon">🎓</div>
          <h4>Queen's Helper</h4>
          <p>Unlocked</p>
        </div>
      </div>
    </div>
  );
}
