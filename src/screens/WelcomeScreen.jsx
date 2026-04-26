import Icons from "../components/Icons.jsx";

export default function WelcomeScreen({ setScreen }) {
  return (
    <div className="auth-screen">
      <div className="auth-content centered">
        <div className="logo-box"><Icons.Bike /><span>P</span></div>
        <h1 className="title">PedalPoint</h1>
        <p className="subtitle">Earn ride minutes by helping rebalance Belfast Bikes.</p>
        <div className="button-group">
          <button className="btn-primary" onClick={() => setScreen("register")}>Create account</button>
          <button className="btn-secondary" onClick={() => setScreen("login")}>Log in</button>
        </div>
      </div>
    </div>
  );
}
