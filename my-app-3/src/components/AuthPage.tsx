import * as React from 'react';

interface IUser {
  name: string;
}

interface IProps {
  user: IUser;
}

const AuthPage: React.FC<IProps> = ({ user }) => {
  return (
    <div className="container">
      <h1>Профиль пользователя</h1>
      <p>Привет, {user.name}</p>
    </div>
  );
};

export { AuthPage };