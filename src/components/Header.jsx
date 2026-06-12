import React, { useContext } from 'react';

import { Link } from 'react-router-dom';

import Badge from 'react-bootstrap/Badge';

import { FavoritesContext } from '../store/Favorites/context';

export function Header() {
  const { favoritesState } = useContext(FavoritesContext);

  return (
    <header className="bg-theme-dark py-3 px-4 d-flex justify-content-between align-items-center border-bottom border-secondary">
      <Link to="/" className="theme-purple fs-5">
        D&D Spell Compendium
      </Link>

      <nav className="text-light d-flex align-items-center gap-2">
        <Link to="/" className="text-light">
          <span className="material-icons">home</span>
          Home
        </Link>

        <Link
          to="/spellbook"
          className="text-light d-flex align-items-center gap-2"
        >
          <span className="material-icons">book</span>
          Spellbook
          <Badge bg="dark">{favoritesState.favorites.length}</Badge>
        </Link>
      </nav>
    </header>
  );
}
