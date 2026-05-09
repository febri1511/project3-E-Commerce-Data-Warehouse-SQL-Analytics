export default function Footer() {
  return (
    <footer className="mt-8 py-6 px-6 border-t border-gray-200 dark:border-navy-700/50 bg-white/50 dark:bg-navy-900/50">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">E-Commerce Data Warehouse & SQL Analytics</p>
            <p className="text-xs text-gray-500">Enterprise BI Dashboard | Portfolio Project</p>
          </div>
        </div>
        <div className="flex items-center gap-6 text-xs text-gray-500">
          <span>Star Schema Model</span>
          <span>|</span>
          <span>10,000+ Transactions</span>
          <span>|</span>
          <span>Real-time Analytics</span>
        </div>
        <p className="text-xs text-gray-400">
          Built with React, Recharts & Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
