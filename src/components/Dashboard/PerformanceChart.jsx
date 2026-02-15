import React from 'react';
import {
    ResponsiveContainer,
    ComposedChart,
    Line,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend
} from 'recharts';

export const PerformanceChart = ({ data }) => {
    // Sort data by date for the chart
    const sortedData = [...data].sort((a, b) => a._startDate - b._startDate);

    return (
        <div className="card h-96 mb-8 flex flex-col">
            <h3 className="text-text-secondary font-medium mb-4">Performance Trend</h3>
            <div className="flex-1 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={sortedData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#818cf8" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#818cf8" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
                        <XAxis
                            dataKey="Quiz Name"
                            tick={{ fill: '#94a3b8', fontSize: 10 }}
                            tickFormatter={(val) => val.length > 10 ? val.substring(0, 10) + '...' : val}
                        />
                        <YAxis tick={{ fill: '#94a3b8' }} domain={[0, 100]} />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                            itemStyle={{ color: '#f8fafc' }}
                        />
                        <Legend />
                        <Bar dataKey="_normalizedScore" name="Score (%)" fill="#818cf8" barSize={20} radius={[4, 4, 0, 0]} />
                        <Line type="monotone" dataKey="_normalizedScore" stroke="#34d399" strokeWidth={2} dot={{ r: 4 }} />
                    </ComposedChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};
