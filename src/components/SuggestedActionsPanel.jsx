import React from 'react';
import { CheckCircle2, AlertCircle, Clock } from 'lucide-react';

const actions = [
    {
        id: 1,
        title: 'Prioritize pending forest clearance approvals',
        desc: 'Engage with local authorities to expedite the process.',
        severity: 'critical',
        icon: AlertCircle,
        color: 'text-brand'
    },
    {
        id: 2,
        title: 'Add backup vendor logistics',
        desc: 'Secure alternative routes and providers for critical path items.',
        severity: 'high',
        icon: Clock,
        color: 'text-orange-500'
    },
    {
        id: 3,
        title: 'Schedule critical outdoor work pre-monsoon',
        desc: 'Complete tower foundation work before June 15.',
        severity: 'medium',
        icon: CheckCircle2,
        color: 'text-amber-500'
    }
];

const SuggestedActionsPanel = () => {
    return (
        <div className="bg-surface p-6 rounded-xl shadow-lg border border-white/5 h-full">
            <h3 className="text-lg font-bold text-text-main mb-6">Suggested Actions Panel</h3>
            <div className="space-y-4">
                {actions.map((action) => (
                    <div
                        key={action.id}
                        className="p-4 rounded-xl border border-white/5 bg-app/20 hover:border-brand/20 transition-all group"
                    >
                        <div className="flex items-start space-x-4">
                            <div className={`mt-1 p-2 rounded-lg bg-white/5 ${action.color}`}>
                                <action.icon className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="text-sm font-bold text-text-main group-hover:text-brand transition-colors">
                                    {action.title}
                                </h4>
                                <p className="text-xs text-text-muted mt-1 leading-relaxed">
                                    {action.desc}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SuggestedActionsPanel;
