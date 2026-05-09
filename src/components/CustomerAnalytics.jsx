import { useMemo } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { getTopCustomers, getCustomerSegmentation, getCustomerLifetimeValue, formatCurrency } from '../utils/analyticsUtils';

const COLORS = ['#06b6d4', '#4c6ef5', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6'];

export default function CustomerAnalytics({ data }) {
  const topCustomers = useMemo(() => getTopCustomers(data, 10).map(c => ({
    ...c,
    revenue: Math.round(c.revenue / 1000000)
  })), [data]);

  const segmentation = useMemo(() => getCustomerSegmentation(data), [data]);

  const clvData = useMemo(() => {
    const clv = getCustomerLifetimeValue(data);
    const segments = { 'Low (<5M)': 0, 'Medium (5-15M)': 0, 'High (15-30M)': 0, 'VIP (>30M)': 0 };
    clv.forEach(c => {
      if (c.totalSpent < 5000000) segments['Low (<5M)']++;
      else if (c.totalSpent < 15000000) segments['Medium (5-15M)']++;
      else if (c.totalSpent < 30000000) segments['High (15-30M)']++;
      else segments['VIP (>30M)']++;
    });
    return Object.entries(segments).map(([name, value]) => ({ name, value }));
  }, [data]);

  const repeatData = useMemo(() => {
    const customerOrders = {};
    data.forEach(t => {
      customerOrders[t.customer_id] = (customerOrders[t.customer_id] || 0) + 1;
    });
    const segments = { 'One-time': 0, 'Occasional (2-3)': 0, 'Regular (4-6)': 0, 'Loyal (7+)': 0 };
    Object.values(customerOrders).forEach(count => {
      if (count === 1) segments['One-time']++;
      else if (count <= 3) segments['Occasional (2-3)']++;
      else if (count <= 6) segments['Regular (4-6)']++;
      else segments['Loyal (7+)']++;
    });
    return Object.entries(segments).map(([name, value]) => ({ name, value }));
  }, [data]);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Customer Analytics</h2>
          <p className="text-sm text-gray-500">Customer behavior and segmentation analysis</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Customers */}
        <div className="bg-white dark:bg-navy-800/50 rounded-2xl border border-gray-100 dark:border-navy-700/50 p-5">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-4">Top 10 Customers</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topCustomers} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.3} />
              <XAxis type="number" tick={{ fontSize: 10 }} stroke="#9ca3af" />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 10 }} stroke="#9ca3af" width={100} />
              <Tooltip formatter={(v) => `${v}M IDR`} />
              <Bar dataKey="revenue" fill="#06b6d4" radius={[0, 4, 4, 0]} name="Revenue (M)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Segment Distribution */}
        <div className="bg-white dark:bg-navy-800/50 rounded-2xl border border-gray-100 dark:border-navy-700/50 p-5">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-4">Customer Segment Revenue</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={segmentation}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {segmentation.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* CLV Distribution */}
        <div className="bg-white dark:bg-navy-800/50 rounded-2xl border border-gray-100 dark:border-navy-700/50 p-5">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-4">Customer Lifetime Value Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={clvData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.3} />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <Tooltip />
              <Bar dataKey="value" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Customers" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Repeat Customers */}
        <div className="bg-white dark:bg-navy-800/50 rounded-2xl border border-gray-100 dark:border-navy-700/50 p-5">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-4">Customer Loyalty Segments</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={repeatData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {repeatData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
