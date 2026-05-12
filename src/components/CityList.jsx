export default function CityList({
  countryId,
  stateId,
  cities,
  onAddCity,
  onDeleteCity,
}) {
  return (
    <div className="city-list">
      <div className="add-city-bar">
        <span className="section-title">Cities</span>
        <button
          className="btn btn-tertiary"
          onClick={() => onAddCity(countryId, stateId)}
        >
          ＋ Add City
        </button>
      </div>

      {cities.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">🏙️</div>
          <p>No cities yet. Add one to get started!</p>
        </div>
      )}

      <div className="city-grid">
        {cities.map((city, index) => (
          <div key={index} className="city-item">
            <div className="city-info">
              <div className="city-icon">🏙️</div>
              <span className="city-name">{city}</span>
            </div>
            <button
              className="btn btn-sm btn-danger"
              onClick={() => onDeleteCity(countryId, stateId, city)}
            >
              🗑
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}