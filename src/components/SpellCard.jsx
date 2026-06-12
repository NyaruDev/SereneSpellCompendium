import React, { useContext } from 'react';

import { Link } from 'react-router-dom';

import Card from 'react-bootstrap/Card';

import { FavoritesContext } from '../store/Favorites/context';

export default function SpellCard({ spell }) {
  const { favoritesState } = useContext(FavoritesContext);

  const isFavorite = favoritesState.favorites.find(
    (fav) => fav.index === spell.index
  );

  return (
    <Link to={`/spell/${spell.index}`} className="text-decoration-none">
      <Card className="h-100 shadow-sm bg-card-dark text-light border-secondary">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-start mb-3">
            <Card.Title className="m-0">{spell.name}</Card.Title>

            <span className="material-icons theme-purple">
              {isFavorite ? 'bookmark_added' : 'bookmark'}
            </span>
          </div>

          <Card.Text>
            <strong>Level:</strong>{' '}
            {spell.level === 0 ? 'Cantrip' : spell.level}
          </Card.Text>

          <Card.Text>
            <strong>School:</strong> {spell.school?.name}
          </Card.Text>
        </Card.Body>
      </Card>
    </Link>
  );
}
