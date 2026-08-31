import React from 'react';
import { Search, RotateCcw, Users, Flag } from 'lucide-react';

interface FilterBarProps {
  search: string;
  setSearch: (val: string) => void;
  category: string;
  setCategory: (val: string) => void;
  priority?: string;
  setPriority?: (val: string) => void;
  status?: string;
  setStatus?: (val: string) => void;
  categoriesList?: string[];
}

const DEFAULT_CATEGORIES = [
  'All',
  'Water Management',
  'Healthcare',
  'Agriculture',
  'Education',
  'Waste Management',
  'Public Safety',
  'Energy',
  'Transportation',
  'Infrastructure',
  'Rural Development',
  'Environment',
  'Women & Child Welfare',
  'Other',
];

export const FilterBar: React.FC<FilterBarProps> = ({
  search,
  setSearch,
  category,
  setCategory,
  priority,
  setPriority,
  status,
  setStatus,
  categoriesList = DEFAULT_CATEGORIES,
}) => {
  const hasActiveFilters = search || category || priority || status;

  const handleClear = () => {
    setSearch('');
    setCategory('');
    if (setPriority) setPriority('');
    if (setStatus) setStatus('');
  };

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-2xl p-3.5 mb-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
      <div className="flex flex-col md:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E2E8F0] rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all outline-none"
            placeholder="Search challenges, keywords, locations..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="relative w-full md:w-56 shrink-0">
          <Users size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none z-10" />
          <select
            className="w-full pl-10 pr-8 py-2.5 bg-white border border-[#E2E8F0] rounded-xl text-sm text-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all outline-none cursor-pointer appearance-none"
            value={category}
            onChange={e => setCategory(e.target.value)}
          >
            {categoriesList.map(c => (
              <option key={c} value={c === 'All' ? '' : c}>
                {c === 'All' ? 'All Categories' : c}
              </option>
            ))}
          </select>
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-xs">▼</div>
        </div>

        {setPriority && (
          <div className="relative w-full md:w-48 shrink-0">
            <Flag size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none z-10" />
            <select
              className="w-full pl-10 pr-8 py-2.5 bg-white border border-[#E2E8F0] rounded-xl text-sm text-slate-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all outline-none cursor-pointer appearance-none"
              value={priority}
              onChange={e => setPriority(e.target.value)}
            >
              <option value="">All Priorities</option>
              <option value="CRITICAL">Critical</option>
              <option value="HIGH">High</option>
              <option value="MEDIUM">Medium</option>
              <option value="LOW">Low</option>
            </select>
            <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-xs">▼</div>
          </div>
        )}

        <button
          onClick={handleClear}
          disabled={!hasActiveFilters}
          className={`w-full md:w-auto px-3 py-2 text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-1.5 shrink-0 border border-[#E2E8F0] bg-white ${
            hasActiveFilters ? 'text-slate-700 hover:bg-slate-50 hover:text-indigo-600 cursor-pointer' : 'text-slate-400 cursor-not-allowed'
          }`}
        >
          <RotateCcw size={13} />
          <span>Clear Filters</span>
        </button>
      </div>
    </div>
  );
};

export default FilterBar;
