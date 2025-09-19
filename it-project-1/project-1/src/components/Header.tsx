import React from "react";

interface HeaderProps {
  sortAscending: boolean;
  setSortAscending: (val: boolean) => void;
  filterMaxPrice: number | null;
  setFilterMaxPrice: (val: number | null) => void;
  showFavoritesOnly: boolean;
  setShowFavoritesOnly: (val: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({
  sortAscending,
  setSortAscending,
  filterMaxPrice,
  setFilterMaxPrice,
  showFavoritesOnly,
  setShowFavoritesOnly,
}) => {
  const [menuOpen, setMenuOpen] = React.useState(false);

  return (
    <header className="header">
      <h1 className="header-title">Boligpris Heatmap</h1>

      {/* Hamburger */}
      <button
        onClick={() => setMenuOpen((o) => !o)}
        className="hamburger-button"
        aria-label="Toggle meny"
      >
        ☰
      </button>

      {/* Meny */}
      {menuOpen && (
        <nav className="mobile-menu">
          <div className="menu-item">
            <label className="menu-label">Sortering</label>
            <select
              value={sortAscending ? "asc" : "desc"}
              onChange={(e) => setSortAscending(e.target.value === "asc")}
              className="menu-select"
            >
              <option value="asc">Lavest først</option>
              <option value="desc">Høyest først</option>
            </select>
          </div>

          <div className="menu-item">
            <label className="menu-label">Maks pris per kvm</label>
            <input
              type="number"
              value={filterMaxPrice ?? ""}
              placeholder="Uten filter"
              className="menu-input"
              onChange={(e) => {
                const val = e.target.value;
                if (val === "") {
                  setFilterMaxPrice(null);
                  return;
                }
                const num = Number(val);
                if (!isNaN(num)) setFilterMaxPrice(num);
              }}
            />
          </div>

          <div className="menu-item menu-checkbox">
            <label>
              <input
                type="checkbox"
                checked={showFavoritesOnly}
                onChange={(e) => setShowFavoritesOnly(e.target.checked)}
              />
              <span>Vis favoritter</span>
            </label>
          </div>
          
        </nav>
      )}
    </header>
  );
};

export default Header;
