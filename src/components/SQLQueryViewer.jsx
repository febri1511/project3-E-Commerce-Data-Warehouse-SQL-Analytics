import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { executeSQLQuery, getQuerySQL, getAllQueryCategories, getQueriesByCategory } from '../utils/sqlSimulation';
import { formatCurrency } from '../utils/analyticsUtils';
import clsx from 'clsx';

export default function SQLQueryViewer({ data }) {
  const categories = getAllQueryCategories();
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [selectedQuery, setSelectedQuery] = useState('monthlyRevenue');

  const queryInfo = useMemo(() => getQuerySQL(selectedQuery), [selectedQuery]);
  const queryResult = useMemo(() => executeSQLQuery(selectedQuery, data), [selectedQuery, data]);

  const queriesInCategory = useMemo(() => getQueriesByCategory(activeCategory), [activeCategory]);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Interactive SQL Query Viewer</h2>
          <p className="text-sm text-gray-500">Execute and analyze data warehouse queries</p>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => {
              setActiveCategory(cat);
              const queries = getQueriesByCategory(cat);
              if (queries.length > 0) setSelectedQuery(queries[0]);
            }}
            className={clsx(
              'px-4 py-2 rounded-xl text-xs font-medium transition-all',
              activeCategory === cat
                ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/25'
                : 'bg-gray-100 dark:bg-navy-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-navy-700'
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Query Selection */}
      <div className="flex flex-wrap gap-2">
        {queriesInCategory.map(q => {
          const info = getQuerySQL(q);
          return (
            <button
              key={q}
              onClick={() => setSelectedQuery(q)}
              className={clsx(
                'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                selectedQuery === q
                  ? 'bg-navy-700 text-cyan-400 border border-cyan-500/30'
                  : 'bg-white dark:bg-navy-800/50 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-navy-700 hover:border-cyan-500/50'
              )}
            >
              {info?.title || q}
            </button>
          );
        })}
      </div>

      {queryInfo && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* SQL Query Display */}
          <div className="bg-navy-900 dark:bg-navy-950 rounded-2xl border border-navy-700/50 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-navy-700/50 bg-navy-800/50">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <span className="text-xs text-gray-400 font-mono">{queryInfo.title}</span>
            </div>
            <pre className="p-4 text-xs font-mono text-gray-300 overflow-x-auto leading-relaxed max-h-[400px] overflow-y-auto">
              <code>{queryInfo.sql}</code>
            </pre>
          </div>

          {/* Query Info & Result */}
          <div className="space-y-4">
            {/* Explanation */}
            <div className="bg-white dark:bg-navy-800/50 rounded-2xl border border-gray-100 dark:border-navy-700/50 p-5">
              <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2 flex items-center gap-2">
                <svg className="w-4 h-4 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Query Explanation
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{queryInfo.description}</p>
            </div>

            {/* Result Preview */}
            <div className="bg-white dark:bg-navy-800/50 rounded-2xl border border-gray-100 dark:border-navy-700/50 p-5">
              <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-3 flex items-center gap-2">
                <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                Result Preview ({queryResult.length} rows)
              </h4>
              <div className="overflow-x-auto max-h-[250px] overflow-y-auto">
                {queryResult.length > 0 && (
                  <table className="w-full text-xs">
                    <thead className="sticky top-0 bg-gray-50 dark:bg-navy-900">
                      <tr>
                        {Object.keys(queryResult[0]).filter(k => k !== 'customers').map(key => (
                          <th key={key} className="text-left px-2 py-1.5 font-medium text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-navy-700">
                            {key}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {queryResult.slice(0, 10).map((row, i) => (
                        <tr key={i} className="border-b border-gray-100 dark:border-navy-700/50">
                          {Object.entries(row).filter(([k]) => k !== 'customers').map(([key, val], j) => (
                            <td key={j} className="px-2 py-1.5 text-gray-700 dark:text-gray-300">
                              {typeof val === 'number' ? val.toLocaleString('id-ID') : String(val)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
