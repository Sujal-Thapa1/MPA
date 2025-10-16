import { useState } from "react";
import Home from "./Components/Home";
import Navbar from "./Components/Navbar";
import { Route, Routes } from "react-router-dom";
import Menu from "./Components/Menu";
import Deals from "./Components/Deals";

import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/menu" element={<Menu />}></Route>
          <Route path="/deals" element={<Deals />}></Route>
        </Routes>
      </div>
    </>
  );
}

export default App;
