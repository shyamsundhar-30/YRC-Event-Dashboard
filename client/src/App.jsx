import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LoadingSpinner from './components/LoadingSpinner';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import About from './pages/About';
import FoodImpact from './pages/FoodImpact';
import AvailableFood from './pages/AvailableFood';
import CreateDonation from './pages/CreateDonation';
import DonationTracking from './pages/DonationTracking';
import DonorDashboard from './pages/donor/DonorDashboard';
import NGODashboard from './pages/ngo/NGODashboard';
import VolunteerDashboard from './pages/volunteer/VolunteerDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';

function ProtectedRoute({ children, roles }) {
  const { user, loading } = useAuth();
  if (loading) return <LoadingSpinner />;
  if (!user) return <Navigate to="/login" />;
  if (roles && !roles.includes(user.role)) return <div className="min-h-screen flex items-center justify-center"><div className="text-center"><h1 className="text-3xl font-bold text-red-600">Access Denied</h1><p className="text-gray-600 mt-2">You don't have permission to view this page.</p></div></div>;
  return children;
}

function Layout({ children, noPadding }) {
  return (<><Navbar /><main className={noPadding ? '' : 'pt-16'}>{children}</main><Footer /></>);
}

export default function App() {
  const { loading } = useAuth();
  if (loading) return <LoadingSpinner />;

  return (
    <>
      <Toaster position="top-right" toastOptions={{ duration: 3000, style: { borderRadius: '10px', background: '#333', color: '#fff' } }} />
      <Routes>
        <Route path="/" element={<Layout noPadding><Home /></Layout>} />
        <Route path="/login" element={<Layout><Login /></Layout>} />
        <Route path="/register" element={<Layout><Register /></Layout>} />
        <Route path="/about" element={<Layout><About /></Layout>} />
        <Route path="/impact" element={<Layout><FoodImpact /></Layout>} />
        <Route path="/available-food" element={<Layout><AvailableFood /></Layout>} />
        <Route path="/donate" element={<ProtectedRoute roles={['donor']}><Layout><CreateDonation /></Layout></ProtectedRoute>} />
        <Route path="/tracking/:id" element={<ProtectedRoute><Layout><DonationTracking /></Layout></ProtectedRoute>} />
        <Route path="/donor/dashboard" element={<ProtectedRoute roles={['donor']}><DonorDashboard /></ProtectedRoute>} />
        <Route path="/ngo/dashboard" element={<ProtectedRoute roles={['ngo']}><NGODashboard /></ProtectedRoute>} />
        <Route path="/volunteer/dashboard" element={<ProtectedRoute roles={['volunteer']}><VolunteerDashboard /></ProtectedRoute>} />
        <Route path="/admin/dashboard" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}
