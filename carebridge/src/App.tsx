import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import FindHelpPage from './pages/FindHelpPage';
import RequestDetailPage from './pages/RequestDetailPage';
import RequestHelpPage from './pages/RequestHelpPage';
import VolunteerPage from './pages/VolunteerPage';
import SuccessStoriesPage from './pages/SuccessStoriesPage';
import DashboardPage from './pages/DashboardPage';
import AboutPage from './pages/AboutPage';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/find-help" element={<FindHelpPage />} />
          <Route path="/find-help/:id" element={<RequestDetailPage />} />
          <Route path="/request-help" element={<RequestHelpPage />} />
          <Route path="/volunteer" element={<VolunteerPage />} />
          <Route path="/stories" element={<SuccessStoriesPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
