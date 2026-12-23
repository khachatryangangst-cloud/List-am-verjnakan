import React from 'react';
import { BadgeCheck } from 'lucide-react';

export default function LoginSocialAuth({ onNavigate }) {
  return (
    <>
      <div className="mt-12 flex flex-col items-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e8f8ed] text-[#117a37] text-xs font-semibold">
          <BadgeCheck className="w-4 h-4 fill-[#00a843] text-white" />
          <span>Հաստատված օգտատեր</span>
        </div>

        <p className="mt-3 text-[15px] font-medium text-gray-900">
          Առանձնացեք imID նշանով
        </p>

        <button
          type="button"
          onClick={() => onNavigate('my')}
          className="mt-4 w-full h-12 rounded-xl bg-[#062a2a] hover:bg-[#0a3c3c] text-white font-semibold text-[15px] flex items-center justify-center gap-1.5 transition"
        >
          <span>Մուտք</span>
          <span className="inline-flex items-center font-extrabold tracking-tight text-lg leading-none">
            <span className="text-white">im</span>
            <span className="text-[#4ade80] ml-0.5">ID</span>
          </span>
          <span>-ով</span>
        </button>
      </div>

      <div className="mt-6 text-center">
        <span className="text-sm text-gray-600">կամ</span>

        <div className="mt-4 flex items-center justify-center gap-5">
          <button
            type="button"
            aria-label="Google"
            className="w-10 h-10 rounded-full flex items-center justify-center hover:scale-105 transition"
          >
            <svg className="w-9 h-9" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
          </button>

          <button
            type="button"
            aria-label="Facebook"
            className="w-10 h-10 rounded-full bg-[#1877F2] text-white flex items-center justify-center font-black text-2xl hover:scale-105 transition"
          >
            f
          </button>

          <button
            type="button"
            aria-label="Mail.ru"
            className="w-10 h-10 rounded-full bg-[#005FF9] text-[#FF9E00] flex items-center justify-center font-bold text-2xl hover:scale-105 transition"
          >
            @
          </button>

          <button
            type="button"
            aria-label="VK"
            className="w-10 h-10 rounded-full bg-[#0077FF] text-white flex items-center justify-center font-extrabold text-sm hover:scale-105 transition"
          >
            VK
          </button>

          <button
            type="button"
            aria-label="Yandex"
            className="w-10 h-10 rounded-full bg-[#FC3F1D] text-white flex items-center justify-center font-bold text-xl hover:scale-105 transition"
          >
            Y
          </button>
        </div>
      </div>

      <div className="mt-10 text-center">
        <p className="text-[15px] text-gray-900 mb-3">Դեռ գրանցված չեք</p>
        <button
          type="button"
          onClick={() => onNavigate('my')}
          className="w-full h-12 rounded-xl bg-[#ebf4ff] hover:bg-[#dcebff] text-[#007bff] font-semibold text-[15px] transition"
        >
          Գրանցում
        </button>
      </div>
    </>
  );
}
