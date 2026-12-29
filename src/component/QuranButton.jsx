import { useRef, useState } from "react";
import { FaPause, FaPlay } from "react-icons/fa";

function QuranButton() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const audio = audioRef.current;
    if (audio.paused) audio.play();
    else audio.pause();
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}audio/quran.mp3`}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button type="button" className="quran_btn" onClick={toggle}>
        {playing ? <FaPause /> : <FaPlay />}
        القرآن الكريم
      </button>
    </>
  );
}

export default QuranButton;