import React, { useContext } from 'react';

import Card from 'react-bootstrap/Card';

import { Link } from 'react-router-dom';

import { FavoritesContext } from '../store/Favorites/context';

export function Spellbook() {
  const { favoritesState } = useContext(FavoritesContext);

  // sortare după nivel și alfabetic
  const sortedFavorites = [...favoritesState.favorites].sort((a, b) => {
    if (a.level === b.level) {
      return a.name.localeCompare(b.name);
    }

    return a.level - b.level;
  });

  // grupare pe nivel
  const groupedByLevel = sortedFavorites.reduce((groups, spell) => {
    const level = spell.level === 0 ? 'Cantrips' : `Level ${spell.level}`;

    if (!groups[level]) {
      groups[level] = [];
    }

    groups[level].push(spell);

    return groups;
  }, {});

  return (
    <div className="container-fluid bg-theme-dark min-vh-100 py-4">
      <div className="container">
        <h1 className="theme-purple mb-5">Spellbook</h1>

        {sortedFavorites.length === 0 ? (
          <p className="text-light">No favorite spells added yet.</p>
        ) : (
          Object.entries(groupedByLevel).map(([level, spells]) => (
            <div key={level} className="mb-5">
              {/* separator nivel */}
              <div className="d-flex align-items-center mb-4">
                <h2 className="theme-purple me-3">{level}</h2>

                <hr className="flex-grow-1 border-secondary" />
              </div>

              <div className="row g-4">
                {spells.map((spell) => (
                  <div className="col-12 col-sm-6 col-lg-3" key={spell.index}>
                    <Link
                      to={`/spell/${spell.index}`}
                      className="text-decoration-none"
                    >
                      <Card className="h-100 shadow-sm bg-card-dark text-light border-secondary">
                        <Card.Body>
                          <Card.Title>{spell.name}</Card.Title>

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
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
