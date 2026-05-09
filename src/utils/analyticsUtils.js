// Analytics Utility Functions
import { transactions } from '../data/ecommerceData';

export function calculateKPIs(data = transactions) {
  const totalRevenue = data.reduce((sum, t) => sum + t.sales, 0);
  const totalProfit = data.reduce((sum, t) => sum + t.profit, 0);
  const totalOrders = data.length;
  const uniqueCustomers = new Set(data.map(t => t.customer_id)).size;
  const uniqueProducts = new Set(data.map(t => t.product_id)).size;
  const avgOrderValue = totalRevenue / totalOrders;
  const profitMargin = (totalProfit / totalRevenue) * 100;

  // Repeat customers
  const customerOrderCount = {};
  data.forEach(t => {
    customerOrderCount[t.customer_id] = (customerOrderCount[t.customer_id] || 0) + 1;
  });
  const repeatCustomers = Object.values(customerOrderCount).filter(c => c > 1).length;
  const retentionRate = (repeatCustomers / uniqueCustomers) * 100;

  // Monthly growth
  const monthlyRevenue = getMonthlyRevenue(data);
  const months = Object.keys(monthlyRevenue).sort();
  let monthlyGrowth = 0;
  if (months.length >= 2) {
    const lastMonth = monthlyRevenue[months[months.length - 1]];
    const prevMonth = monthlyRevenue[months[months.length - 2]];
    monthlyGrowth = prevMonth > 0 ? ((lastMonth - prevMonth) / prevMonth) * 100 : 0;
  }

  return {
    totalRevenue,
    totalProfit,
    totalOrders,
    totalCustomers: uniqueCustomers,
    totalProducts: uniqueProducts,
    avgOrderValue,
    retentionRate,
    profitMargin,
    monthlyGrowth
  };
}

export function getMonthlyRevenue(data = transactions) {
  const monthly = {};
  data.forEach(t => {
    const month = t.order_date.substring(0, 7);
    monthly[month] = (monthly[month] || 0) + t.sales;
  });
  return monthly;
}

export function getMonthlyProfit(data = transactions) {
  const monthly = {};
  data.forEach(t => {
    const month = t.order_date.substring(0, 7);
    monthly[month] = (monthly[month] || 0) + t.profit;
  });
  return monthly;
}

export function getRevenueByCategory(data = transactions) {
  const categories = {};
  data.forEach(t => {
    categories[t.category] = (categories[t.category] || 0) + t.sales;
  });
  return Object.entries(categories).map(([name, value]) => ({ name, value }));
}

export function getRevenueByRegion(data = transactions) {
  const regions = {};
  data.forEach(t => {
    regions[t.region] = (regions[t.region] || 0) + t.sales;
  });
  return Object.entries(regions).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
}

export function getProfitByRegion(data = transactions) {
  const regions = {};
  data.forEach(t => {
    regions[t.region] = (regions[t.region] || 0) + t.profit;
  });
  return Object.entries(regions).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
}

export function getTopCustomers(data = transactions, limit = 10) {
  const customers = {};
  data.forEach(t => {
    if (!customers[t.customer_id]) {
      customers[t.customer_id] = { name: t.customer_name, revenue: 0, orders: 0 };
    }
    customers[t.customer_id].revenue += t.sales;
    customers[t.customer_id].orders += 1;
  });
  return Object.entries(customers)
    .map(([id, data]) => ({ customer_id: id, ...data }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, limit);
}

export function getTopProducts(data = transactions, limit = 10) {
  const products = {};
  data.forEach(t => {
    if (!products[t.product_id]) {
      products[t.product_id] = { name: t.product_name, category: t.category, revenue: 0, profit: 0, quantity: 0 };
    }
    products[t.product_id].revenue += t.sales;
    products[t.product_id].profit += t.profit;
    products[t.product_id].quantity += t.quantity;
  });
  return Object.entries(products)
    .map(([id, data]) => ({ product_id: id, ...data }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, limit);
}

export function getWorstProducts(data = transactions, limit = 10) {
  const products = {};
  data.forEach(t => {
    if (!products[t.product_id]) {
      products[t.product_id] = { name: t.product_name, category: t.category, revenue: 0, profit: 0, quantity: 0 };
    }
    products[t.product_id].revenue += t.sales;
    products[t.product_id].profit += t.profit;
    products[t.product_id].quantity += t.quantity;
  });
  return Object.entries(products)
    .map(([id, data]) => ({ product_id: id, ...data }))
    .sort((a, b) => a.revenue - b.revenue)
    .slice(0, limit);
}

export function getCustomerSegmentation(data = transactions) {
  const segments = {};
  data.forEach(t => {
    segments[t.customer_segment] = (segments[t.customer_segment] || 0) + t.sales;
  });
  return Object.entries(segments).map(([name, value]) => ({ name, value }));
}

export function getPaymentDistribution(data = transactions) {
  const payments = {};
  data.forEach(t => {
    payments[t.payment_method] = (payments[t.payment_method] || 0) + 1;
  });
  return Object.entries(payments).map(([name, value]) => ({ name, value }));
}

export function getCustomerLifetimeValue(data = transactions) {
  const clv = {};
  data.forEach(t => {
    if (!clv[t.customer_id]) {
      clv[t.customer_id] = { name: t.customer_name, segment: t.customer_segment, totalSpent: 0, orders: 0, firstOrder: t.order_date, lastOrder: t.order_date };
    }
    clv[t.customer_id].totalSpent += t.sales;
    clv[t.customer_id].orders += 1;
    if (t.order_date < clv[t.customer_id].firstOrder) clv[t.customer_id].firstOrder = t.order_date;
    if (t.order_date > clv[t.customer_id].lastOrder) clv[t.customer_id].lastOrder = t.order_date;
  });
  return Object.entries(clv)
    .map(([id, d]) => ({ customer_id: id, ...d, avgOrderValue: d.totalSpent / d.orders }))
    .sort((a, b) => b.totalSpent - a.totalSpent);
}

export function getMonthlyOrders(data = transactions) {
  const monthly = {};
  data.forEach(t => {
    const month = t.order_date.substring(0, 7);
    monthly[month] = (monthly[month] || 0) + 1;
  });
  return monthly;
}

export function getDiscountAnalysis(data = transactions) {
  const discountGroups = { '0%': [], '5%': [], '10%': [], '15%': [], '20%': [], '25%': [], '30%': [] };
  data.forEach(t => {
    const key = `${Math.round(t.discount * 100)}%`;
    if (discountGroups[key]) discountGroups[key].push(t);
  });
  return Object.entries(discountGroups).map(([discount, items]) => ({
    discount,
    orders: items.length,
    revenue: items.reduce((s, i) => s + i.sales, 0),
    avgProfit: items.length > 0 ? items.reduce((s, i) => s + i.profit, 0) / items.length : 0
  }));
}

export function getShippingAnalysis(data = transactions) {
  const regions = {};
  data.forEach(t => {
    if (!regions[t.region]) regions[t.region] = { total: 0, count: 0 };
    regions[t.region].total += t.shipping_cost;
    regions[t.region].count += 1;
  });
  return Object.entries(regions).map(([region, d]) => ({
    region,
    avgShippingCost: Math.round(d.total / d.count),
    totalShipping: d.total
  }));
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value);
}

export function formatNumber(value) {
  return new Intl.NumberFormat('id-ID').format(value);
}

export function formatPercentage(value) {
  return `${value.toFixed(1)}%`;
}
