import React from 'react';
import { Heart, Truck, ChevronRight, ShieldCheck } from 'lucide-react';
import { CATEGORIES, DELIVERY_ITEMS, SECTIONS } from '../data/mockData';

export default function HomePage({
  onNavigate,
  onOpenListing,
  searchQuery,
  selectedCategory,
  setSelectedCategory,
  favorites,
  onToggleFavorite,
}) {
  const q = searchQuery.trim().toLowerCase();

  const sections = SECTIONS.filter(
    (s) => !selectedCategory || s.category === selectedCategory
  )
    .map((s) => ({
      ...s,
      items: s.items.filter(
        (item) =>
          !q ||
          item.title.toLowerCase().includes(q) ||
          item.price.toLowerCase().includes(q) ||
          item.meta.toLowerCase().includes(q)
      ),
    }))
    .filter((s) => s.items.length > 0);

  return (
    <main className="max-w-[1280px] mx-auto px-4 pt-4">
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3">
        <button
          onClick={() => setSelectedCategory(null)}
          className={`shrink-0 px-4 py-2 rounded-xl text-sm font-semibold border transition ${
            selectedCategory === null
              ? 'bg-[#0073e6] text-white border-[#0073e6]'
              : 'bg-white text-gray-800 border-gray-200'
          }`}
        >
          Բոլորը
        </button>

        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() =>
              setSelectedCategory(selectedCategory === cat.id ? null : cat.id)
            }
            className={`shrink-0 flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium border transition ${
              selectedCategory === cat.id
                ? 'bg-blue-50 text-[#0073e6] border-[#0073e6]'
                : 'bg-white text-gray-800 border-gray-200 hover:bg-gray-50'
            }`}
          >
            <span>{cat.icon}</span>
            <span>{cat.name}</span>
          </button>
        ))}
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 mt-2">
        <div className="lg:col-span-8 grid grid-cols-3 sm:grid-cols-6 gap-2.5">
          {[
            { title: 'Առաքում', bg: 'from-purple-500 to-indigo-600', icon: '📦', action: () => onNavigate('delivery-guide') },
            { title: 'Հանգիստ', bg: 'from-sky-500 to-blue-700', icon: '🏔️', action: () => setSelectedCategory('real-estate') },
            { title: 'Սմարթֆոններ', bg: 'from-emerald-500 to-teal-700', icon: '📱', action: () => setSelectedCategory('electronics') },
            { title: 'Ավտո', bg: 'from-amber-500 to-orange-600', icon: '🚗', action: () => setSelectedCategory('transport') },
            { title: 'Տուն', bg: 'from-slate-600 to-slate-800', icon: '🛋️', action: () => setSelectedCategory('home') },
            { title: 'Նորաձևություն', bg: 'from-pink-500 to-rose-600', icon: '👕', action: () => setSelectedCategory('clothing') },
          ].map((card, idx) => (
            <div
              key={idx}
              onClick={card.action}
              className={`cursor-pointer h-32 rounded-xl bg-gradient-to-br ${card.bg} p-3 flex flex-col justify-between text-white hover:scale-[1.02] transition`}
            >
              <span className="text-2xl">{card.icon}</span>
              <span className="text-xs font-semibold">{card.title}</span>
            </div>
          ))}
        </div>

        <div className="lg:col-span-4 rounded-2xl bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#1d4ed8] p-5 text-white flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold">Հատուկ առաջարկներ List.am-ում</h3>
            <p className="text-xs text-blue-100 mt-1">
              Անվտանգ առաքում, անշարժ գույք և ավտոմեքենաներ մեկ վայրում
            </p>
          </div>
          <button
            onClick={() => onNavigate('delivery-guide')}
            className="mt-4 w-fit px-4 py-2 rounded-lg bg-white text-gray-900 text-xs font-bold hover:bg-blue-50 transition"
          >
            Իմանալ ավելին
          </button>
        </div>
      </section>

      <section className="mt-6 rounded-2xl bg-gradient-to-r from-[#1f1635] via-[#2b1e4a] to-[#3b2667] p-5 text-white">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#6c3ce9] flex items-center justify-center">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold">List.am Առաքում</h2>
              <p className="text-xs text-purple-200">
                Պատվիրեք առցանց, ստուգեք ապրանքը ստանալիս, նոր վճարեք
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigate('delivery-guide')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-semibold transition"
          >
            <ShieldCheck className="w-4 h-4 text-purple-300" />
            <span>Ինչպե՞ս է աշխատում</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {DELIVERY_ITEMS.map((item) => {
            const isFav = favorites.includes(item.id);
            return (
              <div
                key={item.id}
                onClick={() => onOpenListing(item)}
                className="cursor-pointer bg-white rounded-xl overflow-hidden text-gray-900 flex flex-col justify-between"
              >
                <div className="relative aspect-[4/3] bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(item.id);
                    }}
                    className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center text-gray-600 hover:text-red-500"
                  >
                    <Heart
                      className={`w-4 h-4 ${isFav ? 'fill-red-500 text-red-500' : ''}`}
                    />
                  </button>
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-[#6c3ce9] text-white text-[10px] font-semibold">
                    Առաքում
                  </span>
                </div>
                <div className="p-3">
                  <div className="text-base font-extrabold">{item.price}</div>
                  <div className="text-xs text-gray-700 line-clamp-2 mt-0.5">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-gray-400 mt-1">{item.location}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {sections.map((section) => (
        <section key={section.id} className="mt-8">
          <h2 className="text-xl font-bold text-gray-900 mb-3.5">{section.title}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {section.items.map((item) => {
              const isFav = favorites.includes(item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => onOpenListing(item)}
                  className="cursor-pointer bg-white rounded-xl border border-gray-200/80 overflow-hidden hover:shadow-md transition"
                >
                  <div className="relative aspect-[4/3] bg-gray-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(item.id);
                      }}
                      className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center text-gray-600 hover:text-red-500"
                    >
                      <Heart
                        className={`w-4 h-4 ${isFav ? 'fill-red-500 text-red-500' : ''}`}
                      />
                    </button>
                    {item.badge && (
                      <span
                        className={`absolute bottom-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold text-white ${item.badgeClass}`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <div className="p-3">
                    <div className="text-base font-extrabold text-gray-900">
                      {item.price}
                    </div>
                    <div className="text-[13px] text-gray-800 line-clamp-2 mt-0.5">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-gray-500 mt-1">{item.meta}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}
