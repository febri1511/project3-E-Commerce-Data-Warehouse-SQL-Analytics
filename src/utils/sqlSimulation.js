// SQL Simulation Engine
// Simulates SQL-like queries on the e-commerce dataset

import { transactions } from '../data/ecommerceData';

export function executeSQLQuery(queryType, data = transactions) {
  const queries = {
    monthlyRevenue: () => {
      const result = {};
      data.forEach(t => {
        const month = t.order_date.substring(0, 7);
        if (!result[month]) result[month] = { month, revenue: 0, orders: 0 };
        result[month].revenue += t.sales;
        result[month].orders += 1;
      });
      return Object.values(result).sort((a, b) => a.month.localeCompare(b.month));
    },

    yearlyGrowth: () => {
      const years = {};
      data.forEach(t => {
        const year = t.order_date.substring(0, 4);
        if (!years[year]) years[year] = { year, revenue: 0, profit: 0, orders: 0 };
        years[year].revenue += t.sales;
        years[year].profit += t.profit;
        years[year].orders += 1;
      });
      const sorted = Object.values(years).sort((a, b) => a.year.localeCompare(b.year));
      return sorted.map((y, i) => ({
        ...y,
        growth: i > 0 ? ((y.revenue - sorted[i-1].revenue) / sorted[i-1].revenue * 100).toFixed(1) + '%' : 'N/A'
      }));
    },

    revenueByCategory: () => {
      const cats = {};
      data.forEach(t => {
        if (!cats[t.category]) cats[t.category] = { category: t.category, revenue: 0, profit: 0, orders: 0, avg_order: 0 };
        cats[t.category].revenue += t.sales;
        cats[t.category].profit += t.profit;
        cats[t.category].orders += 1;
      });
      return Object.values(cats)
        .map(c => ({ ...c, avg_order: Math.round(c.revenue / c.orders) }))
        .sort((a, b) => b.revenue - a.revenue);
    },

    revenueByRegion: () => {
      const regions = {};
      data.forEach(t => {
        if (!regions[t.region]) regions[t.region] = { region: t.region, revenue: 0, profit: 0, orders: 0, customers: new Set() };
        regions[t.region].revenue += t.sales;
        regions[t.region].profit += t.profit;
        regions[t.region].orders += 1;
        regions[t.region].customers.add(t.customer_id);
      });
      return Object.values(regions)
        .map(r => ({ ...r, customers: r.customers.size }))
        .sort((a, b) => b.revenue - a.revenue);
    },

    topCustomers: () => {
      const custs = {};
      data.forEach(t => {
        if (!custs[t.customer_id]) custs[t.customer_id] = { customer_id: t.customer_id, customer_name: t.customer_name, segment: t.customer_segment, total_revenue: 0, total_orders: 0 };
        custs[t.customer_id].total_revenue += t.sales;
        custs[t.customer_id].total_orders += 1;
      });
      return Object.values(custs)
        .sort((a, b) => b.total_revenue - a.total_revenue)
        .slice(0, 15)
        .map(c => ({ ...c, avg_order_value: Math.round(c.total_revenue / c.total_orders) }));
    },

    customerLifetimeValue: () => {
      const clv = {};
      data.forEach(t => {
        if (!clv[t.customer_id]) clv[t.customer_id] = { customer_id: t.customer_id, customer_name: t.customer_name, segment: t.customer_segment, lifetime_value: 0, order_count: 0, first_purchase: t.order_date, last_purchase: t.order_date };
        clv[t.customer_id].lifetime_value += t.sales;
        clv[t.customer_id].order_count += 1;
        if (t.order_date < clv[t.customer_id].first_purchase) clv[t.customer_id].first_purchase = t.order_date;
        if (t.order_date > clv[t.customer_id].last_purchase) clv[t.customer_id].last_purchase = t.order_date;
      });
      return Object.values(clv)
        .sort((a, b) => b.lifetime_value - a.lifetime_value)
        .slice(0, 20);
    },

    repeatCustomers: () => {
      const custs = {};
      data.forEach(t => {
        custs[t.customer_id] = (custs[t.customer_id] || 0) + 1;
      });
      const segments = { 'One-time (1 order)': 0, 'Occasional (2-3)': 0, 'Regular (4-6)': 0, 'Loyal (7+)': 0 };
      Object.values(custs).forEach(count => {
        if (count === 1) segments['One-time (1 order)']++;
        else if (count <= 3) segments['Occasional (2-3)']++;
        else if (count <= 6) segments['Regular (4-6)']++;
        else segments['Loyal (7+)']++;
      });
      return Object.entries(segments).map(([segment, count]) => ({ segment, customer_count: count, percentage: ((count / Object.keys(custs).length) * 100).toFixed(1) + '%' }));
    },

    topProducts: () => {
      const prods = {};
      data.forEach(t => {
        if (!prods[t.product_id]) prods[t.product_id] = { product_id: t.product_id, product_name: t.product_name, category: t.category, revenue: 0, profit: 0, units_sold: 0 };
        prods[t.product_id].revenue += t.sales;
        prods[t.product_id].profit += t.profit;
        prods[t.product_id].units_sold += t.quantity;
      });
      return Object.values(prods).sort((a, b) => b.revenue - a.revenue).slice(0, 15);
    },

    worstProducts: () => {
      const prods = {};
      data.forEach(t => {
        if (!prods[t.product_id]) prods[t.product_id] = { product_id: t.product_id, product_name: t.product_name, category: t.category, revenue: 0, profit: 0, units_sold: 0 };
        prods[t.product_id].revenue += t.sales;
        prods[t.product_id].profit += t.profit;
        prods[t.product_id].units_sold += t.quantity;
      });
      return Object.values(prods).sort((a, b) => a.revenue - b.revenue).slice(0, 15);
    },

    mostProfitableProducts: () => {
      const prods = {};
      data.forEach(t => {
        if (!prods[t.product_id]) prods[t.product_id] = { product_id: t.product_id, product_name: t.product_name, category: t.category, revenue: 0, profit: 0, margin: 0 };
        prods[t.product_id].revenue += t.sales;
        prods[t.product_id].profit += t.profit;
      });
      return Object.values(prods)
        .map(p => ({ ...p, margin: ((p.profit / p.revenue) * 100).toFixed(1) + '%' }))
        .sort((a, b) => b.profit - a.profit)
        .slice(0, 15);
    },

    regionalPerformance: () => {
      const regions = {};
      data.forEach(t => {
        if (!regions[t.region]) regions[t.region] = { region: t.region, revenue: 0, profit: 0, orders: 0, avg_shipping: 0, total_shipping: 0 };
        regions[t.region].revenue += t.sales;
        regions[t.region].profit += t.profit;
        regions[t.region].orders += 1;
        regions[t.region].total_shipping += t.shipping_cost;
      });
      return Object.values(regions)
        .map(r => ({ ...r, avg_shipping: Math.round(r.total_shipping / r.orders), profit_margin: ((r.profit / r.revenue) * 100).toFixed(1) + '%' }))
        .sort((a, b) => b.revenue - a.revenue);
    },

    discountAnalysis: () => {
      const discounts = {};
      data.forEach(t => {
        const d = Math.round(t.discount * 100) + '%';
        if (!discounts[d]) discounts[d] = { discount_rate: d, orders: 0, revenue: 0, profit: 0, avg_profit_per_order: 0 };
        discounts[d].orders += 1;
        discounts[d].revenue += t.sales;
        discounts[d].profit += t.profit;
      });
      return Object.values(discounts).map(d => ({
        ...d,
        avg_profit_per_order: Math.round(d.profit / d.orders)
      }));
    },

    profitMarginAnalysis: () => {
      const categories = {};
      data.forEach(t => {
        if (!categories[t.category]) categories[t.category] = { category: t.category, revenue: 0, profit: 0, cost: 0 };
        categories[t.category].revenue += t.sales;
        categories[t.category].profit += t.profit;
      });
      return Object.values(categories).map(c => ({
        ...c,
        profit_margin: ((c.profit / c.revenue) * 100).toFixed(2) + '%',
        cost: c.revenue - c.profit
      }));
    }
  };

  if (queries[queryType]) {
    return queries[queryType]();
  }
  return [];
}

