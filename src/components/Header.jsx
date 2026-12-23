import React from 'react';
import { Search, Menu, Heart, User, Plus, Truck, Store, FolderKanban } from 'lucide-react';

export default function Header({
  currentPage,
  onNavigate,
  searchQuery,
  setSearchQuery,
  favoritesCount,
  onResetFilter,
}) {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200">
      <div className="max-w-[1280px] mx-auto px-4 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-1.5 text-left"
          >
            <span className="w-8 h-8 rounded-lg bg-[#0073e6] text-white font-black text-xl flex items-center justify-center">
              L
            </span>
            <span className="text-2xl font-extrabold tracking-tight text-gray-900">
              List<span className="text-[#0073e6]">.am</span>
            </span>
          </button>

          <button
            onClick={() => {
              onResetFilter();
              onNavigate('categories');
            }}
            className={`hidden md:flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition ${
              currentPage === 'categories'
                ? 'bg-blue-50 text-[#0073e6] border border-[#0073e6]/30'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
            }`}
          >
            <Menu className="w-4 h-4 text-[#0073e6]" />
            <span>Բաժիններ</span>
          </button>
        </div>

        <div className="flex-1 max-w-xl relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (currentPage !== 'home') onNavigate('home');
            }}
            placeholder="Որոնում List.am-ում..."
            className="w-full h-10 pl-4 pr-10 rounded-lg bg-[#f2f3f5] focus:bg-white border border-transparent focus:border-[#0073e6] text-sm outline-none transition"
          />
          <Search className="w-4 h-4 text-gray-500 absolute right-3 top-3" />
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            onClick={() => onNavigate('delivery-guide')}
            className={`hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition ${
              currentPage === 'delivery-guide'
                ? 'bg-purple-100 text-[#6c3ce9]'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Truck className="w-4 h-4 text-[#6c3ce9]" />
            <span>Առաքում</span>
          </button>

          <button
            onClick={() => onNavigate('shops')}
            className={`hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition ${
              currentPage === 'shops'
                ? 'bg-blue-50 text-[#0073e6]'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Store className="w-4 h-4 text-[#0073e6]" />
            <span>Խանութներ</span>
          </button>

          <button
            onClick={() => onNavigate('favorites')}
            className={`relative p-2 rounded-lg transition ${
              currentPage === 'favorites'
                ? 'bg-red-50 text-red-500'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
            title="Նախընտրածներ"
          >
            <Heart className="w-5 h-5" />
            {favoritesCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-red-500 text-white text-[11px] font-bold flex items-center justify-center">
                {favoritesCount}
              </span>
            )}
          </button>

          <button
            onClick={() => onNavigate('my')}
            className={`hidden sm:flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-medium transition ${
              currentPage === 'my'
                ? 'bg-blue-50 text-[#0073e6]'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <FolderKanban className="w-4 h-4 text-gray-500" />
            <span>Իմ էջը</span>
          </button>

          <button
            onClick={() => onNavigate('login')}
            className="hidden md:flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-medium text-gray-700 hover:bg-gray-100 transition"
          >
            <User className="w-4 h-4 text-gray-500" />
            <span>Մուտք</span>
          </button>

          <button
            onClick={() => onNavigate('post-ad')}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0073e6] hover:bg-[#005bb5] text-white text-xs sm:text-sm font-semibold transition"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Տեղադրել հայտարարություն</span>
            <span className="sm:hidden">Տեղադրել</span>
          </button>
        </div>
      </div>
    </header>
  );
}
