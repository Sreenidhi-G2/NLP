import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MusicProvider } from "./context/MusicContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import History from "./pages/History";
import "./assets/styles.css";

const App = () => (
  <BrowserRouter>
    <MusicProvider>
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/history" element={<History />} />
        </Routes>
      </div>
    </MusicProvider>
  </BrowserRouter>
);

export default App;
