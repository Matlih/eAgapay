import { Routes, Route } from 'react-router-dom';
import Login from './views/Login';
import ScanFace from './views/ScanFace';
import FaceAuth from './views/FaceAuth';
import OTP from './views/OTP';
import Dashboard from './views/Dashboard';
import Requirements from './views/Requirements';
import Schedule from './views/Schedule';
import Status from './views/Status';
import Profile from './views/Profile';
import { ToastProvider } from './contexts/ToastContext';
import { UserProvider } from './contexts/UserContext';

function App() {
  return (
    <ToastProvider>
      <UserProvider>
        <div className="max-w-md mx-auto h-screen bg-eagapay-bg relative overflow-hidden shadow-2xl sm:border sm:border-gray-800">
          <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/scan" element={<ScanFace />} />
          <Route path="/face-auth" element={<FaceAuth />} />
          <Route path="/otp" element={<OTP />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/requirements" element={<Requirements />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/status" element={<Status />} />
          <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </UserProvider>
    </ToastProvider>
  );
}

export default App;
