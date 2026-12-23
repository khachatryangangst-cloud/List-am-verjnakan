import React from 'react';

export default function Footer({ onNavigate }) {
  return (
    <footer className="bg-white border-t border-gray-200 mt-14 text-sm text-gray-600">
      <div className="max-w-[1280px] mx-auto px-4 py-7 flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-semibold text-gray-900">© 2005–2026 List.am</span>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button onClick={() => onNavigate('home')} className="hover:text-[#0073e6]">
            Գլխավոր էջ
          </button>
          <button onClick={() => onNavigate('categories')} className="hover:text-[#0073e6]">
            Բաժիններ
          </button>
          <button onClick={() => onNavigate('shops')} className="hover:text-[#0073e6]">
            Խանութներ
          </button>
          <button
            onClick={() => onNavigate('delivery-guide')}
            className="hover:text-[#6c3ce9] font-medium"
          >
            List.am Առաքում
          </button>
          <button onClick={() => onNavigate('favorites')} className="hover:text-[#0073e6]">
            Նախընտրածներ
          </button>
          <button onClick={() => onNavigate('my')} className="hover:text-[#0073e6]">
            Իմ էջը
          </button>
          <button onClick={() => onNavigate('post-ad')} className="hover:text-[#0073e6]">
            Տեղադրել
          </button>
          <button onClick={() => onNavigate('login')} className="hover:text-[#0073e6]">
            Մուտք
          </button>
        </div>
      </div>
    </footer>
  );
}
