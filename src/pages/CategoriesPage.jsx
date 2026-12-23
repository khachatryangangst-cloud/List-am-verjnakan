import React, { useState } from 'react';
import { ChevronRight, MapPin } from 'lucide-react';
import { CATEGORIES, REGIONS } from '../data/mockData';

export default function CategoriesPage({ onNavigate, onSelectCategory }) {
  const [selectedRegion, setSelectedRegion] = useState('Երևան');

  return (
    <main className="max-w-[1280px] mx-auto px-4 pt-6">
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-gray-100">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">Բոլոր բաժինները</h1>
            <p className="text-sm text-gray-500 mt-1">
              Ընտրեք կատեգորիան կամ տարածաշրջանը հայտարարությունները դիտելու համար
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-600 bg-[#f4f5f7] px-3 py-2 rounded-xl">
            <MapPin className="w-4 h-4 text-[#0073e6]" />
            <span>Ընտրված՝ {selectedRegion}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-5">
          {REGIONS.map((region) => (
            <button
              key={region}
              onClick={() => setSelectedRegion(region)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                selectedRegion === region
                  ? 'bg-[#0073e6] text-white border-[#0073e6]'
                  : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
              }`}
            >
              {region}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                onSelectCategory(cat.id);
                onNavigate('home');
              }}
              className="flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-[#0073e6] hover:bg-blue-50/40 transition text-left"
            >
              <div className="flex items-center gap-3.5">
                <span className="text-2xl">{cat.icon}</span>
                <div>
                  <div className="font-bold text-gray-900 text-sm">{cat.name}</div>
                  <div className="text-xs text-gray-500 mt-0.5">
                    {cat.count} հայտարարություն • {selectedRegion}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
