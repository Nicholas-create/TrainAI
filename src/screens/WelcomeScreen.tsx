import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import './WelcomeScreen.css';

export default function WelcomeScreen() {
  const navigate = useNavigate();

  return (
    <div className="screen welcome">
      <div className="welcome__icon" aria-hidden="true">AI</div>
      <h1 className="welcome__title">Meet Your AI Coach</h1>

      <p className="welcome__text">
        Welcome to TrainAI! I'm here to help you build a personalized fitness
        plan that works with your body, not against it. Whether you're managing
        an injury, getting back into fitness, or training for your sport — I've
        got you covered.
      </p>

      <p className="welcome__text">
        Before we start, I'll ask you a few quick questions to understand your
        health background, goals, and any limitations. This helps me create a
        plan that's tailored to your needs and goals.
      </p>

      <div className="welcome__disclaimer">
        <strong>Transparency note:</strong> TrainAI uses artificial intelligence
        to generate your training plan. While the AI adapts to your input, it is
        not a substitute for professional medical advice. Always consult your
        doctor before starting a new exercise program.
      </div>

      <div className="welcome__fda-disclaimer" role="alert">
        <strong>Important:</strong> TrainAI is NOT a medical device. It has not
        been evaluated by the FDA. It is not intended to diagnose, treat, cure,
        or prevent any disease or medical condition.
      </div>

      <div className="bottom-actions">
        <Button onClick={() => navigate('/privacy-notice')}>Get Started</Button>
      </div>
    </div>
  );
}
