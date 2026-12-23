import React, { useState } from 'react';
import LoginTopBar from '../components/LoginTopBar';
import LoginLogoBar from '../components/LoginLogoBar';
import LoginForm from '../components/LoginForm';
import LoginSocialAuth from '../components/LoginSocialAuth';
import LoginFooter from '../components/LoginFooter';

export default function LoginPage({ onNavigate }) {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onNavigate('my');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900">
      <LoginTopBar onNavigate={onNavigate} />
      <LoginLogoBar onNavigate={onNavigate} />

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <div className="w-full max-w-[440px]">
          <h1 className="text-center text-2xl font-bold text-gray-900 mb-6">
            List.am Մուտք
          </h1>

          <LoginForm
            login={login}
            setLogin={setLogin}
            password={password}
            setPassword={setPassword}
            onSubmit={handleSubmit}
          />

          <LoginSocialAuth onNavigate={onNavigate} />
        </div>
      </main>

      <LoginFooter />
    </div>
  );
}
