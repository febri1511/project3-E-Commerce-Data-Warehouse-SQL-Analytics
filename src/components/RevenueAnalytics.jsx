import { useMemo } from 'react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { getMonthlyRevenue, getMonthlyProfit, getRevenueByCategory, getRevenueByRegion, formatCurrency } from '../utils/analyticsUtils';

const COLORS = ['#06b6d4', '#4c6ef5', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6'];

export default function RevenueAnalytics({ data }) {
  const monthlyRevenue = useMemo(() => {
    const raw = getMonthlyRevenue(data);
    return Object.entries(raw).sort((a, b) => a[0].localeCompare(b[0])).map(([month, revenue]) => ({
      month: month.substring(2),
      revenue: Math.round(revenue / 1000000)
    }));
  }, [data]);

  const monthlyProfit = useMemo(() => {
    const raw = getMonthlyProfit(data);
    return Object.entries(raw).sort((a, b) => a[0].localeCompare(b[0])).map(([month, profit]) => ({
      month: month.substring(2),
      profit: Math.round(profit / 1000000)
    }));
  }, [data]);

  const categoryRevenue = useMemo(() => getRevenueByCategory(data), [data]);
  const regionRevenue = useMemo(() => getRevenueByRegion(data), [data]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-navy-800 p-3 rounded-xl shadow-lg border border-gray-100 dark:border-navy-700">
          <p className="text-xs text-gray-500 mb-1">{label}</p>
          {payload.map((entry, i) => (
            <p key={i} className="text-sm font-semibold" style={{ color: entry.color }}>
              {entry.name}: {entry.value}M IDR
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Revenue Analytics</h2>
          <p className="text-sm text-gray-500">Comprehensive revenue analysis and trends</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <div className="bg-white dark:bg-navy-800/50 rounded-2xl border border-gray-100 dark:border-navy-700/50 p-5">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-4">Monthly Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={monthlyRevenue}>
              <defs>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.3} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" stroke="#06b6d4" strokeWidth={2} fill="url(#revenueGradient)" name="Revenue" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Profit Trend */}
        <div className="bg-white dark:bg-navy-800/50 rounded-2xl border border-gray-100 dark:border-navy-700/50 p-5">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-4">Monthly Profit Trend</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={monthlyProfit}>
              <defs>
                <linearGradient id="profitGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.3} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={2} fill="url(#profitGradient)" name="Profit" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue by Category */}
        <div className="bg-white dark:bg-navy-800/50 rounded-2xl border border-gray-100 dark:border-navy-700/50 p-5">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-4">Revenue by Category</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={categoryRevenue}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {categoryRevenue.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue by Region */}
        <div className="bg-white dark:bg-navy-800/50 rounded-2xl border border-gray-100 dark:border-navy-700/50 p-5">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-4">Revenue by Region</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={regionRevenue} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.3} />
              <XAxis type="number" tick={{ fontSize: 11 }} stroke="#9ca3af" tickFormatter={(v) => `${(v/1000000).toFixed(0)}M`} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} stroke="#9ca3af" width={80} />
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Bar dataKey="value" fill="#4c6ef5" radius={[0, 4, 4, 0]} name="Revenue" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
