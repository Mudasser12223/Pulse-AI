
export interface LabResult {
    name: string;
    value: string;
    unit: string;
    flag: 'normal' | 'high' | 'low' | 'critical';
    date: string;
}

export interface MedicalHistory {
    condition: string;
    diagnosedDate: string;
}

export interface SimilarCase {
    id: string;
    outcome: string;
    similarityScore: number; // 0-100
    description: string;
}

export interface RiskFactor {
    factor: string;
    contribution: number; // 0-100 impact on risk
    description: string;
}

export interface Patient {
    id: string;
    name: string; // Anonymized, e.g. "Patient-8X29"
    age: number;
    gender: string;
    admissionDate: string;
    chiefComplaint: string;
    vitals: {
        hr: number; // Heart Rate
        bp: string; // Blood Pressure
        temp: number; // Temperature (C)
        spo2: number; // Oxygen
    };
    labs: LabResult[];
    history: MedicalHistory[];
    aiRiskScore: number; // 0-100
    riskLabel: 'Low' | 'Moderate' | 'High' | 'Critical';
    predictedCondition: string; // e.g., "Sepsis", "AKI"
    riskFactors: RiskFactor[];
    similarCases: SimilarCase[];
}

export const mockPatients: Patient[] = [
    {
        id: "P-1042",
        name: "Patient-1042",
        age: 68,
        gender: "Male",
        admissionDate: "2025-10-14",
        chiefComplaint: "Shortness of breath, fatigue",
        vitals: { hr: 98, bp: "145/90", temp: 37.8, spo2: 94 },
        labs: [
            { name: "Creatinine", value: "1.8", unit: "mg/dL", flag: "high", date: "2025-10-14" },
            { name: "BUN", value: "35", unit: "mg/dL", flag: "high", date: "2025-10-14" },
            { name: "WBC", value: "11.5", unit: "K/uL", flag: "high", date: "2025-10-14" }
        ],
        history: [
            { condition: "Hypertension", diagnosedDate: "2018" },
            { condition: "Type 2 Diabetes", diagnosedDate: "2020" }
        ],
        aiRiskScore: 89,
        riskLabel: "Critical",
        predictedCondition: "Acute Kidney Injury (AKI)",
        riskFactors: [
            { factor: "Creatinine Trend", contribution: 45, description: "Rapid rise in last 24h" },
            { factor: "Hypertension History", contribution: 20, description: "Pre-existing vulnerability" },
            { factor: "Age > 65", contribution: 15, description: "Statistical risk factor" }
        ],
        similarCases: [
            { id: "P-0991", outcome: "Dialysis Required", similarityScore: 92, description: "Similar lab progression" },
            { id: "P-0442", outcome: "Recovered w/ Fluids", similarityScore: 65, description: "Younger patient, similar values" }
        ]
    },
    {
        id: "P-2991",
        name: "Patient-2991",
        age: 42,
        gender: "Female",
        admissionDate: "2025-10-15",
        chiefComplaint: "Abdominal pain, fever",
        vitals: { hr: 115, bp: "100/60", temp: 39.2, spo2: 98 },
        labs: [
            { name: "Lactate", value: "3.2", unit: "mmol/L", flag: "critical", date: "2025-10-15" },
            { name: "WBC", value: "16.0", unit: "K/uL", flag: "high", date: "2025-10-15" },
            { name: "CRP", value: "85", unit: "mg/L", flag: "high", date: "2025-10-15" }
        ],
        history: [],
        aiRiskScore: 94,
        riskLabel: "Critical",
        predictedCondition: "Sepsis",
        riskFactors: [
            { factor: "Elevated Lactate", contribution: 50, description: "Sign of tissue hypoperfusion" },
            { factor: "Tachycardia + Fever", contribution: 30, description: "SIRS criteria met" },
            { factor: "Leukocytosis", contribution: 15, description: "Inflammatory response" }
        ],
        similarCases: [
            { id: "P-3321", outcome: "Septic Shock", similarityScore: 95, description: "Identical vitals pattern" },
            { id: "P-1102", outcome: "Antibiotic Response", similarityScore: 70, description: "Early intervention successful" }
        ]
    },
    {
        id: "P-8823",
        name: "Patient-8823",
        age: 75,
        gender: "Female",
        admissionDate: "2025-10-13",
        chiefComplaint: "Dizziness, Palpitations",
        vitals: { hr: 130, bp: "110/70", temp: 36.5, spo2: 96 },
        labs: [
            { name: "Troponin", value: "0.02", unit: "ng/mL", flag: "normal", date: "2025-10-13" },
            { name: "Electrolytes (K+)", value: "3.4", unit: "mmol/L", flag: "low", date: "2025-10-13" }
        ],
        history: [
            { condition: "Atrial Fibrillation", diagnosedDate: "2021" }
        ],
        aiRiskScore: 65,
        riskLabel: "Moderate",
        predictedCondition: "Stroke Risk (Embolic)",
        riskFactors: [
            { factor: "Uncontrolled HR", contribution: 40, description: "Sustained tachycardia >120" },
            { factor: "Age", contribution: 20, description: "CHA2DS2-VASc factor" },
            { factor: "History of AFib", contribution: 30, description: "Recurrent episode risk" }
        ],
        similarCases: []
    },
    {
        id: "P-5511",
        name: "Patient-5511",
        age: 55,
        gender: "Male",
        admissionDate: "2025-10-16",
        chiefComplaint: "Chest Pain",
        vitals: { hr: 80, bp: "160/95", temp: 37.0, spo2: 99 },
        labs: [
            { name: "Troponin", value: "0.01", unit: "ng/mL", flag: "normal", date: "2025-10-16" },
            { name: "Cholesterol", value: "240", unit: "mg/dL", flag: "high", date: "2025-09-01" }
        ],
        history: [
            { condition: "Hyperlipidemia", diagnosedDate: "2019" },
            { condition: "Smoker", diagnosedDate: "N/A" }
        ],
        aiRiskScore: 45,
        riskLabel: "Low",
        predictedCondition: "Stable Angina",
        riskFactors: [
            { factor: "Hypertension", contribution: 30, description: "Uncontrolled BP" },
            { factor: "Smoking", contribution: 40, description: "Major cardiac risk" }
        ],
        similarCases: []
    }
];
