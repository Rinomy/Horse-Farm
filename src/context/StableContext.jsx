import React, { createContext, useContext, useState } from 'react';
import { HORSES, CLIENTS, INVENTORY, WORKERS } from '../data/mockData';

const StableContext = createContext();

export const StableProvider = ({ children }) => {
  const [horses, setHorses] = useState(HORSES);
  const [clients, setClients] = useState(CLIENTS);
  const [inventory, setInventory] = useState(INVENTORY);
  const [rentals, setRentals] = useState([]);

  const addRental = (rental) => {
    setRentals([...rentals, { ...rental, id: Date.now(), status: 'Confirmed' }]);
    // Mark horse as unavailable
    setHorses(prev => prev.map(h => h.id === rental.horseId ? { ...h, available: false } : h));
  };

  const updateHorseCare = (horseId, feedId, quantity) => {
    setHorses(prev => prev.map(h => 
      h.id === horseId ? { ...h, lastFed: new Date().toLocaleString(), needs: [] } : h
    ));
    setInventory(prev => ({
      ...prev,
      feed: prev.feed.map(f => f.id === feedId ? { ...f, quantity: f.quantity - quantity } : f)
    }));
  };

  return (
    <StableContext.Provider value={{ 
      horses, 
      clients, 
      inventory, 
      rentals, 
      addRental, 
      updateHorseCare,
      workers: WORKERS
    }}>
      {children}
    </StableContext.Provider>
  );
};

export const useStable = () => useContext(StableContext);
