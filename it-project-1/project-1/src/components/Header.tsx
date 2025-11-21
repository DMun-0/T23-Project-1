import React, { useState } from 'react';

interface HeaderProps {
  sortAscending: boolean | null;
  setSortAscending: (val: boolean | null) => void;
  filterMaxPrice: number | null;
  setFilterMaxPrice: (val: number | null) => void;
  showFavoritesOnly: boolean;
  setShowFavoritesOnly: (val: boolean) => void;
  onResetFilters: () => void;
  minPrice?: number | null;
}

const Header: React.FC<HeaderProps> = ({
  sortAscending,
  setSortAscending,
  filterMaxPrice,
  setFilterMaxPrice,
  showFavoritesOnly,
  setShowFavoritesOnly,
  onResetFilters,
  minPrice = null,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const renderControls = () => (
    <>
      <div className="menu-item">
        <label className="menu-label" htmlFor="sort">
          Sortering
        </label>
        <select
  id="sort"
  value={sortAscending === null ? 'none' : sortAscending ? 'asc' : 'desc'}
  onChange={(e) => {
    if (e.target.value === 'none') setSortAscending(null);
    else setSortAscending(e.target.value === 'asc');
  }}
  className="menu-select"
>
  <option value="none">Ingen sortering</option>
  <option value="asc">Lavest pris først</option>
  <option value="desc">Høyest pris først</option>
</select>

      </div>

      <div className="menu-item">
        <label className="menu-label" htmlFor="max-price">
          Maks pris per kvm
        </label>
        <input
          id="max-price"
          type="number"
          min={0}
          inputMode="numeric"
          value={filterMaxPrice ?? ''}
          placeholder="Eks. 52000"
          className="menu-input"
          onChange={(e) => {
            const val = e.target.value;
            if (val === '') {
              setFilterMaxPrice(null);
              return;
            }
            const num = Number(val);
            if (!Number.isNaN(num)) setFilterMaxPrice(num);
          }}
        />
        {filterMaxPrice !== null && minPrice !== null && filterMaxPrice < minPrice && (
          <p className="input-hint input-hint--warning" role="status" aria-live="polite">
            Må være høyere enn {minPrice.toLocaleString('nb-NO')} kr
          </p>
        )}
      </div>

      <div className="menu-item menu-checkbox">
  <label htmlFor="favorites-toggle" className="menu-label" style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
    <input
      id="favorites-toggle"
      type="checkbox"
      checked={showFavoritesOnly}
      onChange={(e) => setShowFavoritesOnly(e.target.checked)}
      onKeyDown={(e) => {
    if (e.key === 'Enter') {
      // Toggle checkbox state på Enter
      setShowFavoritesOnly(!showFavoritesOnly);
      e.preventDefault(); // forhindre standard oppførsel som kan være submit eller annet
    }
  }}
      style={{ cursor: 'pointer' }}
    />
    Vis bare favoritter
  </label>
</div>

      <button type="button" className="reset-button" onClick={onResetFilters}>
        Nullstill filter
      </button>
    </>
  );

  return (
    <header className="header" role="banner">
      <div className="header__title">
        <h1>Boligpris Heatmap</h1>
        <p className="header__subtitle">Live data fra SSB med filtrering og favoritter</p>
      </div>

      <div className="header__controls header__controls--desktop" aria-label="Filter og sortering">
        {renderControls()}
      </div>

      <div className="header__controls header__controls--mobile">
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="hamburger-button"
          aria-label={menuOpen ? 'Lukk filtermeny' : 'Åpne filtermeny'}
          aria-expanded={menuOpen}
          aria-controls="header-controls"
        >
          <span className="hamburger-icon" aria-hidden="true" />
        </button>

        <nav
          id="header-controls"
          className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}
          aria-label="Filter og sortering"
        >
          {menuOpen && renderControls()}
        </nav>
      </div>
    </header>
  );
};

export default Header;
