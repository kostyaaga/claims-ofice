import { Routes, Route, useNavigate, Outlet, Navigate } from 'react-router';
import { useEffect, useState } from 'react';

import type { AuthSession, LoginResponse } from './types/auth.ts';

import RequestsPage from './pages/requests/RequestsPage.tsx';
import RequestDetailsPage from './pages/requests/RequestDetailsPage.tsx';
import Header from './components/Header/Header.tsx';
import LoginPage from './pages/auth/LoginPage.tsx';
import RegisterPage from './pages/auth/RegisterPage.tsx';
import NotFoundPage from './pages/not-found/NotFoundPage.tsx';
import { getCurrentUser } from './api/authApi.ts';
import Loader from './components/Loader/Loader.tsx';
//TODO менять title в зависимости от страницы + фавикон
function App() {
  //TODO заменить на провайдер или стор
  const [session, setSession] = useState<AuthSession | null>(null);
  const navigate = useNavigate();
  const [isRestoringSession, setIsRestoringSession] = useState(true);
  const [restoreError, setRestoreError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function restoreSession() {
      try {
        //TODO хранение токена в куки
        const token = sessionStorage.getItem('accessToken');

        if (!token) return;

        const user = await getCurrentUser(token);

        if (cancelled) return;

        if (user === null) {
          sessionStorage.removeItem('accessToken');
          return;
        }

        setSession({ access_token: token, user });
      } catch {
        if (!cancelled) {
          setRestoreError('Не удалось проверить сессию. Попробуйте обновить страницу.');
        }
      } finally {
        if (!cancelled) {
          setIsRestoringSession(false);
        }
      }
    }

    void restoreSession();

    return () => {
      cancelled = true;
    };
  }, []);

  //TODO убрать отсюда логин и поместить его во внутрь страницы
  function handleLogin(result: LoginResponse) {
    sessionStorage.setItem('accessToken', result.access_token);
    setSession(result);
  }


  //TODO поместить его во внутрь страницы
  function handleLogout() {
    sessionStorage.removeItem('accessToken');
    setSession(null);
    navigate('/login', { replace: true });
  }

  return (
    <>
      <Header userName={session?.user.name} onLogout={handleLogout} />
      {isRestoringSession ? (
        <main className="container">
          <main className="container">
            <Loader label="Проверяем сессию" />
          </main>
        </main>
      ) : restoreError ? (
        <main className="container">
          <p role="alert">{restoreError}</p>
        </main>
      ) : (
        <Routes>
          <Route element={session ? <Outlet /> : <Navigate to="/login" replace />}>
            <Route
              path="/requests"
              element={session ? <RequestsPage token={session.access_token} /> : null}
            />
            <Route
              path="/requests/:id"
              element={session ? <RequestDetailsPage token={session.access_token} /> : null}
            />
          </Route>
          <Route element={session ? <Navigate to="/requests" replace /> : <Outlet />}>
            <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
            <Route path="/register" element={<RegisterPage onLogin={handleLogin} />}></Route>
          </Route>
          <Route path="/" element={<Navigate to={session ? '/requests' : '/login'} replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      )}
    </>
  );
}

export default App;
