import React from 'react';
import { Search, SlidersHorizontal, ChevronDown } from 'lucide-react';

export const FilterBar = ({ onFilterChange }) => {
    return (
        <div className="glass-card mb-8 p-3 flex flex-col md:flex-row gap-4 items-center justify-between sticky top-4 z-30">
            <div className="flex items-center gap-3 w-full md:w-auto pl-2">
                <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
                    <SlidersHorizontal size={20} />
                </div>
                <span className="font-semibold text-text-primary hidden md:inline">Analytics</span>
            </div>

            <div className="flex flex-1 gap-3 w-full md:justify-end">
                <div className="relative w-full md:max-w-md group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary group-focus-within:text-accent-primary transition-colors" size={18} />
                    <input
                        type="text"
                        placeholder="Search by topic..."
                        className="w-full bg-bg-primary/50 border border-glass-border rounded-xl pl-10 pr-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-accent-primary/50 focus:ring-1 focus:ring-accent-primary/50 transition-all placeholder:text-text-tertiary"
                        onChange={(e) => onFilterChange('subject', e.target.value)}
                    />
                </div>

                <div className="relative">
                    <select
                        className="appearance-none bg-bg-primary/50 border border-glass-border rounded-xl pl-4 pr-10 py-2.5 text-sm text-text-secondary focus:outline-none focus:border-accent-primary/50 transition-all cursor-pointer hover:bg-white/5"
                        onChange={(e) => onFilterChange('score', e.target.value)}
                    >
                        <option value="">All Scores</option>
                        <option value="90">High Performers (90%+)</option>
                        <option value="50">Passing (50%+)</option>
                        <option value="fail">Needs Improvement</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none" size={16} />
                </div>
            </div>
        </div>
    );
};
