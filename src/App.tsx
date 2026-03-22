import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import HomeScreen from './screens/HomeScreen';
import SelahScreen from './screens/SelahScreen';
import FindScreen from './screens/FindScreen';
import PrayScreen from './screens/PrayScreen';
import ProfileScreen from './screens/ProfileScreen';
import FamilyTreeScreen from './screens/FamilyTreeScreen';
import MagisteriumScreen from './screens/MagisteriumScreen';
import AdminPortal from './screens/AdminPortal';

function AppShell() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <div className="app-frame">
      <div className="screen-content">
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/selah" element={<SelahScreen />} />
          <Route path="/find" element={<FindScreen />} />
          <Route path="/pray" element={<PrayScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />
          <Route path="/profile/family-tree" element={<FamilyTreeScreen />} />
          <Route path="/magisterium" element={<MagisteriumScreen />} />
          <Route path="/admin" element={<AdminPortal />} />
        </Routes>
      </div>
      {!isAdmin && <BottomNav />}
    </div>
  );
}

export default function App() {
  return <AppShell />;
}
