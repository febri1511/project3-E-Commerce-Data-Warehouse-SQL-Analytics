// E-Commerce Data Warehouse - Realistic Dataset Generator
// Generates 10,000 transactions, 2,000 customers, 300 products

const CATEGORIES = [
  { name: 'Technology', subCategories: ['Laptops', 'Smartphones', 'Tablets', 'Accessories', 'Monitors', 'Printers', 'Networking', 'Storage'] },
  { name: 'Office Supplies', subCategories: ['Paper', 'Pens', 'Binders', 'Envelopes', 'Labels', 'Fasteners', 'Art Supplies', 'Staplers'] },
  { name: 'Furniture', subCategories: ['Chairs', 'Tables', 'Bookcases', 'Desks', 'Cabinets', 'Furnishings', 'Storage Units', 'Office Sets'] }
];

const REGIONS = ['Jakarta', 'Bogor', 'Bandung', 'Surabaya', 'Medan', 'Yogyakarta'];

const SEGMENTS = ['Consumer', 'Corporate', 'Home Office'];

const PAYMENT_METHODS = ['Credit Card', 'Bank Transfer', 'E-Wallet', 'COD'];

const FIRST_NAMES = ['Ahmad', 'Budi', 'Citra', 'Dewi', 'Eko', 'Fitri', 'Galih', 'Hana', 'Irfan', 'Joko', 'Kartika', 'Lina', 'Muhammad', 'Nadia', 'Omar', 'Putri', 'Qori', 'Rina', 'Surya', 'Tina', 'Umar', 'Vina', 'Wawan', 'Xena', 'Yudi', 'Zahra', 'Arif', 'Bella', 'Cahya', 'Dimas', 'Eka', 'Fajar', 'Gilang', 'Hendra', 'Indah', 'Jihan', 'Kurnia', 'Laras', 'Malik', 'Nisa', 'Okta', 'Pandu', 'Rafi', 'Sari', 'Teguh', 'Ulfa', 'Vega', 'Wisnu', 'Yanti', 'Zaki'];

const LAST_NAMES = ['Santoso', 'Wijaya', 'Kusuma', 'Pratama', 'Hidayat', 'Nugraha', 'Saputra', 'Purnama', 'Ramadhan', 'Cahyadi', 'Setiawan', 'Wibowo', 'Hartono', 'Suryadi', 'Permana', 'Gunawan', 'Firmansyah', 'Adrianto', 'Budiman', 'Chandra', 'Darmawan', 'Effendi', 'Firdaus', 'Gunadi', 'Hakim', 'Iskandar', 'Julianto', 'Kurniawan', 'Laksono', 'Mulyadi'];

