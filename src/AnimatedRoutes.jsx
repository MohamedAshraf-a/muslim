import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import PrayerTimes from "./pages/PrayerTimes";
import QuranAudioPage from "./pages/QuranAudioPage";
import Azkar from "./components/Azkar";
import RadioPage from "./pages/RadioPage";
import Error404 from "./pages/Error404";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <div className="text-center mt-5">
              <h1 className="display-4 fw-bold mb-3">
                أهلاً بك أخي/أختي في الله،
              </h1>
              <p className="lead mb-4">
                نورتنا بزيارتك لهذا الموقع الذي نسأل الله أن يجعله نافعًا لنا ولكم.
              </p>
              <hr className="w-50 mx-auto" />
              <p className="fs-5 fst-italic">قال تعالى:</p>
              <blockquote className="blockquote">
                <p className="mb-0">
                  ﴿قُلْ إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي
                  لِلَّهِ رَبِّ الْعَالَمِينَ﴾
                </p>
              </blockquote>
              <p className="mt-4">
                نتمنى لك الاستفادة الكاملة، ونسعد بمشاركتك.
              </p>
            </div>
          }
        />
        <Route path="/prayer-times" element={<PrayerTimes />} />
        <Route path="/quran-audio" element={<QuranAudioPage />} />
        <Route path="/azkar" element={<Azkar />} />
        <Route path="/radio" element={<RadioPage />} />
        <Route path="*" element={<Error404 />} />
      </Routes>
    </AnimatePresence>
  );
}

export default AnimatedRoutes;
