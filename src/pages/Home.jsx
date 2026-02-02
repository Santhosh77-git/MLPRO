import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Menu } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import './Home.css';

const Home = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-app flex flex-col relative overflow-hidden">
      {/* Sidebar for Mobile/Toggle */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {/* Backdrop */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* ================= BACKGROUND LAYERS ================= */}

      {/* Animated Power Wave Lines */}
      <div className="power-wave-bg" />

      {/* Gradient Mesh Background */}
      <div className="gradient-mesh-bg" />
      <div className="gradient-mesh-center" />

      {/* ===================================================== */}

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto w-full relative z-10">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 -ml-2 hover:bg-white/5 rounded-lg transition-colors text-text-main"
          >
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex items-center space-x-2">
            <Zap className="w-8 h-8 text-brand" />
            <span className="text-xl font-bold text-text-main tracking-tight">
              POWERGRID
            </span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-brand/10 text-brand text-sm font-medium border border-brand/20 shadow-sm animate-fade-in-up">
            <span className="w-2 h-2 bg-brand rounded-full mr-2"></span>
            Next Gen Infrastructure Forecasting
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-text-main tracking-tight leading-tight">
            Predict delays before <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-brand-accent">
              they happen.
            </span>
          </h1>

          <p className="text-xl text-text-muted max-w-2xl mx-auto leading-relaxed">
            AI-driven insights for India's Power Infrastructure. Monitor projects,
            forecast risks, and optimize costs with real-time predictive analytics.
          </p>

          <div className="flex items-center justify-center pt-4">
            <Link
              to="/dashboard"
              className="px-8 py-4 bg-brand text-white text-lg font-semibold rounded-xl hover:bg-brand-dark transition-all shadow-lg hover:shadow-brand/25 flex items-center group"
            >
              Open Dashboard
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-text-dim text-sm border-t border-surface mt-12 bg-app relative z-10">
        © 2024 POWERGRID AI Systems. All rights reserved.
      </footer>
    </div>
  );
};

export default Home;
