import Icons from "./Icons.jsx";

export default function BottomNav({ tab, setTab }) {
  const navItems = [
    { id: "plan", label: "Modes", icon: <Icons.Search /> },
    { id: "stats", label: "Stats", icon: <span style={{fontSize:'20px'}}>🏆</span> },
    { id: "activity", label: "Activity", icon: <span style={{fontSize:'20px'}}>📋</span> },
    { id: "profile", label: "Profile", icon: <Icons.User /> },
  ];

  return (
    <div className="bottom-nav">
      {navItems.map(item => (
        <button
          key={item.id}
          className={`nav-btn ${tab === item.id ? 'active' : ''}`}
          onClick={() => setTab(item.id)}
        >
          <div className="nav-icon">{item.icon}</div>
          <span>{item.label}</span>
        </button>
      ))}
    </div>
  );
}
