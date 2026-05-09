# E-Commerce Data Warehouse & SQL Analytics

<div align="center">

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.2-61DAFB.svg)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF.svg)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3.3-38B2AC.svg)

**Enterprise-grade Business Intelligence Dashboard with Data Warehouse Modeling & SQL Analytics**

[Live Demo](#) | [Features](#features) | [Architecture](#architecture) | [Installation](#installation)

</div>

---

## Overview

A comprehensive analytics platform that simulates an enterprise e-commerce Data Warehouse system with Business Intelligence reporting, SQL analytics, and real-time KPI monitoring. Built to demonstrate proficiency in data analysis, warehouse modeling, and modern dashboard development.

### What This Project Demonstrates

- **Data Warehouse Architecture** — Star Schema design with fact and dimension tables
- **SQL Analytics** — Complex queries including JOINs, CTEs, Window Functions, Aggregations
- **Business Intelligence** — KPI dashboards, trend analysis, forecasting
- **Data Visualization** — Interactive charts, graphs, and analytical components
- **Modern Frontend** — React ecosystem with professional UI/UX design
- **Analytical Thinking** — Data-driven insights generation and business recommendations

---

## Features

### Core Analytics
| Feature | Description |
|---------|-------------|
| KPI Dashboard | 9 key metrics with real-time calculation |
| Revenue Analytics | Monthly trends, category & regional breakdown |
| Customer Analytics | Segmentation, CLV, retention analysis |
| Product Analytics | Top/bottom performers, profitability |
| Regional Analytics | Geographic performance comparison |
| SQL Query Viewer | Interactive SQL with syntax highlighting |
| Business Insights | AI-powered automated insight generation |
| Forecasting | Revenue & profit prediction (Moving Average) |

### Technical Features
- **Star Schema Model** — Fact table + 6 dimension tables
- **10,000+ Transactions** — Realistic simulated dataset
- **13+ SQL Queries** — Enterprise-grade analytics queries
- **Dark/Light Mode** — Persisted theme preference
- **Export System** — CSV, Excel, JSON export
- **Responsive Design** — Desktop, tablet, mobile support
- **Real-time Filters** — Date, category, region, segment, payment
- **Search System** — Product, customer, city search
- **Data Table** — Sortable, searchable, paginated

---

## Architecture

### Data Warehouse — Star Schema

```
                    ┌──────────────┐
                    │ dim_customer │
                    └──────┬───────┘
                           │
┌──────────────┐    ┌──────┴───────┐    ┌──────────────┐
│  dim_product │────│  fact_sales  │────│   dim_date   │
└──────────────┘    └──────┬───────┘    └──────────────┘
                           │
┌──────────────┐           │            ┌──────────────┐
│  dim_region  │───────────┘────────────│ dim_payment  │
└──────────────┘                        └──────────────┘
                    ┌──────────────┐
                    │ dim_category │
                    └──────────────┘
```

### Fact Table: `fact_sales`
| Column | Type | Description |
|--------|------|-------------|
| order_id | PK | Unique order identifier |
| customer_id | FK | Reference to dim_customer |
| product_id | FK | Reference to dim_product |
| date_key | FK | Reference to dim_date |
| region_id | FK | Reference to dim_region |
| payment_id | FK | Reference to dim_payment |
| quantity | INT | Units ordered |
| sales | DECIMAL | Revenue amount |
| profit | DECIMAL | Profit amount |
| discount | DECIMAL | Discount percentage |
| shipping_cost | DECIMAL | Shipping cost |

### Dimension Tables
- **dim_customer** — Customer demographics & segmentation
- **dim_product** — Product catalog & categorization
- **dim_category** — Product category hierarchy
- **dim_region** — Geographic regions
- **dim_date** — Calendar dimension (year, quarter, month, day)
- **dim_payment** — Payment methods

---

## SQL Analytics

### Query Categories

#### Revenue Analysis
- Monthly Revenue Trend (GROUP BY, DATE_FORMAT)
- Year-over-Year Growth (Window Functions, LAG)
- Revenue by Category (Multi-table JOINs)
- Revenue by Region (RANK, COUNT DISTINCT)

#### Customer Analysis
- Top Customers by Lifetime Value (DENSE_RANK)
- Customer Retention Segments (CTE, CASE)
- Segment Performance (Aggregation)
- Repeat Purchase Rate (Nested CTEs)

#### Product Analysis
- Top Products (Multi-JOIN, NULLIF)
- Underperforming Products (HAVING, CASE)
- Most Profitable (CTE, NTILE)
- Category Matrix (PARTITION BY)

#### Regional Analysis
- Regional Performance (Dual RANK windows)
- Monthly Trend (Cumulative SUM OVER)
- Lowest Performers (CROSS JOIN, CTE)
- Region-Category Matrix (Multi-PARTITION)

#### Operational Analysis
- Discount Impact Analysis
- Profit Margin by Category

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite 5 |
| Styling | Tailwind CSS 3 |
| Charts | Recharts |
| Utilities | clsx, date-fns |
| Export | Custom CSV/Excel/JSON |
| State | React Hooks |
| Theme | Dark/Light with localStorage |

---

## Installation

```bash
# Clone the repository
git clone https://github.com/febri1511/project3-E-Commerce-Data-Warehouse-SQL-Analytics.git

# Navigate to project
cd project3-E-Commerce-Data-Warehouse-SQL-Analytics

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Folder Structure

```
src/
├── assets/              # Static assets
├── components/          # React components
│   ├── Navbar.jsx          # Top navigation bar
│   ├── Sidebar.jsx         # Side navigation
│   ├── KPISection.jsx      # KPI metric cards
│   ├── RevenueAnalytics.jsx    # Revenue charts
│   ├── CustomerAnalytics.jsx   # Customer charts
│   ├── ProductAnalytics.jsx    # Product charts
│   ├── RegionalAnalytics.jsx   # Regional charts
│   ├── SQLQueryViewer.jsx      # SQL query display
│   ├── WarehouseSchema.jsx     # Data warehouse ERD
│   ├── ForecastChart.jsx       # Forecasting charts
│   ├── TransactionsTable.jsx   # Data table
│   ├── InsightsPanel.jsx       # Business insights
│   ├── FilterPanel.jsx         # Filter controls
│   ├── ExportButtons.jsx       # Export actions
│   └── Footer.jsx             # Footer component
├── data/
│   └── ecommerceData.js    # Dataset generator (10K transactions)
├── sql/
│   ├── revenueQueries.js   # Revenue SQL queries
│   ├── customerQueries.js  # Customer SQL queries
│   ├── productQueries.js   # Product SQL queries
│   └── regionalQueries.js  # Regional SQL queries
├── utils/
│   ├── analyticsUtils.js   # Analytics calculations
│   ├── sqlSimulation.js    # SQL simulation engine
│   ├── forecastUtils.js    # Forecasting algorithms
│   ├── filterUtils.js      # Filter logic
│   ├── exportUtils.js      # Export functions
│   └── insightGenerator.js # Insight generation
├── App.jsx              # Main application
├── main.jsx             # Entry point
└── index.css            # Global styles
```

---

## Key Performance Indicators (KPIs)

| KPI | Description |
|-----|-------------|
| Total Revenue | Sum of all sales transactions |
| Total Profit | Revenue minus costs |
| Total Orders | Count of unique orders |
| Total Customers | Unique customer count |
| Total Products | Unique products sold |
| Avg Order Value | Revenue / Orders |
| Retention Rate | Repeat customers / Total customers |
| Profit Margin | (Profit / Revenue) × 100 |
| Monthly Growth | Month-over-month revenue change |

---

## Dataset

- **10,000** transactions
- **2,000** customers
- **300** products
- **3** categories (Technology, Office Supplies, Furniture)
- **6** regions (Jakarta, Bogor, Bandung, Surabaya, Medan, Yogyakarta)
- **3** customer segments (Consumer, Corporate, Home Office)
- **4** payment methods (Credit Card, Bank Transfer, E-Wallet, COD)
- **Date range**: 2023-2024

---

## Skills Demonstrated

- SQL Analytics & Data Warehousing
- Business Intelligence & KPI Design
- Star Schema Modeling
- ETL Concepts (Extract, Transform, Load)
- Data Visualization & Dashboard Design
- React & Modern Frontend Development
- Responsive Web Design
- Clean Code Architecture

---

## Use Cases

This project is suitable for:
- **Data Analyst Portfolio** — Demonstrates SQL & analytics skills
- **BI Analyst Portfolio** — Shows dashboard & reporting capabilities
- **Full-Stack Portfolio** — Combines frontend with data engineering
- **Interview Preparation** — SQL query examples & explanations
- **Learning Reference** — Data warehouse concepts & implementation

---

## License

MIT License - feel free to use this project for your own portfolio.
