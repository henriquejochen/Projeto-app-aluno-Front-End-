import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import './style.css'
import { UsuarioProvider } from './context/UsuarioContext.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegistroPage from './pages/RegistroPage.jsx'
import EsqueceuPage from './pages/EsqueceuPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import DisciplinasPage from './pages/DisciplinasPage.jsx'
import PerfilPage from './pages/PerfilPage.jsx'
import TutorIAPage from './pages/TutorIAPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UsuarioProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/registro" element={<RegistroPage />} />
          <Route path="/esqueceu" element={<EsqueceuPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/disciplinas" element={<DisciplinasPage />} />
          <Route path="/perfil" element={<PerfilPage />} />
          <Route path="/tutor" element={<TutorIAPage />} />
        </Routes>
      </BrowserRouter>
    </UsuarioProvider>
  </StrictMode>,
)
