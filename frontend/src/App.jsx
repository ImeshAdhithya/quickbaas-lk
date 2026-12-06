import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import TechnicianRegister from './pages/TechnicianRegister';
import HomeownerDashboard from './pages/HomeownerDashboard';
import TechnicianDashboard from './pages/TechnicianDashboard';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* URL of Landing Page */}
          <Route path="/" element={<Home />} />

          {/* URL of Login Page */}
          <Route path="/login" element={<Login />} />

          {/* URL of Sign Up / Register Page */}
          <Route path="/signup" element={<SignUp />} />
          <Route path="/register" element={<SignUp />} />

          {/* URL of Technician Registration Page */}
          <Route path="/technician-register" element={<TechnicianRegister />} />

          {/* URL of Homeowner Dashboard */}
          <Route path="/user-dashboard" element={<HomeownerDashboard />} />

          {/* URL of Technician Dashboard */}
          <Route path="/technician-dashboard" element={<TechnicianDashboard />} />

        </Routes>
      </div>
    </Router>
  );
}

export default App;