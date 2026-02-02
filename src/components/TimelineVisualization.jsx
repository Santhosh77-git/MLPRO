import React from 'react';
import { CheckCircle2, Circle, Clock } from 'lucide-react';

const milestones = [
    {
        name: 'Survey & Planning',
        planned: '28/02/2024',
        predicted: '05/03/2024',
        status: 'completed'
    },
    {
        name: 'Procurement',
        planned: '15/05/2024',
        predicted: '02/06/2024',
        status: 'completed'
    },
    {
        name: 'Execution Phase 1',
        planned: '30/11/2024',
        predicted: '15/12/2024',
        status: 'in-progress'
    },
    {
        name: 'Testing & Commissioning',
        planned: '31/05/2025',
        predicted: '20/06/2025',
        status: 'pending'
    },
    {
        name: 'Final Handover',
        planned: '30/06/2025',
        predicted: '18/07/2025',
        status: 'pending'
    }
];

const TimelineVisualization = () => {
    return (
        <div className="bg-surface p-8 rounded-xl shadow-lg border border-white/5 h-full">
            <h3 className="text-lg font-bold text-amber-500 mb-8">Timeline Visualization</h3>

            <div className="relative space-y-12">
                {/* Vertical Line */}
                <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-white/5"></div>

                {milestones.map((milestone, idx) => (
                    <div key={idx} className="relative flex items-start pl-10">
                        {/* Status Icon Indicator */}
                        <div className="absolute left-0 top-1 z-10">
                            {milestone.status === 'completed' ? (
                                <div className="bg-app ring-4 ring-app">
                                    <CheckCircle2 className="w-6 h-6 text-text-dim" />
                                </div>
                            ) : milestone.status === 'in-progress' ? (
                                <div className="bg-app ring-4 ring-app">
                                    <Clock className="w-6 h-6 text-amber-500" />
                                </div>
                            ) : (
                                <div className="bg-app ring-4 ring-app">
                                    <Circle className="w-6 h-6 text-white/20" />
                                </div>
                            )}
                        </div>

                        {/* Content Container */}
                        <div className="flex-1 flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="space-y-1">
                                <h4 className={`text-base font-bold ${milestone.status === 'pending' ? 'text-text-dim' : 'text-text-main'}`}>
                                    {milestone.name}
                                </h4>
                                <div className="flex flex-wrap gap-x-8 gap-y-1 text-sm">
                                    <p className="text-text-dim">Planned: <span className="text-text-main">{milestone.planned}</span></p>
                                    <p className="text-text-dim">Predicted: <span className="text-amber-500 font-medium">{milestone.predicted}</span></p>
                                </div>
                            </div>

                            {/* Status Badge */}
                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${milestone.status === 'completed'
                                    ? 'bg-white/5 border-white/10 text-text-dim'
                                    : milestone.status === 'in-progress'
                                        ? 'bg-amber-500/10 border-amber-500/20 text-amber-500'
                                        : 'bg-white/5 border-white/5 text-text-dim/50'
                                }`}>
                                {milestone.status}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TimelineVisualization;
