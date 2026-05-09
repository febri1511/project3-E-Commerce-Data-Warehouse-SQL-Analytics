// Customer SQL Queries

export const customerQueries = [
  {
    id: 'top_customers',
    title: 'Top Customers by Lifetime Value',
    category: 'Customer Analysis',
    sql: `SELECT 
  dc.customer_id,
  dc.customer_name,
  dc.segment,
  dc.region,
  SUM(fs.sales) AS lifetime_value,
  COUNT(*) AS total_orders,
  ROUND(AVG(fs.sales), 0) AS avg_order_value,
  MIN(fs.date_key) AS first_purchase,
  MAX(fs.date_key) AS last_purchase,
  DENSE_RANK() OVER (ORDER BY SUM(fs.sales) DESC) AS value_rank
FROM fact_sales fs
JOIN dim_customer dc ON fs.customer_id = dc.customer_id
GROUP BY dc.customer_id, dc.customer_name, dc.segment, dc.region
ORDER BY lifetime_value DESC
LIMIT 20;`,
    explanation: 'Calculates Customer Lifetime Value (CLV) by aggregating all purchases per customer. Uses DENSE_RANK for ranking and captures purchase history timeline.',
    businessUse: 'Identify VIP customers for loyalty programs and personalized marketing.'
  },
  {
    id: 'customer_retention',
    title: 'Customer Retention & Frequency Analysis',
    category: 'Customer Analysis',
    sql: `WITH customer_metrics AS (
  SELECT 
    fs.customer_id,
    dc.segment,
    COUNT(*) AS order_count,
    SUM(fs.sales) AS total_spent,
    DATEDIFF(MAX(fs.date_key), MIN(fs.date_key)) AS lifespan_days
  FROM fact_sales fs
  JOIN dim_customer dc ON fs.customer_id = dc.customer_id
  GROUP BY fs.customer_id, dc.segment
)
SELECT 
  CASE 
    WHEN order_count = 1 THEN 'One-time Buyer'
    WHEN order_count BETWEEN 2 AND 3 THEN 'Occasional'
    WHEN order_count BETWEEN 4 AND 6 THEN 'Regular'
    WHEN order_count >= 7 THEN 'Loyal'
  END AS frequency_segment,
  COUNT(*) AS customer_count,
  ROUND(AVG(total_spent), 0) AS avg_lifetime_value,
  ROUND(AVG(order_count), 1) AS avg_orders,
  ROUND(COUNT(*) * 100.0 / SUM(COUNT(*)) OVER(), 1) AS pct_of_total
FROM customer_metrics
GROUP BY frequency_segment
ORDER BY customer_count DESC;`,
    explanation: 'Uses CTE to pre-calculate customer metrics, then applies CASE expression for RFM-style segmentation. Window function calculates percentage distribution.',
    businessUse: 'Design targeted retention campaigns based on customer behavior patterns.'
  },
  {
    id: 'customer_segment_analysis',
    title: 'Customer Segment Performance',
    category: 'Customer Analysis',
    sql: `SELECT 
  dc.segment,
  COUNT(DISTINCT dc.customer_id) AS total_customers,
  SUM(fs.sales) AS total_revenue,
  SUM(fs.profit) AS total_profit,
  ROUND(SUM(fs.sales) / COUNT(DISTINCT dc.customer_id), 0) AS revenue_per_customer,
  ROUND(AVG(fs.sales), 0) AS avg_transaction,
  ROUND(SUM(fs.profit) * 100.0 / SUM(fs.sales), 1) AS profit_margin_pct
FROM fact_sales fs
JOIN dim_customer dc ON fs.customer_id = dc.customer_id
GROUP BY dc.segment
ORDER BY total_revenue DESC;`,
    explanation: 'Analyzes business performance by customer segment (Consumer, Corporate, Home Office) with key metrics including per-customer revenue and profit margins.',
    businessUse: 'Allocate resources and tailor strategies for each customer segment.'
  },
  {
    id: 'repeat_purchase_rate',
    title: 'Monthly Repeat Purchase Rate',
    category: 'Customer Analysis',
    sql: `WITH monthly_customers AS (
  SELECT 
    DATE_FORMAT(date_key, '%Y-%m') AS month,
    customer_id,
    COUNT(*) AS orders_in_month
  FROM fact_sales
  GROUP BY DATE_FORMAT(date_key, '%Y-%m'), customer_id
),
monthly_stats AS (
  SELECT 
    month,
    COUNT(*) AS total_customers,
    SUM(CASE WHEN orders_in_month > 1 THEN 1 ELSE 0 END) AS repeat_customers
  FROM monthly_customers
  GROUP BY month
)
SELECT 
  month,
  total_customers,
  repeat_customers,
  ROUND(repeat_customers * 100.0 / total_customers, 1) AS repeat_rate_pct
FROM monthly_stats
ORDER BY month;`,
    explanation: 'Uses nested CTEs to first identify per-customer monthly activity, then calculates the repeat purchase rate. Demonstrates advanced CTE chaining.',
    businessUse: 'Track customer engagement trends and measure retention program effectiveness.'
  }
];
