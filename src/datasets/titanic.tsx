import type { DatasetResult } from './types';
import Papa from 'papaparse';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import axios from 'axios';

interface TitanicRow {
    Survived: number;
    Pclass: number;
    Sex: string;
    Age: number | null;
    Fare: number;
    Cabin: string | null;
    Embarked: string | null;
}

export const runTitanic = async (): Promise<DatasetResult> => {
    try {
        const response = await axios.get('https://raw.githubusercontent.com/datasciencedojo/datasets/master/titanic.csv');
        const { data } = Papa.parse(response.data, { header: true, dynamicTyping: true, skipEmptyLines: true });

        // Cleanup
        const rows = data as TitanicRow[];

        // 1. Missing Values
        const missing: Record<string, number> = { Age: 0, Cabin: 0, Embarked: 0 };
        rows.forEach(r => {
            if (!r.Age) missing.Age++;
            if (!r.Cabin) missing.Cabin++;
            if (!r.Embarked) missing.Embarked++;
        });

        // 2. Survival Rates
        const total = rows.length;
        const survived = rows.filter(r => r.Survived === 1).length;
        const overallRate = (survived / total) * 100;

        const female = rows.filter(r => r.Sex === 'female');
        const male = rows.filter(r => r.Sex === 'male');
        const femaleRate = (female.filter(r => r.Survived === 1).length / female.length) * 100;
        const maleRate = (male.filter(r => r.Survived === 1).length / male.length) * 100;

        // By Class
        const class1 = rows.filter(r => r.Pclass === 1);
        const class1Rate = (class1.filter(r => r.Survived === 1).length / class1.length) * 100;

        // 3. Age Stats
        const survivors = rows.filter(r => r.Survived === 1 && r.Age);
        const nonSurvivors = rows.filter(r => r.Survived === 0 && r.Age);
        const avgAgeSur = survivors.reduce((a, b) => a + (b.Age || 0), 0) / survivors.length;
        const avgAgeNon = nonSurvivors.reduce((a, b) => a + (b.Age || 0), 0) / nonSurvivors.length;

        const summary = `
      1. Missing Values:
         - Age: ${missing.Age} (Not recorded for children/lower class)
         - Cabin: ${missing.Cabin} (Records lost/Not assigned)
         - Embarked: ${missing.Embarked}
      2. Survival Rates:
         - Overall: ${overallRate.toFixed(1)}%
         - Female: ${femaleRate.toFixed(1)}% vs Male: ${maleRate.toFixed(1)}%
         - 1st Class: ${class1Rate.toFixed(1)}%
      3. Key Findings:
         - Sex had the strongest correlation with survival (Women first policy).
         - Survivors were slightly younger on average (${avgAgeSur.toFixed(1)} vs ${avgAgeNon.toFixed(1)} years).
    `;

        const chartData = [
            { name: 'Overall', rate: overallRate },
            { name: 'Female', rate: femaleRate },
            { name: 'Male', rate: maleRate },
            { name: '1st Class', rate: class1Rate },
        ];

        return {
            stats: [
                { label: 'Overall Survival', value: `${overallRate.toFixed(1)}%` },
                { label: 'Female Survival', value: `${femaleRate.toFixed(1)}%` },
                { label: 'Missing AGES', value: missing.Age },
                { label: 'Strongest Factor', value: 'Sex' }
            ],
            plots: (
                <div style={{ width: '100%', height: 400 }}>
                    <ResponsiveContainer>
                        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                            <XAxis dataKey="name" stroke="#94a3b8" />
                            <YAxis unit="%" stroke="#94a3b8" />
                            <Tooltip cursor={{ fill: '#334155' }} contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f1f5f9' }} />
                            <Legend />
                            <Bar dataKey="rate" name="Survival Rate (%)" fill="#60a5fa" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            ),
            summary: summary.trim()
        };

    } catch (error) {
        return {
            stats: [],
            plots: <div>Error: {String(error)}</div>,
            summary: "Failed to load Titanic data."
        };
    }
};
