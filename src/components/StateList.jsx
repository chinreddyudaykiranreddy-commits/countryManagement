import { useState } from "react";
import CityList from "./CityList";

export default function StateList({
  countryId,
  states,
  onAddState,
  onEditState,
  onDeleteState,
  onAddCity,
  onDeleteCity,
}) {
  const [expandedIds, setExpandedIds] = useState(
    () => new Set(states.map((s) => s.id))
  );

  const toggleExpand = (id) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const totalCities = (s) => s.cities.length;

  return (
    <div className="state-list">
      <div className="add-state-bar">
        <span className="section-title">States</span>
        <button
          className="btn btn-secondary"
          onClick={() => onAddState(countryId)}
        >
          ＋ Add State
        </button>
      </div>

      {states.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">🏛️</div>
          <p>No states yet. Add one to get started!</p>
        </div>
      )}

      {states.map((state) => (
        <div key={state.id} className="state-card">
          <div className="state-header">
            <div className="state-info">
              <div className="state-flag">🏛️</div>
              <div>
                <div className="state-name">{state.name}</div>
                <div className="state-meta">
                  {totalCities(state)} cit{totalCities(state) !== 1 ? "ies" : "y"}
                </div>
              </div>
            </div>

            <div className="state-actions">
              <button
                className="expand-btn"
                onClick={() => toggleExpand(state.id)}
                title={expandedIds.has(state.id) ? "Collapse" : "Expand"}
              >
                <span
                  className={`expand-arrow ${
                    expandedIds.has(state.id) ? "open" : ""
                  }`}
                >
                  ▶
                </span>
              </button>
              <button
                className="btn btn-sm btn-edit"
                onClick={() => onEditState(countryId, state.id)}
              >
                ✎ Edit
              </button>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => onDeleteState(countryId, state.id)}
              >
                🗑 Delete
              </button>
            </div>
          </div>

          {expandedIds.has(state.id) && (
            <div className="state-body">
              <CityList
                countryId={countryId}
                stateId={state.id}
                cities={state.cities}
                onAddCity={onAddCity}
                onDeleteCity={onDeleteCity}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}