import { Routes, Route, Navigate } from 'react-router-dom';
import SplashScreen from './screens/SplashScreen';
import WelcomeScreen from './screens/WelcomeScreen';
import ParqScreen from './screens/ParqScreen';
import ProfileScreen from './screens/ProfileScreen';
import GoalsScreen from './screens/GoalsScreen';
import WaiverScreen from './screens/WaiverScreen';
import FirstWinScreen from './screens/FirstWinScreen';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SplashScreen />} />
      <Route path="/welcome" element={<WelcomeScreen />} />
      <Route path="/parq" element={<ParqScreen />} />
      <Route path="/profile" element={<ProfileScreen />} />
      <Route path="/goals" element={<GoalsScreen />} />
      <Route path="/waiver" element={<WaiverScreen />} />
      <Route path="/first-win" element={<FirstWinScreen />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
