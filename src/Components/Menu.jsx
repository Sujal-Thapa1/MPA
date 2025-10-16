import React from "react";

const menuItems = [
  "EPIC BUCKET OF THE DAY",
  "GOLD EDITION",
  "BOX MEALS",
  "VARIETY BUCKETS",
  "VEG",
  "CHICKEN BUCKETS",
  "BURGERS",
  "SNACKS",
  "RICE BOWLZ",
  "BEVERAGE & DESSERTS",
];

export default function Menu() {
  return (
    <div>
      <div className="w-400 mx-auto grid grid-cols-12 row-gap-10 py-8 px-6 ">
        {/* Sidebar Menu */}
        <aside className="col-span-3">
          <h2 className="text-xl font-extrabold mb-6">KFC MENU</h2>
          <ul className="space-y-3 text-gray-700 font-medium text-sm cursor-pointer">
            {menuItems.map((item, index) => (
              <li key={index} className="hover:text-red-600">
                {item}
              </li>
            ))}
          </ul>
        </aside>

        {/* Main Content */}
        <main className="col-span-8">
          {/* Cards - edited: grid instead of flex for no slide */}
          <div className="grid grid-cols-3 gap-8 pb-4 pt-20">
            {[1, 2, 3].map((card) => (
              <div
                key={card}
                className="bg-white rounded-lg shadow-md w-80 h-130 "
              >
                <div className="bg-red-600 rounded-t-lg p-6 h-38 text-white font-bold text-center relative">
                  {/* Replace with your images or text */}
                  <div className="text-lg">{`Offer ${card}`}</div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold mb-2 relative top-20">
                    Offer Title {card}
                  </h3>
                  <p className="text-sm text-gray-600 mb-4 relative top-20">
                    Min. Order Value 499
                  </p>
                  <a
                    href="#"
                    className="text-sm text-red-600 relative top-20 underline mb-4 inline-block"
                  >
                    View Details
                  </a>
                  <button className="w-full bg-black relative top-40 text-white rounded-full py-2 text-sm font-semibold">
                    Apply Offer
                  </button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
