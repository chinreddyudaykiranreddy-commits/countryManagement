import { useState } from "react";
import CountryList from "./components/CountryList";
import "./App.css";

let nextId = 10;
const generateId = () => ++nextId;

const initialData = [
  {
    id: 1,
    name: "India",
    states: [
      { id: 2, name: "Karnataka", cities: ["Bangalore", "Mysore"] },
      { id: 3, name: "Maharashtra", cities: ["Mumbai", "Pune"] },
    ],
  },
  {
    id: 4,
    name: "United States",
    states: [
      { id: 5, name: "California", cities: ["Los Angeles", "San Francisco"] },
      { id: 6, name: "Texas", cities: ["Austin", "Houston"] },
    ],
  },
];

export default function App() {
  const [countries, setCountries] = useState(initialData);

  // ── Country handlers ──────────────────────────────────────────
  const handleAddCountry = () => {
    const name = prompt("Enter country name:");
    if (!name || !name.trim()) return;
    setCountries((prev) => [
      ...prev,
      { id: generateId(), name: name.trim(), states: [] },
    ]);
  };

  const handleEditCountry = (id) => {
    const country = countries.find((c) => c.id === id);
    const name = prompt("Edit country name:", country.name);
    if (!name || !name.trim()) return;
    if (!window.confirm(`Rename "${country.name}" to "${name.trim()}"?`)) return;
    setCountries((prev) =>
      prev.map((c) => (c.id === id ? { ...c, name: name.trim() } : c))
    );
  };

  const handleDeleteCountry = (id) => {
    const country = countries.find((c) => c.id === id);
    if (
      !window.confirm(
        `Delete "${country.name}" and all its states & cities?`
      )
    )
      return;
    setCountries((prev) => prev.filter((c) => c.id !== id));
  };

  // ── State handlers ────────────────────────────────────────────
  const handleAddState = (countryId) => {
    const name = prompt("Enter state name:");
    if (!name || !name.trim()) return;
    setCountries((prev) =>
      prev.map((c) =>
        c.id === countryId
          ? {
              ...c,
              states: [
                ...c.states,
                { id: generateId(), name: name.trim(), cities: [] },
              ],
            }
          : c
      )
    );
  };

  const handleEditState = (countryId, stateId) => {
    const country = countries.find((c) => c.id === countryId);
    const state = country.states.find((s) => s.id === stateId);
    const name = prompt("Edit state name:", state.name);
    if (!name || !name.trim()) return;
    if (!window.confirm(`Rename "${state.name}" to "${name.trim()}"?`)) return;
    setCountries((prev) =>
      prev.map((c) =>
        c.id === countryId
          ? {
              ...c,
              states: c.states.map((s) =>
                s.id === stateId ? { ...s, name: name.trim() } : s
              ),
            }
          : c
      )
    );
  };

  const handleDeleteState = (countryId, stateId) => {
    const country = countries.find((c) => c.id === countryId);
    const state = country.states.find((s) => s.id === stateId);
    if (!window.confirm(`Delete "${state.name}" and all its cities?`)) return;
    setCountries((prev) =>
      prev.map((c) =>
        c.id === countryId
          ? { ...c, states: c.states.filter((s) => s.id !== stateId) }
          : c
      )
    );
  };

  // ── City handlers ─────────────────────────────────────────────
  const handleAddCity = (countryId, stateId) => {
    const name = prompt("Enter city name:");
    if (!name || !name.trim()) return;
    setCountries((prev) =>
      prev.map((c) =>
        c.id === countryId
          ? {
              ...c,
              states: c.states.map((s) =>
                s.id === stateId
                  ? { ...s, cities: [...s.cities, name.trim()] }
                  : s
              ),
            }
          : c
      )
    );
  };

  const handleDeleteCity = (countryId, stateId, cityName) => {
    if (!window.confirm(`Delete city "${cityName}"?`)) return;
    setCountries((prev) =>
      prev.map((c) =>
        c.id === countryId
          ? {
              ...c,
              states: c.states.map((s) =>
                s.id === stateId
                  ? { ...s, cities: s.cities.filter((city) => city !== cityName) }
                  : s
              ),
            }
          : c
      )
    );
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="header-icon">🌍</div>
          <div>
            <h1>GeoManager</h1>
            <p>Country · State · City Hierarchy</p>
          </div>
        </div>
        <div className="header-stats">
          <span>{countries.length} Countries</span>
          <span>{countries.reduce((a, c) => a + c.states.length, 0)} States</span>
          <span>
            {countries.reduce(
              (a, c) => a + c.states.reduce((b, s) => b + s.cities.length, 0),
              0
            )}{" "}
            Cities
          </span>
        </div>
      </header>

      <main className="app-main">
        <CountryList
          countries={countries}
          onAddCountry={handleAddCountry}
          onEditCountry={handleEditCountry}
          onDeleteCountry={handleDeleteCountry}
          onAddState={handleAddState}
          onEditState={handleEditState}
          onDeleteState={handleDeleteState}
          onAddCity={handleAddCity}
          onDeleteCity={handleDeleteCity}
        />
      </main>
    </div>
  );
}