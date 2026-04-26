export default function RegisterScreen({ setScreen }) {
  return (
    <div className="auth-screen">
      <div className="auth-content">
        <button className="back-btn" onClick={() => setScreen("welcome")}>←</button>
        <h1 className="title">Create account</h1>
        <p className="subtitle">Join PedalPoint today.</p>
        <div className="form">
          <label>Full Name</label>
          <input type="text" placeholder="Matthew Close" />
          <label>Email</label>
          <input type="email" placeholder="matthew1@email.com" />
          <label>Password</label>
          <input type="password" placeholder="••••••••" />
          <label>Confirm Password</label>
          <input type="password" placeholder="••••••••" />
          <button className="btn-primary mt-4" onClick={() => setScreen("connect")}>Continue</button>
        </div>
      </div>
    </div>
  );
}
