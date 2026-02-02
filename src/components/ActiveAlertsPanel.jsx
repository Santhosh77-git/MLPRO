import React from 'react';
import { AlertCircle, AlertTriangle } from 'lucide-react';

const alerts = [
    {
        id: 1,
        text: '5 projects likely to exceed cost by >15%'
    },
    {
        id: 2,
        text: '3 projects delayed due to approvals >60 days'
    }
];

const ActiveAlertsPanel = () => {
    return (
        <div className="bg-surface p-6 rounded-xl shadow-lg border border-white/5">
            <div className="flex items-center mb-8 text-amber-500">
                <AlertTriangle className="w-5 h-5 mr-2" />
                <h3 className="text-lg font-bold">Active Alerts</h3>
            </div>

            <div className="space-y-6">
                {alerts.map((alert) => (
                    <div key={alert.id} className="flex items-start space-x-3 group">
                        <AlertCircle className="w-5 h-5 text-amber-500/70 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-text-main font-medium leading-relaxed group-hover:text-amber-500 transition-colors">
                            {alert.text}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ActiveAlertsPanel;
