// Export Utility Functions

export function exportToCSV(data, filename = 'export') {
  if (!data || data.length === 0) return;
  
  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row => headers.map(h => {
      const val = row[h];
      if (typeof val === 'string' && val.includes(',')) return `"${val}"`;
      return val;
    }).join(','))
  ].join('\n');
  
  downloadFile(csvContent, `${filename}.csv`, 'text/csv');
}

export function exportToJSON(data, filename = 'export') {
  if (!data || data.length === 0) return;
  const jsonContent = JSON.stringify(data, null, 2);
  downloadFile(jsonContent, `${filename}.json`, 'application/json');
}

export function exportToExcel(data, filename = 'export') {
  if (!data || data.length === 0) return;
  
  // Simple Excel XML format
  const headers = Object.keys(data[0]);
  let xml = '<?xml version="1.0"?>\n';
  xml += '<?mso-application progid="Excel.Sheet"?>\n';
  xml += '<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"\n';
  xml += ' xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">\n';
  xml += '<Worksheet ss:Name="Data">\n<Table>\n';
  
  // Headers
  xml += '<Row>\n';
  headers.forEach(h => {
    xml += `<Cell><Data ss:Type="String">${h}</Data></Cell>\n`;
  });
  xml += '</Row>\n';
  
  // Data rows
  data.forEach(row => {
    xml += '<Row>\n';
    headers.forEach(h => {
      const val = row[h];
      const type = typeof val === 'number' ? 'Number' : 'String';
      xml += `<Cell><Data ss:Type="${type}">${val}</Data></Cell>\n`;
    });
    xml += '</Row>\n';
  });
  
  xml += '</Table>\n</Worksheet>\n</Workbook>';
  downloadFile(xml, `${filename}.xls`, 'application/vnd.ms-excel');
}

function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function generateAnalyticsSummary(kpis) {
  const summary = {
    title: 'E-Commerce Analytics Summary Report',
    generated_at: new Date().toISOString(),
    kpis: {
      total_revenue: kpis.totalRevenue,
      total_profit: kpis.totalProfit,
      total_orders: kpis.totalOrders,
      total_customers: kpis.totalCustomers,
      avg_order_value: kpis.avgOrderValue,
      profit_margin: kpis.profitMargin,
      retention_rate: kpis.retentionRate,
      monthly_growth: kpis.monthlyGrowth
    }
  };
  
  const content = JSON.stringify(summary, null, 2);
  downloadFile(content, 'analytics_summary.json', 'application/json');
}
