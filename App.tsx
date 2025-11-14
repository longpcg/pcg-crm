import React, { useState, createContext, useMemo, useCallback } from 'react';
import { User, Customer, Order, UserRole } from './types';
import { INITIAL_USERS, CUSTOMERS, ORDERS } from './constants';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import CustomerList from './components/CustomerList';
import OrderList from './components/OrderList';
import Reports from './components/Reports';
import UserManagement from './components/UserManagement';
import Login from './components/Login';

type View = 'dashboard' | 'customers' | 'orders' | 'reports' | 'userManagement';

interface AppContextType {
  currentUser: User;
  users: User[];
  customers: Customer[];
  orders: Order[];
  addCustomer: (customer: Customer) => void;
  addOrder: (order: Order) => void;
  addUser: (user: Omit<User, 'id'>) => void;
  logout: () => void;
}

export const AppContext = createContext<AppContextType | null>(null);

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [customers, setCustomers] = useState<Customer[]>(CUSTOMERS);
  const [orders, setOrders] = useState<Order[]>(ORDERS);
  const [currentView, setCurrentView] = useState<View>('dashboard');

  const addCustomer = useCallback((customer: Customer) => {
    setCustomers(prev => [...prev, customer]);
  }, []);

  const addOrder = useCallback((order: Order) => {
    setOrders(prev => [...prev, order]);
  }, []);
  
  const addUser = useCallback((user: Omit<User, 'id'>) => {
    setUsers(prev => [...prev, { ...user, id: Date.now() }]);
  }, []);

  const handleLogin = useCallback((username: string, password: string): boolean => {
    const user = users.find(u => u.name === username && u.password === password);
    if (user) {
      setCurrentUser(user);
      setCurrentView('dashboard'); // Reset view on login
      return true;
    }
    return false;
  }, [users]);

  const handleLogout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  const renderView = () => {
    switch (currentView) {
      case 'customers':
        return <CustomerList />;
      case 'orders':
        return <OrderList />;
      case 'reports':
        return <Reports />;
      case 'userManagement':
          return <UserManagement />;
      case 'dashboard':
      default:
        return <Dashboard />;
    }
  };
  
  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }
  
  const contextValue: AppContextType = {
    currentUser,
    users,
    customers,
    orders,
    addCustomer,
    addOrder,
    addUser,
    logout: handleLogout,
  };


  return (
    <AppContext.Provider value={contextValue}>
      <div className="flex h-screen bg-gray-100 text-gray-800">
        <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-4 sm:p-6 lg:p-8">
            {renderView()}
          </main>
        </div>
      </div>
    </AppContext.Provider>
  );
};

export default App;