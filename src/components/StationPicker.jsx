import { useMemo, useState } from "react";
import { STATIONS } from "../data/mockData.js";
import Icons from "./Icons.jsx";

export default function StationPicker({ title, onClose, onSelect, excludeStation, isDestination }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return STATIONS.filter(s => s.name.toLowerCase().includes(query.toLowerCase()));
  }, [query]);

  return (
    <div className="picker-modal slide-up-fast z-modal">
      <div className="picker-header">
        <button className="icon-btn" onClick={onClose}><Icons.Close /></button>
        <input
          autoFocus
          type="text"
          placeholder={title}
          className="search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="picker-list">
        {!query && !isDestination && (
           <div className="picker-row closest-row" onClick={() => onSelect(STATIONS[0])}>
             <div className="pr-info">
               <h4 className="text-teal flex-center gap-2"><Icons.MapPin /> Closest to me</h4>
               <p>{STATIONS[0].name} ({STATIONS[0].walk})</p>
             </div>
           </div>
        )}
        <p className="section-title mt-4">Nearby Bays</p>
        {filtered.map(s => {
          const isDisabled = excludeStation && excludeStation.id === s.id;

          return (
            <div
              key={s.id}
              className={`picker-row ${isDisabled ? 'disabled-row' : ''}`}
              onClick={() => !isDisabled && onSelect(s)}
            >
              <div className="pr-info">
                <h4>{s.name}</h4>
                <p><span><Icons.Lightning /> {s.eBikes} e-bikes</span> • <span><Icons.Bike /> {s.bikes} bikes</span></p>
                {isDisabled && <span className="text-red text-xs mt-1 block font-bold">Selected as Start</span>}
              </div>
              <div className="pr-dist">↱ {s.walk}</div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <p className="text-center text-muted mt-6">No bays found matching your search.</p>
        )}
      </div>
    </div>
  );
}
