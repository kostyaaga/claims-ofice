import { Routes, Route, useNavigate, Outlet, Navigate } from 'react-router';
import { useState } from 'react';
import RequestsPage from './pages/requests/RequestsPage.tsx';
import RequestDetailsPage from './pages/requests/RequestDetailsPage.tsx';
import type { LoginResponse } from './types/auth.ts';
import Header from './components/Header/Header.tsx';
import LoginPage from './pages/auth/LoginPage.tsx';
import RegisterPage from './pages/auth/RegisterPage.tsx';
import NotFoundPage from './pages/not-found/NotFoundPage.tsx';

function App() {
  const [session, setSession] = useState<LoginResponse | null>(null);
  const navigate = useNavigate();

  function handleLogout() {
    setSession(null);
    navigate('/login', { replace: true });
  }

  return (
    <>
      <Header userName={session?.user.name} onLogout={handleLogout} />
      <Routes>
        <Route element={session ? <Outlet /> : <Navigate to="/login" replace />}>
          <Route path="/requests" element={<RequestsPage />} />
          <Route path="/requests/:id" element={<RequestDetailsPage />} />
        </Route>
        <Route element={session ? <Navigate to="/requests" replace /> : <Outlet />}>
          <Route path="/login" element={<LoginPage onLogin={setSession} />} />
          <Route path="/register" element={<RegisterPage />}></Route>
        </Route>
        <Route path="/" element={<Navigate to={session ? '/requests' : '/login'} replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;
