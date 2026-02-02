import React from 'react';
import { Search, Bell, User, Menu } from 'lucide-react';

const Topbar = ({ toggleSidebar }) => {
    return (
        <header className="h-16 bg-app backdrop-blur-md shadow-sm flex items-center justify-between px-6 sticky top-0 z-10 border-b border-black/5">
            {/* Hamburger Menu Button */}
            <button
                onClick={toggleSidebar}
                className="p-2 hover:bg-black/5 rounded-lg text-text-main hover:text-brand transition-colors mr-4"
                aria-label="Toggle menu"
            >
                <Menu className="w-6 h-6" />
            </button>

            {/* Search Bar */}
            <div className="flex items-center flex-1 max-w-md bg-surface rounded-lg px-3 py-2 border border-black/10 focus-within:ring-2 focus-within:ring-brand/50 focus-within:border-brand transition-all">
                <Search className="w-4 h-4 text-text-dim" />
                <input
                    type="text"
                    placeholder="Search projects, locations..."
                    className="bg-transparent border-none focus:outline-none text-sm ml-2 w-full text-text-main placeholder-text-dim"
                />
            </div>
        </header>
    );
};

export default Topbar;
