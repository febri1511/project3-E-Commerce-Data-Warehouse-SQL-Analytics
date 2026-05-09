// Forecasting Utilities - Simple Moving Average

export function calculateMovingAverage(data, windowSize = 3) {
  const result = [];
  for (let i = 0; i < data.length; i++) {
    if (i < windowSize - 1) {
      result.push(null);
    } else {
      let sum = 0;
      for (let j = i - windowSize + 1; j <= i; j++) {
        sum += data[j];
      }
      result.push(Math.round(sum / windowSize));
    }
  }
  return result;
}

export function generateForecast(historicalData, periodsAhead = 3) {
  const values = historicalData.map(d => d.value);
  const windowSize = Math.min(3, values.length);
  
  const forecasted = [...values];
  
  for (let i = 0; i < periodsAhead; i++) {
    const start = forecasted.length - windowSize;
    const window = forecasted.slice(start);
    const avg = window.reduce((s, v) => s + v, 0) / window.length;
    // Add slight growth trend
    const trend = avg * 0.02;
    forecasted.push(Math.round(avg + trend));
  }
  
  return forecasted.slice(values.length);
}

export function calculateTrend(data) {
  if (data.length < 2) return 0;
  const n = data.length;
  let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;
  
  for (let i = 0; i < n; i++) {
    sumX += i;
    sumY += data[i];
    sumXY += i * data[i];
    sumX2 += i * i;
  }
  
  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  return slope;
}

export function getRevenueForecast(monthlyData) {
  const months = Object.keys(monthlyData).sort();
  const values = months.map(m => monthlyData[m]);
  
  const historicalData = months.map((m, i) => ({ month: m, value: values[i] }));
  const forecastValues = generateForecast(historicalData);
  
  // Generate future month labels
  const lastMonth = months[months.length - 1];
  const [year, month] = lastMonth.split('-').map(Number);
  
  const forecastMonths = [];
  for (let i = 1; i <= forecastValues.length; i++) {
    const newMonth = month + i;
    const newYear = year + Math.floor((newMonth - 1) / 12);
    const adjustedMonth = ((newMonth - 1) % 12) + 1;
    forecastMonths.push(`${newYear}-${String(adjustedMonth).padStart(2, '0')}`);
  }
  
  return {
    historical: months.map((m, i) => ({ month: m, revenue: values[i], type: 'actual' })),
    forecast: forecastMonths.map((m, i) => ({ month: m, revenue: forecastValues[i], type: 'forecast' }))
  };
}

export function getProfitForecast(monthlyData) {
  const months = Object.keys(monthlyData).sort();
  const values = months.map(m => monthlyData[m]);
  
  const historicalData = months.map((m, i) => ({ month: m, value: values[i] }));
  const forecastValues = generateForecast(historicalData);
  
  const lastMonth = months[months.length - 1];
  const [year, month] = lastMonth.split('-').map(Number);
  
  const forecastMonths = [];
  for (let i = 1; i <= forecastValues.length; i++) {
    const newMonth = month + i;
    const newYear = year + Math.floor((newMonth - 1) / 12);
    const adjustedMonth = ((newMonth - 1) % 12) + 1;
    forecastMonths.push(`${newYear}-${String(adjustedMonth).padStart(2, '0')}`);
  }
  
  return {
    historical: months.map((m, i) => ({ month: m, profit: values[i], type: 'actual' })),
    forecast: forecastMonths.map((m, i) => ({ month: m, profit: forecastValues[i], type: 'forecast' }))
  };
}
