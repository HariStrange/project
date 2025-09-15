import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
  type: 'admin' | 'candidate';
}

interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, type: 'admin' | 'candidate') => Promise<boolean>;
  register: (name: string, email: string, phone: string, password: string) => Promise<boolean>;
  logout: () => void;
  candidates: Candidate[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Hardcoded credentials
const ADMIN_CREDENTIALS = {
  email: 'admin@company.com',
  password: 'admin123',
  name: 'System Administrator'
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [candidates, setCandidates] = useState<Candidate[]>([]);

  useEffect(() => {
    // Load user from localStorage on app start
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    // Load registered candidates
    const savedCandidates = localStorage.getItem('registeredCandidates');
    if (savedCandidates) {
      setCandidates(JSON.parse(savedCandidates));
    }
  }, []);

  const login = async (email: string, password: string, type: 'admin' | 'candidate'): Promise<boolean> => {
    if (type === 'admin') {
      if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
        const adminUser: User = {
          id: 'admin-1',
          email: ADMIN_CREDENTIALS.email,
          name: ADMIN_CREDENTIALS.name,
          type: 'admin'
        };
        setUser(adminUser);
        localStorage.setItem('currentUser', JSON.stringify(adminUser));
        return true;
      }
    } else {
      const candidate = candidates.find(c => 
        (c.email === email || c.phone === email) && c.password === password
      );
      if (candidate) {
        const candidateUser: User = {
          id: candidate.id,
          email: candidate.email,
          name: candidate.name,
          type: 'candidate'
        };
        setUser(candidateUser);
        localStorage.setItem('currentUser', JSON.stringify(candidateUser));
        return true;
      }
    }
    return false;
  };

  const register = async (name: string, email: string, phone: string, password: string): Promise<boolean> => {
    // Check if email or phone already exists
    const exists = candidates.find(c => c.email === email || c.phone === phone);
    if (exists) {
      return false;
    }

    const newCandidate: Candidate = {
      id: `candidate-${Date.now()}`,
      name,
      email,
      phone,
      password
    };

    const updatedCandidates = [...candidates, newCandidate];
    setCandidates(updatedCandidates);
    localStorage.setItem('registeredCandidates', JSON.stringify(updatedCandidates));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, candidates }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}