// src/App.jsx
import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import Layout from './components/Layout';

function App() {
  const [pages, setPages] = useState([]);
  const [currentKind, setCurrentKind] = useState('character');
  const [currentId, setCurrentId] = useState(null);
  const [search, setSearch] = useState('');
  const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

  // later:
  useEffect(() => {
    axios.get(`${API_BASE}/api/pages`).then(res => setPages(res.data));
  }, []);


  // When kind changes, reset selected page to first match
  useEffect(() => {
    const filtered = pages.filter(p => p.kind === currentKind);
    if (filtered.length && !filtered.some(p => p.id === currentId)) {
      setCurrentId(filtered[0].id);
    }
  }, [pages, currentKind, currentId]);

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <Layout
              pages={pages}
              setPages={setPages}
              currentKind={currentKind}
              setCurrentKind={setCurrentKind}
              currentId={currentId}
              setCurrentId={setCurrentId}
              search={search}
              setSearch={setSearch}
            />
          }
        >
          <Route index element={<Navigate replace to="/kind/character" />} />
          <Route path="/kind/:kind" element={<Layout />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
