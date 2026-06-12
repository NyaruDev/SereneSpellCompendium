import React, { StrictMode, useReducer } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
import App from './App';

import 'bootstrap/dist/css/bootstrap.min.css';

import { favoritesReducer, initialState } from './store/Favorites/reducer';

import { FavoritesContext } from './store/Favorites/context';

function Root() {
  const [favoritesState, favoritesDispatch] = useReducer(
    favoritesReducer,
    initialState
  );

  return (
    <FavoritesContext.Provider
      value={{
        favoritesState,
        favoritesDispatch,
      }}
    >
      <App />
    </FavoritesContext.Provider>
  );
}

const root = createRoot(document.getElementById('root'));

root.render(
  <StrictMode>
    <Root />
  </StrictMode>
);
