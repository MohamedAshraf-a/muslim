import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaDownload, FaPlayCircle } from 'react-icons/fa';

function QuranAudioPlayer({ surahNumber }) {
  const [audioUrl, setAudioUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [surahName, setSurahName] = useState('');

  // جلب التلاوة واسم السورة
  useEffect(() => {
    if (!surahNumber) return;

    const fetchAudio = async () => {
      setLoading(true);
      setError(null);
      try {
        const surahRes = await axios.get(`https://api.quran.com/api/v4/chapters/${surahNumber}?language=ar`);
        setSurahName(surahRes.data.chapter.name_arabic);

        const audioRes = await axios.get('https://api.quran.com/api/v4/chapter_recitations/1');
        const audioFile = audioRes.data.audio_files.find(file => file.chapter_id === Number(surahNumber));

        if (audioFile) {
          setAudioUrl(audioFile.audio_url);
        } else {
          setError('📛 لم يتم العثور على التلاوة المطلوبة.');
        }
      } catch {
        setError('⚠️ حدث خطأ أثناء تحميل التلاوة.');
      } finally {
        setLoading(false);
      }
    };

    fetchAudio();
  }, [surahNumber]);

  return (
    <div className="mt-4 p-4 rounded shadow-lg text-center"
         style={{ background: 'linear-gradient(135deg, #ffffff88, #00000075)' }}>
      {loading && <div className="alert alert-info">⏳ جاري تحميل التلاوة...</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      {audioUrl && (
        <>
          <h5 className="mb-3 text-black fw-bold">
            <FaPlayCircle className="me-2" /> سورة {surahName}
          </h5>
          <audio controls src={audioUrl} className="w-100" />
          <a
            href={audioUrl}
            download={`Surah-${surahNumber}.mp3`}
            className="btn btn-success mt-3"
          >
            <FaDownload className="me-2" /> تحميل التلاوة
          </a>
        </>
      )}
    </div>
  );
}

export default QuranAudioPlayer;
