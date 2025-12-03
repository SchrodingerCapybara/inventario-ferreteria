import { useState } from 'react';

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch(query);
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Buscar productos</h2>
      <div className="search-bar">
        <input
          className="search-input"
          placeholder="Buscar por nombre, SKU o categoria"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button type="submit" className="btn">
          Buscar
        </button>
        <button
          type="button"
          className="btn secondary"
          onClick={() => {
            setQuery('');
            onSearch('');
          }}
        >
          Limpiar
        </button>
      </div>
    </form>
  );
}
