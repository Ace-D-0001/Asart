import React from 'react';
import { Search } from 'lucide-react';

const ProjectFilter = ({
  categories = [],
  selectedCategory = 'All',
  onSelectCategory,
  years = [],
  selectedYear = '',
  onSelectYear,
  searchTerm = '',
  onSearchChange,
}) => {
  return (
    <div className="space-y-6 mb-12 pb-8 border-b border-border">
      {/* Category Pills & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => onSelectCategory('All')}
            className={`px-3 py-1.5 text-xs uppercase tracking-widest transition-colors rounded-sm whitespace-nowrap ${
              selectedCategory === 'All'
                ? 'bg-fg text-bg font-medium'
                : 'bg-bg-alt text-fg-muted hover:text-fg hover:bg-border'
            }`}
          >
            All Works
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`px-3 py-1.5 text-xs uppercase tracking-widest transition-colors rounded-sm whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-fg text-bg font-medium'
                  : 'bg-bg-alt text-fg-muted hover:text-fg hover:bg-border'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search input + Year filter */}
        <div className="flex items-center gap-3">
          <div className="relative w-full sm:w-64">
            <input
              type="text"
              placeholder="Search projects or locations..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-9 pr-4 py-1.5 bg-bg-alt border border-border text-xs text-fg placeholder:text-fg-subtle focus:outline-none focus:border-fg transition-colors"
            />
            <Search className="w-3.5 h-3.5 text-fg-subtle absolute left-3 top-1/2 -translate-y-1/2" />
          </div>

          {years.length > 0 && (
            <select
              value={selectedYear}
              onChange={(e) => onSelectYear(e.target.value)}
              className="px-3 py-1.5 bg-bg-alt border border-border text-xs text-fg focus:outline-none focus:border-fg transition-colors uppercase tracking-wider"
            >
              <option value="">All Years</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectFilter;
