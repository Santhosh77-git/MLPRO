import React from 'react';
import { Link } from 'react-router-dom';
import { MoreHorizontal } from 'lucide-react';

const projects = [
    { id: 1, name: 'Varanasi 400kV Substation', type: 'Substation', location: 'Uttar Pradesh', status: 'On Track', delay: 0 },
    { id: 2, name: 'Raigarh-Pugalur HVAC', type: 'Transmission', location: 'Chhattisgarh', status: 'Delayed', delay: 45 },
    { id: 3, name: 'Leh-Kaithal Axis', type: 'Transmission', location: 'Ladakh', status: 'Critical', delay: 120 },
    { id: 4, name: 'Mumbai UG Cabling', type: 'UG Cable', location: 'Maharashtra', status: 'On Track', delay: 0 },
    { id: 5, name: 'North East Grid Expansion', type: 'Substation', location: 'Assam', status: 'At Risk', delay: 15 },
    { id: 6, name: 'Solar Park Integrity Link', type: 'Transmission', location: 'Rajasthan', status: 'On Track', delay: 0 },
];

const getStatusStyle = (status) => {
    switch (status) {
        case 'On Track': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
        case 'Delayed': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
        case 'Critical': return 'bg-brand/10 text-brand border-brand/20';
        case 'At Risk': return 'bg-brand-accent/10 text-brand-accent border-brand-accent/20';
        default: return 'bg-white/5 text-text-muted border-white/5';
    }
};

const DashboardProjectList = () => {
    return (
        <div className="bg-surface rounded-xl shadow-lg border border-black/5 overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-black/5 border-b border-black/5">
                            <th className="px-6 py-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Project Name</th>
                            <th className="px-6 py-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Type</th>
                            <th className="px-6 py-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Location</th>
                            <th className="px-6 py-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Delay (Days)</th>
                            <th className="px-6 py-4 text-xs font-semibold text-text-muted uppercase tracking-wider"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-black/5">
                        {projects.map((project) => (
                            <tr key={project.id} className="hover:bg-black/5 transition-colors group">
                                <td className="px-6 py-4">
                                    <Link to={`/predictions/${project.id}`} className="text-sm font-semibold text-text-main hover:text-brand transition-colors">
                                        {project.name}
                                    </Link>
                                </td>
                                <td className="px-6 py-4 text-sm text-text-muted">{project.type}</td>
                                <td className="px-6 py-4 text-sm text-text-muted">{project.location}</td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase border ${getStatusStyle(project.status)}`}>
                                        {project.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm font-medium">
                                    {project.delay > 0 ? (
                                        <span className="text-brand font-bold">+{project.delay} days</span>
                                    ) : (
                                        <span className="text-text-dim">-</span>
                                    )}
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="p-1 hover:bg-white/10 rounded text-text-muted hover:text-text-main transition-colors">
                                        <MoreHorizontal className="w-5 h-5" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="px-6 py-4 border-t border-black/5 bg-black/5 flex items-center justify-between">
                <span className="text-sm text-text-dim">Showing 6 of 24 projects</span>
                <div className="flex space-x-2 text-xs">
                    <button className="px-3 py-1 bg-transparent border border-black/10 rounded text-text-muted hover:bg-black/5 transition-colors">Previous</button>
                    <button className="px-3 py-1 bg-transparent border border-black/10 rounded text-text-muted hover:bg-black/5 transition-colors">Next</button>
                </div>
            </div>
        </div>
    );
};

export default DashboardProjectList;
