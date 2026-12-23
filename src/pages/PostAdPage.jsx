import React, { useState } from 'react';
import { CheckCircle2, ImagePlus } from 'lucide-react';
import { CATEGORIES, REGIONS } from '../data/mockData';

export default function PostAdPage({ onNavigate }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].id);
  const [region, setRegion] = useState(REGIONS[0]);
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="max-w-[820px] mx-auto px-4 pt-6">
      <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8">
        <h1 className="text-2xl font-extrabold text-gray-900">
          Տեղադրել հայտարարություն
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Լրացրեք դաշտերը՝ ձեր հայտարարությունը List.am-ում հրապարակելու համար
        </p>

        {submitted ? (
          <div className="mt-8 p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
            <h2 className="text-lg font-bold text-gray-900">
              Հայտարարությունը պատրաստ է դիտման
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              «{title || 'Նոր հայտարարություն'}» • {price || 'Պայմանագրային'} • {region}
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <button
                onClick={() => {
                  setSubmitted(false);
                  setTitle('');
                  setPrice('');
                  setDescription('');
                }}
                className="px-4 py-2 rounded-xl border border-gray-300 text-sm font-semibold"
              >
                Ավելացնել ևս մեկը
              </button>
              <button
                onClick={() => onNavigate('home')}
                className="px-5 py-2 rounded-xl bg-[#0073e6] text-white text-sm font-semibold"
              >
                Գլխավոր էջ
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Բաժին
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-[#f4f5f7] border border-gray-200 text-sm outline-none"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Տարածաշրջան
                </label>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-[#f4f5f7] border border-gray-200 text-sm outline-none"
                >
                  {REGIONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Վերնագիր
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Օրինակ՝ iPhone 15 Pro 256GB, գերազանց վիճակ"
                className="w-full h-11 px-4 rounded-xl bg-[#f4f5f7] border border-gray-200 text-sm outline-none focus:border-[#0073e6]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Գին
              </label>
              <input
                type="text"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Օրինակ՝ 365,000 ֏ կամ $24,500"
                className="w-full h-11 px-4 rounded-xl bg-[#f4f5f7] border border-gray-200 text-sm outline-none focus:border-[#0073e6]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Նկարագրություն
              </label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Գրեք մանրամասները, վիճակը և կապի պայմանները..."
                className="w-full p-4 rounded-xl bg-[#f4f5f7] border border-gray-200 text-sm outline-none focus:border-[#0073e6]"
              />
            </div>

            <div className="rounded-2xl border-2 border-dashed border-gray-200 p-6 text-center text-gray-500">
              <ImagePlus className="w-7 h-7 mx-auto mb-1.5 text-[#0073e6]" />
              <div className="text-xs font-semibold text-gray-700">
                Ավելացրեք լուսանկարներ (մինչև 10 նկար)
              </div>
            </div>

            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-[#0073e6] hover:bg-[#005bb5] text-white font-semibold text-sm transition"
            >
              Հրապարակել հայտարարությունը
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
