import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [customer, setCustomer] = useState(() => {
    const saved = localStorage.getItem('customer');
    return saved ? JSON.parse(saved) : null;
  });

  const [token, setToken] = useState(() => localStorage.getItem('token') || null);

  const role = customer?.role || null;

  const login = (customerData, jwtToken) => {
    setCustomer(customerData);
    setToken(jwtToken);
    localStorage.setItem('customer', JSON.stringify(customerData));
    localStorage.setItem('token', jwtToken);
  };

  const logout = () => {
    setCustomer(null);
    setToken(null);
    localStorage.removeItem('customer');
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ customer, token, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
