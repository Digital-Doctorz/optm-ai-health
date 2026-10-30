import React, { createContext, useContext, useMemo } from 'react';

/**
 * AuthContext — local-only stub.
 *
 * The Base44 backend this app was scaffolded against is retired: every
 * endpoint (`/entities/User/me`, `/entities/BlogPost`, `/analytics/track`)
 * returns `404 App not found`. There is therefore no server-side session.
 *
 * Public marketing pages are fully anonymous, so the provider exposes a
 * stable, non-null context with the same shape as before — components can
 * read `user` / `isAuthenticated` without extra null checks, and no network
 * request is made on page load.
 */

const AuthContext = createContext(null);

const NOOP = () => {};

export const AuthProvider = ({ children }) => {
  const value = useMemo(
    () => ({
      user: null,
      isAuthenticated: false,
      isLoadingAuth: false,
      authError: null,
      logout: NOOP,
      navigateToLogin: NOOP,
      checkAppState: NOOP,
    }),
    []
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
