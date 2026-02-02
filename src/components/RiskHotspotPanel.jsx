import React from 'react';
import { AlertCircle } from 'lucide-react';

const RiskHotspotPanel = ({ score = 22, level = 'MED' }) => {
    return (
        <div className="bg-surface p-6 rounded-xl shadow-lg border border-white/5 flex flex-col items-center">
            <div className="w-full flex items-center mb-10 text-amber-500">
                <AlertCircle className="w-5 h-5 mr-2" />
                <h3 className="text-lg font-bold">Hotspot Risk Level</h3>
            </div>

            <div className="relative mb-8">
                {/* Glowing Circle Background */}
                <div className="absolute inset-0 bg-amber-500/20 blur-2xl rounded-full scale-150"></div>

                {/* Main Circle Indicator */}
                <div className="relative w-28 h-28 rounded-full border-[6px] border-amber-500 flex items-center justify-center bg-app shadow-[0_0_20px_rgba(245,158,11,0.3)]">
                    <span className="text-2xl font-black text-amber-500 tracking-tighter">{level}</span>
                </div>
            </div>

            <div className="text-center space-y-4 w-full">
                <p className="text-sm text-text-muted leading-relaxed max-w-[200px] mx-auto">
                    This project is flagged as <span className="text-amber-500 font-bold">high risk</span> for timeline delays
                </p>

                <div className="pt-4 space-y-2">
                    <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                        <span className="text-text-dim">Overall Risk Score</span>
                        <span className="text-amber-500">{score}/100</span>
                    </div>
                    {/* Simple Progress Bar */}
                    <div className="w-full dull h-2 bg-white/5 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-amber-500/50 rounded-full"
                            style={{ width: `${score}%` }}
                        ></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RiskHotspotPanel;
