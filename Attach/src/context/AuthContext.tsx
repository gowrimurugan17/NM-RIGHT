import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, VerificationState } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  verificationState: VerificationState;
  login: (idProof: string, password: string) => Promise<boolean>;
  logout: () => void;
  verifyIris: (irisData: File) => Promise<boolean>;
  verifyFingerprint: (fingerprintData: File) => Promise<boolean>;
  verifyDocuments: (authorCAD: File, panNumber: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [verificationState, setVerificationState] = useState<VerificationState>({
    irisVerified: false,
    fingerprintVerified: false,
    documentVerified: false,
  });

  // Mock login function - in a real app, this would call an API
  const login = async (idProof: string, password: string): Promise<boolean> => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        if (idProof && password) {
          setUser({
            id: '123456',
            name: 'John Doe',
            idProof,
          });
          setIsAuthenticated(true);
          resolve(true);
        } else {
          resolve(false);
        }
      }, 1000);
    });
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    setVerificationState({
      irisVerified: false,
      fingerprintVerified: false,
      documentVerified: false,
    });
  };

  // Mock verification functions
  const verifyIris = async (irisData: File): Promise<boolean> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        setVerificationState(prev => ({ ...prev, irisVerified: true }));
        resolve(true);
      }, 1500);
    });
  };

  const verifyFingerprint = async (fingerprintData: File): Promise<boolean> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        setVerificationState(prev => ({ ...prev, fingerprintVerified: true }));
        resolve(true);
      }, 1500);
    });
  };

  const verifyDocuments = async (authorCAD: File, panNumber: string): Promise<boolean> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (panNumber && panNumber.match(/^[A-Z]{5}[0-9]{4}[A-Z]$/)) {
          setVerificationState(prev => ({ ...prev, documentVerified: true }));
          resolve(true);
        } else {
          resolve(false);
        }
      }, 1500);
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        verificationState,
        login,
        logout,
        verifyIris,
        verifyFingerprint,
        verifyDocuments,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};