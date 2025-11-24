import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
// Import toastify  for notifications
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Import Pages 
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegistrationPage from './pages/RegistrationPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import CarbonFootprintPage from "./pages/CarbonFootprintPage";
import ChallengesTipsPage from "./pages/ChallengesTipsPage";
import SustainableLivingTipsPage from "./pages/SustainableLivingTipsPage";
import GreenLivingTipsPage from "./pages/GreenLivingTipsPage";
import EmissionsTrackingPage from "./pages/EmissionsTrackingPage";
import SustainableTransportPage from "./pages/SustainableTransportPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route exact path="/" element={<LandingPage />} />
        <Route exact path="/login" element={<LoginPage />} />
        <Route exact path="/signup" element={<RegistrationPage />} />
        <Route exact path="/carbon-footprint" element={<CarbonFootprintPage />} />
        <Route path="/challenges-tips" element={<ChallengesTipsPage />} />
        <Route path="/sustainable-living-tips" element={<SustainableLivingTipsPage />} />
        <Route path="/green-living-tips" element={<GreenLivingTipsPage />} />
        <Route path="/emissions-tracking" element={<EmissionsTrackingPage />} />
        <Route path="/sustainable-transport" element={<SustainableTransportPage />} />
        <Route path="/admin-dashboard/*" element={<AdminDashboardPage />} />
      </Routes>
      <ToastContainer />
    </Router>
    
  );
}

export default App;
