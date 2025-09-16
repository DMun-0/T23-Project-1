import React, { useState } from 'react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Styrer synligheten av menyen på mobil
  const toggleMenu = () => {
    setIsMenuOpen((prevState) => !prevState);
  };

  return (
    <header className="bg-gray-800 text-white p-4 flex justify-between items-center">
      {/* Overskrift */}
      <h1 className="text-xl font-bold">Boligpris Heatmap</h1>


      {/* Hamburger meny (kun synlig på mob, må sjekke) */}
      <button
        onClick={toggleMenu}
        className="lg:hidden text-white focus:outline-none"
        aria-label="Toggle Menu"
      >
        <span className="material-icons">menu</span> {/* Hente annen className lib hvis ønsket?*/}
      </button>

      {/* Selve menyen på mobil (kun synlig hvis `isMenuOpen` er true) */}
      <nav
        className={`absolute top-16 left-0 w-full bg-gray-800 text-white p-4 transition-transform ${
          isMenuOpen ? 'transform translate-y-0' : 'transform -translate-y-full'
        } lg:static lg:flex lg:flex-row lg:items-center lg:space-x-6 lg:translate-y-0`}
      >
        <ul className="lg:flex lg:space-x-6">
          <li>
            <a href="#home" className="block py-2 px-4 hover:bg-gray-600 rounded">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="block py-2 px-4 hover:bg-gray-600 rounded">
              About
            </a>
          </li>
          <li>
            <a href="#contact" className="block py-2 px-4 hover:bg-gray-600 rounded">
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
