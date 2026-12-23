import React, { useState } from 'react';
import { ArrowLeft, Heart, Phone, MapPin, ShieldCheck, Truck, Share2 } from 'lucide-react';

export default function ListingDetailPage({
  listing,
  onNavigate,
  isFavorite,
  onToggleFavorite,
}) {
  const [showPhone, setShowPhone] = useState(false);

  if (!listing) {
    return (
      <main className="max-w-[1040px] mx-auto px-4 pt-8">
        <div className="bg-white rounded-2xl border p-8 text-center">
          <p className="text-gray-600">Հայտարարությունը ընտրված չէ։</p>
          <button
            onClick={() => onNavigate('home')}
            className="mt-4 px-4 py-2 rounded-lg bg-[#0073e6] text-white text-sm font-semibold"
          >
            Վերադառնալ գլխավոր էջ
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-[1160px] mx-auto px-4 pt-5">
      <button
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-[#0073e6] mb-4"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Վերադառնալ հայտարարություններին</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="aspect-[16/11] bg-gray-100">
            <img
              src={listing.image}
              alt={listing.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-2xl font-black text-gray-900">{listing.price}</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onToggleFavorite(listing.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-200 text-xs font-semibold hover:bg-gray-50"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'
                    }`}
                  />
                  <span>{isFavorite ? 'Պահպանված է' : 'Պահպանել'}</span>
                </button>
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-200 text-xs font-semibold hover:bg-gray-50"
                >
                  <Share2 className="w-4 h-4 text-gray-600" />
                  <span>Կիսվել</span>
                </button>
              </div>
            </div>

            <h1 className="text-xl font-bold text-gray-900 mt-3">{listing.title}</h1>
            <p className="text-sm text-gray-500 mt-1">{listing.meta}</p>

            <div className="mt-5 pt-5 border-t border-gray-100 text-sm text-gray-700 leading-relaxed">
              Հայտարարությունը ներկայացված է List.am հարթակում։ Կարող եք կապ հաստատել
              վաճառողի հետ կամ օգտվել List.am Առաքում ծառայությունից՝ ստուգման հնարավորությամբ։
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            <div className="text-xs text-gray-500">Վաճառող</div>
            <div className="text-lg font-bold text-gray-900 mt-0.5">
              {listing.seller || 'Հաստատված օգտատեր'}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-2">
              <MapPin className="w-4 h-4 text-[#0073e6]" />
              <span>{listing.location || listing.region || 'Երևան, Հայաստան'}</span>
            </div>

            <button
              onClick={() => setShowPhone((v) => !v)}
              className="mt-5 w-full h-12 rounded-xl bg-[#0073e6] hover:bg-[#005bb5] text-white font-semibold text-sm flex items-center justify-center gap-2 transition"
            >
              <Phone className="w-4 h-4" />
              <span>
                {showPhone ? listing.phone || '+374 91 00 00 00' : 'Ցուցադրել հեռախոսահամարը'}
              </span>
            </button>

            <button
              onClick={() => onNavigate('delivery-guide')}
              className="mt-3 w-full h-12 rounded-xl bg-purple-50 hover:bg-purple-100 text-[#6c3ce9] font-semibold text-sm flex items-center justify-center gap-2 transition"
            >
              <Truck className="w-4 h-4" />
              <span>Գնել List.am Առաքումով</span>
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 p-5 flex items-start gap-3">
            <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            <div className="text-xs text-gray-600 leading-relaxed">
              <span className="font-bold text-gray-900 block mb-0.5">
                Անվտանգ գործարքի խորհուրդ
              </span>
              Միշտ ստուգեք ապրանքը ստանալիս և մի փոխանցեք կանխավճար անծանոթ հաշիվներին։
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
