import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ComposedChart, Line } from 'recharts';
import { getTopProducts, getWorstProducts, getRevenueByCategory, formatCurrency } from '../utils/analyticsUtils';

export default function ProductAnalytics({ data }) {
  const topProducts = useMemo(() => getTopProducts(data, 10).map(p => ({
    ...p,
    revenue: Math.round(p.revenue / 1000000),
    profit: Math.round(p.profit / 1000000)
  })), [data]);

  const worstProducts = useMemo(() => getWorstProducts(data, 10).map(p => ({
    ...p,
    revenue: Math.round(p.revenue / 1000000),
    profit: Math.round(p.profit / 1000000)
  })), [data]);

  const categoryPerformance = useMemo(() => {
    const cats = {};
    data.forEach(t => {
      if (!cats[t.category]) cats[t.category] = { name: t.category, revenue: 0, profit: 0, orders: 0 };
      cats[t.category].revenue += t.sales;
      cats[t.category].profit += t.profit;
      cats[t.category].orders += 1;
    });
    return Object.values(cats).map(c => ({
      ...c,
      revenue: Math.round(c.revenue / 1000000),
      profit: Math.round(c.profit / 1000000),
      margin: ((c.profit / c.revenue) * 100).toFixed(1)
    }));
  }, [data]);

  const profitableProducts = useMemo(() => {
    const prods = {};
    data.forEach(t => {
      if (!prods[t.product_id]) prods[t.product_id] = { name: t.product_name, revenue: 0, profit: 0 };
      prods[t.product_id].revenue += t.sales;
      prods[t.product_id].profit += t.profit;
    });
    return Object.values(prods)
      .filter(p => p.revenue > 0)
      .map(p => ({ ...p, margin: ((p.profit / p.revenue) * 100).toFixed(1), profit: Math.round(p.profit / 1000000) }))
      .sort((a, b) => b.profit - a.profit)
      .slice(0, 10);
  }, [data]);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-400 to-purple-600 flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Product Analytics</h2>
          <p className="text-sm text-gray-500">Product performance and profitability analysis</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <div className="bg-white dark:bg-navy-800/50 rounded-2xl border border-gray-100 dark:border-navy-700/50 p-5">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-4">Top 10 Products by Revenue</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topProducts} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.3} />
              <XAxis type="number" tick={{ fontSize: 10 }} stroke="#9ca3af" />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 9 }} stroke="#9ca3af" width={100} />
              <Tooltip formatter={(v) => `${v}M IDR`} />
              <Bar dataKey="revenue" fill="#06b6d4" radius={[0, 4, 4, 0]} name="Revenue (M)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category Performance */}
        <div className="bg-white dark:bg-navy-800/50 rounded-2xl border border-gray-100 dark:border-navy-700/50 p-5">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-4">Category Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={categoryPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.3} />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <YAxis yAxisId="left" tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="revenue" fill="#4c6ef5" radius={[4, 4, 0, 0]} name="Revenue (M)" />
              <Bar yAxisId="left" dataKey="profit" fill="#10b981" radius={[4, 4, 0, 0]} name="Profit (M)" />
              <Line yAxisId="right" type="monotone" dataKey="margin" stroke="#f59e0b" strokeWidth={2} name="Margin %" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Most Profitable */}
        <div className="bg-white dark:bg-navy-800/50 rounded-2xl border border-gray-100 dark:border-navy-700/50 p-5">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-4">Most Profitable Products</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={profitableProducts} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.3} />
              <XAxis type="number" tick={{ fontSize: 10 }} stroke="#9ca3af" />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 9 }} stroke="#9ca3af" width={100} />
              <Tooltip formatter={(v) => `${v}M IDR`} />
              <Bar dataKey="profit" fill="#10b981" radius={[0, 4, 4, 0]} name="Profit (M)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Worst Products */}
        <div className="bg-white dark:bg-navy-800/50 rounded-2xl border border-gray-100 dark:border-navy-700/50 p-5">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-4">Bottom 10 Products (Needs Review)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={worstProducts} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.3} />
              <XAxis type="number" tick={{ fontSize: 10 }} stroke="#9ca3af" />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 9 }} stroke="#9ca3af" width={100} />
              <Tooltip formatter={(v) => `${v}M IDR`} />
              <Bar dataKey="revenue" fill="#ef4444" radius={[0, 4, 4, 0]} name="Revenue (M)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
