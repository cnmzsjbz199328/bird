
import React from 'react';

interface SidebarProps {
  categories: string[];
  activeCategory: string;
  onSelectCategory: (category: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ categories, activeCategory, onSelectCategory }) => {
  return (
    <aside className="w-full md:w-64 bg-white border-r border-slate-200 p-6 flex-shrink-0">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-10 h-10 bg-sky-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-sky-200">
          <i className="fas fa-feather-alt text-xl"></i>
        </div>
        <span className="text-xl font-bold text-slate-800 tracking-tight">AvianQuest</span>
      </div>

      <nav className="space-y-1">
        <p className="px-3 text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Categories</p>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onSelectCategory(cat)}
            className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all ${
              activeCategory === cat
                ? 'bg-sky-50 text-sky-700 shadow-sm border border-sky-100'
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
            }`}
          >
            <i className={`fas ${getIconForCategory(cat)} w-5 text-center`}></i>
            {cat}
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-10 px-3 hidden md:block">
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-4 rounded-xl border border-emerald-100">
          <p className="text-xs font-bold text-emerald-800 mb-1">DATA SOURCE</p>
          <p className="text-xs text-emerald-600 leading-relaxed">
            All information is fetched from the official Troglodytidae & Avian research database.
          </p>
        </div>
      </div>
    </aside>
  );
};

function getIconForCategory(category: string): string {
  switch (category) {
    case 'Songbirds': return 'fa-music';
    case 'Birds of Prey': return 'fa-eagle';
    case 'Waterfowl': return 'fa-duck';
    case 'Tropical Birds': return 'fa-tree';
    case 'Hummingbirds': return 'fa-bolt';
    case 'Owls': return 'fa-moon';
    case 'Penguins': return 'fa-snowflake';
    default: return 'fa-feather';
  }
}

export default Sidebar;
