// AI-like Insight Generator
import { transactions } from '../data/ecommerceData';

export function generateInsights(data = transactions) {
  const insights = [];
  
  // Revenue by category analysis
  const categoryRevenue = {};
  const totalRevenue = data.reduce((s, t) => s + t.sales, 0);
  data.forEach(t => {
    categoryRevenue[t.category] = (categoryRevenue[t.category] || 0) + t.sales;
  });
  
  const topCategory = Object.entries(categoryRevenue).sort((a, b) => b[1] - a[1])[0];
  const topCatPercent = ((topCategory[1] / totalRevenue) * 100).toFixed(1);
  insights.push({
    type: 'revenue',
    icon: 'trending-up',
    title: 'Category Leader',
    text: `${topCategory[0]} category contributes ${topCatPercent}% of total revenue, making it the strongest performing segment.`,
    priority: 'high'
  });

  // Regional analysis
  const regionRevenue = {};
  data.forEach(t => {
    regionRevenue[t.region] = (regionRevenue[t.region] || 0) + t.sales;
  });
  const topRegion = Object.entries(regionRevenue).sort((a, b) => b[1] - a[1])[0];
  insights.push({
    type: 'regional',
    icon: 'map-pin',
    title: 'Top Region',
    text: `${topRegion[0]} leads all regions with the highest revenue, suggesting strong market presence and customer base.`,
    priority: 'high'
  });

  // Profit analysis
  const regionProfit = {};
  data.forEach(t => {
    regionProfit[t.region] = (regionProfit[t.region] || 0) + t.profit;
  });
  const topProfitRegion = Object.entries(regionProfit).sort((a, b) => b[1] - a[1])[0];
  insights.push({
    type: 'profit',
    icon: 'dollar-sign',
    title: 'Profit Center',
    text: `${topProfitRegion[0]} region has the highest profit margin, indicating efficient cost management.`,
    priority: 'medium'
  });

  // Customer retention
  const customerOrders = {};
  data.forEach(t => {
    customerOrders[t.customer_id] = (customerOrders[t.customer_id] || 0) + 1;
  });
  const totalCustomers = Object.keys(customerOrders).length;
  const repeatCustomers = Object.values(customerOrders).filter(c => c > 1).length;
  const retentionRate = ((repeatCustomers / totalCustomers) * 100).toFixed(1);
  insights.push({
    type: 'customer',
    icon: 'users',
    title: 'Customer Retention',
    text: `Customer retention rate is ${retentionRate}%, with ${repeatCustomers} repeat customers showing strong brand loyalty.`,
    priority: 'high'
  });

  // Top products contribution
  const productRevenue = {};
  data.forEach(t => {
    productRevenue[t.product_name] = (productRevenue[t.product_name] || 0) + t.sales;
  });
  const sortedProducts = Object.entries(productRevenue).sort((a, b) => b[1] - a[1]);
  const top5Revenue = sortedProducts.slice(0, 5).reduce((s, p) => s + p[1], 0);
  const top5Percent = ((top5Revenue / totalRevenue) * 100).toFixed(1);
  insights.push({
    type: 'product',
    icon: 'package',
    title: 'Product Concentration',
    text: `Top 5 products contribute ${top5Percent}% of total revenue, indicating moderate product diversification.`,
    priority: 'medium'
  });

  // Payment method analysis
  const paymentCount = {};
  data.forEach(t => {
    paymentCount[t.payment_method] = (paymentCount[t.payment_method] || 0) + 1;
  });
  const topPayment = Object.entries(paymentCount).sort((a, b) => b[1] - a[1])[0];
  const paymentPercent = ((topPayment[1] / data.length) * 100).toFixed(1);
  insights.push({
    type: 'operational',
    icon: 'credit-card',
    title: 'Payment Preference',
    text: `${topPayment[0]} is the most popular payment method at ${paymentPercent}% of transactions.`,
    priority: 'low'
  });

  // Monthly growth trend
  const monthlyRevenue = {};
  data.forEach(t => {
    const month = t.order_date.substring(0, 7);
    monthlyRevenue[month] = (monthlyRevenue[month] || 0) + t.sales;
  });
  const months = Object.keys(monthlyRevenue).sort();
  if (months.length >= 2) {
    const lastMonth = monthlyRevenue[months[months.length - 1]];
    const prevMonth = monthlyRevenue[months[months.length - 2]];
    const growth = ((lastMonth - prevMonth) / prevMonth * 100).toFixed(1);
    const direction = growth > 0 ? 'increased' : 'decreased';
    insights.push({
      type: 'growth',
      icon: growth > 0 ? 'arrow-up-right' : 'arrow-down-right',
      title: 'Monthly Growth',
      text: `Revenue ${direction} by ${Math.abs(growth)}% compared to previous month, showing ${growth > 0 ? 'positive momentum' : 'a need for strategic review'}.`,
      priority: growth > 5 ? 'high' : 'medium'
    });
  }

  // Discount effectiveness
  const discountedOrders = data.filter(t => t.discount > 0);
  const discountRevenue = discountedOrders.reduce((s, t) => s + t.sales, 0);
  const discountPercent = ((discountRevenue / totalRevenue) * 100).toFixed(1);
  insights.push({
    type: 'operational',
    icon: 'percent',
    title: 'Discount Strategy',
    text: `Discounted orders account for ${discountPercent}% of total revenue. Optimize discount levels to maximize profit margins.`,
    priority: 'medium'
  });

  // Segment analysis
  const segmentRevenue = {};
  data.forEach(t => {
    segmentRevenue[t.customer_segment] = (segmentRevenue[t.customer_segment] || 0) + t.sales;
  });
  const topSegment = Object.entries(segmentRevenue).sort((a, b) => b[1] - a[1])[0];
  const segPercent = ((topSegment[1] / totalRevenue) * 100).toFixed(1);
  insights.push({
    type: 'customer',
    icon: 'target',
    title: 'Segment Performance',
    text: `${topSegment[0]} segment drives ${segPercent}% of revenue, suggesting focused marketing efforts.`,
    priority: 'medium'
  });

  return insights;
}
