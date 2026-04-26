import { ACTIVITIES } from "../data/mockData.js";

export default function ActivityTab() {
  return (
    <div className="page-layout bg-white hide-scrollbar">
      <h2 className="page-title mb-4">Activity History</h2>
      <div className="activity-list">
        {ACTIVITIES.map(a => (
          <div key={a.id} className="activity-row">
            <div className="act-info">
              <small>{a.date}</small>
              <h4>{a.start}</h4>
              <span className="arrow">↓ Detour to</span>
              <h4 className="text-teal">{a.end}</h4>
            </div>
            <div className="act-meta">
              <span className="reward-tag">{a.reward}</span>
              <small>✓ {a.status}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
