import React from "react";

import kfc from "../../public/images/backgroundkfc.png";

const offers = [
  {
    badge: "OFFER VALID ONLY ON 1ST ORDER",
    title: "FREE CLASSIC ZINGER",
    minOrder: 499,
    btnLabel: "Apply Offer",
  },
  {
    badge: "ON 2ND AND 3RD ORDER",
    title: "2 PC HOT & CRISPY CHICKEN @ ₹99",
    minOrder: 499,
    btnLabel: "Apply Offer",
  },
  {
    badge: "Applicable on 4th order onwards",
    title: "UPTO ₹100/- OFF",
    minOrder: 699,
    btnLabel: "Apply Offer",
  },
];

// Reusable card component
function OfferCard({ badge, title, minOrder, btnLabel }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 flex flex-col items-center w-80 m-2 h-100">
      <div className="bg-red-600 text-white font-bold p-4 w-full text-center  mb-2">
        {title}
        <div className="font-normal text-xs mt-1">{badge}</div>
      </div>
      <div className="mt-2 text-lg font-bold">{title}</div>
      <div className="text-gray-600 text-sm mb-2">
        Min. Order Value {minOrder}
      </div>
      <button className="mt-2 bg-black text-white px-4 py-2 rounded-full">
        {btnLabel}
      </button>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <div className="flex flex-col items-center bg-gray-50 py-8">
        <div className="relative w-full relative bottom-7 h-100 mb-8 bg-blue-100">
          {/* Background image */}
          <img
            src={kfc}
            alt="Background"
            className="absolute inset-0 w-200 h-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-opacity-60"></div>

          {/* Text content */}
          <div className="relative z-10 flex flex-col justify-center items-center h-full text-white text-center px-4">
            <h2 className="text-3xl font-bold text-black">
              SAVE MORE AS YOU ORDER
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {offers.map((offer, idx) => (
            <OfferCard key={idx} {...offer} />
          ))}
        </div>
      </div>
    </>
  );
}
