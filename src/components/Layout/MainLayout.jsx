import React from 'react';
import { LayoutDashboard, Table, BarChart3, Settings, PieChart, Activity } from 'lucide-react';

export const MainLayout = ({ children }) => {
    return (
        <div className="flex h-screen overflow-hidden bg-bg-primary text-text-primary selection:bg-accent-primary/30">

            {/* Sleek Sidebar */}
            <aside className="w-20 lg:w-64 flex-shrink-0 border-r border-glass-border bg-bg-primary/80 backdrop-blur-xl flex flex-col transition-all duration-300">
                <div className="h-20 flex items-center justify-center lg:justify-start lg:px-6 border-b border-white/5">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                        <Activity className="text-white" size={20} />
                    </div>
                    <span className="ml-3 font-bold text-lg hidden lg:block tracking-tight">Metrics<span className="text-accent-primary">Pro</span></span>
                </div>

                <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                    <div className="text-xs font-semibold text-text-tertiary uppercase tracking-wider mb-2 px-2 hidden lg:block">Menu</div>
                    <NavItem icon={<LayoutDashboard />} label="Dashboard" active />
                    <NavItem icon={<BarChart3 />} label="Analytics" />
                    <NavItem icon={<Table />} label="Raw Data" />
                    <NavItem icon={<PieChart />} label="Reports" />

                    <div className="mt-8 text-xs font-semibold text-text-tertiary uppercase tracking-wider mb-2 px-2 hidden lg:block">System</div>
                    <NavItem icon={<Settings />} label="Settings" />
                </nav>

                <div className="p-4 border-t border-white/5">
                    <div className="glass-card p-3 flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"></div>
                        <div className="hidden lg:block">
                            <div className="text-sm font-medium">Student</div>
                            <div className="text-xs text-text-tertiary">Logged In</div>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 overflow-auto relative">
                {/* Decorative background glow */}
                <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none"></div>

                <div className="container mx-auto p-4 md:p-8 max-w-7xl relative z-10">
                    {children}
                </div>
            </main>
        </div>
    );
};

const NavItem = ({ icon, label, active }) => (
    <button
        title={label}
        className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group ${active
                ? 'bg-accent-primary text-white shadow-lg shadow-indigo-500/25'
                : 'text-text-secondary hover:bg-white/5 hover:text-white'
            }`}
    >
        {React.cloneElement(icon, { size: 20 })}
        <span className="font-medium hidden lg:block">{label}</span>
        {active && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white hidden lg:block"></div>}
    </button>
);
