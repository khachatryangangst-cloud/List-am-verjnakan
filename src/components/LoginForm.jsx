import React from 'react';

export default function LoginForm({
  login,
  setLogin,
  password,
  setPassword,
  onSubmit,
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <input
          type="text"
          value={login}
          onChange={(e) => setLogin(e.target.value)}
          placeholder="Հեռախոս կամ էլ.փոստ"
          className="w-full h-12 px-4 rounded-xl bg-[#f0f1f3] text-gray-900 placeholder-gray-400 text-[15px] outline-none focus:ring-2 focus:ring-[#007bff] focus:bg-white transition"
        />
      </div>

      <div className="relative">
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Գաղտնաբառ"
          className="w-full h-12 pl-4 pr-28 rounded-xl bg-[#f0f1f3] text-gray-900 placeholder-gray-400 text-[15px] outline-none focus:ring-2 focus:ring-[#007bff] focus:bg-white transition"
        />
        <button
          type="button"
          className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-600 hover:text-gray-900 transition"
        >
          Մոռացել եք
        </button>
      </div>

      <button
        type="submit"
        className="w-full h-12 rounded-xl bg-[#007bff] hover:bg-[#0069d9] text-white font-semibold text-[15px] transition"
      >
        Մուտք
      </button>
    </form>
  );
}
