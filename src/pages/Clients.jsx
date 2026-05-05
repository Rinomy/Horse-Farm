import React from 'react';
import { useStable } from '../context/StableContext';
import { Mail, Star, Award, TrendingUp } from 'lucide-react';

const Clients = () => {
  const { clients } = useStable();

  return (
    <div className="fade-in">
      <header style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Client <span className="gradient-text">Database</span></h1>
        <p style={{ color: 'var(--text-muted)' }}>Manage registered clients, memberships, and loyalty points.</p>
      </header>

      <div className="glass" style={{ overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)', background: 'rgba(255,255,255,0.02)' }}>
              <th style={{ padding: '20px', fontWeight: '600', color: 'var(--text-muted)' }}>Client Name</th>
              <th style={{ padding: '20px', fontWeight: '600', color: 'var(--text-muted)' }}>Riding Level</th>
              <th style={{ padding: '20px', fontWeight: '600', color: 'var(--text-muted)' }}>Membership</th>
              <th style={{ padding: '20px', fontWeight: '600', color: 'var(--text-muted)' }}>Bonus Points</th>
              <th style={{ padding: '20px', fontWeight: '600', color: 'var(--text-muted)' }}>Contact</th>
            </tr>
          </thead>
          <tbody>
            {clients.map(client => (
              <tr key={client.id} className="glass-hover" style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.2s' }}>
                <td style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                      {client.name.charAt(0)}
                    </div>
                    <span style={{ fontWeight: '500' }}>{client.name}</span>
                  </div>
                </td>
                <td style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <TrendingUp size={16} color="var(--primary)" />
                    {client.ridingLevel}
                  </div>
                </td>
                <td style={{ padding: '20px' }}>
                  <span style={{ 
                    padding: '4px 12px', 
                    borderRadius: '20px', 
                    fontSize: '0.8rem',
                    background: client.membership === 'Gold' ? '#f59e0b20' : '#94a3b820',
                    color: client.membership === 'Gold' ? '#f59e0b' : '#cbd5e1',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}>
                    {client.membership === 'Gold' && <Award size={14} />}
                    {client.membership}
                  </span>
                </td>
                <td style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600' }}>
                    <Star size={16} color="#f59e0b" />
                    {client.bonusPoints}
                  </div>
                </td>
                <td style={{ padding: '20px' }}>
                  <a href={`mailto:${client.email}`} style={{ color: 'var(--text-muted)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Mail size={16} />
                    {client.email}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Clients;
