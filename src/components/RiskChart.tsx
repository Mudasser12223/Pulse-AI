
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { RiskFactor } from '../data/mockData';

interface RiskChartProps {
    factors: RiskFactor[];
}

const RiskChart: React.FC<RiskChartProps> = ({ factors }) => {
    return (
        <div style={{ width: '100%', height: 200 }}>
            <ResponsiveContainer>
                <BarChart data={factors} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                    <XAxis type="number" hide />
                    <YAxis
                        type="category"
                        dataKey="factor"
                        stroke="#94a3b8"
                        fontSize={12}
                        width={120}
                        tickLine={false}
                        axisLine={false}
                    />
                    <Tooltip
                        cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                        contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                    />
                    <Bar dataKey="contribution" radius={[0, 4, 4, 0]} barSize={20}>
                        {factors.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.contribution > 40 ? '#ef4444' : '#38bdf8'} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default RiskChart;
