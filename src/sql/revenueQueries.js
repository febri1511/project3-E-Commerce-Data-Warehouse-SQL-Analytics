// Revenue SQL Queries

export const revenueQueries = [
  {
    id: 'monthly_revenue',
    title: 'Monthly Revenue Trend',
    category: 'Revenue Analysis',
    sql: `SELECT 
  DATE_FORMAT(dd.date_key, '%Y-%m') AS month,
  SUM(fs.sales) AS total_revenue,
  SUM(fs.profit) AS total_profit,
  COUNT(DISTINCT fs.order_id) AS total_orders,
  ROUND(AVG(fs.sales), 2) AS avg_order_value
FROM fact_sales fs
JOIN dim_date dd ON fs.date_key = dd.date_key
GROUP BY DATE_FORMAT(dd.date_key, '%Y-%m')
ORDER BY month ASC;`,
    explanation: 'This query calculates monthly revenue, profit, and order metrics by joining the fact_sales table with dim_date dimension. It uses DATE_FORMAT for monthly grouping and provides trend data for time-series analysis.',
    businessUse: 'Identify seasonal patterns, plan inventory, and set monthly targets.'
  },
  {
    id: 'yearly_growth',
    title: 'Year-over-Year Revenue Growth',
    category: 'Revenue Analysis',
    sql: `WITH yearly_revenue AS (
  SELECT 
    YEAR(dd.date_key) AS year,
    SUM(fs.sales) AS revenue,
    SUM(fs.profit) AS profit
  FROM fact_sales fs
  JOIN dim_date dd ON fs.date_key = dd.date_key
  GROUP BY YEAR(dd.date_key)
)
SELECT 
  year,
  revenue,
  profit,
  LAG(revenue) OVER (ORDER BY year) AS prev_year_revenue,
  ROUND(
    (revenue - LAG(revenue) OVER (ORDER BY year)) * 100.0 
    / NULLIF(LAG(revenue) OVER (ORDER BY year), 0), 1
  ) AS yoy_growth_pct
FROM yearly_revenue
ORDER BY year;`,
    explanation: 'Uses a CTE (Common Table Expression) to first aggregate yearly revenue, then applies the LAG window function to compare each year with the previous one. NULLIF prevents division by zero.',
    businessUse: 'Measure business growth trajectory and set annual targets.'
  },
  {
    id: 'revenue_by_category',
    title: 'Revenue Distribution by Category',
    category: 'Revenue Analysis',
    sql: `SELECT 
  dc.category_name,
  SUM(fs.sales) AS revenue,
  SUM(fs.profit) AS profit,
  COUNT(*) AS order_count,
  ROUND(SUM(fs.sales) * 100.0 / SUM(SUM(fs.sales)) OVER(), 2) AS revenue_share_pct,
  ROUND(AVG(fs.sales), 0) AS avg_order_value
FROM fact_sales fs
JOIN dim_product dp ON fs.product_id = dp.product_id
JOIN dim_category dc ON dp.category_id = dc.category_id
GROUP BY dc.category_name
ORDER BY revenue DESC;`,
    explanation: 'Multi-table JOIN across fact and dimension tables. Uses window function SUM() OVER() to calculate each category\'s percentage share of total revenue without a subquery.',
    businessUse: 'Understand category contribution and optimize product mix strategy.'
  },
  {
    id: 'revenue_by_region',
    title: 'Regional Revenue Breakdown',
    category: 'Revenue Analysis',
    sql: `SELECT 
  dr.region_name,
  SUM(fs.sales) AS revenue,
  SUM(fs.profit) AS profit,
  COUNT(DISTINCT fs.customer_id) AS unique_customers,
  COUNT(*) AS orders,
  ROUND(SUM(fs.sales) / COUNT(DISTINCT fs.customer_id), 0) AS revenue_per_customer,
  RANK() OVER (ORDER BY SUM(fs.sales) DESC) AS revenue_rank
FROM fact_sales fs
JOIN dim_region dr ON fs.region_id = dr.region_id
GROUP BY dr.region_name
ORDER BY revenue DESC;`,
    explanation: 'Joins with dim_region and uses RANK() window function for ranking. Calculates revenue per customer as a key efficiency metric.',
    businessUse: 'Identify high-potential regions and allocate marketing budget effectively.'
  }
];
