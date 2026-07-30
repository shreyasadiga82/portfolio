import React, { createContext, useContext, useState } from 'react';
import { FaVolumeUp, FaVolumeMute } from 'react-icons/fa';

const SoundContext = createContext({
  soundEnabled: true,
  toggleSound: () => {},
  playClickSound: () => {},
  playHoverSound: () => {},
});

export const SoundProvider = ({ children }) => {
  const [soundEnabled, setSoundEnabled] = useState(true);

  const toggleSound = () => {
    setSoundEnabled((prev) => !prev);
  };

  const playClickSound = () => {
    if (!soundEnabled) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.04);

      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.04);
    } catch (e) {
      // Audio context fallbacks
    }
  };

  const playHoverSound = () => {
    if (!soundEnabled) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(660, ctx.currentTime + 0.03);

      gain.gain.setValueAtTime(0.03, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.03);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.03);
    } catch (e) {
      // Audio context fallbacks
    }
  };

  return (
    <SoundContext.Provider value={{ soundEnabled, toggleSound, playClickSound, playHoverSound }}>
      {children}
    </SoundContext.Provider>
  );
};

export const useSound = () => useContext(SoundContext);

export const SoundToggle = () => {
  const { soundEnabled, toggleSound, playClickSound } = useSound();

  return (
    <button
      onClick={() => {
        toggleSound();
        playClickSound();
      }}
      className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#131317] border border-[#22222a] text-xs font-mono text-white/80 hover:text-[#E5FF00] hover:border-[#E5FF00]/40 transition-all cursor-pointer"
      title={soundEnabled ? 'Disable UI Sound Effects' : 'Enable UI Sound Effects'}
    >
      {soundEnabled ? (
        <>
          <FaVolumeUp className="text-[#E5FF00]" />
          <span className="hidden sm:inline">AUDIO ON</span>
        </>
      ) : (
        <>
          <FaVolumeMute className="text-white/40" />
          <span className="hidden sm:inline">AUDIO OFF</span>
        </>
      )}
    </button>
  );
};
