
import React from 'react';
import type { Patient } from '../data/mockData';
import { AlertTriangle, TrendingUp } from 'lucide-react';

interface PatientCardProps {
    patient: Patient;
    onClick: (id: string) => void;
    isSelected?: boolean;
}

const PatientCard: React.FC<PatientCardProps> = ({ patient, onClick, isSelected }) => {
    return (
        <div
            className={`glass-panel ${isSelected ? 'selected' : ''}`}
            onClick={() => onClick(patient.id)}
            style={{
                padding: '20px',
                cursor: 'pointer',
                borderLeft: `4px solid ${patient.riskLabel === 'Critical' ? '#ef4444' :
                    patient.riskLabel === 'Moderate' ? '#f59e0b' : '#10b981'
                    }`,
                backgroundColor: isSelected ? 'rgba(56, 189, 248, 0.1)' : undefined,
                transition: 'transform 0.2s',
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <div>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '4px', color: '#f8fafc' }}>{patient.name}</h3>
                    <p style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
                        {patient.gender}, {patient.age}y &bull; Room 302
                    </p>
                </div>
                <div className={`tag ${patient.riskLabel.toLowerCase()}`}>
                    {patient.riskLabel} Risk
                </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#cbd5e1', fontSize: '0.9rem' }}>
                    <AlertTriangle size={14} color={patient.aiRiskScore > 80 ? '#ef4444' : '#f59e0b'} />
                    <span>Flag: <b>{patient.predictedCondition}</b></span>
                </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '12px' }}>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: '#64748b' }}>AI Score</span>
                    <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: patient.aiRiskScore > 80 ? '#ef4444' : '#f8fafc' }}>
                        {patient.aiRiskScore}%
                    </span>
                </div>
                <TrendingUp size={20} color={patient.aiRiskScore > 80 ? '#ef4444' : '#38bdf8'} />
            </div>
        </div>
    );
};

export default PatientCard;
