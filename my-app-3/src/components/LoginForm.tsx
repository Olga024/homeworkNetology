import * as React from 'react';
import { FormEvent } from 'react';

interface IProps {
  onLogin: () => void;
}

const LoginForm: React.FC<IProps> = ({ onLogin }) => {
  const [username, setUsername] = React.useState('');
  const [password, setPassword] = React.useState('');

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (!username || !password) {
      alert('Заполните поля!');
      return;
    }

    // Эмуляция успешной авторизации
    await new Promise((resolve) => setTimeout(resolve, 1000));
    onLogin(); // Если проверка успешная — вызвать колбэк
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="username">Логин:</label><br/>
      <input type="text" id="username" value={username} onChange={(e) => setUsername(e.target.value)} /><br/><br/>
      
      <label htmlFor="password">Пароль:</label><br/>
      <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} /><br/><br/>
      
      <button type="submit">Войти</button>
    </form>
  );
};

export { LoginForm };