import React, { useState } from 'react';
import { User, Package, Heart, Plus, LogOut } from 'lucide-react';

export default function MyAccountPage({ onNavigate, favoritesCount }) {
  const [tab, setTab] = useState('ads');

  const myAds = [
    { id: 'my-1', title: 'MacBook Pro 14 M3', price: '480,000 ֏', status: 'Ակտիվ' },
    { id: 'my-2', title: '2 սենյականոց բնակարան Արաբկիրում', price: '$98,000', status: 'Ակտիվ' },
  ];

  return (
    <main className="max-w-[1160px] mx-auto px-4 pt-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <aside className="lg:col-span-4 bg-white rounded-2xl border border-gray-200 p-6 h-fit">
          <div className="flex items-center gap-3.5 pb-5 border-b border-gray-100">
            <div className="w-12 h-12 rounded-full bg-blue-50 text-[#0073e6] flex items-center justify-center">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-gray-900">Իմ էջը</h1>
              <p className="text-xs text-gray-500">ID: 482910 • Երևան</p>
            </div>
          </div>

          <div className="mt-4 space-y-1.5">
            <button
              onClick={() => setTab('ads')}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                tab === 'ads' ? 'bg-blue-50 text-[#0073e6]' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Package className="w-4 h-4" />
              <span>Իմ հայտարարությունները</span>
            </button>

            <button
              onClick={() => onNavigate('favorites')}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <span className="flex items-center gap-2.5">
                <Heart className="w-4 h-4" />
                <span>Նախընտրածներ</span>
              </span>
              <span className="text-xs font-bold text-[#0073e6]">{favoritesCount}</span>
            </button>

            <button
              onClick={() => onNavigate('post-ad')}
              className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <Plus className="w-4 h-4" />
              <span>Տեղադրել հայտարարություն</span>
            </button>

            <button
              onClick={() => onNavigate('login')}
              className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 mt-2"
            >
              <LogOut className="w-4 h-4" />
              <span>Դուրս գալ / Մուտք</span>
            </button>
          </div>
        </aside>

        <section className="lg:col-span-8 bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="text-xl font-extrabold text-gray-900 mb-4">
            Ակտիվ հայտարարություններ
          </h2>

          <div className="space-y-3">
            {myAds.map((ad) => (
              <div
                key={ad.id}
                className="flex items-center justify-between p-4 rounded-xl border border-gray-200"
              >
                <div>
                  <div className="font-bold text-gray-900 text-sm">{ad.title}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{ad.price}</div>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
                  {ad.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
