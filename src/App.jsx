import { useState, useEffect, useMemo } from 'react';
import clsx from 'clsx';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import KPISection from './components/KPISection';
import FilterPanel from './components/FilterPanel';
import RevenueAnalytics from './components/RevenueAnalytics';
import CustomerAnalytics from './components/CustomerAnalytics';
import ProductAnalytics from './components/ProductAnalytics';
import RegionalAnalytics from './components/RegionalAnalytics';
import SQLQueryViewer from './components/SQLQueryViewer';
import WarehouseSchema from './components/WarehouseSchema';
import ForecastChart from './components/ForecastChart';
import TransactionsTable from './components/TransactionsTable';
import InsightsPanel from './components/InsightsPanel';
import ExportButtons from './components/ExportButtons';
import { transactions } from './data/ecommerceData';
import { calculateKPIs } from './utils/analyticsUtils';
import { applyFilters, getFilterOptions } from './utils/filterUtils';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('darkMode') === 'true';
    }
    return false;
  });
  const [activeSection, setActiveSection] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filters, setFilters] = useState({
    dateRange: { start: '', end: '' },
    category: 'All',
    region: 'All',
    segment: 'All',
    payment: 'All',
    search: ''
  });

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const filteredData = useMemo(() => applyFilters(transactions, filters), [filters]);
  const kpis = useMemo(() => calculateKPIs(filteredData), [filteredData]);
  const filterOptions = useMemo(() => getFilterOptions(transactions), []);

  const handleSearch = (search) => {
    setFilters(prev => ({ ...prev, search }));
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
                <p className="text-sm text-gray-500 mt-1">Key performance indicators and business metrics</p>
              </div>
              <ExportButtons data={filteredData} kpis={kpis} />
            </div>
            <FilterPanel filters={filters} setFilters={setFilters} filterOptions={filterOptions} />
            <KPISection kpis={kpis} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RevenueAnalytics data={filteredData} />
            </div>
          </div>
        );
      case 'sql-analytics':
        return <div className="animate-fade-in"><SQLQueryViewer data={filteredData} /></div>;
      case 'revenue':
        return (
          <div className="animate-fade-in space-y-6">
            <FilterPanel filters={filters} setFilters={setFilters} filterOptions={filterOptions} />
            <RevenueAnalytics data={filteredData} />
          </div>
        );
      case 'customers':
        return (
          <div className="animate-fade-in space-y-6">
            <FilterPanel filters={filters} setFilters={setFilters} filterOptions={filterOptions} />
            <CustomerAnalytics data={filteredData} />
          </div>
        );
      case 'products':
        return (
          <div className="animate-fade-in space-y-6">
            <FilterPanel filters={filters} setFilters={setFilters} filterOptions={filterOptions} />
            <ProductAnalytics data={filteredData} />
          </div>
        );
      case 'regional':
        return (
          <div className="animate-fade-in space-y-6">
            <FilterPanel filters={filters} setFilters={setFilters} filterOptions={filterOptions} />
            <RegionalAnalytics data={filteredData} />
          </div>
        );
      case 'warehouse':
        return <div className="animate-fade-in"><WarehouseSchema /></div>;
      case 'transactions':
        return (
          <div className="animate-fade-in space-y-6">
            <FilterPanel filters={filters} setFilters={setFilters} filterOptions={filterOptions} />
            <TransactionsTable data={filteredData} />
          </div>
        );
      case 'insights':
        return <div className="animate-fade-in"><InsightsPanel data={filteredData} /></div>;
      case 'forecast':
        return (
          <div className="animate-fade-in space-y-6">
            <FilterPanel filters={filters} setFilters={setFilters} filterOptions={filterOptions} />
            <ForecastChart data={filteredData} />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className={clsx('min-h-screen bg-gray-50 dark:bg-navy-950 transition-colors duration-300')}>
      <Sidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />
      
      <div className="lg:ml-64">
        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          setIsOpen={setSidebarOpen}
          onSearch={handleSearch}
        />
        
        <main className="p-4 lg:p-6">
          {renderSection()}
        </main>

        <Footer />
      </div>
    </div>
  );
}
