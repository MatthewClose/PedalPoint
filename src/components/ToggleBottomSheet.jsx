import { useState } from "react";

export default function ToggleBottomSheet({ children }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`bottom-sheet slide-up ${collapsed ? 'collapsed' : ''}`}>
      <div className="sheet-toggle-header" onClick={() => setCollapsed(!collapsed)}>
        <div className="drag-handle"></div>
        <button className="toggle-btn" onClick={(e) => { e.stopPropagation(); setCollapsed(!collapsed); }}>
          {collapsed ? '↑' : '↓'}
        </button>
      </div>
      <div style={{ opacity: collapsed ? 0 : 1, pointerEvents: collapsed ? 'none' : 'auto', transition: 'opacity 0.2s' }}>
        {children}
      </div>
    </div>
  );
}
