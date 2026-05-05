import React, { useState } from 'react';
import { useStable } from '../context/StableContext';
import { CheckCircle, Search, Calendar, User, Activity as HorseIcon, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Rentals = () => {
  const { clients, horses, addRental } = useStable();
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState({
    clientId: null,
    horseId: null,
    date: '',
    time: '',
    duration: '1'
  });

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const handleComplete = () => {
    addRental(booking);
    setStep(4);
  };

  const selectedClient = clients.find(c => c.id === booking.clientId);
  const selectedHorse = horses.find(h => h.id === booking.horseId);

  return (
    <div className="fade-in">
      <header style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Create <span className="gradient-text">New Rental</span></h1>
        <p style={{ color: 'var(--text-muted)' }}>Follow the steps to book a horse riding session.</p>
      </header>

      {/* Progress Bar */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '40px' }}>
        {[1, 2, 3].map(s => (
          <div key={s} style={{ 
            flex: 1, 
            height: '4px', 
            background: step >= s ? 'var(--primary)' : 'var(--border)',
            borderRadius: '2px',
            transition: 'background 0.3s'
          }}></div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div 
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h3 style={{ marginBottom: '24px' }}>Step 1: Select Client</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
              {clients.map(client => (
                <div 
                  key={client.id} 
                  className={`glass glass-hover ${booking.clientId === client.id ? 'active-card' : ''}`}
                  style={{ padding: '20px', cursor: 'pointer' }}
                  onClick={() => setBooking({ ...booking, clientId: client.id })}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div>
                      <p style={{ fontWeight: '600' }}>{client.name}</p>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{client.ridingLevel} • {client.membership}</p>
                    </div>
                    {booking.clientId === client.id && <CheckCircle color="var(--primary)" />}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '32px' }}>
              <button className="btn-primary" disabled={!booking.clientId} onClick={nextStep}>Next: Choose Horse</button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div 
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h3 style={{ marginBottom: '24px' }}>Step 2: Select Horse</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
              {horses.filter(h => h.available).map(horse => (
                <div 
                  key={horse.id} 
                  className={`glass glass-hover ${booking.horseId === horse.id ? 'active-card' : ''}`}
                  style={{ padding: '20px', cursor: 'pointer' }}
                  onClick={() => setBooking({ ...booking, horseId: horse.id })}
                >
                  <img src={horse.image} style={{ width: '100%', height: '150px', borderRadius: '12px', objectFit: 'cover', marginBottom: '16px' }} alt="" />
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div>
                      <p style={{ fontWeight: '600' }}>{horse.name}</p>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{horse.breed}</p>
                    </div>
                    {booking.horseId === horse.id && <CheckCircle color="var(--primary)" />}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '32px', display: 'flex', gap: '16px' }}>
              <button className="glass-hover" onClick={prevStep} style={{ background: 'transparent', color: '#fff', border: '1px solid var(--border)', padding: '10px 20px', borderRadius: '8px' }}>Back</button>
              <button className="btn-primary" disabled={!booking.horseId} onClick={nextStep}>Next: Schedule</button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div 
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h3 style={{ marginBottom: '24px' }}>Step 3: Confirm Details</h3>
            <div className="glass" style={{ padding: '32px', maxWidth: '600px' }}>
              <div style={{ display: 'grid', gap: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <User color="var(--primary)" />
                  <div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Client</p>
                    <p style={{ fontWeight: '600' }}>{selectedClient?.name}</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <HorseIcon color="var(--primary)" />
                  <div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Horse</p>
                    <p style={{ fontWeight: '600' }}>{selectedHorse?.name}</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '24px' }}>
                   <div style={{ flex: 1 }}>
                     <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Date</label>
                     <input type="date" className="glass" style={{ width: '100%', padding: '10px', color: '#fff', border: '1px solid var(--border)', borderRadius: '8px' }} onChange={e => setBooking({...booking, date: e.target.value})} />
                   </div>
                   <div style={{ flex: 1 }}>
                     <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Time</label>
                     <input type="time" className="glass" style={{ width: '100%', padding: '10px', color: '#fff', border: '1px solid var(--border)', borderRadius: '8px' }} onChange={e => setBooking({...booking, time: e.target.value})} />
                   </div>
                </div>
              </div>
            </div>
            <div style={{ marginTop: '32px', display: 'flex', gap: '16px' }}>
              <button className="glass-hover" onClick={prevStep} style={{ background: 'transparent', color: '#fff', border: '1px solid var(--border)', padding: '10px 20px', borderRadius: '8px' }}>Back</button>
              <button className="btn-primary" onClick={handleComplete}>Confirm Booking</button>
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div 
            key="step4"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            style={{ textAlign: 'center', padding: '60px 0' }}
          >
            <div style={{ display: 'inline-flex', background: 'var(--primary)20', padding: '24px', borderRadius: '50%', marginBottom: '24px' }}>
              <CheckCircle size={64} color="var(--primary)" />
            </div>
            <h2 style={{ fontSize: '2rem', marginBottom: '12px' }}>Booking Confirmed!</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>{selectedHorse?.name} is ready for {selectedClient?.name} on {booking.date}.</p>
            <button className="btn-primary" onClick={() => setStep(1)}>Create Another</button>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .active-card {
          border-color: var(--primary) !important;
          background: rgba(16, 185, 129, 0.05) !important;
        }
        input[type="date"]::-webkit-calendar-picker-indicator,
        input[type="time"]::-webkit-calendar-picker-indicator {
          filter: invert(1);
        }
      `}</style>
    </div>
  );
};

export default Rentals;
