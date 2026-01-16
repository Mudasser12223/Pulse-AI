
import { useState } from 'react';
import Sidebar from './components/Sidebar';
import PatientCard from './components/PatientCard';
import PatientDetail from './components/PatientDetail';
import { mockPatients } from './data/mockData';
import { Search, Filter, AlertOctagon } from 'lucide-react';

function App() {
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const selectedPatient = mockPatients.find(p => p.id === selectedPatientId);

  const filteredPatients = mockPatients.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.predictedCondition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const highRiskCount = mockPatients.filter(p => p.riskLabel === 'Critical').length;
  const modRiskCount = mockPatients.filter(p => p.riskLabel === 'Moderate').length;

  return (
    <div className="dashboard-grid">
      <Sidebar />

      <main style={{ height: '100%', overflowY: 'auto', paddingRight: '8px' }}>
        {selectedPatient ? (
          <div>
            <button
              onClick={() => setSelectedPatientId(null)}
              style={{
                background: 'transparent',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#94a3b8',
                padding: '8px 16px',
                borderRadius: '8px',
                marginBottom: '16px',
                display: 'flex', alignItems: 'center', gap: '8px'
              }}
            >
              &larr; Back to Dashboard
            </button>
            <PatientDetail patient={selectedPatient} />
          </div>
        ) : (
          <div className="animate-fade-in">
            <header style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <div>
                <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>Clinical Overview</h2>
                <p style={{ color: '#94a3b8' }}>
                  Pulse AI has analyzed <b style={{ color: '#f8fafc' }}>{mockPatients.length} active patients</b>.
                  <span style={{ color: '#ef4444', marginLeft: '8px' }}>{highRiskCount} Critical Flags</span> found.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '16px' }}>
                <div className="glass-panel" style={{ padding: '0 16px', display: 'flex', alignItems: 'center', height: '48px', minWidth: '300px' }}>
                  <Search size={18} color="#94a3b8" />
                  <input
                    type="text"
                    placeholder="Search patients, conditions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: 'white',
                      marginLeft: '12px',
                      outline: 'none',
                      width: '100%'
                    }}
                  />
                </div>
                <button className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0 16px', color: '#94a3b8' }}>
                  <Filter size={18} /> Filter
                </button>
              </div>
            </header>

            {/* Stats Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '32px' }}>
              <div className="glass-panel" style={{ padding: '24px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', right: '-10px', top: '-10px', opacity: 0.1 }}><AlertOctagon size={100} color="#ef4444" /></div>
                <div style={{ fontSize: '0.9rem', color: '#94a3b8', marginBottom: '8px' }}>Critical Attention Needed</div>
                <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{highRiskCount}</div>
                <div style={{ fontSize: '0.8rem', color: '#ef4444', marginTop: '4px' }}>+2 from last shift</div>
              </div>
              <div className="glass-panel" style={{ padding: '24px' }}>
                <div style={{ fontSize: '0.9rem', color: '#94a3b8', marginBottom: '8px' }}>Moderate Risk Watchlist</div>
                <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{modRiskCount}</div>
                <div style={{ fontSize: '0.8rem', color: '#f59e0b', marginTop: '4px' }}>Stable</div>
              </div>
              <div className="glass-panel" style={{ padding: '24px' }}>
                <div style={{ fontSize: '0.9rem', color: '#94a3b8', marginBottom: '8px' }}>System Accuracy (7d)</div>
                <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>94.2%</div>
                <div style={{ fontSize: '0.8rem', color: '#10b981', marginTop: '4px' }}>Verified by clinicians</div>
              </div>
            </div>

            <h3 style={{ marginBottom: '16px', color: '#cbd5e1' }}>Patient Queue</h3>
            <div className="content-grid">
              {filteredPatients.map(patient => (
                <PatientCard key={patient.id} patient={patient} onClick={setSelectedPatientId} />
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
