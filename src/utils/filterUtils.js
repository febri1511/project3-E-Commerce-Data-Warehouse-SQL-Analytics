// Filter Utility Functions

export function applyFilters(data, filters) {
  let filtered = [...data];

  if (filters.dateRange && filters.dateRange.start) {
    filtered = filtered.filter(t => t.order_date >= filters.dateRange.start);
  }
  if (filters.dateRange && filters.dateRange.end) {
    filtered = filtered.filter(t => t.order_date <= filters.dateRange.end);
  }
  if (filters.category && filters.category !== 'All') {
    filtered = filtered.filter(t => t.category === filters.category);
  }
  if (filters.region && filters.region !== 'All') {
    filtered = filtered.filter(t => t.region === filters.region);
  }
  if (filters.segment && filters.segment !== 'All') {
    filtered = filtered.filter(t => t.customer_segment === filters.segment);
  }
  if (filters.payment && filters.payment !== 'All') {
    filtered = filtered.filter(t => t.payment_method === filters.payment);
  }
  if (filters.search) {
    const search = filters.search.toLowerCase();
    filtered = filtered.filter(t =>
      t.product_name.toLowerCase().includes(search) ||
      t.customer_name.toLowerCase().includes(search) ||
      t.city.toLowerCase().includes(search) ||
      t.order_id.toLowerCase().includes(search)
    );
  }

  return filtered;
}

export function getFilterOptions(data) {
  return {
    categories: ['All', ...new Set(data.map(t => t.category))],
    regions: ['All', ...new Set(data.map(t => t.region))],
    segments: ['All', ...new Set(data.map(t => t.customer_segment))],
    payments: ['All', ...new Set(data.map(t => t.payment_method))]
  };
}

export function getDateRange(data) {
  const dates = data.map(t => t.order_date).sort();
  return {
    min: dates[0],
    max: dates[dates.length - 1]
  };
}
