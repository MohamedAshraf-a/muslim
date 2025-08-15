// src/pages/QuranAudioPage.jsx
import React, { useState, useEffect } from 'react';
import QuranAudioPlayer from '../components/QuranAudioPlayer';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

function QuranAudioPage() {
  const [surahs, setSurahs] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedSurah, setSelectedSurah] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false); // تحكم في الإظهار

  // جلب أسماء السور
  useEffect(() => {
    const fetchSurahs = async () => {
      try {
        const res = await axios.get('https://api.quran.com/api/v4/chapters?language=ar');
        setSurahs(res.data.chapters);
      } catch (err) {
        console.error('خطأ في جلب أسماء السور', err);
      }
    };
    fetchSurahs();
  }, []);

  // فلترة حسب البحث
  const filteredSurahs = surahs.filter(surah =>
    surah.name_arabic.includes(search.trim())
  );

  return (
    <div className="container py-5 text-center">
      <h2 className="mb-4 white">🎧 استمع لتلاوة القرآن</h2>
      <h3 className="mb-4 text-primary">بصوت : عبد الباسط عبد الصمد</h3>

      {/* مربع البحث مع قائمة اختيار */}
      <div className="row justify-content-center mb-4">
        <div className="col-md-6 position-relative">
          <input
            type="text"
            className="form-control"
            placeholder="اكتب اسم السورة..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setSelectedSurah(null);
              setShowDropdown(true); // لما يكتب يظهر القائمة
            }}
          />

          {/* القائمة المنسدلة للاختيارات */}
          {showDropdown && search && filteredSurahs.length > 0 && (
            <div
              className="list-group position-absolute w-100"
              style={{
                zIndex: 1000,
                maxHeight: '200px',
                overflowY: 'auto',
              }}
            >
              {filteredSurahs.map(surah => (
                <button
                  key={surah.id}
                  type="button"
                  className="list-group-item list-group-item-action"
                  onClick={() => {
                    setSelectedSurah(surah);
                    setSearch(surah.name_arabic);
                    setShowDropdown(false); // يخفي القائمة بعد الاختيار
                  }}
                >
                  {surah.name_arabic}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* عرض المشغل عند اختيار سورة */}
      {selectedSurah && (
        <QuranAudioPlayer surahNumber={selectedSurah.id} />
      )}
    </div>
  );
}

export default QuranAudioPage;
