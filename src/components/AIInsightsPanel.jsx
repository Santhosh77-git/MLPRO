import React from 'react';

const insights = [
    {
        id: 1,
        text: 'Forest clearance duration is 45 days higher than average',
        severity: 'critical', // Red
        color: 'bg-brand'
    },
    {
        id: 2,
        text: 'Vendor score (0.72) is below optimal threshold of 0.80',
        severity: 'high', // Orange
        color: 'bg-orange-500'
    },
    {
        id: 3,
        text: 'Monsoon overlap risk is significant (65% of critical work period)',
        severity: 'medium', // Amber
        color: 'bg-amber-500'
    }
];

const AIInsightsPanel = () => {
    return (
        <div className="bg-surface p-6 rounded-xl shadow-lg border border-white/5 h-full">
            <h3 className="text-lg font-bold text-text-main mb-6 flex items-center">
                <span className="w-2 h-2 bg-brand rounded-full mr-2"></span>
                AI Insights (Explainable Prediction)
            </h3>
            <div className="space-y-4">
                {insights.map((insight) => (
                    <div
                        key={insight.id}
                        className="flex items-center bg-app/40 border border-white/5 p-4 rounded-xl hover:bg-app/60 transition-colors group"
                    >
                        <div className={`w-10 h-10 ${insight.color} text-white rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0 shadow-lg shadow-${insight.severity}/20`}>
                            {insight.id}
                        </div>
                        <p className="text-text-muted text-sm leading-relaxed group-hover:text-text-main transition-colors">
                            {insight.text}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AIInsightsPanel;
