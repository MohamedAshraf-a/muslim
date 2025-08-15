import React, { useState, useEffect } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import MyNavbar from "./components/MyNavbar";
import AnimatedRoutes from "./AnimatedRoutes";
import Footer from "./components/Footer";
import SplashScreen from "./components/SplashScreen";
import { AnimatePresence } from "framer-motion";
import "./index.css";

function App() {
  const [theme, setTheme] = useState("dark");
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) setTheme(savedTheme);

    const timer = setTimeout(() => setShowSplash(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <Router>
      <AnimatePresence mode="wait">
        {showSplash && <SplashScreen key="splash" />}
      </AnimatePresence>

      {!showSplash && (
        <div className="d-flex flex-column min-vh-100">
          <MyNavbar theme={theme} setTheme={setTheme} />
          <main className="flex-grow-1">
            <AnimatedRoutes />
          </main>
          <Footer />
        </div>
      )}
    </Router>
  );
}

export default App;
