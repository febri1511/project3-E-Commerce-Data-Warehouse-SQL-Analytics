// Regional SQL Queries

export const regionalQueries = [
  {
    id: 'regional_performance',
    title: 'Regional Performance Overview',
    category: 'Regional Analysis',
    sql: `SELECT 
  dr.region_name,
  dr.country,
  SUM(fs.sales) AS total_revenue,
  SUM(fs.profit) AS total_profit,
  COUNT(*) AS total_orders,
  COUNT(DISTINCT fs.customer_id) AS unique_customers,
  ROUND(AVG(fs.shipping_cost), 0) AS avg_shipping_cost,
  ROUND(SUM(fs.profit) * 100.0 / SUM(fs.sales), 1) AS profit_margin,
  RANK() OVER (ORDER BY SUM(fs.sales) DESC) AS revenue_rank,
  RANK() OVER (ORDER BY SUM(fs.profit) DESC) AS profit_rank
FROM fact_sales fs
JOIN dim_region dr ON fs.region_id = dr.region_id
GROUP BY dr.region_name, dr.country
ORDER BY total_revenue DESC;`,
    explanation: 'Comprehensive regional analysis with dual RANK() windows for both revenue and profit ranking. Shows shipping cost efficiency per region.',
    businessUse: 'Make data-driven decisions about regional expansion and resource allocation.'
  },
  {
    id: 'regional_monthly_trend',
    title: 'Regional Monthly Revenue Trend',
    category: 'Regional Analysis',
    sql: `SELECT 
  dr.region_name,
  DATE_FORMAT(fs.date_key, '%Y-%m') AS month,
  SUM(fs.sales) AS monthly_revenue,
  SUM(fs.profit) AS monthly_profit,
  SUM(SUM(fs.sales)) OVER (
    PARTITION BY dr.region_name 
    ORDER BY DATE_FORMAT(fs.date_key, '%Y-%m')
  ) AS cumulative_revenue
FROM fact_sales fs
JOIN dim_region dr ON fs.region_id = dr.region_id
GROUP BY dr.region_name, DATE_FORMAT(fs.date_key, '%Y-%m')
ORDER BY region_name, month;`,
    explanation: 'Combines GROUP BY with running total using SUM() OVER(PARTITION BY ... ORDER BY) for cumulative revenue tracking per region.',
    businessUse: 'Track regional growth velocity and identify regions with accelerating or decelerating trends.'
  },
  {
    id: 'lowest_performing_regions',
    title: 'Lowest Performing Regions Analysis',
    category: 'Regional Analysis',
    sql: `WITH regional_stats AS (
  SELECT 
    dr.region_name,
    SUM(fs.sales) AS revenue,
    SUM(fs.profit) AS profit,
    COUNT(*) AS orders,
    AVG(fs.discount) AS avg_discount,
    AVG(fs.shipping_cost) AS avg_shipping
  FROM fact_sales fs
  JOIN dim_region dr ON fs.region_id = dr.region_id
  GROUP BY dr.region_name
),
overall_avg AS (
  SELECT AVG(revenue) AS avg_revenue FROM regional_stats
)
SELECT 
  rs.region_name,
  rs.revenue,
  rs.profit,
  rs.orders,
  ROUND(rs.avg_discount * 100, 1) AS avg_discount_pct,
  ROUND(rs.avg_shipping, 0) AS avg_shipping_cost,
  ROUND((rs.revenue - oa.avg_revenue) / oa.avg_revenue * 100, 1) AS variance_from_avg_pct
FROM regional_stats rs
CROSS JOIN overall_avg oa
ORDER BY rs.revenue ASC
LIMIT 3;`,
    explanation: 'Uses multiple CTEs and CROSS JOIN to compare each region against the overall average. Calculates variance percentage for performance benchmarking.',
    businessUse: 'Identify underperforming regions and develop improvement strategies.'
  },
  {
    id: 'regional_category_matrix',
    title: 'Region-Category Revenue Matrix',
    category: 'Regional Analysis',
    sql: `SELECT 
  dr.region_name,
  dc.category_name,
  SUM(fs.sales) AS revenue,
  SUM(fs.profit) AS profit,
  ROUND(SUM(fs.sales) * 100.0 / SUM(SUM(fs.sales)) OVER (PARTITION BY dr.region_name), 1) AS pct_of_region_revenue,
  ROUND(SUM(fs.sales) * 100.0 / SUM(SUM(fs.sales)) OVER (PARTITION BY dc.category_name), 1) AS pct_of_category_revenue
FROM fact_sales fs
JOIN dim_region dr ON fs.region_id = dr.region_id
JOIN dim_product dp ON fs.product_id = dp.product_id
JOIN dim_category dc ON dp.category_id = dc.category_id
GROUP BY dr.region_name, dc.category_name
ORDER BY dr.region_name, revenue DESC;`,
    explanation: 'Complex multi-dimensional analysis using PARTITION BY in two different contexts - calculating percentage within region and within category simultaneously.',
    businessUse: 'Understand regional product preferences for localized marketing and inventory strategies.'
  }
];
