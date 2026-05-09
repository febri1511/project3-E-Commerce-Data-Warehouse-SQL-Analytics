import { useMemo } from 'react';
import { generateInsights } from '../utils/insightGenerator';
import clsx from 'clsx';

const priorityColors = {
  high: 'border-l-emerald-500 bg-emerald-50 dark:bg-emerald-900/10',
  medium: 'border-l-blue-500 bg-blue-50 dark:bg-blue-900/10',
  low: 'border-l-gray-400 bg-gray-50 dark:bg-gray-900/10'
};

const typeIcons = {
  revenue: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
  regional: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z',
  profit: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1',
  customer: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857',
  product: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4',
  growth: 'M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z',
  operational: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z'
};

export default function InsightsPanel({ data }) {
  const insights = useMemo(() => generateInsights(data), [data]);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">AI-Powered Business Insights</h2>
          <p className="text-sm text-gray-500">Automatically generated insights from your data</p>
        </div>
      </div>

      {/* Insight Header Card */}
      <div className="bg-gradient-to-r from-navy-800 to-navy-900 dark:from-navy-950 dark:to-navy-900 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-lg bg-yellow-400/20 flex items-center justify-center">
            <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold">Insight Engine</h3>
        </div>
        <p className="text-sm text-gray-300 leading-relaxed">
          Our analytics engine has identified <span className="text-cyan-400 font-semibold">{insights.length} key insights</span> from 
          your data. These insights are automatically generated based on statistical analysis and pattern recognition across 
          revenue, customer behavior, product performance, and regional trends.
        </p>
      </div>

      {/* Insights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {insights.map((insight, index) => (
          <div
            key={index}
            className={clsx(
              'rounded-2xl border-l-4 p-5 transition-all hover:shadow-md',
              'bg-white dark:bg-navy-800/50 border border-gray-100 dark:border-navy-700/50',
              insight.priority === 'high' ? 'border-l-emerald-500' :
              insight.priority === 'medium' ? 'border-l-blue-500' : 'border-l-gray-400'
            )}
          >
            <div className="flex items-start gap-3">
              <div className={clsx(
                'w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0',
                insight.priority === 'high' ? 'bg-emerald-100 dark:bg-emerald-900/30' :
                insight.priority === 'medium' ? 'bg-blue-100 dark:bg-blue-900/30' : 'bg-gray-100 dark:bg-gray-900/30'
              )}>
                <svg className={clsx(
                  'w-4 h-4',
                  insight.priority === 'high' ? 'text-emerald-600 dark:text-emerald-400' :
                  insight.priority === 'medium' ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-gray-400'
                )} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={typeIcons[insight.type] || typeIcons.operational} />
                </svg>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200">{insight.title}</h4>
                  <span className={clsx(
                    'px-1.5 py-0.5 rounded text-xs font-medium',
                    insight.priority === 'high' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300' :
                    insight.priority === 'medium' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' :
                    'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                  )}>
                    {insight.priority}
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{insight.text}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
