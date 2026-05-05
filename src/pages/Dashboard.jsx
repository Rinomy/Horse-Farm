import React from 'react';
import { useStable } from '../context/StableContext';
import { Activity, Users, Calendar, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
const Dashboard = () => {
  const { horses, clients, rentals } = useStable();
  const navigate = useNavigate();

  const stats = [
    { label: 'Total Horses', value: horses.length, icon: Activity, color: '#10b981' },
    { label: 'Active Clients', value: clients.length, icon: Users, color: '#3b82f6' },
    { label: 'Today\'s Rentals', value: rentals.length, icon: Calendar, color: '#f59e0b' },
    { label: 'Care Alerts', value: horses.filter(h => h.needs.length > 0).length, icon: AlertTriangle, color: '#ef4444' },
  ];

  return (
    <div className="fade-in">
      <header style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Welcome back, <span className="gradient-text">Farmer</span></h1>
        <p style={{ color: 'var(--text-muted)' }}>Here's what's happening at your stable today.</p>
      </header>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
        gap: '24px',
        marginBottom: '40px'
      }}>
        {stats.map((stat) => (
          <div key={stat.label} className="glass" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '8px' }}>{stat.label}</p>
                <h3 style={{ fontSize: '1.8rem' }}>{stat.value}</h3>
              </div>
              <div style={{ 
                background: `${stat.color}20`, 
                padding: '12px', 
                borderRadius: '12px',
                color: stat.color
              }}>
                <stat.icon size={24} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <div className="glass" style={{ padding: '24px' }}>
          <h3 style={{ marginBottom: '20px' }}>Recent Horses</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {horses.slice(0, 3).map(horse => (
              <div key={horse.id} style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                padding: '12px',
                borderBottom: '1px solid var(--border)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <img src={horse.image} alt={horse.name} style={{ width: '48px', height: '48px', borderRadius: '8px', objectFit: 'crop' }} />
                  <div>
                    <p style={{ fontWeight: '600' }}>{horse.name}</p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{horse.breed}</p>
                  </div>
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
            ))}
          </div>
        </div>

        <div className="glass" style={{ padding: '24px' }}>
          <h3 style={{ marginBottom: '20px' }}>Quick Actions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button className="btn-primary" style={{ width: '100%' }} onClick={() => navigate('/rentals')}>New Rental</button>
            <button className="glass-hover" style={{ 
              width: '100%', 
              background: 'transparent', 
              border: '1px solid var(--border)',
              padding: '10px',
              borderRadius: '8px',
              color: 'var(--text-main)'
            }} onClick={() => navigate('/clients')}>Register Client</button>
            <button className="glass-hover" style={{ 
              width: '100%', 
              background: 'transparent', 
              border: '1px solid var(--border)',
              padding: '10px',
              borderRadius: '8px',
              color: 'var(--text-main)'
            }} onClick={() => navigate('/inventory')}>Inventory Check</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