export function getQuerySQL(queryType) {
  const sqlQueries = {
    monthlyRevenue: {
      sql: `SELECT 
  DATE_FORMAT(order_date, '%Y-%m') AS month,
  SUM(sales) AS revenue,
  COUNT(DISTINCT order_id) AS orders
FROM fact_sales fs
JOIN dim_date dd ON fs.date_key = dd.date_key
GROUP BY DATE_FORMAT(order_date, '%Y-%m')
ORDER BY month ASC;`,
      title: 'Monthly Revenue Trend',
      description: 'Aggregates total revenue and order count by month to identify seasonal patterns and growth trends.',
      category: 'Revenue Analysis'
    },
    yearlyGrowth: {
      sql: `SELECT 
  YEAR(order_date) AS year,
  SUM(sales) AS revenue,
  SUM(profit) AS profit,
  COUNT(*) AS orders,
  ROUND(
    (SUM(sales) - LAG(SUM(sales)) OVER (ORDER BY YEAR(order_date))) 
    / LAG(SUM(sales)) OVER (ORDER BY YEAR(order_date)) * 100, 1
  ) AS growth_pct
FROM fact_sales fs
JOIN dim_date dd ON fs.date_key = dd.date_key
GROUP BY YEAR(order_date)
ORDER BY year;`,
      title: 'Year-over-Year Growth',
      description: 'Calculates annual revenue with YoY growth percentage using window functions.',
      category: 'Revenue Analysis'
    },
    revenueByCategory: {
      sql: `SELECT 
  dc.category_name AS category,
  SUM(fs.sales) AS revenue,
  SUM(fs.profit) AS profit,
  COUNT(*) AS orders,
  ROUND(AVG(fs.sales), 0) AS avg_order
FROM fact_sales fs
JOIN dim_product dp ON fs.product_id = dp.product_id
JOIN dim_category dc ON dp.category_id = dc.category_id
GROUP BY dc.category_name
ORDER BY revenue DESC;`,
      title: 'Revenue by Category',
      description: 'Joins fact table with dimension tables to analyze revenue distribution across product categories.',
      category: 'Revenue Analysis'
    },
    revenueByRegion: {
      sql: `SELECT 
  dr.region_name AS region,
  SUM(fs.sales) AS revenue,
  SUM(fs.profit) AS profit,
  COUNT(*) AS orders,
  COUNT(DISTINCT fs.customer_id) AS customers
FROM fact_sales fs
JOIN dim_region dr ON fs.region_id = dr.region_id
GROUP BY dr.region_name
ORDER BY revenue DESC;`,
      title: 'Revenue by Region',
      description: 'Analyzes revenue performance across different regions with customer count.',
      category: 'Revenue Analysis'
    },
    topCustomers: {
      sql: `SELECT 
  dc.customer_id,
  dc.customer_name,
  dc.segment,
  SUM(fs.sales) AS total_revenue,
  COUNT(*) AS total_orders,
  ROUND(AVG(fs.sales), 0) AS avg_order_value
FROM fact_sales fs
JOIN dim_customer dc ON fs.customer_id = dc.customer_id
GROUP BY dc.customer_id, dc.customer_name, dc.segment
ORDER BY total_revenue DESC
LIMIT 15;`,
      title: 'Top 15 Customers by Revenue',
      description: 'Identifies highest-value customers using aggregation and sorting.',
      category: 'Customer Analysis'
    },
    customerLifetimeValue: {
      sql: `SELECT 
  dc.customer_id,
  dc.customer_name,
  dc.segment,
  SUM(fs.sales) AS lifetime_value,
  COUNT(*) AS order_count,
  MIN(dd.date_key) AS first_purchase,
  MAX(dd.date_key) AS last_purchase,
  DATEDIFF(MAX(dd.date_key), MIN(dd.date_key)) AS customer_lifespan_days
FROM fact_sales fs
JOIN dim_customer dc ON fs.customer_id = dc.customer_id
JOIN dim_date dd ON fs.date_key = dd.date_key
GROUP BY dc.customer_id, dc.customer_name, dc.segment
HAVING COUNT(*) > 1
ORDER BY lifetime_value DESC
LIMIT 20;`,
      title: 'Customer Lifetime Value (CLV)',
      description: 'Calculates CLV using HAVING clause to filter repeat customers and measures customer lifespan.',
      category: 'Customer Analysis'
    },
    repeatCustomers: {
      sql: `WITH customer_orders AS (
  SELECT 
    customer_id,
    COUNT(*) AS order_count
  FROM fact_sales
  GROUP BY customer_id
)
SELECT 
  CASE 
    WHEN order_count = 1 THEN 'One-time (1 order)'
    WHEN order_count BETWEEN 2 AND 3 THEN 'Occasional (2-3)'
    WHEN order_count BETWEEN 4 AND 6 THEN 'Regular (4-6)'
    ELSE 'Loyal (7+)'
  END AS segment,
  COUNT(*) AS customer_count,
  ROUND(COUNT(*) * 100.0 / SUM(COUNT(*)) OVER(), 1) AS percentage
FROM customer_orders
GROUP BY segment
ORDER BY customer_count DESC;`,
      title: 'Customer Retention Segments',
      description: 'Uses CTE and CASE expressions to segment customers by purchase frequency.',
      category: 'Customer Analysis'
    },
    topProducts: {
      sql: `SELECT 
  dp.product_id,
  dp.product_name,
  dc.category_name AS category,
  SUM(fs.sales) AS revenue,
  SUM(fs.profit) AS profit,
  SUM(fs.quantity) AS units_sold
FROM fact_sales fs
JOIN dim_product dp ON fs.product_id = dp.product_id
JOIN dim_category dc ON dp.category_id = dc.category_id
GROUP BY dp.product_id, dp.product_name, dc.category_name
ORDER BY revenue DESC
LIMIT 15;`,
      title: 'Top 15 Products by Revenue',
      description: 'Multi-table JOIN with aggregation to find best-selling products.',
      category: 'Product Analysis'
    },
    worstProducts: {
      sql: `SELECT 
  dp.product_id,
  dp.product_name,
  dc.category_name AS category,
  SUM(fs.sales) AS revenue,
  SUM(fs.profit) AS profit,
  SUM(fs.quantity) AS units_sold
FROM fact_sales fs
JOIN dim_product dp ON fs.product_id = dp.product_id
JOIN dim_category dc ON dp.category_id = dc.category_id
GROUP BY dp.product_id, dp.product_name, dc.category_name
ORDER BY revenue ASC
LIMIT 15;`,
      title: 'Bottom 15 Products by Revenue',
      description: 'Identifies underperforming products that may need strategic review.',
      category: 'Product Analysis'
    },
    mostProfitableProducts: {
      sql: `SELECT 
  dp.product_id,
  dp.product_name,
  dc.category_name AS category,
  SUM(fs.sales) AS revenue,
  SUM(fs.profit) AS profit,
  ROUND(SUM(fs.profit) * 100.0 / NULLIF(SUM(fs.sales), 0), 1) AS margin_pct
FROM fact_sales fs
JOIN dim_product dp ON fs.product_id = dp.product_id
JOIN dim_category dc ON dp.category_id = dc.category_id
GROUP BY dp.product_id, dp.product_name, dc.category_name
HAVING SUM(fs.sales) > 0
ORDER BY profit DESC
LIMIT 15;`,
      title: 'Most Profitable Products',
      description: 'Calculates profit margin using NULLIF to handle division by zero, with HAVING filter.',
      category: 'Product Analysis'
    },
    regionalPerformance: {
      sql: `SELECT 
  dr.region_name AS region,
  SUM(fs.sales) AS revenue,
  SUM(fs.profit) AS profit,
  COUNT(*) AS orders,
  ROUND(AVG(fs.shipping_cost), 0) AS avg_shipping,
  ROUND(SUM(fs.profit) * 100.0 / SUM(fs.sales), 1) AS profit_margin
FROM fact_sales fs
JOIN dim_region dr ON fs.region_id = dr.region_id
GROUP BY dr.region_name
ORDER BY revenue DESC;`,
      title: 'Regional Performance Analysis',
      description: 'Comprehensive regional analysis including profit margin and shipping cost metrics.',
      category: 'Regional Analysis'
    },
    discountAnalysis: {
      sql: `SELECT 
  CONCAT(ROUND(discount * 100, 0), '%') AS discount_rate,
  COUNT(*) AS orders,
  SUM(sales) AS revenue,
  SUM(profit) AS profit,
  ROUND(AVG(profit), 0) AS avg_profit_per_order
FROM fact_sales
GROUP BY discount
ORDER BY discount;`,
      title: 'Discount Impact Analysis',
      description: 'Analyzes how different discount levels affect revenue and profitability.',
      category: 'Operational Analysis'
    },
    profitMarginAnalysis: {
      sql: `SELECT 
  dc.category_name AS category,
  SUM(fs.sales) AS revenue,
  SUM(fs.profit) AS profit,
  SUM(fs.sales) - SUM(fs.profit) AS cost,
  ROUND(SUM(fs.profit) * 100.0 / SUM(fs.sales), 2) AS profit_margin_pct
FROM fact_sales fs
JOIN dim_product dp ON fs.product_id = dp.product_id
JOIN dim_category dc ON dp.category_id = dc.category_id
GROUP BY dc.category_name
ORDER BY profit_margin_pct DESC;`,
      title: 'Profit Margin by Category',
      description: 'Calculates profitability metrics across product categories for strategic pricing decisions.',
      category: 'Operational Analysis'
    }
  };

  return sqlQueries[queryType] || null;
}

export function getAllQueryCategories() {
  return ['Revenue Analysis', 'Customer Analysis', 'Product Analysis', 'Regional Analysis', 'Operational Analysis'];
}

export function getQueriesByCategory(category) {
  const allQueries = [
    'monthlyRevenue', 'yearlyGrowth', 'revenueByCategory', 'revenueByRegion',
    'topCustomers', 'customerLifetimeValue', 'repeatCustomers',
    'topProducts', 'worstProducts', 'mostProfitableProducts',
    'regionalPerformance',
    'discountAnalysis', 'profitMarginAnalysis'
  ];
  
  return allQueries.filter(q => {
    const info = getQuerySQL(q);
    return info && info.category === category;
  });
}
