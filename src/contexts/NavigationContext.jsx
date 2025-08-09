import React, { createContext, useState, useContext } from 'react';

const NavigationContext = createContext();

export const NavigationProvider = ({ children }) => {
  const [activeView, setActiveView] = useState('dashboard');

  const switchView = (view) => {
    setActiveView(view);
  };

  return (
    <NavigationContext.Provider value={{ activeView, switchView }}>
      {children}
    </NavigationContext.Provider>
  );
};

export const useNavigation = () => useContext(NavigationContext);