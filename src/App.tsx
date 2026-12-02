import { Routes, Route } from 'react-router';
import LoginPage from './pages/LoginPage.tsx';
import RequestsPage from './pages/RequestsPage.tsx';
import RegisterPage from './pages/RegisterPage.tsx';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/requests" element={<RequestsPage />} />
    </Routes>
  );
}

export default App;
