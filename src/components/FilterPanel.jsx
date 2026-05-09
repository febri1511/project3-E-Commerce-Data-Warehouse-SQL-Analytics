import clsx from 'clsx';

export default function FilterPanel({ filters, setFilters, filterOptions }) {
  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleDateChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      dateRange: { ...prev.dateRange, [key]: value }
    }));
  };

  const clearFilters = () => {
    setFilters({
      dateRange: { start: '', end: '' },
      category: 'All',
      region: 'All',
      segment: 'All',
      payment: 'All',
      search: ''
    });
  };

  const hasActiveFilters = filters.category !== 'All' || filters.region !== 'All' || 
    filters.segment !== 'All' || filters.payment !== 'All' || 
    filters.dateRange?.start || filters.dateRange?.end;

  return (
    <div className="bg-white dark:bg-navy-800/50 rounded-2xl border border-gray-100 dark:border-navy-700/50 p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200">Filters</h3>
        </div>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-xs text-cyan-500 hover:text-cyan-400 font-medium"
          >
            Clear All
          </button>
        )}
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Date Range */}
        <div>
          <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">Start Date</label>
          <input
            type="date"
            value={filters.dateRange?.start || ''}
            onChange={(e) => handleDateChange('start', e.target.value)}
            className="w-full px-2 py-1.5 text-xs rounded-lg border border-gray-200 dark:border-navy-600 bg-gray-50 dark:bg-navy-900 text-gray-700 dark:text-gray-200 focus:ring-1 focus:ring-cyan-500"
          />
        </div>
        <div>
          <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">End Date</label>
          <input
            type="date"
            value={filters.dateRange?.end || ''}
            onChange={(e) => handleDateChange('end', e.target.value)}
            className="w-full px-2 py-1.5 text-xs rounded-lg border border-gray-200 dark:border-navy-600 bg-gray-50 dark:bg-navy-900 text-gray-700 dark:text-gray-200 focus:ring-1 focus:ring-cyan-500"
          />
        </div>

        {/* Category */}
        <div>
          <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">Category</label>
          <select
            value={filters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
            className="w-full px-2 py-1.5 text-xs rounded-lg border border-gray-200 dark:border-navy-600 bg-gray-50 dark:bg-navy-900 text-gray-700 dark:text-gray-200 focus:ring-1 focus:ring-cyan-500"
          >
            {filterOptions.categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {/* Region */}
        <div>
          <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">Region</label>
          <select
            value={filters.region}
            onChange={(e) => handleFilterChange('region', e.target.value)}
            className="w-full px-2 py-1.5 text-xs rounded-lg border border-gray-200 dark:border-navy-600 bg-gray-50 dark:bg-navy-900 text-gray-700 dark:text-gray-200 focus:ring-1 focus:ring-cyan-500"
          >
            {filterOptions.regions.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>

        {/* Segment */}
        <div>
          <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">Segment</label>
          <select
            value={filters.segment}
            onChange={(e) => handleFilterChange('segment', e.target.value)}
            className="w-full px-2 py-1.5 text-xs rounded-lg border border-gray-200 dark:border-navy-600 bg-gray-50 dark:bg-navy-900 text-gray-700 dark:text-gray-200 focus:ring-1 focus:ring-cyan-500"
          >
            {filterOptions.segments.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        {/* Payment */}
        <div>
          <label className="text-xs text-gray-500 dark:text-gray-400 mb-1 block">Payment</label>
          <select
            value={filters.payment}
            onChange={(e) => handleFilterChange('payment', e.target.value)}
            className="w-full px-2 py-1.5 text-xs rounded-lg border border-gray-200 dark:border-navy-600 bg-gray-50 dark:bg-navy-900 text-gray-700 dark:text-gray-200 focus:ring-1 focus:ring-cyan-500"
          >
            {filterOptions.payments.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
      </div>
    </div>
  );
}
