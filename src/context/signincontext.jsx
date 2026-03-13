import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

const LOCAL_STORAGE_KEY = 'signinData';
const SESSION_TIMEOUT = 6 * 60 * 60 * 1000;



export const SignInContext = createContext(null);

export const SignInProvider = ({ children }) => {
  const navigate = useNavigate();
  const [signInData, setSignInData] = useState(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!stored) return null;

    const parsed = JSON.parse(stored);
    const isExpired = Date.now() > parsed.expiry;

    return isExpired ? null : parsed.data;
  });

  const logout = useCallback(() => {
    setSignInData(null);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    navigate('/')
  }, []);

  // Auto logout after timeout
  useEffect(() => {
    if (!signInData) return;

    const expiryTime = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY))?.expiry;
    const timeout = expiryTime - Date.now();

    const timer = setTimeout(() => {
      logout();
    }, timeout);

    return () => clearTimeout(timer);
  }, [signInData, logout]);

  const signIn = (rawData) => {
    const structured = {
      sp: {
        id: rawData.sp_id,
        name: rawData.name,
        mobile: rawData.mobile,
      },
      serviceCategories: (rawData.service_category_id || []).map((id, i) => ({
        id,
        name: rawData.service_category_name?.[i] || '',
      })),
      employee: {
        id: rawData.sp_employee_id,
        name: rawData.employee_name,
        mobile: rawData.employee_mobile,
      },
    };

    const expiry = Date.now() + SESSION_TIMEOUT;

    setSignInData(structured);
    localStorage.setItem(
      LOCAL_STORAGE_KEY,
      JSON.stringify({ data: structured, expiry })
    );
  };

  const value = {
    signInData,
    signIn,
    logout,
    isSignedIn: !!signInData,
  };

  return (
    <SignInContext.Provider value={value}>
      {children}
    </SignInContext.Provider>
  );
};
