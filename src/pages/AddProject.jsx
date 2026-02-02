import React, { useState } from 'react';
import { Save, X, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AddProject = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        projectId: '',
        projectType: '',
        location: '',
        terrainType: '',
        startDate: '',
        endDate: '',
        budget: '',
        vendorName: '',
        vendorScore: 0.75,
        monsoonOverlap: 30
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSliderChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: parseFloat(value) }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form Data:', formData);
        // Simulate API call
        setTimeout(() => {
            navigate('/dashboard');
        }, 1000);
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-10">
                <div>
                    <h1 className="text-3xl font-bold text-text-main tracking-tight">Add New Project</h1>
                    <p className="text-text-muted mt-2 text-lg">Fill in project details to enable ML forecasting and risk analysis.</p>
                </div>
                <button
                    onClick={() => navigate('/dashboard')}
                    className="p-3 hover:bg-white/10 rounded-full text-text-muted hover:text-text-main transition-all duration-200"
                >
                    <X className="w-8 h-8" />
                </button>
            </div>

            <form onSubmit={handleSubmit} className="bg-surface rounded-xl shadow-lg border border-white/5 p-8 space-y-6">

                {/* Project ID */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-text-muted">Project ID</label>
                    <input
                        type="text"
                        name="projectId"
                        placeholder="PRJ-2024-XXX"
                        value={formData.projectId}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-app/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-brand/50 focus:border-brand outline-none transition-all text-text-main placeholder-text-dim"
                        required
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Project Type */}
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-text-muted">Project Type</label>
                        <select
                            name="projectType"
                            value={formData.projectType}
                            onChange={handleChange}
                            className="w-full px-4 py-2.5 bg-app/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-brand/50 focus:border-brand outline-none transition-all text-text-main"
                            required
                        >
                            <option value="">Select type</option>
                            <option value="Substation">Substation</option>
                            <option value="Transmission Line">Transmission Line</option>
                            <option value="UG Cable">UG Cable</option>
                            <option value="Solar Park">Solar Park</option>
                        </select>
                    </div>

                    {/* Location */}
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-text-muted">Location/Region</label>
                        <select
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            className="w-full px-4 py-2.5 bg-app/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-brand/50 focus:border-brand outline-none transition-all text-text-main"
                            required
                        >
                            <option value="">Select region</option>
                            <option value="Northern">Northern Region</option>
                            <option value="Western">Western Region</option>
                            <option value="Southern">Southern Region</option>
                            <option value="Eastern">Eastern Region</option>
                            <option value="North-East">North-East Region</option>
                        </select>
                    </div>
                </div>

                {/* Terrain Type */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-text-muted">Terrain Type</label>
                    <select
                        name="terrainType"
                        value={formData.terrainType}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-app/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-brand/50 focus:border-brand outline-none transition-all text-text-main"
                    >
                        <option value="">Select terrain</option>
                        <option value="Plain">Plain</option>
                        <option value="Hilly">Hilly / Mountainous</option>
                        <option value="Desert">Desert</option>
                        <option value="Coastal">Coastal</option>
                        <option value="Forest">Forest / Dense Vegetation</option>
                    </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Planned Start */}
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-text-muted">Planned Start</label>
                        <input
                            type="date"
                            name="startDate"
                            value={formData.startDate}
                            onChange={handleChange}
                            className="w-full px-4 py-2.5 bg-app/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-brand/50 focus:border-brand outline-none transition-all text-text-main [color-scheme:dark]"
                            required
                        />
                    </div>

                    {/* Planned End */}
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-text-muted">Planned End</label>
                        <input
                            type="date"
                            name="endDate"
                            value={formData.endDate}
                            onChange={handleChange}
                            className="w-full px-4 py-2.5 bg-app/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-brand/50 focus:border-brand outline-none transition-all text-text-main [color-scheme:dark]"
                            required
                        />
                    </div>
                </div>

                {/* Budget */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-text-muted">Planned Budget (₹ Lakh)</label>
                    <input
                        type="number"
                        name="budget"
                        placeholder="15000"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-app/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-brand/50 focus:border-brand outline-none transition-all text-text-main placeholder-text-dim"
                    />
                </div>

                {/* Vendor Name */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-text-muted">Vendor Name</label>
                    <input
                        type="text"
                        name="vendorName"
                        placeholder="Enter vendor name"
                        value={formData.vendorName}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-app/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-brand/50 focus:border-brand outline-none transition-all text-text-main placeholder-text-dim"
                    />
                </div>

                {/* Vendor Performance Score */}
                <div className="space-y-4 pt-2">
                    <div className="flex justify-between items-center">
                        <label className="text-sm font-semibold text-text-muted flex items-center">
                            Vendor Performance Score
                            <Info className="w-4 h-4 text-text-dim ml-2" />
                        </label>
                        <span className="text-sm font-bold text-brand">{formData.vendorScore}</span>
                    </div>
                    <input
                        type="range"
                        name="vendorScore"
                        min="0"
                        max="1"
                        step="0.01"
                        value={formData.vendorScore}
                        onChange={handleSliderChange}
                        className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand"
                    />
                </div>

                {/* Monsoon Overlap */}
                <div className="space-y-4 pt-2">
                    <div className="flex justify-between items-center">
                        <label className="text-sm font-semibold text-text-muted">Monsoon Overlap %</label>
                        <span className="text-sm font-bold text-brand">{formData.monsoonOverlap}%</span>
                    </div>
                    <input
                        type="range"
                        name="monsoonOverlap"
                        min="0"
                        max="100"
                        step="1"
                        value={formData.monsoonOverlap}
                        onChange={handleSliderChange}
                        className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand"
                    />
                </div>

                <div className="pt-8 flex justify-end space-x-6">
                    <button
                        type="button"
                        onClick={() => navigate('/dashboard')}
                        className="px-8 py-3 border border-white/10 rounded-xl text-text-muted font-semibold hover:bg-white/5 transition-all"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="px-6 py-2.5 bg-brand text-white rounded-lg font-medium hover:bg-brand-dark transition-colors shadow-lg shadow-brand/20 flex items-center"
                    >
                        <Save className="w-4 h-4 mr-2" />
                        Create Project
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddProject;
