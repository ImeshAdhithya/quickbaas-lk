import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import HomeownerDashboard from './pages/HomeownerDashboard';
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

          {/* URL of Register Page */}
          {/* <Route path="/register" element={<Register />} /> */}

          {/* URL of Homeowner Dashboard */}
          <Route path="/dashboard" element={<HomeownerDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;