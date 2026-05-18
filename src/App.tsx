import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import AppLayout from './components/layout/AppLayout';

// Visitor Pages
import VisitorHome from './pages/visitor/Home';
import VisitorDemandSquare from './pages/visitor/DemandSquare';
import VisitorTechMarket from './pages/visitor/TechMarket';
import VisitorProfile from './pages/visitor/Profile';

// Requester Pages
import RequesterAiPost from './pages/requester/AiPost';
import RequesterMyDemands from './pages/requester/MyDemands';
import RequesterDemandDetail from './pages/requester/DemandDetail';
import RequesterProfile from './pages/requester/Profile';
import RequesterMessages from './pages/requester/Messages';
import RequesterFavorites from './pages/requester/Favorites';
import RequesterMembership from './pages/requester/Membership';
import RequesterSettings from './pages/requester/Settings';
import RequesterAbout from './pages/requester/About';
import RequesterProfileEdit from './pages/requester/ProfileEdit';
import RequesterExpertDetail from './pages/requester/ExpertDetail';

// Technician Pages
import TechnicianHome from './pages/technician/Home';
import TechnicianDemandSquare from './pages/technician/DemandSquare';
import TechnicianMyOrders from './pages/technician/MyOrders';
import TechnicianMy from './pages/technician/My';
import TechnicianMessages from './pages/technician/Messages';
import TechnicianFavorites from './pages/technician/Favorites';
import TechnicianProfileEdit from './pages/technician/ProfileEdit';
import TechnicianMembership from './pages/technician/Membership';
import TechnicianSettings from './pages/technician/Settings';
import TechnicianCertification from './pages/technician/Certification';
import TechnicianAbout from './pages/technician/About';
import TechnicianDemandDetail from './pages/technician/DemandDetail';
import TechnicianOrderDetail from './pages/technician/OrderDetail';

const AppContent: React.FC = () => {
  const { role } = useAuth();

  return (
    <Routes>
      <Route element={<AppLayout />}>
        {/* Visitor Routes */}
        <Route path="/visitor/home" element={<VisitorHome />} />
        <Route path="/visitor/demand-square" element={<VisitorDemandSquare />} />
        <Route path="/visitor/tech-market" element={<VisitorTechMarket />} />
        <Route path="/visitor/profile" element={<VisitorProfile />} />

        {/* Requester Routes */}
        <Route path="/requester/ai-post" element={<RequesterAiPost />} />
        <Route path="/requester/my-demands" element={<RequesterMyDemands />} />
        <Route path="/requester/demand/:id" element={<RequesterDemandDetail />} />
        <Route path="/requester/profile" element={<RequesterProfile />} />
        <Route path="/requester/messages" element={<RequesterMessages />} />
        <Route path="/requester/favorites" element={<RequesterFavorites />} />
        <Route path="/requester/membership" element={<RequesterMembership />} />
        <Route path="/requester/settings" element={<RequesterSettings />} />
        <Route path="/requester/about" element={<RequesterAbout />} />
        <Route path="/requester/profile-edit" element={<RequesterProfileEdit />} />
        <Route path="/requester/expert/:id" element={<RequesterExpertDetail />} />
        <Route path="/requester/tech-market" element={<VisitorTechMarket />} />

        {/* Technician Routes */}
        <Route path="/technician/home" element={<TechnicianHome />} />
        <Route path="/technician/demand-square" element={<TechnicianDemandSquare />} />
        <Route path="/technician/my-orders" element={<TechnicianMyOrders />} />
        <Route path="/technician/my" element={<TechnicianMy />} />
        <Route path="/technician/messages" element={<TechnicianMessages />} />
        <Route path="/technician/favorites" element={<TechnicianFavorites />} />
        <Route path="/technician/profile-edit" element={<TechnicianProfileEdit />} />
        <Route path="/technician/membership" element={<TechnicianMembership />} />
        <Route path="/technician/certification" element={<TechnicianCertification />} />
        <Route path="/technician/settings" element={<TechnicianSettings />} />
        <Route path="/technician/about" element={<TechnicianAbout />} />
        <Route path="/technician/demand/:id" element={<TechnicianDemandDetail />} />
        <Route path="/technician/order/:id" element={<TechnicianOrderDetail />} />
        
        {/* Requester tech market (reuse visitor's) */}
        <Route path="/requester/tech-market" element={<VisitorTechMarket />} />

        {/* Redirect based on role */}
        <Route 
          path="/" 
          element={
            role === 'visitor' ? <Navigate to="/visitor/home" replace /> :
            role === 'requester' ? <Navigate to="/requester/ai-post" replace /> :
            <Navigate to="/technician/home" replace />
          } 
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;

