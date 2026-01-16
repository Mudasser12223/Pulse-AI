import type { DatasetResult } from './types';
import axios from 'axios';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface SpaceXLaunch {
    success: boolean;
    date_utc: string;
    payloads: string[];
    cores: { reused: boolean }[];
    name: string;
}

export const runSpacex = async (): Promise<DatasetResult> => {
    try {
        const response = await axios.get('https://api.spacexdata.com/v4/launches');
        const launches = response.data as SpaceXLaunch[];

        // 1. Success Count
        const successes = launches.filter(l => l.success).length;

        // 2. Payload Mass (Proxy: Payload Count)
        const maxPayloadLaunch = launches.reduce((prev, current) =>
            (current.payloads.length > prev.payloads.length) ? current : prev
            , launches[0]);

        // 3. Years
        const years = launches.map(l => new Date(l.date_utc).getFullYear());
        const minYear = Math.min(...years);
        const maxYear = Math.max(...years);

        // 4. Reuse
        const reusedCount = launches.filter(l => l.cores.some(c => c.reused)).length;
        const reuseRate = (reusedCount / launches.length) * 100;

        // Chart Data: Launches per year
        const launchesPerYear: Record<number, number> = {};
        years.forEach(y => launchesPerYear[y] = (launchesPerYear[y] || 0) + 1);
        const chartData = Object.entries(launchesPerYear).map(([year, count]) => ({
            year, count
        })).sort((a, b) => Number(a.year) - Number(b.year));

        const summary = `
      1. Success Count: ${successes} successfully completed launches.
      2. Heavy Hauler: Mission "${maxPayloadLaunch.name}" carried the most payloads (${maxPayloadLaunch.payloads.length} items).
      3. Timeline: Spanning from ${minYear} to ${maxYear}.
      4. Reusability: ${reuseRate.toFixed(1)}% of missions reused boosters.
    `;

        return {
            stats: [
                { label: 'Total Launches', value: launches.length },
                { label: 'Successes', value: successes },
                { label: 'Reuse Rate', value: `${reuseRate.toFixed(1)}%` },
                { label: 'Top Mission', value: maxPayloadLaunch.name.substring(0, 15) + '...' }
            ],
            plots: (
                <div style={{ width: '100%', height: 400 }}>
                    <ResponsiveContainer>
                        <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="year" stroke="#94a3b8" />
                            <YAxis stroke="#94a3b8" />
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                            <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }} />
                            <Area type="monotone" dataKey="count" stroke="#8884d8" fillOpacity={1} fill="url(#colorCount)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            ),
            summary: summary.trim()
        };

    } catch (error) {
        return {
            stats: [],
            plots: <div>Error: {String(error)}</div>,
            summary: "Failed to load SpaceX data."
        };
    }
};
