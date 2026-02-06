import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './SplashScreen.css';

export default function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/welcome');
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigate]);

  function handleSkip() {
    navigate('/welcome');
  }

  return (
    <div className="splash" onClick={handleSkip} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleSkip(); }}>
      <div className="splash__logo" aria-hidden="true">T</div>
      <h1 className="splash__title">TrainAI</h1>
      <p className="splash__tagline">Your AI Fitness Coach</p>
      <p className="splash__hint">Tap anywhere to skip</p>
    </div>
  );
}
