import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import App from "./App";

// страницы
import Day1 from "./pages/Days1/Day1";
import Day2 from "./pages/Day2/Day2";
import Videopleer from "./pages/Days3/Videopleer";
import Gallary from "./pages/Day4/Gallary";
import Day5 from "./pages/Day5/Day5";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {/* layout-обёртка */}
        <Route path="/" element={<App />}>
          {/* index — главная страница */}
          <Route index element={<Day1 />} />
          <Route path="day1" element={<Day1 />} />
          <Route path="day2" element={<Day2 />} />
          <Route path="day3" element={<Videopleer />} />
          <Route path="day4" element={<Gallary />} />
          <Route path="day5" element={<Day5 />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
)