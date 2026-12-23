import React, { useState } from 'react';
import { Truck, ArrowLeft, CheckCircle2 } from 'lucide-react';

const STEPS = [
  {
    number: 1,
    title: 'Ընտրեք «Առաքում» նշանով ապրանքը',
    desc: 'Գտեք «Առաքում» պիտակով հայտարարությունը և սեղմեք «Գնել առաքումով» կոճակը։',
    price: '45,000 ֏',
    itemTitle: 'Սպորտային կոշիկներ Nike Air Max White',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
    cta: 'Գնել առաքումով',
  },
  {
    number: 2,
    title: 'Նշեք հասցեն և վճարեք ապահով',
    desc: 'Ձեր գումարը պաշտպանված է մինչև ապրանքի ստացումը և ստուգումը։',
    price: '45,000 ֏',
    itemTitle: 'Ապահով վճարում List.am-ի միջոցով',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=80',
    cta: 'Հաստատել պատվերը',
  },
  {
    number: 3,
    title: 'Ստացեք և ստուգեք առաքիչի ներկայությամբ',
    desc: 'Նախ ստուգեք ապրանքը տեղում, ապա ընդունեք կամ վերադարձրեք։',
    price: '0 ֏ վերադարձ',
    itemTitle: 'Ստուգում մինչև ընդունելը',
    image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=600&q=80',
    cta: 'Ընդունել ապրանքը',
  },
];

export default function DeliveryGuidePage({ onNavigate }) {
  const [active, setActive] = useState(0);

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-[1040px] mx-auto px-4 pt-5">
        <button
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-[#6c3ce9]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Վերադառնալ գլխավոր էջ</span>
        </button>
      </div>

      <section className="max-w-[960px] mx-auto px-4 pt-8 pb-14 text-center">
        <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
          Պատվիրված՝ List-ից։
          <span className="block text-[#6c3ce9] mt-1">Առաքված՝ մինչև Ձեր դուռը։</span>
        </h1>
        <p className="max-w-md mx-auto mt-3 text-sm text-gray-600">
          Ապահով գնումներ և առաքում Հայաստանի ողջ տարածքում։
        </p>
        <button
          onClick={() => onNavigate('home')}
          className="mt-5 px-6 py-3 rounded-xl bg-[#6c3ce9] hover:bg-[#582bc9] text-white text-sm font-semibold transition"
        >
          Դիտել ապրանքները
        </button>

        <div className="mt-10 relative h-[260px] flex items-center justify-center">
          <div className="w-44 bg-white rounded-2xl border shadow-lg p-2 -rotate-12 -translate-x-24">
            <img
              src="https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=400&q=80"
              alt=""
              className="w-full h-28 object-cover rounded-xl"
            />
            <div className="text-left mt-1.5 text-xs font-bold">19,000 ֏</div>
          </div>

          <div className="w-44 bg-white rounded-2xl border shadow-lg p-2 rotate-12 translate-x-24">
            <img
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80"
              alt=""
              className="w-full h-28 object-cover rounded-xl"
            />
            <div className="text-left mt-1.5 text-xs font-bold">28,000 ֏</div>
          </div>

          <div className="absolute z-10 w-48 bg-white rounded-2xl border shadow-2xl p-2.5 translate-y-4">
            <img
              src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=400&q=80"
              alt=""
              className="w-full h-32 object-cover rounded-xl"
            />
            <div className="text-left mt-2 text-sm font-extrabold">34,500 ֏</div>
            <div className="mt-1.5 flex items-center justify-between bg-purple-50 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-[#6c3ce9]">
              <span className="flex items-center gap-1">
                <Truck className="w-3.5 h-3.5" /> Առաքումով
              </span>
              <span>→</span>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1040px] mx-auto px-4">
        <div className="rounded-3xl bg-[#121117] text-white px-6 py-12 relative overflow-hidden text-center">
          <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#6c3ce9]/35 blur-3xl pointer-events-none" />
          <h2 className="text-2xl sm:text-4xl font-extrabold relative z-10">
            Նախ ստուգեք, հետո ընդունեք
          </h2>
          <p className="max-w-xl mx-auto text-sm text-gray-300 mt-3 relative z-10">
            Ապրանքը ստանալիս կարող եք ստուգել այն առաքիչի ներկայությամբ, և միայն դրանից հետո հաստատել գործարքը։
          </p>
        </div>
      </section>

      <section className="max-w-[1040px] mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-7 space-y-3">
          {STEPS.map((step, idx) => (
            <button
              key={step.number}
              onClick={() => setActive(idx)}
              className={`w-full text-left rounded-2xl p-5 border transition ${
                active === idx
                  ? 'bg-[#6c3ce9] text-white border-[#6c3ce9] shadow-lg'
                  : 'bg-gray-50 text-gray-900 border-gray-200 hover:bg-gray-100'
              }`}
            >
              <div className="font-bold text-base">
                {step.number}. {step.title}
              </div>
              {active === idx && (
                <p className="text-sm text-purple-100 mt-2">{step.desc}</p>
              )}
            </button>
          ))}
        </div>

        <div className="md:col-span-5 flex justify-center">
          <div className="w-full max-w-xs bg-white rounded-3xl border shadow-xl p-4">
            <img
              src={STEPS[active].image}
              alt={STEPS[active].itemTitle}
              className="w-full aspect-[4/3] object-cover rounded-2xl"
            />
            <div className="mt-3 text-lg font-extrabold">{STEPS[active].price}</div>
            <div className="text-sm text-gray-700 mt-0.5">{STEPS[active].itemTitle}</div>
            <div className="mt-3 rounded-xl bg-purple-100 px-3.5 py-2.5 text-xs font-bold text-[#6c3ce9] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>{STEPS[active].cta}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
