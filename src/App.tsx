/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { IndexDetail } from './pages/IndexDetail';
import { Leaderboard } from './pages/Leaderboard';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="index/:id" element={<IndexDetail />} />
          <Route path="leaderboard/:timeframe" element={<Leaderboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

