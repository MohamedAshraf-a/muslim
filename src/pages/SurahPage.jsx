import React from 'react';
import { useParams } from 'react-router-dom';
import QuranSurah from '../components/QuranSurah';
import QuranAudioPlayer from '../components/QuranAudioPlayer';

function SurahPage() {
  const { surahId } = useParams();

  return (
    <div>
      <QuranSurah surahNumber={surahId} />
      <QuranAudioPlayer surahNumber={surahId} />
    </div>
  );
}

export default SurahPage;
