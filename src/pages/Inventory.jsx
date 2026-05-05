import React, { useState } from 'react';
import { useStable } from '../context/StableContext';
import { Box, AlertCircle, RefreshCw, ChevronRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';

const Inventory = () => {
  const { inventory, horses, updateHorseCare } = useStable();
  const [selectedHorse, setSelectedHorse] = useState(null);
  const [selectedFeed, setSelectedFeed] = useState(null);
  const [processing, setProcessing] = useState(false);

  const horsesWithNeeds = horses.filter(h => h.needs.length > 0);

  const handleFeed = () => {
    if (!selectedHorse || !selectedFeed) return;
    setProcessing(true);
    setTimeout(() => {
      updateHorseCare(selectedHorse.id, selectedFeed.id, 5); // 5kg default
      setProcessing(false);
      setSelectedHorse(null);
      setSelectedFeed(null);
    }, 1500);
  };

  return (
    <div className="fade-in">
      <header style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Inventory & <span className="gradient-text">Horse Care</span></h1>
        <p style={{ color: 'var(--text-muted)' }}>Manage stock and fulfill horse care needs.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
        {/* Left: Inventory Stock */}
        <section>
          <h3 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Box size={20} color="var(--primary)" /> Stock Levels
          </h3>
          <div style={{ display: 'grid', gap: '16px' }}>
            {inventory.feed.map(item => (
              <div key={item.id} className="glass" style={{ padding: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{ fontWeight: '600' }}>{item.name}</p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Inventory ID: #F0{item.id}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: '1.2rem', fontWeight: '700', color: item.quantity < 50 ? '#ef4444' : '#fff' }}>
                      {item.quantity} {item.unit}
                    </p>
                    {item.quantity < 50 && <span style={{ fontSize: '0.7rem', color: '#ef4444' }}>Low Stock</span>}
                  </div>
                </div>
                <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', marginTop: '12px' }}>
                  <div style={{ width: `${(item.quantity / 500) * 100}%`, height: '100%', background: 'var(--primary)', borderRadius: '2px' }}></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Right: Care Actions */}
        <section>
          <h3 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <AlertCircle size={20} color="#f59e0b" /> Pending Care
          </h3>
          <div className="glass" style={{ padding: '24px' }}>
            {!selectedHorse ? (
              <div style={{ display: 'grid', gap: '12px' }}>
                {horsesWithNeeds.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '20px' }}>All horses are well-cared for.</p>
                ) : (
                  horsesWithNeeds.map(horse => (
                    <div 
                      key={horse.id} 
                      className="glass-hover" 
                      style={{ 
                        padding: '12px', 
                        borderRadius: '12px', 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        cursor: 'pointer',
                        border: '1px solid var(--border)'
                      }}
                      onClick={() => setSelectedHorse(horse)}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <img src={horse.image} style={{ width: '40px', height: '40px', borderRadius: '8px' }} alt="" />
                        <div>
                          <p style={{ fontSize: '0.9rem', fontWeight: '600' }}>{horse.name}</p>
                          <p style={{ fontSize: '0.75rem', color: '#f59e0b' }}>Needs: {horse.needs.join(', ')}</p>
                        </div>
                      </div>
                      <ChevronRight size={18} />
                    </div>
                  ))
                )}
              </div>
            ) : (
              <div>
                <button 
                  onClick={() => setSelectedHorse(null)}
                  style={{ background: 'transparent', border: 'none', color: 'var(--primary)', cursor: 'pointer', marginBottom: '16px' }}
                >
                  ← Back to list
                </button>
                <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                  <img src={selectedHorse.image} style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', marginBottom: '12px', border: '3px solid var(--primary)' }} alt="" />
                  <h4>Feeding {selectedHorse.name}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Assigned Worker: {selectedHorse.assignedWorker}</p>
                </div>

                <div style={{ display: 'grid', gap: '10px', marginBottom: '24px' }}>
                  <p style={{ fontSize: '0.85rem', marginBottom: '8px' }}>Select Feed Type:</p>
                  {inventory.feed.map(feed => (
                    <div 
                      key={feed.id}
                      onClick={() => setSelectedFeed(feed)}
                      style={{ 
                        padding: '12px', 
                        borderRadius: '8px', 
                        border: '1px solid',
                        borderColor: selectedFeed?.id === feed.id ? 'var(--primary)' : 'var(--border)',
                        background: selectedFeed?.id === feed.id ? 'var(--primary)10' : 'transparent',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between'
                      }}
                    >
                      <span>{feed.name}</span>
                      {selectedFeed?.id === feed.id && <Check size={16} color="var(--primary)" />}
                    </div>
                  ))}
                </div>

                <button 
                  className="btn-primary" 
                  style={{ width: '100%' }} 
                  disabled={!selectedFeed || processing}
                  onClick={handleFeed}
                >
                  {processing ? (
                    <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                      <RefreshCw size={18} className="spin" /> Processing...
                    </span>
                  ) : 'Confirm Feeding (5kg)'}
                </button>
              </div>
            )}
          </div>
        </section>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .spin { animation: spin 1s linear infinite; }
      `}</style>
    </div>
  );
};

export default Inventory;
