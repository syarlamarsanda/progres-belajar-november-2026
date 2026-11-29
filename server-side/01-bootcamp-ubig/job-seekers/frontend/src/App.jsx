import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import RequireAuth from './components/RequireAuth'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import ValidationCreate from './pages/ValidationCreate'
import JobVacancyList from './pages/JobVacancyList'
import JobVacancyDetail from './pages/JobVacancyDetail'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />
        <Route path="/validation" element={<RequireAuth><ValidationCreate /></RequireAuth>} />
        <Route path="/job_vacancies" element={<RequireAuth><JobVacancyList /></RequireAuth>} />
        <Route path="/job_vacancies/:id" element={<RequireAuth><JobVacancyDetail /></RequireAuth>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App