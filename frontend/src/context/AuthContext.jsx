import React, { createContext, useState, useEffect, useContext } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../firebase/config';
import {
  getUserProfile,
  loginUser,
  registerUser,
  updateProfileData,
  logoutUser,
} from '../firebase/firestoreService';

const AuthContext = createContext(null);

/**
 * AuthProvider wraps the entire application and supplies Firebase Auth session state,
 * Firestore student/admin profile details, and authentication actions (login, register, logout).
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('ub_token'));
  const [loading, setLoading] = useState(true);

  // Sync Firebase Auth session state on startup and auth changes
  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const [idToken, profile] = await Promise.all([
            firebaseUser.getIdToken(),
            getUserProfile(firebaseUser.uid),
          ]);
          const safeUser = profile || {
            id: firebaseUser.uid,
            fullName: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'UB Student',
            email: firebaseUser.email,
            matricule: 'UB-USER',
            role: 'STUDENT',
            profile: { level: 200 },
          };
          localStorage.setItem('ub_token', idToken);
          localStorage.setItem('ub_user', JSON.stringify(safeUser));
          setToken(idToken);
          setUser(safeUser);
        } catch (err) {
          console.error('Failed to restore Firebase session:', err);
          setUser(null);
          setToken(null);
        }
      } else {
        localStorage.removeItem('ub_token');
        localStorage.removeItem('ub_user');
        setToken(null);
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (identifier, password) => {
    const { token: receivedToken, user: receivedUser } = await loginUser(identifier, password);
    localStorage.setItem('ub_token', receivedToken);
    localStorage.setItem('ub_user', JSON.stringify(receivedUser));
    setToken(receivedToken);
    setUser(receivedUser);
    return receivedUser;
  };

  const register = async (formData) => {
    const { token: receivedToken, user: receivedUser } = await registerUser(formData);
    localStorage.setItem('ub_token', receivedToken);
    localStorage.setItem('ub_user', JSON.stringify(receivedUser));
    setToken(receivedToken);
    setUser(receivedUser);
    return receivedUser;
  };

  const updateProfile = async (formData) => {
    const { user: updatedUser } = await updateProfileData(formData);
    setUser(updatedUser);
    localStorage.setItem('ub_user', JSON.stringify(updatedUser));
    return updatedUser;
  };

  const refreshUser = async () => {
    if (!auth?.currentUser) return null;
    try {
      const profile = await getUserProfile(auth.currentUser.uid);
      if (profile) {
        setUser(profile);
        localStorage.setItem('ub_user', JSON.stringify(profile));
      }
      return profile;
    } catch (err) {
      console.error('Error refreshing user:', err);
      return null;
    }
  };

  const logout = async () => {
    await logoutUser();
    localStorage.removeItem('ub_token');
    localStorage.removeItem('ub_user');
    setToken(null);
    setUser(null);
  };

  const isAdmin = user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN';

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAdmin,
        login,
        register,
        logout,
        updateProfile,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
