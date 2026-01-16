
import React from 'react';
import type { Patient } from '../data/mockData';
import RiskChart from './RiskChart';
import { Activity, Clock, FileText, User, Heart, Thermometer, Droplet, Wind } from 'lucide-react';

interface PatientDetailProps {
    patient: Patient;
}

const PatientDetail: React.FC<PatientDetailProps> = ({ patient }) => {
    return (
        <div style={{ padding: '0 24px 24px 24px', animation: 'fadeIn 0.5s ease' }}>
            {/* Header */}
            <div className="glass-panel" style={{ padding: '24px', marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                    <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#334155', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <User size={32} color="#94a3b8" />
                    </div>
                    <div>
                        <h1 style={{ fontSize: '2rem', marginBottom: '4px' }}>{patient.name}</h1>
                        <div style={{ display: 'flex', gap: '12px', color: '#94a3b8' }}>
                            <span>ID: {patient.id}</span>
                            <span>&bull;</span>
                            <span>{patient.age} Y/O {patient.gender}</span>
                            <span>&bull;</span>
                            <span>Admitted: {patient.admissionDate}</span>
                        </div>
                    </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <div className={`tag ${patient.riskLabel.toLowerCase()}`} style={{ fontSize: '1rem', padding: '8px 16px', display: 'inline-block' }}>
                        {patient.predictedCondition}
                    </div>
                    <div style={{ marginTop: '8px', fontSize: '0.9rem', color: '#cbd5e1' }}>
                        Confidence: <b>{Math.round(patient.aiRiskScore * 0.95)}%</b> (High)
                    </div>
                </div>
            </div>

            <div className="content-grid" style={{ gridTemplateColumns: '2fr 1fr' }}>

                {/* Left Column: Clinical Data */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

                    {/* Vitals */}
                    <section>
                        <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Activity size={18} color="#38bdf8" /> Live Vitals
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
                            <VitalCard icon={<Heart size={20} />} label="Heart Rate" value={`${patient.vitals.hr}`} unit="bpm" status={patient.vitals.hr > 100 ? 'high' : 'normal'} />
                            <VitalCard icon={<Activity size={20} />} label="BP" value={patient.vitals.bp} unit="mmHg" status={parseInt(patient.vitals.bp) > 140 ? 'high' : 'normal'} />
                            <VitalCard icon={<Thermometer size={20} />} label="Temp" value={`${patient.vitals.temp}`} unit="°C" status={patient.vitals.temp > 38 ? 'high' : 'normal'} />
                            <VitalCard icon={<Wind size={20} />} label="SpO2" value={`${patient.vitals.spo2}`} unit="%" status={patient.vitals.spo2 < 95 ? 'low' : 'normal'} />
                        </div>
                    </section>

                    {/* AI Explanation */}
                    <section className="glass-panel" style={{ padding: '24px' }}>
                        <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <FileText size={18} color="#818cf8" /> AI Analysis & Explainability
                        </h3>
                        <p style={{ marginBottom: '24px', color: '#cbd5e1', lineHeight: '1.6' }}>
                            The model flagged this patient due to a constellation of factors resembling early-stage {patient.predictedCondition}.
                            Key drivers include rising Creatinine levels combined with age-related risk factors.
                        </p>
                        <div style={{ marginBottom: '12px', fontSize: '0.9rem', fontWeight: 600, color: '#94a3b8' }}>RISK FACTOR CONTRIBUTION</div>
                        <RiskChart factors={patient.riskFactors} />
                    </section>

                    {/* Labs */}
                    <section className="glass-panel" style={{ padding: '24px' }}>
                        <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Droplet size={18} color="#38bdf8" /> Recent Labs
                        </h3>
                        <table style={{ width: '100%', borderCollapse: 'collapse', color: '#cbd5e1' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', textAlign: 'left' }}>
                                    <th style={{ padding: '12px' }}>Test</th>
                                    <th style={{ padding: '12px' }}>Value</th>
                                    <th style={{ padding: '12px' }}>Flag</th>
                                    <th style={{ padding: '12px' }}>Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {patient.labs.map((lab, i) => (
                                    <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                        <td style={{ padding: '12px' }}>{lab.name}</td>
                                        <td style={{ padding: '12px' }}>{lab.value} <span style={{ fontSize: '0.8em', color: '#64748b' }}>{lab.unit}</span></td>
                                        <td style={{ padding: '12px' }}>
                                            <span className={`tag ${lab.flag === 'critical' || lab.flag === 'high' ? 'critical' : lab.flag === 'low' ? 'moderate' : 'low'}`}>
                                                {lab.flag}
                                            </span>
                                        </td>
                                        <td style={{ padding: '12px', color: '#94a3b8' }}>{lab.date}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </section>

                </div>

                {/* Right Column: Similar Cases */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <section className="glass-panel" style={{ padding: '24px', height: '100%' }}>
                        <h3 style={{ marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Clock size={18} color="#f59e0b" /> Similar Past Cases
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {patient.similarCases.length > 0 ? patient.similarCases.map(c => (
                                <div key={c.id} style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                        <span style={{ fontWeight: 600, color: '#f8fafc' }}>{c.id}</span>
                                        <span style={{ color: '#38bdf8', fontSize: '0.85rem' }}>{c.similarityScore}% Match</span>
                                    </div>
                                    <div style={{ fontSize: '0.9rem', color: '#cbd5e1', marginBottom: '8px' }}>
                                        Outcome: <span style={{ color: c.outcome.includes('Recovered') ? '#10b981' : '#f59e0b' }}>{c.outcome}</span>
                                    </div>
                                    <p style={{ fontSize: '0.85rem', color: '#94a3b8', margin: 0 }}>
                                        "{c.description}"
                                    </p>
                                </div>
                            )) : (
                                <div style={{ padding: '20px', textAlign: 'center', color: '#64748b' }}>No similar cases found in database.</div>
                            )}
                        </div>
                    </section>
                </div>

            </div>
        </div>
    );
};

const VitalCard = ({ icon, label, value, unit, status }: any) => (
    <div className="glass-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: status === 'high' ? '#ef4444' : status === 'low' ? '#f59e0b' : '#10b981' }}></div>
        <div style={{ color: '#94a3b8' }}>{icon}</div>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{value} <span style={{ fontSize: '0.9rem', color: '#64748b', fontWeight: 400 }}>{unit}</span></div>
        <div style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase' }}>{label}</div>
    </div>
);

export default PatientDetail;
