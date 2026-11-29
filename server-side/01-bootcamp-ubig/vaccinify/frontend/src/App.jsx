import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import RequireAuth from './components/RequireAuth'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import ConsultationCreate from './pages/ConsultationCreate'
import SpotList from './pages/SpotList'
import SpotDetail from './pages/SpotDetail'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />
        <Route path="/consultation" element={<RequireAuth><ConsultationCreate /></RequireAuth>} />
        <Route path="/spots" element={<RequireAuth><SpotList /></RequireAuth>} />
        <Route path="/spots/:id" element={<RequireAuth><SpotDetail /></RequireAuth>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App