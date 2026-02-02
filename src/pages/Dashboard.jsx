import React from 'react';
import { Briefcase, Clock, AlertTriangle, TrendingDown } from 'lucide-react';

import DashboardProjectList from '../components/DashboardProjectList';

const KPICard = ({ title, value, subtext, icon: Icon, color }) => (
  <div className="bg-surface p-6 rounded-xl shadow-lg border border-black/5 flex items-start justify-between hover:border-brand/20 transition-all group">
    <div>
      <p className="text-sm font-medium text-text-muted mb-1">{title}</p>
      <h3 className="text-3xl font-bold text-text-main tracking-tight group-hover:text-brand transition-colors">{value}</h3>
      <p className={`text-xs mt-2 font-medium ${subtext.includes('+') ? 'text-brand' : 'text-emerald-600'}`}>
        {subtext}
      </p>
    </div>
    <div className={`p-3 rounded-lg bg-black/5 border border-black/5 group-hover:border-brand/20 transition-all`}>
      <Icon className={`w-6 h-6 ${color}`} />
    </div>
  </div>
);

const Dashboard = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-text-main">Dashboard Overview</h1>
        <p className="text-text-muted mt-1">Welcome back, here's what's happening today.</p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <KPICard
          title="Projects"
          value="124"
          subtext="+3 new this month"
          icon={Briefcase}
          color="text-emerald-400"
        />
        <KPICard
          title="Delayed Projects"
          value="12"
          subtext="+2 from last week"
          icon={Clock}
          color="text-amber-400"
        />

      </div>

      {/* Main Content Grid */}
      <div className="pb-12">
        {/* Project Dashboard Analysis Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-lg font-bold text-text-main">Project Dashboard Analysis</h3>
            <select className="text-sm border-white/10 bg-app rounded-md text-text-muted focus:ring-brand border p-1 focus:outline-none">
              <option>Last 6 Months</option>
              <option>Last Year</option>
            </select>
          </div>
          <DashboardProjectList />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