const PRODUCT_NAMES = {
  'Laptops': ['ProBook X1', 'ZenBook Ultra', 'ThinkPad Elite', 'MacBook Air M2', 'Surface Pro'],
  'Smartphones': ['Galaxy S24', 'iPhone 15 Pro', 'Pixel 8', 'OnePlus 12', 'Xiaomi 14'],
  'Tablets': ['iPad Air', 'Galaxy Tab S9', 'Surface Go', 'Lenovo Tab P12', 'Huawei MatePad'],
  'Accessories': ['Wireless Mouse', 'USB-C Hub', 'Webcam HD', 'Keyboard Mechanical', 'Headset Pro'],
  'Monitors': ['UltraWide 34"', 'Gaming 27" 4K', 'Professional 32"', 'Portable 15.6"', 'Curved 49"'],
  'Printers': ['LaserJet Pro', 'InkJet Color', 'All-in-One', 'Photo Printer', 'Label Printer'],
  'Networking': ['WiFi Router 6E', 'Mesh System', 'Network Switch', 'Range Extender', 'USB Adapter'],
  'Storage': ['SSD 1TB', 'External HDD 2TB', 'NAS Drive', 'USB Flash 128GB', 'Memory Card 256GB'],
  'Paper': ['A4 Premium', 'A3 Photo Paper', 'Colored Paper Set', 'Sticky Notes Pack', 'Legal Paper'],
  'Pens': ['Ballpoint Set', 'Gel Pen Pack', 'Fountain Pen', 'Marker Set', 'Highlighter Pack'],
  'Binders': ['Ring Binder A4', 'Presentation Folder', 'Document Case', 'Lever Arch File', 'Display Book'],
  'Envelopes': ['Business Envelope', 'Padded Mailer', 'Window Envelope', 'Catalog Envelope', 'Bubble Wrap'],
  'Labels': ['Address Labels', 'Shipping Labels', 'File Labels', 'Name Badges', 'Barcode Labels'],
  'Fasteners': ['Paper Clips Box', 'Staples Pack', 'Binder Clips', 'Push Pins', 'Rubber Bands'],
  'Art Supplies': ['Color Pencil Set', 'Sketch Pad', 'Watercolor Set', 'Drawing Pen Set', 'Canvas Board'],
  'Staplers': ['Heavy Duty Stapler', 'Mini Stapler', 'Electric Stapler', 'Staple Remover', 'Long Reach Stapler'],
  'Chairs': ['Ergonomic Chair', 'Executive Chair', 'Gaming Chair', 'Mesh Office Chair', 'Standing Desk Stool'],
  'Tables': ['Conference Table', 'Round Table', 'Folding Table', 'Coffee Table', 'Side Table'],
  'Bookcases': ['5-Shelf Bookcase', 'Glass Door Cabinet', 'Corner Shelf', 'Wall Mounted Shelf', 'Ladder Shelf'],
  'Desks': ['Standing Desk', 'L-Shaped Desk', 'Computer Desk', 'Writing Desk', 'Executive Desk'],
  'Cabinets': ['Filing Cabinet', 'Storage Cabinet', 'Pedestal Cabinet', 'Locker Cabinet', 'Display Cabinet'],
  'Furnishings': ['Desk Lamp', 'Floor Mat', 'Wall Clock', 'Picture Frame', 'Plant Pot'],
  'Storage Units': ['Shelving Unit', 'Cube Organizer', 'Drawer Unit', 'Tool Cabinet', 'Utility Cart'],
  'Office Sets': ['Complete Office Set', 'Starter Pack', 'Premium Bundle', 'Home Office Kit', 'Executive Suite']
};

function seededRandom(seed) {
  let s = seed;
  return function() {
    s = (s * 1664525 + 1013904223) & 0xFFFFFFFF;
    return (s >>> 0) / 0xFFFFFFFF;
  };
}

const random = seededRandom(42);

function randomInt(min, max) {
  return Math.floor(random() * (max - min + 1)) + min;
}

function randomChoice(arr) {
  return arr[Math.floor(random() * arr.length)];
}

function generateCustomers(count) {
  const customers = [];
  for (let i = 1; i <= count; i++) {
    const firstName = randomChoice(FIRST_NAMES);
    const lastName = randomChoice(LAST_NAMES);
    customers.push({
      customer_id: `CUST-${String(i).padStart(4, '0')}`,
      customer_name: `${firstName} ${lastName}`,
      segment: randomChoice(SEGMENTS),
      gender: random() > 0.5 ? 'Male' : 'Female',
      age: randomInt(18, 65),
      region: randomChoice(REGIONS),
      city: randomChoice(REGIONS),
      join_date: `2022-${String(randomInt(1, 12)).padStart(2, '0')}-${String(randomInt(1, 28)).padStart(2, '0')}`
    });
  }
  return customers;
}

function generateProducts(count) {
  const products = [];
  let id = 1;
  
  for (const category of CATEGORIES) {
    for (const subCategory of category.subCategories) {
      const productList = PRODUCT_NAMES[subCategory] || ['Product A', 'Product B', 'Product C', 'Product D', 'Product E'];
      for (const productName of productList) {
        if (id > count) break;
        
        let basePrice;
        if (category.name === 'Technology') basePrice = randomInt(500000, 25000000);
        else if (category.name === 'Furniture') basePrice = randomInt(300000, 8000000);
        else basePrice = randomInt(15000, 500000);
        
        products.push({
          product_id: `PROD-${String(id).padStart(4, '0')}`,
          product_name: productName,
          category: category.name,
          sub_category: subCategory,
          base_price: basePrice,
          cost_ratio: 0.5 + random() * 0.3
        });
        id++;
      }
    }
  }
  return products.slice(0, count);
}

