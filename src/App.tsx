import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import LandingPage from './pages/LandingPage';
import KidsDashboard from './pages/KidsDashboard';
import ProDashboard from './pages/ProDashboard';
import QuantumPlayground from './pages/QuantumPlayground';
import Learn from './pages/Learn';

const Layout: React.FC = () => {
  const location = useLocation();
  const isIDE = location.pathname === '/ide';

  return (
    <div className="min-h-screen bg-white text-brand-dark selection:bg-brand-teal selection:text-white flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/kids" element={<KidsDashboard />} />
          <Route path="/pro" element={<ProDashboard />} />
          <Route path="/ide" element={<QuantumPlayground />} />
        </Routes>
      </main>
      {!isIDE && <Footer />}
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;
