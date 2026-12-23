import React from 'react';
import { Store, BadgeCheck, MapPin } from 'lucide-react';
import { SHOPS } from '../data/mockData';

export default function ShopsPage({ onNavigate }) {
  return (
    <main className="max-w-[1280px] mx-auto px-4 pt-6">
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-gray-100">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">
              Խանութներ և ավտոսրահներ
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Պաշտոնական գործընկերներ և հաստատված բիզնես էջեր List.am-ում
            </p>
          </div>
          <button
            onClick={() => onNavigate('post-ad')}
            className="px-4 py-2.5 rounded-xl bg-[#0073e6] hover:bg-[#005bb5] text-white text-xs font-semibold"
          >
            Ստեղծել խանութ
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {SHOPS.map((shop) => (
            <div
              key={shop.id}
              className="rounded-2xl border border-gray-200 p-5 flex flex-col justify-between hover:shadow-sm transition"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0073e6] flex items-center justify-center">
                    <Store className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700 text-[11px] font-semibold">
                    {shop.badge}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 mt-4">
                  <h2 className="font-bold text-gray-900 text-base">{shop.name}</h2>
                  {shop.verified && (
                    <BadgeCheck className="w-4 h-4 text-[#0073e6] shrink-0" />
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-0.5">{shop.category}</p>

                <div className="flex items-center gap-1.5 text-xs text-gray-600 mt-3">
                  <MapPin className="w-3.5 h-3.5 text-gray-400" />
                  <span>{shop.location}</span>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                <span className="font-bold text-gray-900">★ {shop.rating}</span>
                <span className="text-gray-500">{shop.adsCount} հայտարարություն</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
