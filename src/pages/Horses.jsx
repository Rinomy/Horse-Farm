import React, { useState } from 'react';
import { useStable } from '../context/StableContext';
import { useAuth } from '../context/AuthContext';
import { Activity, Edit2, Check, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Horses = () => {
  const { horses } = useStable();
  const { user } = useAuth();
  const [selectedHorse, setSelectedHorse] = useState(null);

  const canEdit = user?.role === 'Farmer' || user?.role === 'Worker';

  return (
    <div className="fade-in">
      <header style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Stable <span className="gradient-text">Horses</span></h1>
        <p style={{ color: 'var(--text-muted)' }}>Manage and view all horses currently in the stable.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
        {horses.map(horse => (
          <div key={horse.id} className="glass glass-hover" style={{ overflow: 'hidden', cursor: 'pointer' }} onClick={() => setSelectedHorse(horse)}>
            <img src={horse.image} alt={horse.name} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '4px' }}>{horse.name}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{horse.breed} • {horse.sex}</p>
                </div>
                <span style={{ 
                  padding: '4px 12px', 
                  borderRadius: '20px', 
                  fontSize: '0.75rem',
                  background: horse.available ? '#10b98120' : '#ef444420',
                  color: horse.available ? '#10b981' : '#ef4444'
                }}>
                  {horse.available ? 'Available' : 'Busy'}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem' }}>
                <Activity size={14} color="var(--primary)" />
                <span>Health: {horse.healthStatus}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {selectedHorse && (
          <div style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.7)',
            backdropFilter: 'blur(5px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px'
          }} onClick={() => setSelectedHorse(null)}>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass"
              style={{ width: '100%', maxWidth: '600px', overflow: 'hidden' }}
              onClick={e => e.stopPropagation()}
            >
              <div style={{ position: 'relative' }}>
                <img src={selectedHorse.image} alt={selectedHorse.name} style={{ width: '100%', height: '250px', objectFit: 'cover' }} />
                <button 
                  onClick={() => setSelectedHorse(null)}
                  style={{ position: 'absolute', top: '16px', right: '16px', background: 'rgba(0,0,0,0.5)', border: 'none', color: '#fff', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                >
                  <X size={16} />
                </button>
              </div>
              
              <div style={{ padding: '32px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                  <h2>{selectedHorse.name}</h2>
                  {canEdit && (
                    <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px' }}>
                      <Edit2 size={16} /> Edit Details
                    </button>
                  )}
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                  <div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Breed</p>
                    <p style={{ fontWeight: '500' }}>{selectedHorse.breed}</p>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Color & Sex</p>
                    <p style={{ fontWeight: '500' }}>{selectedHorse.color} • {selectedHorse.sex}</p>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Assigned Worker</p>
                    <p style={{ fontWeight: '500' }}>{selectedHorse.assignedWorker}</p>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Last Fed</p>
                    <p style={{ fontWeight: '500' }}>{selectedHorse.lastFed}</p>
                  </div>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Current Needs</p>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {selectedHorse.needs.length > 0 ? selectedHorse.needs.map(need => (
                        <span key={need} style={{ background: '#f59e0b20', color: '#f59e0b', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem' }}>
                          {need}
                        </span>
                      )) : (
                        <span style={{ background: '#10b98120', color: '#10b981', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Check size={14} /> All needs met
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Horses;
