import React from 'react';
import type { DatasetResult } from '../datasets/types';
import { motion } from 'framer-motion';
import { Activity, BarChart2, FileText } from 'lucide-react';

interface Props {
    data: DatasetResult | null;
    loading: boolean;
}

export const DatasetView: React.FC<Props> = ({ data, loading }) => {
    if (loading) {
        return (
            <div className="flex items-center justify-center p-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    if (!data) {
        return (
            <div className="text-center p-20 text-slate-500">
                <p className="text-lg">Select a dataset and click Run to see analytics.</p>
            </div>
        );
    }

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { y: 20, opacity: 0 },
        show: { y: 0, opacity: 1 }
    };

    return (
        <motion.div
            className="space-y-6"
            variants={container}
            initial="hidden"
            animate="show"
        >
            {/* Key Stats Row */}
            <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {data.stats.map((stat, idx) => (
                    <div key={idx} className="glass-panel p-4 rounded-xl flex flex-col items-start gap-2 border-l-4 border-blue-500 hover:scale-105 transition-transform">
                        <span className="text-slate-400 text-sm font-medium uppercase tracking-wider">{stat.label}</span>
                        <span className="text-2xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
                            {stat.value}
                        </span>
                    </div>
                ))}
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Plots Area */}
                <motion.div variants={item} className="lg:col-span-2 glass-panel p-6 rounded-2xl min-h-[400px]">
                    <div className="flex items-center gap-2 mb-4 border-b border-slate-700 pb-2">
                        <BarChart2 className="w-5 h-5 text-blue-400" />
                        <h3 className="text-xl font-semibold text-white">Visualizations</h3>
                    </div>
                    <div className="w-full h-full overflow-hidden text-slate-300">
                        {data.plots}
                    </div>
                </motion.div>

                {/* Text Summary Area */}
                <motion.div variants={item} className="glass-panel p-6 rounded-2xl">
                    <div className="flex items-center gap-2 mb-4 border-b border-slate-700 pb-2">
                        <FileText className="w-5 h-5 text-purple-400" />
                        <h3 className="text-xl font-semibold text-white">Analysis Summary</h3>
                    </div>
                    <div className="prose prose-invert prose-sm max-w-none text-slate-300">
                        <p className="whitespace-pre-line leading-relaxed">{data.summary}</p>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
};
