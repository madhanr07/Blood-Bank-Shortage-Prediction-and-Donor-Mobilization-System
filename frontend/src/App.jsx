import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import HospitalLoginPage from './pages/HospitalLoginPage'
import DonorLoginPage from './pages/DonorLoginPage'
import DonorRegistrationPage from './pages/DonorRegistrationPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/hospital/login" element={<HospitalLoginPage />} />
        <Route path="/donor/login" element={<DonorLoginPage />} />
        <Route path="/donor/register" element={<DonorRegistrationPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  )
}

export default App
