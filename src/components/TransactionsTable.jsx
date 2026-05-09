import { useState, useMemo } from 'react';
import { formatCurrency } from '../utils/analyticsUtils';
import clsx from 'clsx';

export default function TransactionsTable({ data }) {
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState('order_date');
  const [sortDir, setSortDir] = useState('desc');
  const [page, setPage] = useState(1);
  const perPage = 15;

  const filteredData = useMemo(() => {
    let filtered = [...data];
    if (search) {
      const s = search.toLowerCase();
      filtered = filtered.filter(t =>
        t.order_id.toLowerCase().includes(s) ||
        t.customer_name.toLowerCase().includes(s) ||
        t.product_name.toLowerCase().includes(s) ||
        t.category.toLowerCase().includes(s) ||
        t.region.toLowerCase().includes(s)
      );
    }
    filtered.sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];
      if (typeof aVal === 'number') return sortDir === 'asc' ? aVal - bVal : bVal - aVal;
      return sortDir === 'asc' ? String(aVal).localeCompare(String(bVal)) : String(bVal).localeCompare(String(aVal));
    });
    return filtered;
  }, [data, search, sortField, sortDir]);

  const totalPages = Math.ceil(filteredData.length / perPage);
  const pageData = filteredData.slice((page - 1) * perPage, page * perPage);

  const handleSort = (field) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('desc'); }
  };

  const columns = [
    { key: 'order_id', label: 'Order ID' },
    { key: 'customer_name', label: 'Customer' },
    { key: 'product_name', label: 'Product' },
    { key: 'category', label: 'Category' },
    { key: 'sales', label: 'Sales' },
    { key: 'profit', label: 'Profit' },
    { key: 'region', label: 'Region' },
    { key: 'payment_method', label: 'Payment' },
    { key: 'order_date', label: 'Date' }
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Transaction Records</h2>
          <p className="text-sm text-gray-500">{filteredData.length.toLocaleString()} records found</p>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white dark:bg-navy-800/50 rounded-2xl border border-gray-100 dark:border-navy-700/50 p-4">
        <div className="relative max-w-md">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search orders, customers, products..."
            className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-gray-200 dark:border-navy-700 bg-gray-50 dark:bg-navy-900 text-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-navy-800/50 rounded-2xl border border-gray-100 dark:border-navy-700/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-navy-900/50">
              <tr>
                {columns.map(col => (
                  <th
                    key={col.key}
                    onClick={() => handleSort(col.key)}
                    className="text-left px-4 py-3 font-medium text-gray-500 dark:text-gray-400 cursor-pointer hover:text-gray-700 dark:hover:text-gray-200 transition-colors whitespace-nowrap"
                  >
                    <div className="flex items-center gap-1">
                      {col.label}
                      {sortField === col.key && (
                        <svg className={clsx('w-3 h-3', sortDir === 'desc' && 'rotate-180')} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                        </svg>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-navy-700/50">
              {pageData.map((row, i) => (
                <tr key={i} className="hover:bg-gray-50 dark:hover:bg-navy-800/30 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-cyan-600 dark:text-cyan-400">{row.order_id}</td>
                  <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{row.customer_name}</td>
                  <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{row.product_name}</td>
                  <td className="px-4 py-3">
                    <span className={clsx(
                      'px-2 py-0.5 rounded-full text-xs font-medium',
                      row.category === 'Technology' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' :
                      row.category === 'Furniture' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300' :
                      'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
                    )}>
                      {row.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">{formatCurrency(row.sales)}</td>
                  <td className={clsx('px-4 py-3 font-medium', row.profit >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400')}>
                    {formatCurrency(row.profit)}
                  </td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{row.region}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{row.payment_method}</td>
                  <td className="px-4 py-3 text-gray-500 dark:text-gray-400 text-xs">{row.order_date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100 dark:border-navy-700/50 bg-gray-50 dark:bg-navy-900/30">
          <p className="text-xs text-gray-500">
            Showing {((page - 1) * perPage) + 1} to {Math.min(page * perPage, filteredData.length)} of {filteredData.length}
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3 py-1 rounded-lg text-xs font-medium bg-white dark:bg-navy-800 border border-gray-200 dark:border-navy-700 text-gray-600 dark:text-gray-400 disabled:opacity-50 hover:bg-gray-50 dark:hover:bg-navy-700"
            >
              Prev
            </button>
            <span className="px-3 py-1 text-xs text-gray-500">{page} / {totalPages}</span>
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-3 py-1 rounded-lg text-xs font-medium bg-white dark:bg-navy-800 border border-gray-200 dark:border-navy-700 text-gray-600 dark:text-gray-400 disabled:opacity-50 hover:bg-gray-50 dark:hover:bg-navy-700"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
