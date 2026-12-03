import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Blog from './pages/Blog';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import Portfolio from './pages/Portfolio';
import Services from './pages/Services';
import Quote from './pages/Quote';
import ProjectDetails from './pages/ProjectDetails';


import { useEffect } from 'react';

const AppContent = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8080'}/api/public/visit`, { method: 'POST' }).catch(() => {});
  }, []);
  const hideHeaderRoutes = ['/login', '/admin'];
  const shouldHideHeader = hideHeaderRoutes.includes(location.pathname);
  const isExcludedAdRoute = location.pathname.startsWith('/admin') || location.pathname.startsWith('/login');

  useEffect(() => {
    window.adsbygoogle = window.adsbygoogle || [];
    window.adsbygoogle.pauseAdRequests = isExcludedAdRoute ? 1 : 0;
    if (isExcludedAdRoute) {
      document.querySelectorAll('.google-auto-placed, ins.adsbygoogle').forEach((el) => el.remove());
    }
  }, [isExcludedAdRoute]);

  return (
    <>
      {!shouldHideHeader && <Header />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/services" element={<Services />} />
        <Route path="/quote" element={<Quote />} />
        <Route path="/project/:id" element={<ProjectDetails />} />
        <Route path="/project-details/:id" element={<ProjectDetails />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
