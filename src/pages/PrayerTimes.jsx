import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Elaslaahtime.css";
import { motion } from "framer-motion";

const PrayerTimes = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const today = new Date().toLocaleDateString("en-CA");
  const api = `https://api.aladhan.com/v1/timingsByCity/${today}?city=cairo&country=egypt&method=8`;

  useEffect(() => {
    axios
      .get(api)
      .then((response) => {
        setData(response.data.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err);
        setLoading(false);
      });
  }, [api]);

  if (loading) return <p className="loading">جاري التحميل...</p>;
  if (error) return <p className="error">حدث خطأ: {error.message}</p>;

  const timings = data.timings;
  const hijri = data.date.hijri;
  const gregorian = data.date.gregorian;

  const prayerNames = {
    Fajr: "الفجر",
    Sunrise: "الشروق",
    Dhuhr: "الظهر",
    Asr: "العصر",
    Maghrib: "المغرب",
    Isha: "العشاء"
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
      className="container mt-4"
    >
      <div className="prayer-times-container">
        <h2>مواقيت الصلاة - القاهرة</h2>
        <p className="date">
          {gregorian.weekday.en} - {gregorian.date} | {hijri.weekday.ar} - {hijri.date}
        </p>

        <div className="timings-grid">
          {Object.keys(prayerNames).map((key) => (
            <div key={key} className="time-box">
              <span className="label">{prayerNames[key]}</span>
              <span className="value">{timings[key]}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default PrayerTimes;
