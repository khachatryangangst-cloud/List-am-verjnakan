import React from 'react';
import { Heart, Trash2 } from 'lucide-react';
import { DELIVERY_ITEMS, SECTIONS } from '../data/mockData';

export default function FavoritesPage({
  favorites,
  onToggleFavorite,
  onOpenListing,
  onNavigate,
}) {
  const allItems = [
    ...DELIVERY_ITEMS,
    ...SECTIONS.flatMap((s) => s.items),
  ];
  const savedItems = allItems.filter((item) => favorites.includes(item.id));

  return (
    <main className="max-w-[1280px] mx-auto px-4 pt-6">
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-gray-100">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">Նախընտրածներ</h1>
            <p className="text-sm text-gray-500 mt-1">
              Պահպանված հայտարարություններ՝ {savedItems.length}
            </p>
          </div>
          <button
            onClick={() => onNavigate('home')}
            className="px-4 py-2 rounded-xl bg-[#f4f5f7] hover:bg-gray-200 text-xs font-semibold text-gray-800"
          >
            Դիտել բոլորը
          </button>
        </div>

        {savedItems.length === 0 ? (
          <div className="py-14 text-center">
            <Heart className="w-10 h-10 text-gray-300 mx-auto mb-2" />
            <p className="text-gray-600 font-medium">
              Դեռ պահպանված հայտարարություններ չկան։
            </p>
            <button
              onClick={() => onNavigate('home')}
              className="mt-4 px-5 py-2.5 rounded-xl bg-[#0073e6] text-white text-sm font-semibold"
            >
              Անցնել հայտարարություններին
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-5">
            {savedItems.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-gray-200 overflow-hidden bg-white flex flex-col justify-between"
              >
                <div
                  onClick={() => onOpenListing(item)}
                  className="cursor-pointer aspect-[4/3] bg-gray-100"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3.5">
                  <div className="text-base font-extrabold text-gray-900">{item.price}</div>
                  <div
                    onClick={() => onOpenListing(item)}
                    className="cursor-pointer text-sm text-gray-800 line-clamp-2 mt-0.5 hover:text-[#0073e6]"
                  >
                    {item.title}
                  </div>
                  <button
                    onClick={() => onToggleFavorite(item.id)}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-red-500 hover:text-red-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Հեռացնել</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
