import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import { Home } from './pages/Home';
import { SpellPage } from './pages/SpellPage';
import Page404 from './pages/Page404';
import { Header } from './components/Header';
import { Spellbook } from './pages/Spellbook';

const Layout = ({ children }) => (
  <>
    <Header />
    {children}
  </>
);

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <Layout>
        <Home />
      </Layout>
    ),
  },
  {
    path: '/spell/:index',
    element: (
      <Layout>
        <SpellPage />
      </Layout>
    ),
  },
  {
    path: '/spellbook',
    element: (
      <Layout>
        <Spellbook />
      </Layout>
    ),
  },
  {
    path: '*',
    element: (
      <Layout>
        <Page404 />
      </Layout>
    ),
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
