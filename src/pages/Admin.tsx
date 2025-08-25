import { useState, useEffect } from 'react';
import AdminPanel from '@/components/AdminPanel';
import type { WeddingData } from '@/types/wedding';

const Admin = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [weddingData, setWeddingData] = useState<WeddingData | null>(null);

  useEffect(() => {
    // Check if admin is already logged in
    const adminSession = localStorage.getItem('admin-session');
    if (adminSession === 'true') {
      setIsLoggedIn(true);
    }

    // Load wedding data
    const savedData = localStorage.getItem('wedding-data');
    if (savedData) {
      setWeddingData(JSON.parse(savedData));
    }
  }, []);

  const handleLogin = (success: boolean) => {
    if (success) {
      setIsLoggedIn(true);
      localStorage.setItem('admin-session', 'true');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem('admin-session');
  };

  const handleUpdateWeddingData = (data: WeddingData) => {
    setWeddingData(data);
    localStorage.setItem('wedding-data', JSON.stringify(data));
  };

  if (!weddingData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl mb-4">🌸</div>
          <p className="font-noto">読み込み中...</p>
        </div>
      </div>
    );
  }

  return (
    <AdminPanel
      isLoggedIn={isLoggedIn}
      onLogin={handleLogin}
      onLogout={handleLogout}
      weddingData={weddingData}
      onUpdateWeddingData={handleUpdateWeddingData}
    />
  );
};

export default Admin;