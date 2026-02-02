import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const data = [
    { name: 'Permits / Regulatory', value: 35, color: '#F63049' }, // Red (Critical)
    { name: 'Vendor Delay', value: 25, color: '#F97316' },        // Orange (High)
    { name: 'Weather Impact', value: 20, color: '#FBBF24' },        // Amber (Medium)
    { name: 'Material Shortage', value: 12, color: '#EAB308' },       // Yellow (Medium-Low)
    { name: 'Labour / Manpower', value: 8, color: '#10B981' },        // Green (Low)
];

const RiskDistributionChart = () => {
    return (
        <div className="bg-surface p-6 rounded-xl shadow-lg border border-white/5 h-[400px] flex flex-col">
            <h3 className="text-lg font-bold text-text-main mb-4">Risk Distribution by Category</h3>
            <div className="flex-1">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#111F35',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                borderRadius: '8px',
                                color: '#FFFFFF'
                            }}
                            itemStyle={{ color: '#FFFFFF' }}
                        />
                        <Legend
                            verticalAlign="bottom"
                            height={36}
                            formatter={(value) => <span className="text-text-muted text-xs">{value}</span>}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default RiskDistributionChart;
