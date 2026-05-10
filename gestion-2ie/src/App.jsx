// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import AuthProvider    from './context/AuthContext';
import ProtectedRoute  from './components/ProtectedRoute';
import LoginPage       from './pages/LoginPage';
import Dashboard       from './pages/Dashboard';
import Sidebar         from './components/Sidebar';

// Ressources
import EcolePage       from './pages/ressources/EcolePage';
import FilieresPage    from './pages/ressources/FilieresPage';
import CyclesPage      from './pages/ressources/CyclesPage';
import SpecialitesPage from './pages/ressources/SpecialitesPage';
import NiveauxPage     from './pages/ressources/NiveauxPage';
import ParcoursPage    from './pages/ressources/ParcoursPage';
import PaysPage        from './pages/ressources/PaysPage';
import AnneeAcademiquePage from './pages/ressources/AnneeAcademiquePage';
import InscriptionsPage from './pages/ressources/InscriptionsPage';
import EtudiantsPage   from './pages/ressources/EtudiantsPage';

// Gestion Étudiants
import NouvelEtudiantPage from './pages/gestion/NouvelEtudiantPage';
import ListeEtudiantsPage from './pages/gestion/ListeEtudiantsPage';
import InscrireEtudiantPage from './pages/gestion/InscrireEtudiantPage';
import EditerCertificatPage from './pages/gestion/EditerCertificatPage';

function AppLayout() {
    return (
        <div style={{ display:'flex', minHeight:'100vh', background:'#fff', color:'#333' }}>
            <Sidebar />
            <main style={{
                flex:1,
                marginLeft:'var(--sidebar-w, 260px)',
                overflowY:'auto',
                padding:'28px 32px',
                color:'#333',
            }}>
                <Outlet />
            </main>
        </div>
    );
}

function PageEnConstruction({ titre }) {
    return (
        <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', minHeight:'60vh', gap:'12px' }}>
            <span style={{ fontSize:40 }}>🌸</span>
            <p style={{ fontFamily:'sans-serif', fontSize:15, color:'rgba(255,192,203,0.4)' }}>
                {titre} — page en construction
            </p>
        </div>
    );
}

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    <Route path="/login" element={<LoginPage />} />

                    <Route element={<ProtectedRoute />}>
                        <Route element={<AppLayout />}>
                            <Route path="/dashboard" element={<Dashboard />} />

                            <Route path="/ressources/ecoles"       element={<EcolePage />} />
                            <Route path="/ressources/filieres"     element={<FilieresPage />} />
                            <Route path="/ressources/cycles"       element={<CyclesPage />} />
                            <Route path="/ressources/specialites"  element={<SpecialitesPage />} />
                            <Route path="/ressources/niveaux"      element={<NiveauxPage />} />
                            <Route path="/ressources/parcours"     element={<ParcoursPage />} />
                            <Route path="/ressources/pays"         element={<PaysPage />} />
                            <Route path="/ressources/anneeacademiques" element={<AnneeAcademiquePage />} />
                            <Route path="/ressources/inscriptions" element={<InscriptionsPage />} />
                            <Route path="/ressources/etudiants"    element={<EtudiantsPage />} />

                            <Route path="/gestion/nouvel-etudiant" element={<NouvelEtudiantPage />} />
                            <Route path="/gestion/liste-etudiants" element={<ListeEtudiantsPage />} />
                            <Route path="/gestion/inscrire-etudiant" element={<InscrireEtudiantPage />} />
                            <Route path="/gestion/certificat"      element={<EditerCertificatPage />} />
                        </Route>
                    </Route>

                    <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
