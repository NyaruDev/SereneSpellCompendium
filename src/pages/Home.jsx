import React, { useEffect, useState } from 'react';
import SpellCard from '../components/SpellCard';
import SearchBar from '../components/SearchBar';
import Pagination from '../components/Pagination';
import { fetchSpellsList, fetchSpellDetails } from '../api/spells';
import { setSpellCache, getSpellFromCache } from '../cache';

const PAGE_SIZE = 28;

export function Home() {
  const [spells, setSpells] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    async function load() {
      const list = await fetchSpellsList();

      const start = (page - 1) * PAGE_SIZE;
      const end = start + PAGE_SIZE;

      const pageItems = list.slice(start, end);

      const detailed = await Promise.all(
        pageItems.map(async (s) => {
          const cached = getSpellFromCache(s.index);
          if (cached) return cached;

          const data = await fetchSpellDetails(s.index);
          setSpellCache(s.index, data);
          return data;
        })
      );

      setSpells(detailed);
    }

    load();
  }, [page]);

  const filtered = spells.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container-fluid bg-theme-dark min-vh-100 py-4">
      <div className="container">
        <h1 className="theme-purple mb-3">Serene Spell Compendium</h1>
        <p className="text-light">
          {' '}
          This is a spell compendium for the Serene Sky TTRPG. We make use of
          the D&D 5e Spells as placeholders for the site's testing.{' '}
        </p>
        <p className="text-light">
          {' '}
          Here you'll be able to search and read the statistics for all the
          spells in the game. Try adding them to your own Spellbook!{' '}
        </p>
        <SearchBar value={search} onChange={setSearch} />

        <div className="row g-3">
          {filtered.map((spell) => (
            <div className="col-6 col-md-4 col-lg-3" key={spell.index}>
              <SpellCard spell={spell} />
            </div>
          ))}
        </div>

        <Pagination page={page} setPage={setPage} max={13} />
      </div>
    </div>
  );
}
