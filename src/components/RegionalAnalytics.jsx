import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { getRevenueByRegion, getProfitByRegion, formatCurrency } from '../utils/analyticsUtils';

const COLORS = ['#06b6d4', '#4c6ef5', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6'];

export default function RegionalAnalytics({ data }) {
  const regionRevenue = useMemo(() => getRevenueByRegion(data).map(r => ({
    ...r,
    value: Math.round(r.value / 1000000)
  })), [data]);

  const regionProfit = useMemo(() => getProfitByRegion(data).map(r => ({
    ...r,
    value: Math.round(r.value / 1000000)
  })), [data]);

  const regionalComparison = useMemo(() => {
    const regions = {};
    data.forEach(t => {
      if (!regions[t.region]) regions[t.region] = { name: t.region, revenue: 0, profit: 0, orders: 0, customers: new Set() };
      regions[t.region].revenue += t.sales;
      regions[t.region].profit += t.profit;
      regions[t.region].orders += 1;
      regions[t.region].customers.add(t.customer_id);
    });
    return Object.values(regions).map(r => ({
      name: r.name,
      revenue: Math.round(r.revenue / 1000000),
      profit: Math.round(r.profit / 1000000),
      orders: r.orders,
      customers: r.customers.size
    }));
  }, [data]);

  const radarData = useMemo(() => {
    const maxRevenue = Math.max(...regionalComparison.map(r => r.revenue));
    const maxProfit = Math.max(...regionalComparison.map(r => r.profit));
    const maxOrders = Math.max(...regionalComparison.map(r => r.orders));
    return regionalComparison.map(r => ({
      name: r.name,
      revenue: Math.round((r.revenue / maxRevenue) * 100),
      profit: Math.round((r.profit / maxProfit) * 100),
      orders: Math.round((r.orders / maxOrders) * 100)
    }));
  }, [regionalComparison]);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-400 to-pink-600 flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Regional Analytics</h2>
          <p className="text-sm text-gray-500">Geographic performance analysis</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Regional Revenue */}
        <div className="bg-white dark:bg-navy-800/50 rounded-2xl border border-gray-100 dark:border-navy-700/50 p-5">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-4">Revenue by Region</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={regionRevenue}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.3} />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <Tooltip formatter={(v) => `${v}M IDR`} />
              <Bar dataKey="value" fill="#4c6ef5" radius={[4, 4, 0, 0]} name="Revenue (M)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Regional Profit */}
        <div className="bg-white dark:bg-navy-800/50 rounded-2xl border border-gray-100 dark:border-navy-700/50 p-5">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-4">Profit by Region</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={regionProfit}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.3} />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <Tooltip formatter={(v) => `${v}M IDR`} />
              <Bar dataKey="value" fill="#10b981" radius={[4, 4, 0, 0]} name="Profit (M)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Regional Comparison */}
        <div className="bg-white dark:bg-navy-800/50 rounded-2xl border border-gray-100 dark:border-navy-700/50 p-5">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-4">Regional Comparison</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={regionalComparison}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.3} />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <Tooltip />
              <Legend />
              <Bar dataKey="revenue" fill="#06b6d4" radius={[4, 4, 0, 0]} name="Revenue (M)" />
              <Bar dataKey="profit" fill="#10b981" radius={[4, 4, 0, 0]} name="Profit (M)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Radar Chart */}
        <div className="bg-white dark:bg-navy-800/50 rounded-2xl border border-gray-100 dark:border-navy-700/50 p-5">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-4">Regional Performance Index</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="name" tick={{ fontSize: 11 }} />
              <PolarRadiusAxis tick={{ fontSize: 9 }} />
              <Radar name="Revenue" dataKey="revenue" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.3} />
              <Radar name="Profit" dataKey="profit" stroke="#10b981" fill="#10b981" fillOpacity={0.2} />
              <Legend />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
