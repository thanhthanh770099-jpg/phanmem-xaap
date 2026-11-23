import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import QRCodePage from './components/QRCodePage';
import Login from './components/Login';
import Profile from './components/Profile';
import DocumentManager from './components/DocumentManager';
import Feedback from './components/Feedback';
import PublicFeedback from './components/PublicFeedback';
import PublicDanhSachLanhDao from './components/PublicDanhSachLanhDao';
import PublicPortal from './components/PublicPortal';
import PublicAnNinh from './components/PublicAnNinh';
import UserManagement from './components/UserManagement';
import PaymentGuide from './components/PaymentGuide';
import VneidGuide from './components/VneidGuide';
import SmartVinhLongGuide from './components/SmartVinhLongGuide';
import TraCuuBHYTGuide from './components/TraCuuBHYTGuide';
import ChungThucGuide from './components/ChungThucGuide';
import TichHopGiayToGuide from './components/TichHopGiayToGuide';
import { MasterQRPrintPage } from './components/MasterQRPoster';
import HamletReports from './components/HamletReports';
import { API_BASE } from './api';

function App() {
  const [activeTab, setActiveTab] = useState(0); // 0 = Dashboard
  const [user, setUser] = useState(null);
  const [unreadDocCount, setUnreadDocCount] = useState(0);
  const [unreadFeedbackCount, setUnreadFeedbackCount] = useState(0);

  const fetchUnreadCount = async () => {
    if (!user) return;
    try {
      const res = await fetch(`${API_BASE}/api/documents/unread-count?userId=${user.id}`)
      const data = await res.json();
      setUnreadDocCount(data.unreadCount || 0);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchUnreadFeedbackCount = async () => {
    if (!user) return;
    try {
      const res = await fetch(`${API_BASE}/api/feedbacks/unread-count?userId=${user.id}`)
      const data = await res.json();
      setUnreadFeedbackCount(data.unreadCount || 0);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchUnreadCount();
    fetchUnreadFeedbackCount();
  }, [user]);

  const handleLogout = () => {
    setUser(null);
  };

  const handleUserUpdate = (updatedUser) => {
    setUser(updatedUser);
  };

  if (window.location.pathname === '/phan-anh') {
    return <PublicFeedback />;
  }
  
  if (window.location.pathname === '/danh-sach-lanh-dao') {
    return <PublicDanhSachLanhDao />;
  }

  if (window.location.pathname === '/cong-dan') {
    return <PublicPortal />;
  }

  if (window.location.pathname === '/an-ninh') {
    return <PublicAnNinh />;
  }

  if (window.location.pathname === '/huong-dan-thanh-toan') {
    return <PaymentGuide />;
  }

  if (window.location.pathname === '/huong-dan-vneid') {
    return <VneidGuide />;
  }

  if (window.location.pathname === '/huong-dan-smart-vinh-long') {
    return <SmartVinhLongGuide />;
  }

  if (window.location.pathname === '/huong-dan-tra-cuu-bhyt') {
    return <TraCuuBHYTGuide />;
  }

  if (window.location.pathname === '/huong-dan-chung-thuc-ban-sao') {
    return <ChungThucGuide />;
  }

  if (window.location.pathname === '/huong-dan-tich-hop-giay-to') {
    return <TichHopGiayToGuide />;
  }

  if (window.location.pathname === '/in-ma-qr-tong-hop') {
    return <MasterQRPrintPage />;
  }

  if (!user) {
    return <Login onLoginSuccess={(userData) => setUser(userData)} />;
  }

  const isCommune = user?.role === 'admin' || user?.role === 'ubnd' || user?.role === 'department';

  return (
    <>
      <Header user={user} onLogout={handleLogout} setActiveTab={setActiveTab} />
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden', height: 'calc(100vh - 70px)' }}>
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} unreadDocCount={unreadDocCount} unreadFeedbackCount={unreadFeedbackCount} user={user} />
        <div style={{ flex: 1, overflowY: 'auto', backgroundColor: '#f4f7f6' }}>
          {activeTab === 1 ? <DocumentManager user={user} unreadDocCount={unreadDocCount} refreshUnreadCount={fetchUnreadCount} />
            : activeTab === 2 ? <Feedback user={user} refreshUnreadFeedbackCount={fetchUnreadFeedbackCount} />
              : (activeTab === 3 && isCommune) ? <QRCodePage />
                : activeTab === 4 ? <Profile user={user} onUserUpdate={handleUserUpdate} />
                  : activeTab === 5 ? <HamletReports user={user} />
                    : (activeTab === 6 && user?.role === 'admin') ? <UserManagement user={user} />
                      : <Dashboard setActiveTab={setActiveTab} />}
        </div>
      </div>
    </>
  );
}

export default App;
