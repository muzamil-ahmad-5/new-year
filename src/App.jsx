import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import NightSkyCanvas from './components/NightSkyCanvas';
import FloatingHearts from './components/FloatingHearts';
import ControlBar from './components/ControlBar';
import WelcomeScreen from './components/screens/WelcomeScreen';
import PersonalizationScreen from './components/screens/PersonalizationScreen';
import CountdownScreen from './components/screens/CountdownScreen';
import GiftRevealScreen from './components/screens/GiftRevealScreen';
import CelebrationScreen from './components/screens/CelebrationScreen';
import { soundEngine } from './utils/audio';

// Screen flow: welcome -> personalize -> countdown -> reveal -> celebration
export default function App() {
  const [screen, setScreen] = useState('welcome');
  const [name, setName] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [heartBurstToken, setHeartBurstToken] = useState(0);

  const skyRef = useRef(null);
  const photoUrlRef = useRef('');

  // Keep latest object URL for cleanup on unmount
  useEffect(() => {
    photoUrlRef.current = photoUrl;
  }, [photoUrl]);

  useEffect(() => {
    return () => {
      soundEngine.stopMusic();
      if (photoUrlRef.current) {
        URL.revokeObjectURL(photoUrlRef.current);
      }
    };
  }, []);

  // Track fullscreen state changes (e.g., user presses Escape)
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Scroll to top when changing screens
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [screen]);

  const handleToggleMusic = () => {
    const playing = soundEngine.toggleMusic();
    setIsMusicPlaying(playing);
  };

  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const handlePhotoSelect = (file) => {
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    setPhotoUrl(URL.createObjectURL(file));
  };

  const handlePhotoRemove = () => {
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    setPhotoUrl('');
  };

  const handleStart = () => {
    // First user gesture unlocks Web Audio and gently begins background music
    if (!isMusicPlaying) {
      const started = soundEngine.startMusic();
      setIsMusicPlaying(started);
    }
    soundEngine.playSparkleClick();
    setScreen('personalize');
  };

  const handlePulseBurst = useCallback(() => {
    skyRef.current?.burstAt(0.5, 0.42);
  }, []);

  const handleCountdownComplete = useCallback(() => {
    setScreen('reveal');
  }, []);

  const handleRevealBurst = useCallback(() => {
    skyRef.current?.launchSalvo(3);
    setHeartBurstToken((t) => t + 1);
  }, []);

  const handleEnterCelebration = () => {
    soundEngine.playSparkleClick();
    setScreen('celebration');
    window.setTimeout(() => {
      skyRef.current?.launchSalvo(5);
      setHeartBurstToken((t) => t + 1);
    }, 180);
  };

  const handleTriggerFireworks = () => {
    skyRef.current?.launchSalvo(5);
  };

  const handleTriggerHearts = () => {
    setHeartBurstToken((t) => t + 1);
    soundEngine.playSparkleClick();
  };

  const handleReplay = () => {
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    setPhotoUrl('');
    setName('');
    setScreen('welcome');
    soundEngine.playSparkleClick();
  };

  const isCelebration = screen === 'celebration';

  return (
    <main className="relative min-h-dvh w-full overflow-x-clip">
      <NightSkyCanvas
        ref={skyRef}
        fireworksActive={isCelebration}
        confettiActive={isCelebration}
        soundEnabled={isMusicPlaying}
      />

      <FloatingHearts active={isCelebration} burstToken={heartBurstToken} />

      <ControlBar
        isMusicPlaying={isMusicPlaying}
        onToggleMusic={handleToggleMusic}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
        showCelebrationActions={isCelebration}
        onTriggerFireworks={handleTriggerFireworks}
        onTriggerHearts={handleTriggerHearts}
        onReplay={handleReplay}
      />

      <AnimatePresence mode="wait">
        {screen === 'welcome' && <WelcomeScreen key="welcome" onStart={handleStart} />}

        {screen === 'personalize' && (
          <PersonalizationScreen
            key="personalize"
            name={name}
            setName={setName}
            photoUrl={photoUrl}
            onPhotoSelect={handlePhotoSelect}
            onPhotoRemove={handlePhotoRemove}
            onBack={() => setScreen('welcome')}
            onContinue={() => {
              soundEngine.playSparkleClick();
              setScreen('countdown');
            }}
          />
        )}

        {screen === 'countdown' && (
          <CountdownScreen
            key="countdown"
            onPulseBurst={handlePulseBurst}
            onComplete={handleCountdownComplete}
          />
        )}

        {screen === 'reveal' && (
          <GiftRevealScreen
            key="reveal"
            name={name || 'Friend'}
            photoUrl={photoUrl}
            onRevealBurst={handleRevealBurst}
            onContinue={handleEnterCelebration}
          />
        )}

        {screen === 'celebration' && (
          <CelebrationScreen
            key="celebration"
            name={name || 'Friend'}
            photoUrl={photoUrl}
            onTriggerFireworks={handleTriggerFireworks}
            onTriggerHearts={handleTriggerHearts}
            onReplay={handleReplay}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
