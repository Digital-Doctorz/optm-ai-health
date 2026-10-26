import React, { createContext, useContext } from 'react';

// Static auth context. Base44 auth was removed (see /deprecated/base44).
// The public site has no logged-in users, so this always reports "signed out".
const AUTH_VALUE = {
  user: null,
  isAuthenticated: false,
  isLoadingAuth: false,
  isLoadingPublicSettings: false,
  authError: null,
  logout: () => {},
  navigateToLogin: () => {},
  checkAppState: () => {},
  checkUserAuth: () => {},
  authChecked: true,
};

const AuthContext = createContext(AUTH_VALUE);

export const AuthProvider = ({ children }) => (
  <AuthContext.Provider value={AUTH_VALUE}>{children}</AuthContext.Provider>
);

export const useAuth = () => useContext(AuthContext);
