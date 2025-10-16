import React from "react";
import kfclogo from "../../public/images/kfclogo.png";
import bucket from "../../public/images/bucket.png";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div>
      <div className="sticky top-0 z-50">
        <nav className="bg-white-600">
          <div className="max-w-screen-xl mx-auto flex items-center justify-between py-3 px-6">
            {/* KFC Logo */}
            <div className="flex items-center">
              <img src={kfclogo} alt="KFC Logo" className="h-15 w-auto mr-12" />
              <ul className="hidden md:flex space-x-6 text-black font-semibold text-base">
                <li className="hover:text-black cursor-pointer transition">
                  <Link to="/">Home</Link>
                </li>
                <li className="hover:text-black cursor-pointer transition">
                  <Link to="/menu">Menu</Link>
                </li>
                <li className="hover:text-black cursor-pointer transition">
                  <Link to="/deals">Deals</Link>
                </li>
              </ul>
            </div>
            <ul className="flex items-center space-x-4">
              <li>
                <button className="px-4 py-2 bg-white rounded-full font-extrabold hover:bg-red-700 hover:text-white transition">
                  Sign in
                </button>
              </li>
              <li>
                <img
                  src={bucket}
                  alt="KFC Bucket"
                  className="h-8 w-auto mr-12"
                />
              </li>
            </ul>
          </div>
        </nav>
      </div>
      <h2 className="text-2xl font-extrabold  h-20 bg-black text-white w-476 text-center pt-6 ml-2">
        LET'S ORDER FOR DELIVERY, PICK UP, OR DINE-IN
        <button className="w-40 h-10 ml-10  bg-white text-black rounded-full font-extrabold hover:bg-red-700 hover:text-white transition">
          Start Order
        </button>
      </h2>
    </div>
  );
}
