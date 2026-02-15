import React from 'react';
import { ExternalLink } from 'lucide-react';
import clsx from 'clsx';

export const DataTable = ({ data }) => {
    return (
        <div className="glass-card overflow-hidden h-full flex flex-col">
            <div className="p-6 border-b border-glass-border">
                <h3 className="text-text-primary text-lg font-semibold">Recent Assessments</h3>
            </div>
            <div className="overflow-auto flex-1 custom-scrollbar">
                <table className="w-full text-left border-collapse">
                    <thead className="sticky top-0 bg-[#0f172a]/90 backdrop-blur-md z-10">
                        <tr className="text-text-secondary text-xs uppercase tracking-wider font-semibold">
                            <th className="p-5">Quiz Name</th>
                            <th className="p-5">Date</th>
                            <th className="p-5">Duration</th>
                            <th className="p-5">Score</th>
                            <th className="p-5 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-glass-border">
                        {data.map((row, index) => (
                            <tr
                                key={row._id || index}
                                className="hover:bg-white/5 transition-colors group text-sm"
                            >
                                <td className="p-5 font-medium text-text-primary">
                                    <div className="flex flex-col">
                                        <span>{row['Quiz Name']}</span>
                                        <span className="text-xs text-text-tertiary font-normal mt-0.5 md:hidden">
                                            {row.Start ? new Date(row.Start).toLocaleDateString() : '-'}
                                        </span>
                                    </div>
                                </td>
                                <td className="p-5 text-text-tertiary hidden md:table-cell">
                                    {row.Start ? new Date(row.Start).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '-'}
                                </td>
                                <td className="p-5 text-text-secondary font-mono text-xs">{row.Duration}</td>
                                <td className="p-5">
                                    <ScoreBadge score={row._normalizedScore} text={row.Score} />
                                </td>
                                <td className="p-5 text-right">
                                    <button className="p-2 hover:bg-white/10 rounded-lg text-text-secondary hover:text-accent-primary transition-colors">
                                        <ExternalLink size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const ScoreBadge = ({ score, text }) => {
    let colorClass = 'bg-red-500/10 text-red-400 border-red-500/20';
    if (score >= 90) colorClass = 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    else if (score >= 80) colorClass = 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20';
    else if (score >= 50) colorClass = 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';

    return (
        <span className={clsx("px-2.5 py-1 rounded-full text-xs font-semibold border", colorClass)}>
            {text}
        </span>
    );
};
