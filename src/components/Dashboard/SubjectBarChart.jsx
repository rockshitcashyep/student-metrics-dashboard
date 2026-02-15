import React, { useMemo } from 'react';
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    Cell
} from 'recharts';

export const SubjectBarChart = ({ data }) => {
    // Aggregate data by Subject (derived from Quiz Name)
    const chartData = useMemo(() => {
        const subjects = {};

        data.forEach(item => {
            // Simple heuristic: First word or two of Quiz Name often indicates subject
            // E.g., "10 Sci - Light" -> "Science", "10 Maths" -> "Maths"
            let subject = 'Other';
            const name = item['Quiz Name'] || '';

            if (name.includes('Sci') || name.includes('Physics') || name.includes('Bio') || name.includes('Chem')) subject = 'Science';
            else if (name.includes('Math') || name.includes('Trigonometry') || name.includes('Prob')) subject = 'Maths';
            else if (name.includes('Eng')) subject = 'English';
            else subject = name.split(' ')[0] + ' ' + (name.split(' ')[1] || ''); // Fallback

            if (!subjects[subject]) subjects[subject] = { name: subject, total: 0, count: 0 };
            subjects[subject].total += (item._normalizedScore || 0);
            subjects[subject].count += 1;
        });

        return Object.values(subjects).map(s => ({
            name: s.name,
            avg: Math.round(s.total / s.count)
        })).sort((a, b) => b.avg - a.avg);
    }, [data]);

    const COLORS = ['#10b981', '#6366f1', '#f43f5e', '#eab308'];

    return (
        <div className="glass-card p-6 h-full flex flex-col">
            <h3 className="text-text-secondary text-lg font-medium mb-1">Subject Mastery</h3>
            <p className="text-text-tertiary text-xs mb-6">Average score per subject</p>

            <div className="flex-1 w-full min-h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} layout="vertical" margin={{ top: 0, right: 30, left: 0, bottom: 0 }}>
                        <XAxis type="number" hide domain={[0, 100]} />
                        <YAxis
                            dataKey="name"
                            type="category"
                            tick={{ fill: '#cbd5e1', fontSize: 12 }}
                            width={80}
                            axisLine={false}
                            tickLine={false}
                        />
                        <Tooltip
                            cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                            contentStyle={{
                                backgroundColor: '#1e293b',
                                border: 'none',
                                borderRadius: '8px',
                                color: '#fff'
                            }}
                        />
                        <Bar dataKey="avg" name="Avg Score" radius={[0, 4, 4, 0]} barSize={24}>
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};
