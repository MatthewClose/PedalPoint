import { useState } from "react";
import { STATIONS, STRAY_BIKE } from "../data/mockData.js";
import Icons from "./Icons.jsx";

export default function MapOverlay({ pointA, pointB, pointC, journeyState, rideMode }) {
  const isPlanActive = journeyState === "detour" || journeyState === "enteringId" || journeyState === "active" || journeyState === "activeRoute";
  const isActive = journeyState === "active";

  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });

  const handlePointerDown = (e) => {
    setIsDragging(true);
    setStartPos({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    e.target.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    setPan({ x: e.clientX - startPos.x, y: e.clientY - startPos.y });
  };

  const handlePointerUp = (e) => {
    setIsDragging(false);
    e.target.releasePointerCapture(e.pointerId);
  };

  return (
    <div
      className="map-viewport"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      <div className="map-content" style={{ transform: `translate(${pan.x}px, ${pan.y}px)` }}>
        <div className="map-background"></div>
        <div className="park" style={{ top: '40%', left: '60%', width: '30%', height: '20%' }}>Botanic Gardens</div>
        <div className="park" style={{ top: '10%', left: '10%', width: '20%', height: '15%' }}></div>
        <div className="water" style={{ top: '0', right: '0', width: '15%', height: '100%' }}></div>

        {isPlanActive && rideMode === 'plan' && (
          <svg className="map-lines">
             {!isActive && <line x1={`${pointA.x}%`} y1={`${pointA.y}%`} x2={`${pointB.x}%`} y2={`${pointB.y}%`} className="line-direct" />}
             <line x1={`${pointA.x}%`} y1={`${pointA.y}%`} x2={`${pointC.x}%`} y2={`${pointC.y}%`} className={`line-detour ${isActive ? 'active' : ''}`} />
             {!isActive && <line x1={`${pointC.x}%`} y1={`${pointC.y}%`} x2={`${pointB.x}%`} y2={`${pointB.y}%`} className="line-walk" />}
          </svg>
        )}

        {isPlanActive && (rideMode === 'explore' || rideMode === 'rescue') && (
          <svg className="map-lines">
             {!isActive && <line x1="48%" y1="55%" x2={`${pointA.x}%`} y2={`${pointA.y}%`} className="line-walk" />}
             <line x1={`${pointA.x}%`} y1={`${pointA.y}%`} x2={`${pointC.x}%`} y2={`${pointC.y}%`} className={`line-detour ${isActive ? 'active' : ''}`} stroke={rideMode === 'rescue' ? '#ff4d4f' : 'var(--dark)'} />
          </svg>
        )}

        {isPlanActive && !isActive && rideMode === 'plan' && (
          <>
            <div className="route-label direct" style={{ left: `${(pointA.x + pointB.x)/2}%`, top: `${(pointA.y + pointB.y)/2}%` }}>5 min 🚲</div>
            <div className="route-label detour" style={{ left: `${(pointA.x + pointC.x)/2}%`, top: `${(pointA.y + pointC.y)/2}%` }}>7 min 🚲</div>
            <div className="route-label walk" style={{ left: `${(pointC.x + pointB.x)/2}%`, top: `${(pointC.y + pointB.y)/2}%` }}>2 min 🚶</div>
          </>
        )}

        {isPlanActive && !isActive && (rideMode === 'explore' || rideMode === 'rescue') && (
          <>
            <div className="route-label walk" style={{ left: `${(48 + pointA.x)/2}%`, top: `${(55 + pointA.y)/2}%` }}>{rideMode === 'rescue' ? '3 min' : '4 min'} 🚶</div>
            <div className="route-label detour dark-bg" style={{ left: `${(pointA.x + pointC.x)/2}%`, top: `${(pointA.y + pointC.y)/2}%`, background: rideMode === 'rescue' ? '#ff4d4f' : 'var(--dark)' }}>{rideMode === 'rescue' ? '5 min' : '15 min'} 🚲</div>
          </>
        )}

        <div className="user-pin" style={{ left: '48%', top: '55%' }}></div>

        {rideMode !== 'rescue' && STATIONS.map(s => {
          const isPointA = pointA && s.id === pointA.id;
          const isPointC = pointC && s.id === pointC.id;
          const highlight = isPlanActive && (isPointC || (rideMode === 'explore' && isPointA));

          if (isActive && !isPointC) return null;

          return (
            <div key={s.id} className={`map-marker ${highlight ? 'highlight' : ''}`} style={{ left: `${s.x}%`, top: `${s.y}%` }}>
              <span className="count">{s.bikes > 9 ? '10+' : s.bikes}</span>
              <Icons.Bike />
              {s.eBikes > 0 && <span className="e-badge"><Icons.Lightning /></span>}
              {isPlanActive && isPointC && <div className="bonus-tag">+{rideMode === 'explore' ? '15' : '10'} Mins!</div>}
            </div>
          );
        })}

        {rideMode === 'rescue' && (
          <>
            {(!isActive || journeyState === 'idle') && (
              <div className="map-marker highlight stray-marker" style={{ left: `${STRAY_BIKE.x}%`, top: `${STRAY_BIKE.y}%`, borderColor: '#ff4d4f' }}>
                <span className="count">1</span>
                <Icons.Bike />
                {journeyState === 'idle' && <div className="bonus-tag" style={{background: '#ff4d4f'}}>Rescue Me!</div>}
              </div>
            )}
            {isPlanActive && (
              <div className="map-marker highlight" style={{ left: `${pointC.x}%`, top: `${pointC.y}%` }}>
                 <span className="count">{pointC.bikes}</span>
                 <Icons.Bike />
                 {isPlanActive && <div className="bonus-tag">+10 Mins!</div>}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
