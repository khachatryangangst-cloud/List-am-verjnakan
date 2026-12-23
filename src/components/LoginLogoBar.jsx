import React from 'react';

export default function LoginLogoBar({ onNavigate }) {
  return (
    <div className="max-w-[1280px] w-full mx-auto px-4 pt-3 pb-2">
      <button
        onClick={() => onNavigate('home')}
        className="flex items-center gap-2 focus:outline-none"
      >
        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#2998ff] to-[#005bea] flex items-center justify-center shadow-sm">
          <div className="w-5 h-5 border-[2.5px] border-white rounded-full relative">
            <span className="absolute -top-1.5 -right-1.5 w-3 h-3 border-[2.5px] border-white rounded-full bg-transparent" />
          </div>
        </div>
        <span className="text-4xl font-bold tracking-tight text-black">
          list
        </span>
      </button>
    </div>
  );
}
