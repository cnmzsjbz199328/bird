
import React, { useState } from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [value, setValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) {
      onSearch(value);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full md:w-80 group">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search for a species..."
        className="w-full pl-11 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all text-sm group-hover:border-slate-300"
      />
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-sky-600 transition-colors">
        <i className="fas fa-search text-sm"></i>
      </div>
      {value && (
        <button 
          type="button"
          onClick={() => setValue('')}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-600"
        >
          <i className="fas fa-times-circle"></i>
        </button>
      )}
    </form>
  );
};

export default SearchBar;
