import React, { useMemo } from 'react';
import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend
} from 'recharts';

export const ScoreDistributionChart = ({ data }) => {
    const chartData = useMemo(() => {
        let high = 0; // > 80
        let med = 0;  // 50 - 80
        let low = 0;  // < 50

        data.forEach(item => {
            const score = item._normalizedScore || 0;
            if (score >= 80) high++;
            else if (score >= 50) med++;
            else low++;
        });

        return [
            { name: '> 80% (Excellent)', value: high },
            { name: '50-80% (Good)', value: med },
            { name: '< 50% (Needs Work)', value: low },
        ].filter(d => d.value > 0);
    }, [data]);

    const COLORS = ['#10b981', '#eab308', '#f43f5e'];

    return (
        <div className="glass-card p-6 h-full flex flex-col">
            <h3 className="text-text-secondary text-lg font-medium mb-1">Performance Split</h3>
            <p className="text-text-tertiary text-xs mb-4">Distribution of test results</p>

            <div className="flex-1 w-full min-h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={chartData}
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                            stroke="none"
                        >
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#1e293b',
                                border: 'none',
                                borderRadius: '8px',
                                color: '#fff'
                            }}
                        />
                        <Legend verticalAlign="bottom" height={36} iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '11px', color: '#cbd5e1' }} />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};
