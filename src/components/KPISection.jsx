import { formatCurrency, formatNumber, formatPercentage } from '../utils/analyticsUtils';
import clsx from 'clsx';

const kpiConfig = [
  { key: 'totalRevenue', label: 'Total Revenue', format: 'currency', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z', color: 'from-emerald-400 to-emerald-600' },
  { key: 'totalProfit', label: 'Total Profit', format: 'currency', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6', color: 'from-cyan-400 to-blue-500' },
  { key: 'totalOrders', label: 'Total Orders', format: 'number', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2', color: 'from-violet-400 to-purple-600' },
  { key: 'totalCustomers', label: 'Total Customers', format: 'number', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z', color: 'from-amber-400 to-orange-500' },
  { key: 'totalProducts', label: 'Total Products', format: 'number', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4', color: 'from-rose-400 to-pink-600' },
  { key: 'avgOrderValue', label: 'Avg Order Value', format: 'currency', icon: 'M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z', color: 'from-teal-400 to-teal-600' },
  { key: 'retentionRate', label: 'Retention Rate', format: 'percentage', icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15', color: 'from-indigo-400 to-indigo-600' },
  { key: 'profitMargin', label: 'Profit Margin', format: 'percentage', icon: 'M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z', color: 'from-sky-400 to-sky-600' },
  { key: 'monthlyGrowth', label: 'Monthly Growth', format: 'percentage', icon: 'M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z', color: 'from-lime-400 to-green-600' }
];

export default function KPISection({ kpis }) {
  const formatValue = (value, format) => {
    switch (format) {
      case 'currency': return formatCurrency(value);
      case 'number': return formatNumber(Math.round(value));
      case 'percentage': return formatPercentage(value);
      default: return value;
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4">
      {kpiConfig.map((kpi, index) => (
        <div
          key={kpi.key}
          className={clsx(
            'group relative overflow-hidden rounded-2xl p-5',
            'bg-white dark:bg-navy-800/50 border border-gray-100 dark:border-navy-700/50',
            'hover:shadow-lg hover:shadow-cyan-500/5 dark:hover:shadow-cyan-500/10',
            'transition-all duration-300 hover:-translate-y-0.5'
          )}
          style={{ animationDelay: `${index * 50}ms` }}
        >
          {/* Background gradient */}
          <div className={clsx(
            'absolute top-0 right-0 w-32 h-32 opacity-5 group-hover:opacity-10 transition-opacity',
            'bg-gradient-to-br rounded-full -translate-y-8 translate-x-8',
            kpi.color
          )} />
          
          <div className="relative flex items-start justify-between">
            <div className="flex-1">
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
                {kpi.label}
              </p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {formatValue(kpis[kpi.key] || 0, kpi.format)}
              </p>
              {kpi.key === 'monthlyGrowth' && (
                <div className={clsx(
                  'flex items-center gap-1 mt-1',
                  (kpis[kpi.key] || 0) >= 0 ? 'text-emerald-500' : 'text-red-500'
                )}>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={(kpis[kpi.key] || 0) >= 0 ? 'M5 10l7-7m0 0l7 7m-7-7v18' : 'M19 14l-7 7m0 0l-7-7m7 7V3'} />
                  </svg>
                  <span className="text-xs font-medium">vs last month</span>
                </div>
              )}
            </div>
            <div className={clsx(
              'w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br',
              kpi.color
            )}>
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={kpi.icon} />
              </svg>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
