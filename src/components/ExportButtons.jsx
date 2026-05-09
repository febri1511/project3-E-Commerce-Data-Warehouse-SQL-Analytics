import { exportToCSV, exportToJSON, exportToExcel, generateAnalyticsSummary } from '../utils/exportUtils';
import clsx from 'clsx';

export default function ExportButtons({ data, kpis }) {
  const handleExport = (format) => {
    const exportData = data.slice(0, 1000).map(t => ({
      order_id: t.order_id,
      customer: t.customer_name,
      product: t.product_name,
      category: t.category,
      region: t.region,
      sales: t.sales,
      profit: t.profit,
      date: t.order_date,
      payment: t.payment_method
    }));

    switch (format) {
      case 'csv': exportToCSV(exportData, 'ecommerce_transactions'); break;
      case 'json': exportToJSON(exportData, 'ecommerce_transactions'); break;
      case 'excel': exportToExcel(exportData, 'ecommerce_transactions'); break;
      case 'summary': generateAnalyticsSummary(kpis); break;
    }
  };

  const buttons = [
    { format: 'csv', label: 'Export CSV', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z', color: 'from-emerald-400 to-emerald-600' },
    { format: 'excel', label: 'Export Excel', icon: 'M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4', color: 'from-blue-400 to-blue-600' },
    { format: 'json', label: 'Export JSON', icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4', color: 'from-purple-400 to-purple-600' },
    { format: 'summary', label: 'Analytics Summary', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', color: 'from-amber-400 to-orange-500' }
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {buttons.map(btn => (
        <button
          key={btn.format}
          onClick={() => handleExport(btn.format)}
          className={clsx(
            'flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium text-white transition-all',
            'hover:shadow-lg hover:-translate-y-0.5',
            `bg-gradient-to-r ${btn.color}`
          )}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={btn.icon} />
          </svg>
          {btn.label}
        </button>
      ))}
    </div>
  );
}
