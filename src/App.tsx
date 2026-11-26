import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Catalogue from './pages/Catalogue';
import ServiceDetail from './pages/ServiceDetail';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Messages from './pages/Messages';
import { AppStateContext, useAppState } from './lib/store';
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const state = useAppState();

  return (
    <AppStateContext.Provider value={state}>
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-slate-950">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Catalogue />} />
              <Route path="/services/:id" element={<ServiceDetail />} />
              <Route path="/login" element={<Login />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/messages" element={<Messages />} />
              <Route path="/messagerie" element={<Navigate to="/messages" replace />} />
              <Route path="/connexion" element={<Navigate to="/login" replace />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <footer className="border-t border-slate-800/80 py-8">
            <div className="mx-auto max-w-6xl px-4 text-center text-sm text-slate-500 sm:px-6">
              © 2026 SkillSwap — La marketplace du troc entre freelances
            </div>
          </footer>
        </div>
      </BrowserRouter>
    </AppStateContext.Provider>
  );
}
