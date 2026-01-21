import { BrowserRouter, Routes, Route } from 'react-router-dom';
import {Home, About, HotNews, Marketplace, Community} from './Pages/index';


export function AppRoutes() {
  return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/hotnews" element={<HotNews />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/community" element={<Community />} />
      </Routes>
  );
}