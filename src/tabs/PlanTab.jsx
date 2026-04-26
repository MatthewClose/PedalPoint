import { useEffect, useState } from "react";
import MapOverlay from "../components/MapOverlay.jsx";
import StationPicker from "../components/StationPicker.jsx";
import ToggleBottomSheet from "../components/ToggleBottomSheet.jsx";
import { STATIONS, STRAY_BIKE } from "../data/mockData.js";
import Icons from "../components/Icons.jsx";

export default function PlanTab({ setTab }) {
  const [rideMode, setRideMode] = useState("plan");
  const [journeyState, setJourneyState] = useState("idle");
  const [pointA, setPointA] = useState(null);
  const [pointB, setPointB] = useState(null);
  const [pointC, setPointC] = useState(null);
  const [bikeId, setBikeId] = useState("");
  const [toast, setToast] = useState("");
  const [timeLeft, setTimeLeft] = useState(3598);

  useEffect(() => {
    let interval = null;
    if (journeyState === "active" && rideMode === "rescue" && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(t => t - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [journeyState, rideMode, timeLeft]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const handleModeChange = (mode) => {
    setRideMode(mode);
    setJourneyState("idle");
    setPointA(null);
    setPointB(null);
    setPointC(null);
    setTimeLeft(3598);
  };

  const startPicking = () => setJourneyState("pickingA");

  const handleSelectStation = (station) => {
    if (journeyState === "pickingA") {
      setPointA(station);
      setJourneyState("pickingB");
    } else if (journeyState === "pickingB") {
      setPointB(station);
      const detour = STATIONS.find(s => s.id !== station.id && s.id !== pointA.id && s.bikes < 5) || STATIONS[4];
      setPointC(detour);
      setJourneyState("detour");
    }
  };

  const startExplore = () => {
    setPointA(STATIONS[1]);
    setPointC(STATIONS[4]);
    setJourneyState("activeRoute");
  };

  const startRescue = () => {
    setPointA(STRAY_BIKE);
    setPointC(STATIONS[6]);
    setJourneyState("activeRoute");
  };

  const declineDetour = () => {
    showToast("No problem, continue with original journey.");
    setJourneyState("idle");
    setPointA(null);
    setPointB(null);
  };

  const reset = () => {
    setJourneyState("idle");
    setPointA(null);
    setPointB(null);
    setPointC(null);
    setBikeId("");
    setTimeLeft(3598);
  };

  const handleBikeIdChange = (e) => {
    const val = e.target.value.replace(/\D/g, '');
    if (val.length <= 5) setBikeId(val);
  };

  return (
    <div className={`plan-tab relative ${rideMode === 'explore' ? 'dark-theme' : ''}`}>
      <MapOverlay
        pointA={pointA} pointB={pointB} pointC={pointC}
        journeyState={journeyState}
        rideMode={rideMode}
      />

      {toast && <div className="toast-message">{toast}</div>}

      {(journeyState === "idle" || journeyState === "detour" || journeyState === "activeRoute" || journeyState === "active") && (
        <div className="map-top-bar">
          <div className="top-bar-row">
            <button className="circle-btn" onClick={() => setTab("profile")}>
              <Icons.Menu />
              <div className="badge"></div>
            </button>
            {journeyState === "idle" ? (
              <div className="mode-toggle">
                <button className={rideMode === 'plan' ? 'active' : ''} onClick={() => handleModeChange('plan')}>Plan</button>
                <button className={rideMode === 'explore' ? 'active' : ''} onClick={() => handleModeChange('explore')}><Icons.Moon /> Explore</button>
                <button className={rideMode === 'rescue' ? 'active' : ''} onClick={() => handleModeChange('rescue')}><Icons.Alert /> Rescue</button>
              </div>
            ) : (
              <div className="search-pill shadow-none bg-white/90">
                 {pointA?.name}
              </div>
            )}
          </div>

          {journeyState === "idle" && rideMode === "plan" && (
             <button className="search-pill mt-2" onClick={startPicking} style={{width: '100%', padding: '16px 20px'}}>
               <Icons.Search /> Find your ride
             </button>
          )}
        </div>
      )}

      {journeyState === "idle" && rideMode === "explore" && (
        <ToggleBottomSheet>
          <div className="flex-center gap-2 mb-3"><Icons.Moon /><h2 className="sheet-title m-0">Late Night Rebalance</h2></div>
          <p className="sheet-desc">It's 10 PM! Take the scenic route and earn ride minutes by moving bikes from full stations to empty ones. <b>Free to ride.</b></p>
          <button className="btn-dark w-full mt-2" onClick={startExplore}>Find Scenic Route</button>
        </ToggleBottomSheet>
      )}

      {journeyState === "idle" && rideMode === "rescue" && (
        <ToggleBottomSheet>
          <div className="flex-center gap-2 mb-3 text-red"><Icons.Alert /><h2 className="sheet-title m-0 text-red">Stray Bike Nearby</h2></div>
          <p className="sheet-desc">An abandoned bike is 3 mins walk away. Rescue it and return it to a docking station to earn minutes. <b>Free to ride.</b></p>
          <button className="btn-primary w-full mt-2" onClick={startRescue} style={{background: '#ff4d4f'}}>Rescue Bike</button>
        </ToggleBottomSheet>
      )}

      {(journeyState === "pickingA" || journeyState === "pickingB") && (
        <StationPicker
          title={journeyState === "pickingA" ? "Where are you starting?" : "Where are you heading?"}
          onClose={reset}
          onSelect={handleSelectStation}
          excludeStation={journeyState === "pickingB" ? pointA : null}
          isDestination={journeyState === "pickingB"}
        />
      )}

      {journeyState === "detour" && rideMode === "plan" && (
        <ToggleBottomSheet>
          <h2 className="sheet-title">Accept PedalPoint detour?</h2>
          <p className="sheet-desc">Return your bike to <strong>{pointC.name}</strong> instead and walk 2 minutes to your destination.</p>
          <div className="reward-box">
            <div className="rb-row"><span>Reward</span><strong className="text-teal">+10 mins</strong></div>
            <div className="rb-row"><span>Extra Walk</span><strong>2 mins 🚶</strong></div>
            <div className="rb-row border-0"><span>Rebalanced</span><strong>1 bike 🚲</strong></div>
          </div>
          <div className="btn-row">
            <button className="btn-outline flex-1" onClick={declineDetour}>No thanks</button>
            <button className="btn-primary flex-2" onClick={() => setJourneyState("enteringId")}>Accept Detour</button>
          </div>
        </ToggleBottomSheet>
      )}

      {journeyState === "activeRoute" && rideMode === "explore" && (
        <ToggleBottomSheet>
          <h2 className="sheet-title">Scenic Route Found</h2>
          <p className="sheet-desc">Walk to <b>{pointA.name}</b> and ride the bike to <b>{pointC.name}</b>.</p>
          <div className="reward-box">
            <div className="rb-row"><span>Walk to Start</span><strong>4 mins 🚶</strong></div>
            <div className="rb-row"><span>Scenic Ride</span><strong>15 mins 🚲</strong></div>
            <div className="rb-row border-0"><span>Reward</span><strong className="text-teal">+15 mins</strong></div>
          </div>
          <div className="btn-row">
            <button className="btn-outline flex-1" onClick={reset}>Cancel</button>
            <button className="btn-dark flex-2" onClick={() => setJourneyState("enteringId")}>Accept Route</button>
          </div>
        </ToggleBottomSheet>
      )}

      {journeyState === "activeRoute" && rideMode === "rescue" && (
        <ToggleBottomSheet>
          <h2 className="sheet-title text-red">Claim Rescue Bike</h2>
          <p className="sheet-desc">Walk to the abandoned bike and ride it back to <b>{pointC.name}</b>. You will have 1 hour to complete this.</p>
          <div className="reward-box" style={{background: '#fff1f0', borderColor: '#ffa39e'}}>
            <div className="rb-row text-red"><span>Walk to Bike</span><strong>3 mins 🚶</strong></div>
            <div className="rb-row text-red"><span>Ride to Dock</span><strong>5 mins 🚲</strong></div>
            <div className="rb-row border-0 text-red"><span>Reward</span><strong>+10 mins</strong></div>
          </div>
          <div className="btn-row">
            <button className="btn-outline flex-1" onClick={reset}>Cancel</button>
            <button className="btn-primary flex-2" style={{background: '#ff4d4f'}} onClick={() => setJourneyState("enteringId")}>Claim Bike</button>
          </div>
        </ToggleBottomSheet>
      )}

      {journeyState === "enteringId" && (
        <div className="bottom-sheet full-overlay z-modal">
          <div className="sheet-content">
            <div className="sheet-header">
              <h2 className="sheet-title m-0">Enter Bike ID</h2>
              <button className="icon-btn" onClick={() => setJourneyState(rideMode === 'plan' ? 'detour' : 'activeRoute')}><Icons.Close /></button>
            </div>
            <p className="sheet-desc mt-2">Enter the 5-digit number printed on the bike.</p>
            <input
              type="text"
              inputMode="numeric"
              className="bike-id-input"
              placeholder="e.g. 65261"
              value={bikeId}
              onChange={handleBikeIdChange}
            />
            <div className="journey-summary">
              <div><small>Start</small><b>{pointA.name}</b></div>
              <div><small>Drop-off</small><b className={rideMode === 'rescue' ? 'text-red' : 'text-teal'}>{pointC.name}</b></div>
            </div>
            <p className="reward-hint">Complete this to claim your ride minutes.</p>
            <button
              className="btn-primary w-full"
              style={rideMode === 'rescue' ? {background: '#ff4d4f'} : rideMode === 'explore' ? {background: 'var(--dark)'} : {}}
              disabled={bikeId.length !== 5}
              onClick={() => setJourneyState("active")}
            >Start Journey</button>
          </div>
        </div>
      )}

      {journeyState === "active" && (
        <ToggleBottomSheet>
          <div className="active-header">
            <span className="live-dot" style={rideMode === 'rescue' ? {background: '#ff4d4f'} : {}}></span> Journey in progress
          </div>
          <h2 className="sheet-title mt-2">Drop off at {pointC.name}</h2>

          {rideMode === 'rescue' && (
             <div className="mb-4 text-center">
               <h1 className="m-0 text-red" style={{fontSize: '32px'}}>{formatTime(timeLeft)}</h1>
               <small className="text-muted font-bold">TIME REMAINING</small>
             </div>
          )}

          <div className="reward-box small mb-4" style={rideMode === 'rescue' ? {background: '#fff1f0', borderColor: '#ffa39e'} : {}}>
             Reward pending: <strong className={rideMode === 'rescue' ? 'text-red ml-auto' : 'text-teal ml-auto'}>
               +{rideMode === 'explore' ? '15' : '10'} ride minutes
             </strong>
          </div>
          <p className="hint-text mb-4">Use your Beryl app to unlock and ride. Return here when finished.</p>
          <button className="btn-dark w-full" onClick={() => setJourneyState("complete")}>End Journey</button>
        </ToggleBottomSheet>
      )}

      {journeyState === "complete" && (
        <div className="success-overlay slide-up z-modal">
          <div className="success-circle"><Icons.Check /></div>
          <h1 className="title text-white">Nice one!</h1>
          <p className="subtitle text-white">
            {rideMode === 'rescue' ? 'You successfully rescued an abandoned bike!' : 'You helped rebalance Belfast Bikes.'}
          </p>

          <div className="stats-cards mb-6">
            <div className="stat-card">
              <h3>+{rideMode === 'explore' ? '15' : '10'}</h3>
              <p>Mins Earned</p>
            </div>
            <div className="stat-card">
              <h3>1</h3>
              <p>Bike Saved</p>
            </div>
          </div>

          <button className="btn-white w-full mb-3" onClick={() => { setJourneyState("idle"); setTab("stats"); }}>View My Stats</button>
          <button className="btn-outline-white w-full" onClick={reset}>Plan Another Journey</button>
        </div>
      )}
    </div>
  );
}
