import React from 'react';
import { useParams } from 'react-router-dom';
import { Sparkles, AlertOctagon } from 'lucide-react';
import RiskDistributionChart from '../components/RiskDistributionChart';
import DelayFactorsChart from '../components/DelayFactorsChart';
import AIInsightsPanel from '../components/AIInsightsPanel';
import SuggestedActionsPanel from '../components/SuggestedActionsPanel';
import TimelineVisualization from '../components/TimelineVisualization';
import RiskHotspotPanel from '../components/RiskHotspotPanel';
import ActiveAlertsPanel from '../components/ActiveAlertsPanel';

const Predictions = () => {
    const { projectId } = useParams();

    // Mock project names map
    const projectNames = {
        '1': 'Varanasi 400kV Substation',
        '2': 'Raigarh-Pugalur HVAC',
        '3': 'Leh-Kaithal Axis',
        '4': 'Mumbai UG Cabling',
        '5': 'North East Grid Expansion',
        '6': 'Solar Park Integrity Link'
    };

    const projectName = projectId ? projectNames[projectId] : 'General Infrastructure';

    return (
        <div className="max-w-7xl mx-auto space-y-8 pb-12">
            {/* Project Hero Header */}
            <div className="bg-gradient-to-r from-surface to-app border border-white/10 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
                <div className="relative z-10 max-w-2xl">
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-brand/10 border border-brand/20 text-brand text-sm font-medium mb-4 backdrop-blur-sm">
                        <Sparkles className="w-4 h-4 mr-2" />
                        AI Insights Engine Active
                    </div>
                    <h1 className="text-3xl font-bold mb-4 text-text-main">
                        Forecasting Report: Q4 2024
                        <span className="block text-xl font-normal text-text-muted mt-2">for {projectName}</span>
                    </h1>
                    <p className="text-text-muted text-lg leading-relaxed">
                        Based on current data trends, our models predict a 15% increase in material costs for this project due to regional supply chain disruptions.
                    </p>
                </div>

                {/* Decorative background elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand/10 blur-3xl -mr-16 -mt-16 rounded-full"></div>
                <div className="absolute bottom-0 right-20 w-40 h-40 bg-brand-accent/20 blur-3xl rounded-full"></div>
            </div>

            {/* NEW: Timeline and Risk Visualization Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Timeline Visualization (Left Span 2) */}
                <div className="lg:col-span-2">
                    <TimelineVisualization />
                </div>

                {/* Hotspot & Active Alerts (Right Span 1) */}
                <div className="space-y-8">
                    <RiskHotspotPanel />
                    <ActiveAlertsPanel />
                </div>
            </div>

            {/* Analytics Breakdown Heading */}
            <div className="flex items-center space-x-2 px-1 pt-4">
                <AlertOctagon className="w-6 h-6 text-brand" />
                <h2 className="text-xl font-bold text-text-main">Deep-Dive Risk Factors</h2>
            </div>

            {/* Analytics Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <RiskDistributionChart />
                <DelayFactorsChart />
            </div>

            {/* AI Insights & Actions Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <AIInsightsPanel />
                <SuggestedActionsPanel />
            </div>

            {/* Simulation Call to Action */}
            <div className="bg-surface rounded-xl shadow-lg border border-white/5 p-8 text-center bg-gradient-to-b from-surface to-app/50">
                <h3 className="text-lg font-bold text-text-main mb-2">Want deeper insights?</h3>
                <p className="text-text-muted mb-6">Run a custom simulation based on specific {projectName} parameters.</p>
                <button className="px-8 py-3 bg-transparent border-2 border-brand text-brand font-semibold rounded-lg hover:bg-brand hover:text-white transition-all shadow-[0_0_15px_rgba(246,48,73,0.3)] hover:shadow-[0_0_25px_rgba(246,48,73,0.5)]">
                    Run Custom Simulation
                </button>
            </div>
        </div>
    );
};

export default Predictions;
