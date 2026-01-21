
import React from 'react';
import { BrowserRouter } from 'react-router-dom'; 
import { AppRoutes } from './routes';
import Header from './Components/Header';

export function AppProvider() {
  return (
    <BrowserRouter> 
      <Header />
      <main>
        <AppRoutes />
      </main>
    </BrowserRouter>
  );
}