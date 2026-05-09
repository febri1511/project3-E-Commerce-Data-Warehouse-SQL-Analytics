// Product SQL Queries

export const productQueries = [
  {
    id: 'top_products_revenue',
    title: 'Top Products by Revenue',
    category: 'Product Analysis',
    sql: `SELECT 
  dp.product_id,
  dp.product_name,
  dc.category_name AS category,
  dp.sub_category,
  SUM(fs.sales) AS total_revenue,
  SUM(fs.profit) AS total_profit,
  SUM(fs.quantity) AS units_sold,
  COUNT(DISTINCT fs.customer_id) AS unique_buyers,
  ROUND(SUM(fs.profit) * 100.0 / NULLIF(SUM(fs.sales), 0), 1) AS profit_margin
FROM fact_sales fs
JOIN dim_product dp ON fs.product_id = dp.product_id
JOIN dim_category dc ON dp.category_id = dc.category_id
GROUP BY dp.product_id, dp.product_name, dc.category_name, dp.sub_category
ORDER BY total_revenue DESC
LIMIT 15;`,
    explanation: 'Multi-table JOIN with comprehensive product metrics. NULLIF prevents division errors. COUNT DISTINCT shows product reach across customer base.',
    businessUse: 'Focus marketing on high-revenue products and identify cross-sell opportunities.'
  },
  {
    id: 'worst_products',
    title: 'Underperforming Products',
    category: 'Product Analysis',
    sql: `SELECT 
  dp.product_id,
  dp.product_name,
  dc.category_name AS category,
  SUM(fs.sales) AS total_revenue,
  SUM(fs.profit) AS total_profit,
  SUM(fs.quantity) AS units_sold,
  ROUND(SUM(fs.profit) * 100.0 / NULLIF(SUM(fs.sales), 0), 1) AS profit_margin,
  CASE 
    WHEN SUM(fs.profit) < 0 THEN 'Loss-making'
    WHEN SUM(fs.profit) * 100.0 / NULLIF(SUM(fs.sales), 0) < 10 THEN 'Low Margin'
    ELSE 'Review Needed'
  END AS status
FROM fact_sales fs
JOIN dim_product dp ON fs.product_id = dp.product_id
JOIN dim_category dc ON dp.category_id = dc.category_id
GROUP BY dp.product_id, dp.product_name, dc.category_name
HAVING SUM(fs.sales) > 0
ORDER BY total_revenue ASC
LIMIT 15;`,
    explanation: 'Identifies underperformers using HAVING clause and CASE expression for status classification. Useful for product portfolio optimization.',
    businessUse: 'Review and potentially discontinue or reposition low-performing products.'
  },
  {
    id: 'most_profitable_products',
    title: 'Most Profitable Products',
    category: 'Product Analysis',
    sql: `WITH product_metrics AS (
  SELECT 
    dp.product_id,
    dp.product_name,
    dc.category_name AS category,
    SUM(fs.sales) AS revenue,
    SUM(fs.profit) AS profit,
    SUM(fs.quantity) AS units_sold,
    ROUND(SUM(fs.profit) * 100.0 / NULLIF(SUM(fs.sales), 0), 1) AS margin_pct
  FROM fact_sales fs
  JOIN dim_product dp ON fs.product_id = dp.product_id
  JOIN dim_category dc ON dp.category_id = dc.category_id
  GROUP BY dp.product_id, dp.product_name, dc.category_name
)
SELECT 
  product_name,
  category,
  revenue,
  profit,
  units_sold,
  margin_pct,
  NTILE(4) OVER (ORDER BY profit DESC) AS profit_quartile
FROM product_metrics
WHERE revenue > 0
ORDER BY profit DESC
LIMIT 15;`,
    explanation: 'CTE for clean code structure combined with NTILE window function that divides products into profit quartiles for benchmarking.',
    businessUse: 'Identify and promote high-margin products to improve overall profitability.'
  },
  {
    id: 'category_subcategory_analysis',
    title: 'Category & Sub-Category Performance Matrix',
    category: 'Product Analysis',
    sql: `SELECT 
  dc.category_name AS category,
  dp.sub_category,
  SUM(fs.sales) AS revenue,
  SUM(fs.profit) AS profit,
  COUNT(*) AS orders,
  SUM(fs.quantity) AS units,
  ROUND(SUM(fs.profit) * 100.0 / SUM(fs.sales), 1) AS margin_pct,
  RANK() OVER (
    PARTITION BY dc.category_name 
    ORDER BY SUM(fs.sales) DESC
  ) AS rank_in_category
FROM fact_sales fs
JOIN dim_product dp ON fs.product_id = dp.product_id
JOIN dim_category dc ON dp.category_id = dc.category_id
GROUP BY dc.category_name, dp.sub_category
ORDER BY category, rank_in_category;`,
    explanation: 'Uses PARTITION BY within RANK() to rank sub-categories within each parent category. Demonstrates advanced window function usage.',
    businessUse: 'Understand sub-category dynamics within each product category for granular optimization.'
  }
];
