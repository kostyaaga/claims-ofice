import { Routes, Route } from 'react-router';
import { useState } from 'react';
import LoginPage from './pages/LoginPage.tsx';
import RequestsPage from './pages/RequestsPage.tsx';
import RegisterPage from './pages/RegisterPage.tsx';
import RequestDetailsPage from './pages/RequestDetailsPage.tsx';
import type { LoginResponse } from './types/auth.ts';

function App() {
  const [session, setSession] = useState<LoginResponse | null>(null);

  return (
    <Routes>
      <Route path="/login" element={<LoginPage onLogin={setSession} />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/requests" element={<RequestsPage />} />
      <Route path="/requests/:id" element={<RequestDetailsPage />} />
    </Routes>
  );
}

export default App;
