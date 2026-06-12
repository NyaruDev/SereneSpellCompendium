const spellCache = new Map();

export function getSpellFromCache(key) {
  return spellCache.get(key);
}

export function setSpellCache(key, value) {
  spellCache.set(key, value);
}

export function getAllCachedSpells() {
  return Array.from(spellCache.values());
}
