import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const data = [
    { name: 'Forest clearance', score: 85, color: '#F63049' }, // Red
    { name: 'Vendor performance', score: 72, color: '#F97316' }, // Orange
    { name: 'Monsoon overlap', score: 65, color: '#FBBF24' }, // Amber
    { name: 'Material cost index', score: 45, color: '#EAB308' }, // Yellow
    { name: 'Labour constraints', score: 30, color: '#10B981' }, // Green
];

const DelayFactorsChart = () => {
    return (
        <div className="bg-surface p-6 rounded-xl shadow-lg border border-white/5 h-[400px] flex flex-col">
            <h3 className="text-lg font-bold text-text-main mb-4">Top 5 Factors Contributing to Delay</h3>
            <div className="flex-1">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        layout="vertical"
                        data={data}
                        margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={true} vertical={false} />
                        <XAxis
                            type="number"
                            domain={[0, 100]}
                            stroke="rgba(255,255,255,0.3)"
                            fontSize={12}
                            tick={{ fill: 'rgba(255,255,255,0.5)' }}
                        />
                        <YAxis
                            type="category"
                            dataKey="name"
                            stroke="rgba(255,255,255,0.3)"
                            fontSize={10}
                            tick={{ fill: 'rgba(255,255,255,0.7)' }}
                            width={100}
                        />
                        <Tooltip
                            cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                            contentStyle={{
                                backgroundColor: '#111F35',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                borderRadius: '8px',
                                color: '#FFFFFF'
                            }}
                        />
                        <Bar dataKey="score" radius={[0, 4, 4, 0]} barSize={20}>
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default DelayFactorsChart;
