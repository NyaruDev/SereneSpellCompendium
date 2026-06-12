export function addToFavorites(spell) {
  return {
    type: 'ADD_TO_FAVORITES',
    payload: spell,
  };
}

export function removeFromFavorites(index) {
  return {
    type: 'REMOVE_FROM_FAVORITES',
    payload: index,
  };
}