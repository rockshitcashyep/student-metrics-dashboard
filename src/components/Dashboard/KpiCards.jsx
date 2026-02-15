import React from 'react';
import { Trophy, Target, BookOpen, Clock } from 'lucide-react';

export const KpiCards = ({ stats }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card
                title="Average Score"
                value={`${stats.avgScore}%`}
                icon={<Target size={24} className="text-white" />}
                gradient="linear-gradient(135deg, #6366f1 0%, #a855f7 100%)"
                subtext="Goal: 85%"
            />
            <Card
                title="Total Tests"
                value={stats.totalQuizzes}
                icon={<BookOpen size={24} className="text-white" />}
                gradient="linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)"
                subtext="Last taken today"
            />
            <Card
                title="Highest Score"
                value={`${stats.maxScore}%`}
                icon={<Trophy size={24} className="text-white" />}
                gradient="linear-gradient(135deg, #10b981 0%, #34d399 100%)"
                subtext="Top percentile"
            />
            <Card
                title="Study Time"
                value="12h"
                icon={<Clock size={24} className="text-white" />}
                gradient="linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)"
                subtext="Total duration"
            />
        </div>
    );
};

const Card = ({ title, value, icon, gradient, subtext }) => (
    <div className="glass-card p-6 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-110 duration-500">
            {icon}
        </div>

        <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="p-3 rounded-2xl shadow-lg" style={{ background: gradient }}>
                {icon}
            </div>
        </div>

        <div className="relative z-10">
            <h3 className="text-text-secondary text-sm font-medium mb-1">{title}</h3>
            <div className="text-3xl font-bold text-white tracking-tight">{value}</div>
            <p className="text-xs text-text-tertiary mt-2 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-secondary inline-block"></span>
                {subtext}
            </p>
        </div>
    </div>
);
