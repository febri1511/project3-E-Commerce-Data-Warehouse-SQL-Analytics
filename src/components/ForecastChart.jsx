import { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ReferenceLine } from 'recharts';
import { getMonthlyRevenue, getMonthlyProfit } from '../utils/analyticsUtils';
import { getRevenueForecast, getProfitForecast } from '../utils/forecastUtils';

export default function ForecastChart({ data }) {
  const revenueForecast = useMemo(() => {
    const monthly = getMonthlyRevenue(data);
    const forecast = getRevenueForecast(monthly);
    const combined = [
      ...forecast.historical.map(d => ({ month: d.month.substring(2), actual: Math.round(d.revenue / 1000000), forecast: null })),
      ...forecast.forecast.map(d => ({ month: d.month.substring(2), actual: null, forecast: Math.round(d.revenue / 1000000) }))
    ];
    // Connect the line
    if (combined.length > 0 && forecast.historical.length > 0) {
      const lastActualIdx = forecast.historical.length - 1;
      combined[lastActualIdx].forecast = combined[lastActualIdx].actual;
    }
    return combined;
  }, [data]);

  const profitForecast = useMemo(() => {
    const monthly = getMonthlyProfit(data);
    const forecast = getProfitForecast(monthly);
    const combined = [
      ...forecast.historical.map(d => ({ month: d.month.substring(2), actual: Math.round(d.profit / 1000000), forecast: null })),
      ...forecast.forecast.map(d => ({ month: d.month.substring(2), actual: null, forecast: Math.round(d.profit / 1000000) }))
    ];
    if (combined.length > 0 && forecast.historical.length > 0) {
      const lastActualIdx = forecast.historical.length - 1;
      combined[lastActualIdx].forecast = combined[lastActualIdx].actual;
    }
    return combined;
  }, [data]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-navy-800 p-3 rounded-xl shadow-lg border border-gray-100 dark:border-navy-700">
          <p className="text-xs text-gray-500 mb-1">{label}</p>
          {payload.map((entry, i) => (
            entry.value !== null && (
              <p key={i} className="text-sm font-semibold" style={{ color: entry.color }}>
                {entry.name}: {entry.value}M IDR
              </p>
            )
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Revenue & Profit Forecasting</h2>
          <p className="text-sm text-gray-500">3-month forecast using Moving Average method</p>
        </div>
      </div>

      {/* Method explanation */}
      <div className="bg-gradient-to-r from-sky-50 to-cyan-50 dark:from-sky-900/20 dark:to-cyan-900/20 rounded-2xl p-4 border border-sky-100 dark:border-sky-800/30">
        <div className="flex items-start gap-3">
          <svg className="w-5 h-5 text-sky-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <p className="text-sm font-semibold text-sky-700 dark:text-sky-300">Forecasting Method: Simple Moving Average (SMA)</p>
            <p className="text-xs text-sky-600 dark:text-sky-400 mt-1">
              Uses a 3-period moving average to predict future values. The forecast is based on the average of the last 3 months, 
              with a slight upward trend adjustment of 2% to account for natural business growth.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Forecast */}
        <div className="bg-white dark:bg-navy-800/50 rounded-2xl border border-gray-100 dark:border-navy-700/50 p-5">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-4">Revenue Forecast</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={revenueForecast}>
              <defs>
                <linearGradient id="actualGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="forecastGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.3} />
              <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Area type="monotone" dataKey="actual" stroke="#06b6d4" strokeWidth={2} fill="url(#actualGradient)" name="Actual" connectNulls={false} />
              <Area type="monotone" dataKey="forecast" stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 5" fill="url(#forecastGradient)" name="Forecast" connectNulls={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Profit Forecast */}
        <div className="bg-white dark:bg-navy-800/50 rounded-2xl border border-gray-100 dark:border-navy-700/50 p-5">
          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-4">Profit Forecast</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={profitForecast}>
              <defs>
                <linearGradient id="profitActualGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="profitForecastGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" opacity={0.3} />
              <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Area type="monotone" dataKey="actual" stroke="#10b981" strokeWidth={2} fill="url(#profitActualGrad)" name="Actual" connectNulls={false} />
              <Area type="monotone" dataKey="forecast" stroke="#8b5cf6" strokeWidth={2} strokeDasharray="5 5" fill="url(#profitForecastGrad)" name="Forecast" connectNulls={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
