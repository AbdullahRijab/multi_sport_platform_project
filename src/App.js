import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import SportsHub from "./pages/SportsHub";         // Sports overview
import Football from "./pages/Football";
import Basketball from "./pages/Basketball";
import Cricket from "./pages/Cricket";
import Predictions from "./pages/Predictions";     // NEW
import Statistics from "./pages/Statistics";       // NEW

function App() {
  return (
    <Router>
      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Sports Hub */}
        <Route path="/sports" element={<SportsHub />} />

        {/* Individual sports */}
        <Route path="/football" element={<Football />} />
        <Route path="/basketball" element={<Basketball />} />
        <Route path="/cricket" element={<Cricket />} />

        {/* Additional pages */}
        <Route path="/predictions" element={<Predictions />} />
        <Route path="/statistics" element={<Statistics />} />
      </Routes>
    </Router>
  );
}

export default App;