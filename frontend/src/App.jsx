import React, { useState } from 'react';

function App() {
  const [currentView, setCurrentView] = useState('leads'); // 'leads', 'dashboard', 'history', 'login'
  const [showAddLeadModal, setShowAddLeadModal] = useState(false);
  const [editingLead, setEditingLead] = useState(null);
  const [selectedLeadReport, setSelectedLeadReport] = useState(null);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [hoveredSlice, setHoveredSlice] = useState(null);
  const [profilePic, setProfilePic] = useState(null);

  const [leads, setLeads] = useState([
    { 
      id: 1, 
      name: 'vaishnavi bhalekar', 
      company: 'pc components', 
      status: 'CONVERTED', 
      phone: '9421214698', 
      source: 'Walk-in', 
      deadline: '2026-10-05',
      history: [
        { date: '2026-10-01 10:30 AM', action: 'Lead Created via Walk-in' },
        { date: '2026-10-03 02:15 PM', action: 'Status updated to CONTACTED' },
        { date: '2026-10-05 11:00 AM', action: 'Status updated to CONVERTED' }
      ]
    },
    { 
      id: 2, 
      name: 'shreya takalkar', 
      company: 'metals material', 
      status: 'NEW', 
      phone: '7756076682', 
      source: 'Instagram', 
      deadline: '2026-10-19',
      history: [
        { date: '2026-10-06 04:20 PM', action: 'Lead Created via Instagram' }
      ]
    },
    { 
      id: 3, 
      name: 'vaishnavi mhalagi', 
      company: 'retail', 
      status: 'CONTACTED', 
      phone: '9502566987', 
      source: 'Instagram', 
      deadline: '2026-10-19',
      history: [
        { date: '2026-10-02 09:10 AM', action: 'Lead Created via Instagram' },
        { date: '2026-10-04 01:00 PM', action: 'Status updated to CONTACTED' }
      ]
    },
    { 
      id: 4, 
      name: 'pratiksha patil', 
      company: 'hardware parts', 
      status: 'CONVERTED', 
      phone: '958621214698', 
      source: 'Website', 
      deadline: '',
      history: [
        { date: '2026-09-28 11:00 AM', action: 'Lead Created via Website' },
        { date: '2026-10-01 03:45 PM', action: 'Status updated to CONVERTED' }
      ]
    },
    { 
      id: 5, 
      name: 'prabha yadav', 
      company: 'electronics components', 
      status: 'NEW', 
      phone: '9922334455', 
      source: 'Website', 
      deadline: '2026-10-04',
      history: [
        { date: '2026-10-05 12:30 PM', action: 'Lead Created via Website' }
      ]
    }
  ]);

  const [newLead, setNewLead] = useState({ name: '', company: '', phone: '', source: 'Website', deadline: '', status: 'NEW' });

  const handleAddLeadSubmit = (e) => {
    e.preventDefault();
    if (!newLead.name || !newLead.phone) return;
    const newEntry = {
      id: leads.length + 1,
      ...newLead,
      history: [{ date: new Date().toLocaleString(), action: `Lead Created via ${newLead.source}` }]
    };
    setLeads([...leads, newEntry]);
    setNewLead({ name: '', company: '', phone: '', source: 'Website', deadline: '', status: 'NEW' });
    setShowAddLeadModal(false);
  };

  const handleEditLeadSubmit = (e) => {
    e.preventDefault();
    const updatedHistoryEntry = { date: new Date().toLocaleString(), action: `Lead info updated / Status: ${editingLead.status}` };
    const updatedLeads = leads.map(lead => {
      if (lead.id === editingLead.id) {
        return {
          ...editingLead,
          history: [...(lead.history || []), updatedHistoryEntry]
        };
      }
      return lead;
    });
    setLeads(updatedLeads);
    setEditingLead(null);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePic(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const getStatusBg = (status) => {
    if (status === 'CONVERTED') return '#059669';
    if (status === 'CONTACTED') return '#d97706';
    return '#2563eb';
  };

  // 1. Login View
  if (currentView === 'login') {
    return (
      <div style={{ fontFamily: 'Inter, Arial, sans-serif', backgroundColor: '#f1f5f9', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ backgroundColor: '#fff', padding: '35px', borderRadius: '16px', width: '380px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', textAlign: 'center', border: '1px solid #e2e8f0' }}>
          <h2 style={{ color: '#0f172a', marginBottom: '6px', fontSize: '22px' }}>Mini CRM Login</h2>
          <p style={{ color: '#64748b', fontSize: '13px', marginBottom: '24px' }}>Enter your credentials to access professional portal</p>
          <div style={{ textAlign: 'left', marginBottom: '16px' }}>
            <label style={{ fontSize: '11px', color: '#475569', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Email Address</label>
            <input type="email" defaultValue="shreya@crm.com" style={{ width: '100%', padding: '10px 12px', marginTop: '6px', border: '1px solid #cbd5e1', borderRadius: '8px', boxSizing: 'border-box', fontSize: '14px', outline: 'none' }} />
          </div>
          <div style={{ textAlign: 'left', marginBottom: '24px' }}>
            <label style={{ fontSize: '11px', color: '#475569', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Password</label>
            <input type="password" defaultValue="password123" style={{ width: '100%', padding: '10px 12px', marginTop: '6px', border: '1px solid #cbd5e1', borderRadius: '8px', boxSizing: 'border-box', fontSize: '14px', outline: 'none' }} />
          </div>
          <button 
            onClick={() => setCurrentView('leads')}
            style={{ width: '100%', backgroundColor: '#2563eb', color: '#fff', border: 'none', padding: '12px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '14px', boxShadow: '0 4px 12px rgba(37,99,235,0.2)' }}>
            Sign In
          </button>
        </div>
      </div>
    );
  }

  // 2. Dashboard View
  if (currentView === 'dashboard') {
    const totalLeads = leads.length;
    const convertedCount = leads.filter(l => l.status === 'CONVERTED').length;
    const newCount = leads.filter(l => l.status === 'NEW').length;
    const contactedCount = leads.filter(l => l.status === 'CONTACTED').length;
    
    const conversionRate = totalLeads > 0 ? ((convertedCount / totalLeads) * 100).toFixed(1) : 0;
    const followUpsDue = leads.filter(l => l.deadline).length;

    const sourceCounts = leads.reduce((acc, lead) => {
      acc[lead.source] = (acc[lead.source] || 0) + 1;
      return acc;
    }, {});

    const newDeg = totalLeads > 0 ? (newCount / totalLeads) * 360 : 0;
    const contactedDeg = newDeg + (totalLeads > 0 ? (contactedCount / totalLeads) * 360 : 0);

    const pieGradient = `conic-gradient(
      #2563eb 0deg ${newDeg}deg,
      #d97706 ${newDeg}deg ${contactedDeg}deg,
      #059669 ${contactedDeg}deg 360deg
    )`;

    return (
      <div style={{ fontFamily: 'Inter, Arial, sans-serif', backgroundColor: '#f8fafc', minHeight: '100vh', margin: 0, padding: 0 }}>
        <style>
          {`
            @keyframes spinIn {
              0% { transform: rotate(-90deg) scale(0.5); opacity: 0; }
              100% { transform: rotate(0deg) scale(1); opacity: 1; }
            }
            .animated-pie-chart {
              animation: spinIn 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
            }
          `}
        </style>

        <nav style={{ backgroundColor: '#1e3a8a', padding: '14px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#fff', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '35px' }}>
            <span style={{ fontSize: '20px', fontWeight: '800', letterSpacing: '0.5px' }}>Mini CRM</span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => setCurrentView('dashboard')} style={{ backgroundColor: '#2563eb', border: 'none', color: '#fff', padding: '7px 14px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: '600' }}>Dashboard</button>
              <button onClick={() => setCurrentView('leads')} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', cursor: 'pointer', fontSize: '13px', fontWeight: '600' }}>Leads</button>
              <button onClick={() => setCurrentView('history')} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', cursor: 'pointer', fontSize: '13px', fontWeight: '600' }}>History</button>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'rgba(255,255,255,0.1)', padding: '4px 12px 4px 4px', borderRadius: '30px', border: '1px solid rgba(255,255,255,0.15)' }}>
              <div onClick={() => setShowProfileModal(true)} style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#0f172a', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold', overflow: 'hidden', border: '2px solid #fff', cursor: 'pointer' }} title="Click to view profile photo">
                {profilePic ? (
                  <img src={profilePic} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <span>ST</span>
                )}
              </div>
              <span style={{ fontSize: '13px', fontWeight: '600', color: '#f8fafc' }}>shreya takalkar</span>
            </div>

            <button onClick={() => setCurrentView('login')} style={{ backgroundColor: '#0f172a', color: '#fff', border: 'none', padding: '8px 18px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold', boxShadow: '0 2px 5px rgba(0,0,0,0.2)' }}>
              Logout
            </button>
          </div>
        </nav>

        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '30px 20px' }}>
          <div style={{ marginBottom: '25px' }}>
            <h1 style={{ margin: 0, fontSize: '26px', color: '#0f172a', fontWeight: '700' }}>Dashboard Analytics</h1>
            <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: '#64748b' }}>Real-time overview of active pipeline and lead conversions</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '30px' }}>
            <div style={{ backgroundColor: '#fff', padding: '22px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' }}>
              <div style={{ fontSize: '11px', fontWeight: '700', color: '#64748b', letterSpacing: '0.8px' }}>TOTAL LEADS</div>
              <div style={{ fontSize: '32px', fontWeight: '800', color: '#0f172a', marginTop: '8px' }}>{totalLeads}</div>
            </div>
            <div style={{ backgroundColor: '#fff', padding: '22px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' }}>
              <div style={{ fontSize: '11px', fontWeight: '700', color: '#64748b', letterSpacing: '0.8px' }}>CONVERTED</div>
              <div style={{ fontSize: '32px', fontWeight: '800', color: '#059669', marginTop: '8px' }}>{convertedCount}</div>
            </div>
            <div style={{ backgroundColor: '#fff', padding: '22px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' }}>
              <div style={{ fontSize: '11px', fontWeight: '700', color: '#64748b', letterSpacing: '0.8px' }}>CONVERSION RATE</div>
              <div style={{ fontSize: '32px', fontWeight: '800', color: '#2563eb', marginTop: '8px' }}>{conversionRate}%</div>
            </div>
            <div style={{ backgroundColor: '#fff', padding: '22px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.02)', borderLeft: '4px solid #f97316' }}>
              <div style={{ fontSize: '11px', fontWeight: '700', color: '#64748b', letterSpacing: '0.8px' }}>FOLLOW-UPS DUE</div>
              <div style={{ fontSize: '32px', fontWeight: '800', color: '#f97316', marginTop: '8px' }}>{followUpsDue}</div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '24px' }}>
            <div style={{ backgroundColor: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' }}>
              <h3 style={{ margin: '0 0 4px 0', fontSize: '16px', color: '#0f172a', fontWeight: '700' }}>Leads Breakdown by Status</h3>
              <p style={{ margin: '0 0 20px 0', fontSize: '12px', color: '#64748b' }}>Hover over chart segments or items to inspect metrics</p>
              
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '10px 0', position: 'relative' }}>
                <div 
                  className="animated-pie-chart"
                  style={{ 
                    width: '150px', 
                    height: '150px', 
                    borderRadius: '50%', 
                    background: pieGradient, 
                    position: 'relative', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    transform: hoveredSlice ? 'scale(1.08)' : 'scale(1)',
                    boxShadow: hoveredSlice ? '0 10px 25px rgba(0,0,0,0.15)' : '0 4px 10px rgba(0,0,0,0.05)'
                  }}
                >
                  <div style={{ width: '92px', height: '92px', backgroundColor: '#fff', borderRadius: '50%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.03)' }}>
                    <span style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a' }}>{hoveredSlice ? hoveredSlice.count : totalLeads}</span>
                    <span style={{ fontSize: '8px', fontWeight: '700', color: '#64748b', textAlign: 'center', padding: '0 4px', letterSpacing: '0.5px' }}>
                      {hoveredSlice ? hoveredSlice.name.toUpperCase() : 'TOTAL LEADS'}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px' }}>
                  <div 
                    onMouseEnter={() => setHoveredSlice({ name: 'New Leads', count: newCount })}
                    onMouseLeave={() => setHoveredSlice(null)}
                    style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', padding: '6px 10px', borderRadius: '6px', backgroundColor: hoveredSlice?.name === 'New Leads' ? '#eff6ff' : 'transparent', transition: 'background 0.2s' }}
                  >
                    <div style={{ width: '12px', height: '12px', backgroundColor: '#2563eb', borderRadius: '3px' }}></div>
                    <span style={{ color: '#334155', fontWeight: '600' }}>New ({newCount})</span>
                  </div>

                  <div 
                    onMouseEnter={() => setHoveredSlice({ name: 'Contacted Leads', count: contactedCount })}
                    onMouseLeave={() => setHoveredSlice(null)}
                    style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', padding: '6px 10px', borderRadius: '6px', backgroundColor: hoveredSlice?.name === 'Contacted Leads' ? '#fffbeb' : 'transparent', transition: 'background 0.2s' }}
                  >
                    <div style={{ width: '12px', height: '12px', backgroundColor: '#d97706', borderRadius: '3px' }}></div>
                    <span style={{ color: '#334155', fontWeight: '600' }}>Contacted ({contactedCount})</span>
                  </div>

                  <div 
                    onMouseEnter={() => setHoveredSlice({ name: 'Converted Leads', count: convertedCount })}
                    onMouseLeave={() => setHoveredSlice(null)}
                    style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', padding: '6px 10px', borderRadius: '6px', backgroundColor: hoveredSlice?.name === 'Converted Leads' ? '#ecfdf5' : 'transparent', transition: 'background 0.2s' }}
                  >
                    <div style={{ width: '12px', height: '12px', backgroundColor: '#059669', borderRadius: '3px' }}></div>
                    <span style={{ color: '#334155', fontWeight: '600' }}>Converted ({convertedCount})</span>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ backgroundColor: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' }}>
              <h3 style={{ margin: '0 0 4px 0', fontSize: '16px', color: '#0f172a', fontWeight: '700' }}>Lead Source Breakdown</h3>
              <p style={{ margin: '0 0 20px 0', fontSize: '12px', color: '#64748b' }}>Distribution across customer acquisition channels</p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {Object.keys(sourceCounts).map((sourceName) => (
                  <div key={sourceName} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f8fafc', padding: '12px 14px', borderRadius: '8px', border: '1px solid #f1f5f9' }}>
                    <span style={{ fontSize: '13px', fontWeight: '600', color: '#334155' }}>{sourceName}</span>
                    <span style={{ backgroundColor: '#e2e8f0', color: '#0f172a', padding: '3px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' }}>
                      {sourceCounts[sourceName]} Lead(s)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // History Tab View
  if (currentView === 'history') {
    return (
      <div style={{ fontFamily: 'Inter, Arial, sans-serif', backgroundColor: '#f8fafc', minHeight: '100vh', margin: 0, padding: 0 }}>
        <nav style={{ backgroundColor: '#1e3a8a', padding: '14px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#fff', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '35px' }}>
            <span style={{ fontSize: '20px', fontWeight: '800', letterSpacing: '0.5px' }}>Mini CRM</span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => setCurrentView('dashboard')} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', cursor: 'pointer', fontSize: '13px', fontWeight: '600' }}>Dashboard</button>
              <button onClick={() => setCurrentView('leads')} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', cursor: 'pointer', fontSize: '13px', fontWeight: '600' }}>Leads</button>
              <button onClick={() => setCurrentView('history')} style={{ backgroundColor: '#2563eb', border: 'none', color: '#fff', padding: '7px 14px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: '600' }}>History</button>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'rgba(255,255,255,0.1)', padding: '4px 12px 4px 4px', borderRadius: '30px', border: '1px solid rgba(255,255,255,0.15)' }}>
              <div onClick={() => setShowProfileModal(true)} style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#0f172a', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold', overflow: 'hidden', border: '2px solid #fff', cursor: 'pointer' }} title="Click to view profile photo">
                {profilePic ? (
                  <img src={profilePic} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <span>ST</span>
                )}
              </div>
              <span style={{ fontSize: '13px', fontWeight: '600', color: '#f8fafc' }}>shreya takalkar</span>
            </div>

            <button onClick={() => setCurrentView('login')} style={{ backgroundColor: '#0f172a', color: '#fff', border: 'none', padding: '8px 18px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold', boxShadow: '0 2px 5px rgba(0,0,0,0.2)' }}>
              Logout
            </button>
          </div>
        </nav>

        <div style={{ maxWidth: '1000px', margin: '30px auto', padding: '0 20px' }}>
          <div style={{ marginBottom: '24px' }}>
            <h1 style={{ margin: 0, fontSize: '26px', color: '#0f172a', fontWeight: '700' }}>Complete Lead Activity History</h1>
            <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: '#64748b' }}>Chronological timeline of all system leads and pipeline activities</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {leads.map((lead) => (
              <div key={lead.id} style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '14px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', borderBottom: '1px solid #f1f5f9', paddingBottom: '8px' }}>
                  <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '700', color: '#0f172a', textTransform: 'uppercase' }}>{lead.name}</h3>
                  <span style={{ fontSize: '11px', fontWeight: '700', color: '#64748b' }}>Phone: {lead.phone}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {lead.history && lead.history.map((h, idx) => (
                    <div key={idx} style={{ backgroundColor: '#f8fafc', padding: '10px 14px', borderRadius: '8px', borderLeft: '4px solid #2563eb', border: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '13px', color: '#334155', fontWeight: '600' }}>{h.action}</span>
                      <span style={{ fontSize: '11px', fontWeight: '700', color: '#64748b' }}>{h.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 3. Main Leads Management View
  return (
    <div style={{ fontFamily: 'Inter, Arial, sans-serif', backgroundColor: '#f8fafc', minHeight: '100vh', margin: 0, padding: 0 }}>
      
      <nav style={{ backgroundColor: '#1e3a8a', padding: '14px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#fff', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '35px' }}>
          <span style={{ fontSize: '20px', fontWeight: '800', letterSpacing: '0.5px' }}>Mini CRM</span>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={() => setCurrentView('dashboard')} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', cursor: 'pointer', fontSize: '13px', fontWeight: '600' }}>Dashboard</button>
            <button onClick={() => setCurrentView('leads')} style={{ backgroundColor: '#2563eb', border: 'none', color: '#fff', padding: '7px 14px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: '600' }}>Leads</button>
            <button onClick={() => setCurrentView('history')} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', cursor: 'pointer', fontSize: '13px', fontWeight: '600' }}>History</button>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'rgba(255,255,255,0.1)', padding: '4px 12px 4px 4px', borderRadius: '30px', border: '1px solid rgba(255,255,255,0.15)' }}>
            <div onClick={() => setShowProfileModal(true)} style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#0f172a', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold', overflow: 'hidden', border: '2px solid #fff', cursor: 'pointer' }} title="Click to view profile photo">
              {profilePic ? (
                <img src={profilePic} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <span>ST</span>
              )}
            </div>
            <span style={{ fontSize: '13px', fontWeight: '600', color: '#f8fafc' }}>shreya takalkar</span>
          </div>

          <button onClick={() => setCurrentView('login')} style={{ backgroundColor: '#0f172a', color: '#fff', border: 'none', padding: '8px 18px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold', boxShadow: '0 2px 5px rgba(0,0,0,0.2)' }}>
            Logout
          </button>
        </div>
      </nav>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '30px 20px' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '26px', color: '#0f172a', fontWeight: '700' }}>Leads Management</h1>
            <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: '#64748b' }}>{leads.length} active lead(s) found in repository</p>
          </div>
          <button onClick={() => setShowAddLeadModal(true)} style={{ backgroundColor: '#fff', border: '1px solid #cbd5e1', padding: '9px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: '600', color: '#0f172a', boxShadow: '0 1px 2px rgba(0,0,0,0.02)' }}>
            + Add Lead
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '22px' }}>
          {leads.map((lead) => (
            <div key={lead.id} style={{ backgroundColor: '#fff', padding: '22px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02), 0 2px 4px -1px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', transition: 'all 0.2s ease' }}>
              
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '17px', fontWeight: '700', color: '#0f172a', textTransform: 'capitalize' }}>{lead.name}</h3>
                    <span style={{ fontSize: '12px', color: '#64748b', fontWeight: '500' }}>{lead.company}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ backgroundColor: getStatusBg(lead.status), color: '#fff', padding: '4px 10px', borderRadius: '20px', fontSize: '10px', fontWeight: '700', letterSpacing: '0.5px' }}>
                      {lead.status}
                    </span>
                    <button onClick={() => setLeads(leads.filter(l => l.id !== lead.id))} style={{ background: 'none', border: 'none', color: '#94a3b8', fontSize: '18px', cursor: 'pointer', padding: '0 4px' }} title="Delete lead">&times;</button>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '16px', paddingTop: '14px', borderTop: '1px solid #f1f5f9', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', fontSize: '11px' }}>
                <div style={{ backgroundColor: '#f8fafc', padding: '9px 8px', borderRadius: '8px', border: '1px solid #f1f5f9' }}>
                  <div style={{ color: '#64748b', marginBottom: '3px', fontSize: '9px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Phone</div>
                  <div style={{ fontWeight: '700', color: '#0f172a', overflow: 'hidden', textOverflow: 'ellipsis', fontSize: '11px' }}>{lead.phone}</div>
                </div>

                <div style={{ backgroundColor: '#f8fafc', padding: '9px 8px', borderRadius: '8px', border: '1px solid #f1f5f9' }}>
                  <div style={{ color: '#64748b', marginBottom: '3px', fontSize: '9px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Source</div>
                  <div style={{ fontWeight: '700', color: '#0f172a', overflow: 'hidden', textOverflow: 'ellipsis', fontSize: '11px' }}>{lead.source}</div>
                </div>

                <div style={{ backgroundColor: '#f8fafc', padding: '9px 8px', borderRadius: '8px', border: '1px solid #f1f5f9' }}>
                  <div style={{ color: '#64748b', marginBottom: '3px', fontSize: '9px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Deadline</div>
                  <div style={{ fontWeight: '700', color: '#0f172a', overflow: 'hidden', textOverflow: 'ellipsis', fontSize: '11px' }}>{lead.deadline || 'N/A'}</div>
                </div>
              </div>

              <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                <button 
                  onClick={() => setEditingLead(lead)}
                  style={{ backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', color: '#1d4ed8', padding: '7px 12px', borderRadius: '8px', fontSize: '11px', fontWeight: '700', cursor: 'pointer' }}>
                  Edit
                </button>
                <button 
                  onClick={() => setSelectedLeadReport(lead)}
                  style={{ backgroundColor: '#f1f5f9', border: '1px solid #e2e8f0', color: '#334155', padding: '7px 12px', borderRadius: '8px', fontSize: '11px', fontWeight: '700', cursor: 'pointer' }}>
                  Report
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* WhatsApp Style Profile DP View Modal */}
      {showProfileModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0, 0, 0, 0.85)', backdropFilter: 'blur(5px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000 }}>
          <div style={{ position: 'relative', width: '380px', maxWidth: '90%', backgroundColor: '#111827', borderRadius: '16px', padding: '24px', textAlign: 'center', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)', border: '1px solid rgba(255,255,255,0.1)' }}>
            
            <button onClick={() => setShowProfileModal(false)} style={{ position: 'absolute', top: '15px', right: '15px', background: 'none', border: 'none', color: '#9ca3af', fontSize: '22px', cursor: 'pointer' }}>&times;</button>
            
            <h3 style={{ margin: '0 0 20px 0', color: '#f9fafb', fontSize: '18px', fontWeight: '700' }}>Profile Photo</h3>

            <div style={{ width: '220px', height: '220px', borderRadius: '50%', backgroundColor: '#1f2937', margin: '0 auto 20px auto', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', border: '4px solid #374151', boxShadow: '0 10px 25px rgba(0,0,0,0.3)' }}>
              {profilePic ? (
                <img src={profilePic} alt="Profile DP" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <span style={{ fontSize: '64px', fontWeight: 'bold', color: '#9ca3af' }}>ST</span>
              )}
            </div>

            <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#f3f4f6', marginBottom: '4px' }}>shreya takalkar</div>
            <div style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '24px' }}>shreya@crm.com</div>

            <label htmlFor="modal-profile-upload" style={{ display: 'inline-block', backgroundColor: '#2563eb', color: '#fff', padding: '10px 20px', borderRadius: '8px', fontSize: '13px', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 12px rgba(37,99,235,0.3)' }}>
              Change Profile Photo
            </label>
            <input id="modal-profile-upload" type="file" accept="image/*" onChange={(e) => { handleImageChange(e); }} style={{ display: 'none' }} />

          </div>
        </div>
      )}

      {/* Add Lead Modal */}
      {showAddLeadModal && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.5)', backdropFilter: 'blur(2px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: '#fff', borderRadius: '16px', width: '420px', padding: '28px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', border: '1px solid #e2e8f0' }}>
            <h3 style={{ margin: '0 0 18px 0', color: '#0f172a', fontSize: '18px', fontWeight: '700' }}>Add New Lead</h3>
            <form onSubmit={handleAddLeadSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '11px', fontWeight: '700', color: '#475569', textTransform: 'uppercase' }}>Lead Name</label>
                <input type="text" placeholder="e.g. Rahul Sharma" value={newLead.name} onChange={(e) => setNewLead({...newLead, name: e.target.value})} style={{ width: '100%', padding: '9px 12px', marginTop: '4px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box', fontSize: '13px' }} required />
              </div>
              <div>
                <label style={{ fontSize: '11px', fontWeight: '700', color: '#475569', textTransform: 'uppercase' }}>Company / Requirement</label>
                <input type="text" placeholder="e.g. Software License" value={newLead.company} onChange={(e) => setNewLead({...newLead, company: e.target.value})} style={{ width: '100%', padding: '9px 12px', marginTop: '4px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box', fontSize: '13px' }} />
              </div>
              <div>
                <label style={{ fontSize: '11px', fontWeight: '700', color: '#475569', textTransform: 'uppercase' }}>Phone Number</label>
                <input type="text" placeholder="e.g. 9876543210" value={newLead.phone} onChange={(e) => setNewLead({...newLead, phone: e.target.value})} style={{ width: '100%', padding: '9px 12px', marginTop: '4px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box', fontSize: '13px' }} required />
              </div>
              <div>
                <label style={{ fontSize: '11px', fontWeight: '700', color: '#475569', textTransform: 'uppercase' }}>Source</label>
                <select value={newLead.source} onChange={(e) => setNewLead({...newLead, source: e.target.value})} style={{ width: '100%', padding: '9px 12px', marginTop: '4px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box', fontSize: '13px', backgroundColor: '#fff' }}>
                  <option value="Website">Website</option>
                  <option value="Instagram">Instagram</option>
                  <option value="Walk-in">Walk-in</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '11px', fontWeight: '700', color: '#475569', textTransform: 'uppercase' }}>Deadline</label>
                <input type="date" value={newLead.deadline} onChange={(e) => setNewLead({...newLead, deadline: e.target.value})} style={{ width: '100%', padding: '9px 12px', marginTop: '4px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box', fontSize: '13px' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                <button type="button" onClick={() => setShowAddLeadModal(false)} style={{ backgroundColor: '#f1f5f9', border: 'none', padding: '10px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', color: '#475569', fontSize: '13px' }}>Cancel</button>
                <button type="submit" style={{ backgroundColor: '#2563eb', color: '#fff', border: 'none', padding: '10px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '13px' }}>Save Lead</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Lead Modal */}
      {editingLead && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.5)', backdropFilter: 'blur(2px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: '#fff', borderRadius: '16px', width: '420px', padding: '28px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', border: '1px solid #e2e8f0' }}>
            <h3 style={{ margin: '0 0 18px 0', color: '#0f172a', fontSize: '18px', fontWeight: '700' }}>Edit Lead Information</h3>
            <form onSubmit={handleEditLeadSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '11px', fontWeight: '700', color: '#475569', textTransform: 'uppercase' }}>Lead Name</label>
                <input type="text" value={editingLead.name} onChange={(e) => setEditingLead({...editingLead, name: e.target.value})} style={{ width: '100%', padding: '9px 12px', marginTop: '4px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box', fontSize: '13px' }} required />
              </div>
              <div>
                <label style={{ fontSize: '11px', fontWeight: '700', color: '#475569', textTransform: 'uppercase' }}>Company / Requirement</label>
                <input type="text" value={editingLead.company} onChange={(e) => setEditingLead({...editingLead, company: e.target.value})} style={{ width: '100%', padding: '9px 12px', marginTop: '4px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box', fontSize: '13px' }} />
              </div>
              <div>
                <label style={{ fontSize: '11px', fontWeight: '700', color: '#475569', textTransform: 'uppercase' }}>Phone Number</label>
                <input type="text" value={editingLead.phone} onChange={(e) => setEditingLead({...editingLead, phone: e.target.value})} style={{ width: '100%', padding: '9px 12px', marginTop: '4px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box', fontSize: '13px' }} required />
              </div>
              <div>
                <label style={{ fontSize: '11px', fontWeight: '700', color: '#475569', textTransform: 'uppercase' }}>Status</label>
                <select value={editingLead.status} onChange={(e) => setEditingLead({...editingLead, status: e.target.value})} style={{ width: '100%', padding: '9px 12px', marginTop: '4px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box', fontSize: '13px', backgroundColor: '#fff' }}>
                  <option value="NEW">NEW</option>
                  <option value="CONTACTED">CONTACTED</option>
                  <option value="CONVERTED">CONVERTED</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '11px', fontWeight: '700', color: '#475569', textTransform: 'uppercase' }}>Source</label>
                <select value={editingLead.source} onChange={(e) => setEditingLead({...editingLead, source: e.target.value})} style={{ width: '100%', padding: '9px 12px', marginTop: '4px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box', fontSize: '13px', backgroundColor: '#fff' }}>
                  <option value="Website">Website</option>
                  <option value="Instagram">Instagram</option>
                  <option value="Walk-in">Walk-in</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '11px', fontWeight: '700', color: '#475569', textTransform: 'uppercase' }}>Deadline</label>
                <input type="date" value={editingLead.deadline || ''} onChange={(e) => setEditingLead({...editingLead, deadline: e.target.value})} style={{ width: '100%', padding: '9px 12px', marginTop: '4px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box', fontSize: '13px' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                <button type="button" onClick={() => setEditingLead(null)} style={{ backgroundColor: '#f1f5f9', border: 'none', padding: '10px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', color: '#475569', fontSize: '13px' }}>Cancel</button>
                <button type="submit" style={{ backgroundColor: '#2563eb', color: '#fff', border: 'none', padding: '10px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '13px' }}>Update Lead</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Individual Lead Report Modal Popup */}
      {selectedLeadReport && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.5)', backdropFilter: 'blur(2px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: '#fff', borderRadius: '16px', width: '460px', padding: '28px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', border: '1px solid #e2e8f0' }}>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e2e8f0', paddingBottom: '14px', marginBottom: '18px' }}>
              <h3 style={{ margin: 0, fontSize: '17px', color: '#0f172a', fontWeight: '700' }}>Lead Activity Report</h3>
              <button onClick={() => setSelectedLeadReport(null)} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#64748b' }}>&times;</button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px', color: '#334155' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', backgroundColor: '#f8fafc', padding: '10px 14px', borderRadius: '8px', border: '1px solid #f1f5f9' }}>
                <span style={{ color: '#64748b', fontWeight: '600' }}>Lead Name:</span>
                <span style={{ fontWeight: '700', textTransform: 'uppercase', color: '#0f172a' }}>{selectedLeadReport.name}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', backgroundColor: '#f8fafc', padding: '10px 14px', borderRadius: '8px', border: '1px solid #f1f5f9' }}>
                <span style={{ color: '#64748b', fontWeight: '600' }}>Company / Requirement:</span>
                <span style={{ fontWeight: '700', color: '#0f172a' }}>{selectedLeadReport.company}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', backgroundColor: '#f8fafc', padding: '10px 14px', borderRadius: '8px', border: '1px solid #f1f5f9' }}>
                <span style={{ color: '#64748b', fontWeight: '600' }}>Phone Number:</span>
                <span style={{ fontWeight: '700', color: '#0f172a' }}>{selectedLeadReport.phone}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', backgroundColor: '#f8fafc', padding: '10px 14px', borderRadius: '8px', border: '1px solid #f1f5f9' }}>
                <span style={{ color: '#64748b', fontWeight: '600' }}>Source:</span>
                <span style={{ fontWeight: '700', color: '#0f172a' }}>{selectedLeadReport.source}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', backgroundColor: '#f8fafc', padding: '10px 14px', borderRadius: '8px', border: '1px solid #f1f5f9' }}>
                <span style={{ color: '#64748b', fontWeight: '600' }}>Status:</span>
                <span style={{ fontWeight: '700', color: '#2563eb' }}>{selectedLeadReport.status}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', backgroundColor: '#f8fafc', padding: '10px 14px', borderRadius: '8px', border: '1px solid #f1f5f9' }}>
                <span style={{ color: '#64748b', fontWeight: '600' }}>Deadline:</span>
                <span style={{ fontWeight: '700', color: '#0f172a' }}>{selectedLeadReport.deadline || 'N/A'}</span>
              </div>
            </div>

            <div style={{ marginTop: '22px', display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button onClick={() => window.print()} style={{ backgroundColor: '#0f172a', color: '#fff', border: 'none', padding: '9px 16px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer' }}>
                Print Report
              </button>
              <button onClick={() => setSelectedLeadReport(null)} style={{ backgroundColor: '#e2e8f0', color: '#334155', border: 'none', padding: '9px 16px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer' }}>
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default App;