const BASE_URL = 'https://www.dnd5eapi.co/api';

export async function fetchSpellsList() {
  const res = await fetch(`${BASE_URL}/spells`);
  const data = await res.json();
  return data.results;
}

export async function fetchSpellDetails(index) {
  const res = await fetch(`${BASE_URL}/spells/${index}`);
  return await res.json();
}
