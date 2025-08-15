import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './QuranSurah.css';

function QuranSurah({ surahNumber }) {
  const [surahData, setSurahData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!surahNumber) return;

    const fetchSurah = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await axios.get(`https://api.alquran.cloud/v1/surah/${surahNumber}`);
        setSurahData(res.data.data);
      } catch (err) {
        setError('⚠️ فشل في جلب بيانات السورة');
      } finally {
        setLoading(false);
      }
    };

    fetchSurah();
  }, [surahNumber]);

  if (!surahNumber) {
    return <div className="quran-placeholder">📖 من فضلك اختر رقم سورة من الأعلى لعرضها</div>;
  }

  if (loading) {
    return <div className="quran-loading">⏳ جاري تحميل السورة...</div>;
  }

  if (error) {
    return <div className="quran-error">{error}</div>;
  }

  if (!surahData) return null;

  return (
        <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
      className="container mt-4"
    >

    <div className="quran-surah-container">
      <h2 className="quran-surah-title">
        {surahData.name} - {surahData.englishName} ({surahData.numberOfAyahs} آية)
      </h2>

      <div className="quran-surah-content">
        {surahData.ayahs.map((ayah) => (
          <p key={ayah.numberInSurah} className="quran-ayah">
            <sup>{ayah.numberInSurah}</sup>
            {ayah.text}
          </p>
        ))}
      </div>
    </div>
        </motion.div>

  );
}

export default QuranSurah;
