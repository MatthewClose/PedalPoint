export default function LoginScreen({ setScreen, enterApp }) {
  return (
    <div className="auth-screen">
      <div className="auth-content">
        <button className="back-btn" onClick={() => setScreen("welcome")}>←</button>
        <h1 className="title">Welcome back</h1>
        <div className="form">
          <label>Email</label>
          <input type="email" placeholder="mclose26@gmail.com" />
          <label>Password</label>
          <input type="password" placeholder="••••••••" />
          <button className="btn-primary mt-4" onClick={enterApp}>Log in</button>
        </div>
      </div>
    </div>
  );
}
