import React, { useEffect, useState, useContext } from 'react';
import Button from 'react-bootstrap/Button';

import { useParams } from 'react-router-dom';

import { FavoritesContext } from '../store/Favorites/context';

import {
  addToFavorites,
  removeFromFavorites,
} from '../store/Favorites/actions';

export function SpellPage() {
  const { index } = useParams();

  const [spell, setSpell] = useState(null);

  const { favoritesState, favoritesDispatch } = useContext(FavoritesContext);

  useEffect(() => {
    async function load() {
      const res = await fetch(`https://www.dnd5eapi.co/api/spells/${index}`);

      const data = await res.json();

      setSpell(data);
    }

    load();
  }, [index]);

  if (!spell) {
    return <div className="text-light p-4">Loading...</div>;
  }

  const isFavorite = favoritesState.favorites.find(
    (fav) => fav.index === spell.index
  );

  function handleFavoriteToggle() {
    if (isFavorite) {
      favoritesDispatch(removeFromFavorites(spell.index));
    } else {
      favoritesDispatch(addToFavorites(spell));
    }
  }

  return (
    <div className="container-fluid bg-theme-dark min-vh-100 py-4">
      <div className="container text-light">
        <h1 className="theme-purple">{spell.name}</h1>

        <Button className="btn-theme mb-4" onClick={handleFavoriteToggle}>
          {isFavorite ? 'Remove from Spellbook' : 'Add to Spellbook'}
        </Button>

        <p>
          <strong>Level:</strong> {spell.level === 0 ? 'Cantrip' : spell.level}
        </p>

        <p>
          <strong>School:</strong> {spell.school?.name}
        </p>

        <p>
          <strong>Casting Time:</strong> {spell.casting_time}
        </p>

        <p>
          <strong>Range:</strong> {spell.range}
        </p>

        <hr />

        {spell.desc?.map((d, i) => (
          <p key={i}>{d}</p>
        ))}
      </div>
    </div>
  );
}
