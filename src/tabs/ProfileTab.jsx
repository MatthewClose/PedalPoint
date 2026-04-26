export default function ProfileTab({ setScreen }) {
  const menu = ["💳 Billing & Payments", "🎁 Promotions", "📋 Activity History", "🚲 How to ride", "❤️ Favourite Bays", "❓ FAQs / Help", "⚙️ Settings"];

  return (
    <div className="page-layout bg-white hide-scrollbar">
      <p className="text-muted mt-4">mclose26@gmail.com</p>
      <h2 className="page-title mt-0">Hello, again!</h2>

      <div className="connect-status">
        <h3>Beryl Connected</h3>
        <p>Your minutes automatically sync to Beryl when claimed.</p>
        <button className="btn-outline-sm">View Wallet</button>
      </div>

      <div className="menu-list mt-6">
        {menu.map((item, i) => (
          <div key={i} className="menu-item">
            {item} {i === 6 && <span className="red-dot"></span>}
          </div>
        ))}
        <div className="menu-item text-red mt-4" onClick={() => setScreen("welcome")}>
          Log out
        </div>
      </div>
    </div>
  );
}
