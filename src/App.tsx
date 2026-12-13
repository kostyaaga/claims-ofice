import { Routes, Route, Outlet, Navigate } from 'react-router';
import { useAuth } from './auth/useAuth.ts';

import RequestsPage from './pages/requests/list/RequestsPage.tsx';
import RequestDetailsPage from './pages/requests/details/RequestDetailsPage.tsx';
import Header from './components/Header/Header.tsx';
import LoginPage from './pages/auth/LoginPage.tsx';
import RegisterPage from './pages/auth/RegisterPage.tsx';
import NotFoundPage from './pages/not-found/NotFoundPage.tsx';
import Loader from './components/Loader/Loader.tsx';
import Typography from './components/Typography/Typography.tsx';

function App() {
  const { user, login, logout, isRestoringSession, restoreError } = useAuth();

  return (
    <>
      <Header userName={user?.name} onLogout={logout} />
      {isRestoringSession ? (
        <main className="container">
          <main className="container">
            <Loader label="Проверяем сессию" />
          </main>
        </main>
      ) : restoreError ? (
        <main className="container">
          <Typography as="p" variant="body" role="alert">
            {restoreError}
          </Typography>
        </main>
      ) : (
        <Routes>
          <Route element={user ? <Outlet /> : <Navigate to="/login" replace />}>
            <Route path="/requests" element={user ? <RequestsPage /> : null} />
            <Route path="/requests/:id" element={user ? <RequestDetailsPage /> : null} />
          </Route>
          <Route element={user ? <Navigate to="/requests" replace /> : <Outlet />}>
            <Route path="/login" element={<LoginPage onLogin={login} />} />
            <Route path="/register" element={<RegisterPage onLogin={login} />}></Route>
          </Route>
          <Route path="/" element={<Navigate to={user ? '/requests' : '/login'} replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      )}
    </>
  );
}

export default App;
