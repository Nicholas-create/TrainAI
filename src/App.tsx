import { Routes, Route, Navigate } from 'react-router-dom';
import SplashScreen from './screens/SplashScreen';
import WelcomeScreen from './screens/WelcomeScreen';
import PrivacyNoticeScreen from './screens/PrivacyNoticeScreen';
import ParqScreen from './screens/ParqScreen';
import MedicalClearanceScreen from './screens/MedicalClearanceScreen';
import ProfileScreen from './screens/ProfileScreen';
import GoalsScreen from './screens/GoalsScreen';
import AITransparencyScreen from './screens/AITransparencyScreen';
import WaiverScreen from './screens/WaiverScreen';
import FirstWinScreen from './screens/FirstWinScreen';
import TermsOfServiceScreen from './screens/TermsOfServiceScreen';
import DataRightsScreen from './screens/DataRightsScreen';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SplashScreen />} />
      <Route path="/welcome" element={<WelcomeScreen />} />
      <Route path="/privacy-notice" element={<PrivacyNoticeScreen />} />
      <Route path="/parq" element={<ParqScreen />} />
      <Route path="/medical-clearance" element={<MedicalClearanceScreen />} />
      <Route path="/profile" element={<ProfileScreen />} />
      <Route path="/goals" element={<GoalsScreen />} />
      <Route path="/ai-transparency" element={<AITransparencyScreen />} />
      <Route path="/waiver" element={<WaiverScreen />} />
      <Route path="/first-win" element={<FirstWinScreen />} />
      <Route path="/terms-of-service" element={<TermsOfServiceScreen />} />
      <Route path="/data-rights" element={<DataRightsScreen />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
