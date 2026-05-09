'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { LS_CV_KEY } from '@/utils/constants';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [cvId, setCvIdState] = useState(null);
  const [dashboardData, setDashboardData] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [chatHistory, setChatHistory] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem(LS_CV_KEY);
    if (saved) setCvIdState(saved);
  }, []);

  function setCvId(id) {
    setCvIdState(id);
    if (id) {
      localStorage.setItem(LS_CV_KEY, id);
    } else {
      localStorage.removeItem(LS_CV_KEY);
    }
  }

  return (
    <AppContext.Provider
      value={{
        cvId,
        setCvId,
        dashboardData,
        setDashboardData,
        recommendations,
        setRecommendations,
        chatHistory,
        setChatHistory,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
