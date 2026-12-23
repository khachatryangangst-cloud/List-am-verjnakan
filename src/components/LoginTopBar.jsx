import React from 'react';

export default function LoginTopBar({ onNavigate }) {
  return (
    <div className="bg-[#0e1015] text-white text-xs">
      <div className="max-w-[1280px] mx-auto px-4 h-10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 overflow-x-auto no-scrollbar">
          <button
            onClick={() => onNavigate('shops')}
            className="px-3 py-1 rounded-full border border-white/25 bg-white/10 hover:bg-white/15 whitespace-nowrap transition"
          >
            Ստեղծել Ձեր խանութը
          </button>
          <button
            onClick={() => onNavigate('my')}
            className="text-gray-200 hover:text-white whitespace-nowrap transition"
          >
            Նույնականացում
          </button>
          <button
            onClick={() => onNavigate('delivery-guide')}
            className="text-gray-200 hover:text-white whitespace-nowrap transition"
          >
            List Առաքում
          </button>
          <button
            onClick={() => onNavigate('post-ad')}
            className="flex items-center gap-1.5 text-gray-200 hover:text-white whitespace-nowrap transition"
          >
            <span>List Գովազդ</span>
            <span className="px-1.5 py-0.5 rounded-full bg-[#e61e5a] text-[10px] font-bold leading-none">
              ՆՈՐ
            </span>
          </button>
        </div>

        <div className="hidden sm:flex items-center gap-4 shrink-0">
          <button
            onClick={() => onNavigate('categories')}
            className="text-gray-200 hover:text-white transition"
          >
            Տեղեկանք
          </button>
          <button
            onClick={() => onNavigate('home')}
            className="text-gray-200 hover:text-white transition"
          >
            Հետադարձ կապ
          </button>
          <div className="w-5 h-3.5 rounded-[2px] overflow-hidden flex flex-col shrink-0">
            <div className="flex-1 bg-[#D90012]" />
            <div className="flex-1 bg-[#0033A0]" />
            <div className="flex-1 bg-[#F2A800]" />
          </div>
        </div>
      </div>
    </div>
  );
}
