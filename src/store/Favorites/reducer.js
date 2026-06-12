export const initialState = {
  favorites: JSON.parse(localStorage.getItem('favorites')) || [],
};

export function favoritesReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_FAVORITES': {
      const alreadyExists = state.favorites.find(
        (spell) => spell.index === action.payload.index
      );

      if (alreadyExists) return state;

      const updatedFavorites = [...state.favorites, action.payload];

      localStorage.setItem('favorites', JSON.stringify(updatedFavorites));

      return {
        ...state,
        favorites: updatedFavorites,
      };
    }

    case 'REMOVE_FROM_FAVORITES': {
      const updatedFavorites = state.favorites.filter(
        (spell) => spell.index !== action.payload
      );

      localStorage.setItem('favorites', JSON.stringify(updatedFavorites));

      return {
        ...state,
        favorites: updatedFavorites,
      };
    }

    default:
      return state;
  }
}
