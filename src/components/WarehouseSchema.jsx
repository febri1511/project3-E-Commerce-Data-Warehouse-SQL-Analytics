import clsx from 'clsx';

const factTable = {
  name: 'fact_sales',
  type: 'FACT',
  columns: ['order_id (PK)', 'customer_id (FK)', 'product_id (FK)', 'date_key (FK)', 'region_id (FK)', 'payment_id (FK)', 'quantity', 'sales', 'profit', 'discount', 'shipping_cost']
};

const dimTables = [
  { name: 'dim_customer', type: 'DIMENSION', columns: ['customer_id (PK)', 'customer_name', 'segment', 'gender', 'age', 'region', 'city'] },
  { name: 'dim_product', type: 'DIMENSION', columns: ['product_id (PK)', 'product_name', 'category_id (FK)', 'sub_category', 'base_price'] },
  { name: 'dim_category', type: 'DIMENSION', columns: ['category_id (PK)', 'category_name', 'sub_categories'] },
  { name: 'dim_region', type: 'DIMENSION', columns: ['region_id (PK)', 'region_name', 'country'] },
  { name: 'dim_date', type: 'DIMENSION', columns: ['date_key (PK)', 'year', 'quarter', 'month', 'month_name', 'day', 'day_of_week'] },
  { name: 'dim_payment', type: 'DIMENSION', columns: ['payment_id (PK)', 'payment_method'] }
];

export default function WarehouseSchema() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-400 to-indigo-600 flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Data Warehouse Model</h2>
          <p className="text-sm text-gray-500">Star Schema Architecture</p>
        </div>
      </div>

      {/* Schema Explanation */}
      <div className="bg-gradient-to-r from-navy-800 to-navy-900 dark:from-navy-950 dark:to-navy-900 rounded-2xl p-6 text-white">
        <h3 className="text-lg font-bold mb-3">Star Schema Design</h3>
        <p className="text-sm text-gray-300 leading-relaxed mb-4">
          This data warehouse implements a <span className="text-cyan-400 font-semibold">Star Schema</span> design pattern, 
          which is the most common modeling approach for data warehouses. The central fact table (fact_sales) 
          connects to multiple dimension tables, creating a star-like structure optimized for analytical queries.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="bg-white/5 rounded-xl p-3 border border-white/10">
            <p className="text-cyan-400 font-semibold mb-1">Fact Table</p>
            <p className="text-gray-400 text-xs">Contains measurable, quantitative data (sales, profit, quantity)</p>
          </div>
          <div className="bg-white/5 rounded-xl p-3 border border-white/10">
            <p className="text-cyan-400 font-semibold mb-1">Dimension Tables</p>
            <p className="text-gray-400 text-xs">Descriptive attributes for filtering and grouping (who, what, where, when)</p>
          </div>
          <div className="bg-white/5 rounded-xl p-3 border border-white/10">
            <p className="text-cyan-400 font-semibold mb-1">Benefits</p>
            <p className="text-gray-400 text-xs">Simplified queries, fast aggregations, intuitive for business users</p>
          </div>
        </div>
      </div>

      {/* ERD Visualization */}
      <div className="bg-white dark:bg-navy-800/50 rounded-2xl border border-gray-100 dark:border-navy-700/50 p-6">
        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-6">Entity Relationship Diagram (ERD)</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Left dimensions */}
          <div className="space-y-4">
            {dimTables.slice(0, 3).map(table => (
              <TableCard key={table.name} table={table} />
            ))}
          </div>

          {/* Center - Fact Table */}
          <div className="flex flex-col items-center justify-center">
            <div className="w-full bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 border-2 border-cyan-500 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded bg-cyan-500 flex items-center justify-center">
                  <span className="text-xs font-bold text-white">F</span>
                </div>
                <h4 className="text-sm font-bold text-cyan-700 dark:text-cyan-400">{factTable.name}</h4>
              </div>
              <ul className="space-y-1">
                {factTable.columns.map((col, i) => (
                  <li key={i} className={clsx(
                    'text-xs px-2 py-1 rounded',
                    col.includes('PK') ? 'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 font-semibold' :
                    col.includes('FK') ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-300' :
                    'text-gray-600 dark:text-gray-400'
                  )}>
                    {col}
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Connection lines visual */}
            <div className="my-4 text-center">
              <p className="text-xs text-gray-400 dark:text-gray-500">Connected via Foreign Keys</p>
              <div className="flex justify-center gap-1 mt-2">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="w-1 h-1 rounded-full bg-cyan-400" />
                ))}
              </div>
            </div>
          </div>

          {/* Right dimensions */}
          <div className="space-y-4">
            {dimTables.slice(3).map(table => (
              <TableCard key={table.name} table={table} />
            ))}
          </div>
        </div>
      </div>

      {/* Relationships */}
      <div className="bg-white dark:bg-navy-800/50 rounded-2xl border border-gray-100 dark:border-navy-700/50 p-6">
        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-4">Table Relationships</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            { from: 'fact_sales', to: 'dim_customer', key: 'customer_id', type: 'Many-to-One' },
            { from: 'fact_sales', to: 'dim_product', key: 'product_id', type: 'Many-to-One' },
            { from: 'fact_sales', to: 'dim_date', key: 'date_key', type: 'Many-to-One' },
            { from: 'fact_sales', to: 'dim_region', key: 'region_id', type: 'Many-to-One' },
            { from: 'fact_sales', to: 'dim_payment', key: 'payment_id', type: 'Many-to-One' },
            { from: 'dim_product', to: 'dim_category', key: 'category_id', type: 'Many-to-One' }
          ].map((rel, i) => (
            <div key={i} className="flex items-center gap-2 p-3 rounded-xl bg-gray-50 dark:bg-navy-900/50 border border-gray-100 dark:border-navy-700/50">
              <span className="text-xs font-mono text-cyan-600 dark:text-cyan-400">{rel.from}</span>
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
              <span className="text-xs font-mono text-purple-600 dark:text-purple-400">{rel.to}</span>
              <span className="text-xs text-gray-400 ml-auto">{rel.type}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TableCard({ table }) {
  return (
    <div className="bg-gray-50 dark:bg-navy-900/50 border border-gray-200 dark:border-navy-700/50 rounded-xl p-3">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-5 h-5 rounded bg-purple-500 flex items-center justify-center">
          <span className="text-xs font-bold text-white">D</span>
        </div>
        <h4 className="text-xs font-bold text-purple-700 dark:text-purple-400">{table.name}</h4>
      </div>
      <ul className="space-y-0.5">
        {table.columns.map((col, i) => (
          <li key={i} className={clsx(
            'text-xs px-1.5 py-0.5 rounded',
            col.includes('PK') ? 'text-purple-600 dark:text-purple-300 font-semibold' :
            col.includes('FK') ? 'text-blue-500 dark:text-blue-400' :
            'text-gray-500 dark:text-gray-400'
          )}>
            {col}
          </li>
        ))}
      </ul>
    </div>
  );
}