function generateTransactions(count, customers, products) {
  const transactions = [];
  
  for (let i = 1; i <= count; i++) {
    const customer = randomChoice(customers);
    const product = randomChoice(products);
    const quantity = randomInt(1, 5);
    const discount = randomChoice([0, 0, 0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3]);
    const sales = Math.round(product.base_price * quantity * (1 - discount));
    const cost = Math.round(product.base_price * product.cost_ratio * quantity);
    const profit = sales - cost;
    const shippingCost = randomInt(10000, 100000);
    
    const year = randomChoice([2023, 2023, 2023, 2024, 2024, 2024, 2024]);
    const month = randomInt(1, 12);
    const day = randomInt(1, 28);
    const orderDate = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    
    transactions.push({
      order_id: `ORD-${String(i).padStart(5, '0')}`,
      customer_id: customer.customer_id,
      customer_name: customer.customer_name,
      customer_segment: customer.segment,
      gender: customer.gender,
      age: customer.age,
      product_id: product.product_id,
      product_name: product.product_name,
      category: product.category,
      sub_category: product.sub_category,
      region: customer.region,
      city: customer.city,
      order_date: orderDate,
      quantity,
      sales,
      profit,
      discount,
      shipping_cost: shippingCost,
      payment_method: randomChoice(PAYMENT_METHODS)
    });
  }
  
  return transactions;
}

// Generate data
export const customers = generateCustomers(2000);
export const products = generateProducts(300);
export const transactions = generateTransactions(10000, customers, products);

// Dimension tables for Data Warehouse
export const dimCustomer = customers.map(c => ({
  customer_id: c.customer_id,
  customer_name: c.customer_name,
  segment: c.segment,
  gender: c.gender,
  age: c.age,
  region: c.region,
  city: c.city
}));

export const dimProduct = products.map(p => ({
  product_id: p.product_id,
  product_name: p.product_name,
  category: p.category,
  sub_category: p.sub_category,
  base_price: p.base_price
}));

export const dimCategory = CATEGORIES.map((c, i) => ({
  category_id: i + 1,
  category_name: c.name,
  sub_categories: c.subCategories
}));

export const dimRegion = REGIONS.map((r, i) => ({
  region_id: i + 1,
  region_name: r,
  country: 'Indonesia'
}));

export const dimDate = (() => {
  const dates = [];
  for (let year = 2023; year <= 2024; year++) {
    for (let month = 1; month <= 12; month++) {
      for (let day = 1; day <= 28; day++) {
        const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const d = new Date(year, month - 1, day);
        dates.push({
          date_key: dateStr,
          year,
          quarter: Math.ceil(month / 3),
          month,
          month_name: d.toLocaleString('en', { month: 'long' }),
          day,
          day_of_week: d.toLocaleString('en', { weekday: 'long' })
        });
      }
    }
  }
  return dates;
})();

export const dimPayment = PAYMENT_METHODS.map((p, i) => ({
  payment_id: i + 1,
  payment_method: p
}));

export const factSales = transactions.map(t => ({
  order_id: t.order_id,
  customer_id: t.customer_id,
  product_id: t.product_id,
  date_key: t.order_date,
  region: t.region,
  payment_method: t.payment_method,
  quantity: t.quantity,
  sales: t.sales,
  profit: t.profit,
  discount: t.discount,
  shipping_cost: t.shipping_cost
}));

export default {
  transactions,
  customers,
  products,
  dimCustomer,
  dimProduct,
  dimCategory,
  dimRegion,
  dimDate,
  dimPayment,
  factSales
};
