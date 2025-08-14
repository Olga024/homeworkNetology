// src/App.tsx
import * as React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthPage } from './components/AuthPage';
import { LoginForm } from './components/LoginForm';

export default function App() {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false); // начальное состояние - неавторизованный пользователь

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    navigate('/profile');
  };

  return (
    <>
      {!isAuthenticated ? (
        <div className="container">
          <h1>Авторизация</h1>
          <LoginForm onLogin={handleLoginSuccess} />
        </div>
      ) : (
        <AuthPage user={{ name: 'Diana' }} />
      )}
    </>
  );
}
