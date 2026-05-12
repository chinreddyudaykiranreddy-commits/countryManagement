import { useState } from "react";
import StateList from "./StateList";

export default function CountryList({
  countries,
  onAddCountry,
  onEditCountry,
  onDeleteCountry,
  onAddState,
  onEditState,
  onDeleteState,
  onAddCity,
  onDeleteCity,
}) {
  const [expandedIds, setExpandedIds] = useState(
    () => new Set(countries.map((c) => c.id))
  );

  const toggleExpand = (id) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const totalStates = (c) => c.states.length;
  const totalCities = (c) =>
    c.states.reduce((sum, s) => sum + s.cities.length, 0);

  return (
    <div>
      <div className="add-country-bar">
        <span className="page-title">Countries</span>
        <button className="btn btn-primary" onClick={onAddCountry}>
          ＋ Add Country
        </button>
      </div>

      {countries.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">🌐</div>
          <p>No countries yet. Add one to get started!</p>
        </div>
      )}

      {countries.map((country) => (
        <div key={country.id} className="country-card">
          <div className="country-header">
            <div className="country-info">
              <div className="country-flag">🌍</div>
              <div>
                <div className="country-name">{country.name}</div>
                <div className="country-meta">
                  {totalStates(country)} state{totalStates(country) !== 1 ? "s" : ""} ·{" "}
                  {totalCities(country)} cit{totalCities(country) !== 1 ? "ies" : "y"}
                </div>
              </div>
            </div>

            <div className="country-actions">
              <button
                className="expand-btn"
                onClick={() => toggleExpand(country.id)}
                title={expandedIds.has(country.id) ? "Collapse" : "Expand"}
              >
                <span
                  className={`expand-arrow ${
                    expandedIds.has(country.id) ? "open" : ""
                  }`}
                >
                  ▶
                </span>
              </button>
              <button
                className="btn btn-sm btn-edit"
                onClick={() => onEditCountry(country.id)}
              >
                ✎ Edit
              </button>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => onDeleteCountry(country.id)}
              >
                🗑 Delete
              </button>
            </div>
          </div>

          {expandedIds.has(country.id) && (
            <div className="country-body">
              <StateList
                countryId={country.id}
                states={country.states}
                onAddState={onAddState}
                onEditState={onEditState}
                onDeleteState={onDeleteState}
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