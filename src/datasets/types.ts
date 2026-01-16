import type { ReactNode } from 'react';

export interface DatasetResult {
    stats: { label: string; value: string | number }[];
    plots: ReactNode;
    summary: string;
}

export interface DatasetLogic {
    id: string;
    name: string;
    run: () => Promise<DatasetResult>;
}
