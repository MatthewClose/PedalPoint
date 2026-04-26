import { useState } from "react";
import Icons from "../components/Icons.jsx";

export default function ConnectScreen({ enterApp }) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleConnect = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  return (
    <div className="auth-screen">
      <div className="auth-content centered">
        {!success ? (
          <>
            <div className="connect-icons">
              <div className="icon p">P</div>
              <div className="arrow">→</div>
              <div className="icon b">B</div>
            </div>
            <h1 className="title">Connect to Beryl</h1>
            <p className="subtitle">PedalPoint works alongside your Beryl app to track your detours and rewards.</p>
            <button className="btn-primary w-full" onClick={handleConnect} disabled={loading}>
              {loading ? "Connecting..." : "Connect Account"}
            </button>
          </>
        ) : (
          <>
            <div className="success-icon"><Icons.Check /></div>
            <h1 className="title">Connected!</h1>
            <p className="subtitle">Your accounts are linked. Let's find your first detour.</p>
            <button className="btn-dark w-full" onClick={enterApp}>Start Earning</button>
          </>
        )}
      </div>
    </div>
  );
}
