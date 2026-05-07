import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import db from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

const parseBoolean = (value) => value === 1 || value === true || value === 'true';

const mapOrder = (order) => ({
  ...order,
  items: order.items ? JSON.parse(order.items) : [],
});

const mapProduct = (product) => ({
  ...product,
  quantity: Number(product.quantity) || 0,
  isNew: Boolean(product.isNew),
  inStock: Boolean(product.inStock),
});

const mapEnquiry = (enquiry) => ({
  ...enquiry,
  resolved: parseBoolean(enquiry.resolved),
});

const mapSale = (sale) => ({
  ...sale,
  amount: Number(sale.amount),
});

const mapPurchase = (purchase) => ({
  ...purchase,
  amount: Number(purchase.amount),
});

const dbAll = (query, params = []) => {
  return new Promise((resolve, reject) => {
    db.all(query, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
};

const dbGet = (query, params = []) => {
  return new Promise((resolve, reject) => {
    db.get(query, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
};

const dbRun = (query, params = []) => {
  return new Promise((resolve, reject) => {
    db.run(query, params, function(err) {
      if (err) reject(err);
      else resolve({ lastID: this.lastID, changes: this.changes });
    });
  });
};

const deductProductQuantity = async (items) => {
  if (!Array.isArray(items)) return;

  for (const item of items) {
    const quantity = Number(item.quantity) || 0;
    const productId = Number(item.id);
    if (!productId || quantity <= 0) continue;

    await dbRun(
      `UPDATE products
         SET quantity = MAX(quantity - ?, 0),
             inStock = CASE WHEN quantity - ? > 0 THEN 1 ELSE 0 END
       WHERE id = ?`,
      [quantity, quantity, productId]
    );
  }
};

const validateOrder = (body) => {
  return (
    body &&
    body.name &&
    body.phone &&
    body.address &&
    Array.isArray(body.items) &&
    typeof body.total === 'number'
  );
};

const validateEnquiry = (body) => {
  return body && body.name && body.phone && body.message;
};

const validateSale = (body) => {
  return body && body.customer && typeof body.amount === 'number';
};

const validatePurchase = (body) => {
  return body && body.supplier && typeof body.amount === 'number';
};

const generateSlug = (name) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const validateCategory = (body) => {
  return body && body.name && typeof body.name === 'string';
};

const validateProduct = (body) => {
  return body && body.name && typeof body.price === 'number' && body.category;
};

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/categories', async (_req, res) => {
  try {
    const categories = await dbAll('SELECT id, name, slug FROM categories ORDER BY id');
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.post('/api/categories', async (req, res) => {
  const category = req.body;
  if (!validateCategory(category)) {
    return res.status(400).json({ error: 'Invalid category payload' });
  }

  const slug = category.slug ? generateSlug(category.slug) : generateSlug(category.name);

  try {
    const result = await dbRun(
      'INSERT INTO categories (name, slug) VALUES (?, ?)',
      [category.name, slug]
    );

    const newCategory = {
      id: result.lastID,
      name: category.name,
      slug,
    };

    res.status(201).json(newCategory);
  } catch (error) {
    if (error.message && error.message.includes('UNIQUE constraint failed')) {
      return res.status(409).json({ error: 'Category slug already exists' });
    }
    res.status(500).json({ error: 'Database error' });
  }
});

app.put('/api/categories/:id', async (req, res) => {
  const id = Number(req.params.id);
  const category = req.body;
  if (!validateCategory(category)) {
    return res.status(400).json({ error: 'Invalid category payload' });
  }

  const slug = category.slug ? generateSlug(category.slug) : generateSlug(category.name);

  try {
    const existing = await dbGet('SELECT id FROM categories WHERE id = ?', [id]);
    if (!existing) {
      return res.status(404).json({ error: 'Category not found' });
    }

    await dbRun('UPDATE categories SET name = ?, slug = ? WHERE id = ?', [category.name, slug, id]);

    res.json({ id, name: category.name, slug });
  } catch (error) {
    if (error.message && error.message.includes('UNIQUE constraint failed')) {
      return res.status(409).json({ error: 'Category slug already exists' });
    }
    res.status(500).json({ error: 'Database error' });
  }
});

app.delete('/api/categories/:id', async (req, res) => {
  const id = Number(req.params.id);

  try {
    const product = await dbGet('SELECT id FROM products WHERE categoryId = ? LIMIT 1', [id]);
    if (product) {
      return res.status(400).json({ error: 'Cannot delete category with products assigned' });
    }

    const result = await dbRun('DELETE FROM categories WHERE id = ?', [id]);
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Category not found' });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.get('/api/products', async (_req, res) => {
  try {
    const products = await dbAll(
      `SELECT p.id,
              p.name,
              c.name AS category,
              p.price,
              p.originalPrice,
              p.discount,
              p.image,
              p.description,
              p.quantity,
              p.isNew,
              p.inStock
       FROM products p
       LEFT JOIN categories c ON p.categoryId = c.id
       ORDER BY p.id`
    );
    res.json(products.map(mapProduct));
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.post('/api/products', async (req, res) => {
  const product = req.body;
  if (!validateProduct(product)) {
    return res.status(400).json({ error: 'Invalid product payload' });
  }

  try {
    const category = await dbGet('SELECT id FROM categories WHERE name = ?', [product.category]);
    if (!category) {
      return res.status(400).json({ error: 'Invalid category' });
    }

    const result = await dbRun(
      'INSERT INTO products (name, categoryId, price, originalPrice, discount, image, description, quantity, isNew, inStock) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [product.name, category.id, product.price, product.originalPrice ?? null, product.discount ?? null, product.image ?? null, product.description ?? null, product.quantity ?? 0, product.isNew ? 1 : 0, product.inStock ? 1 : 0]
    );

    const newProduct = {
      id: result.lastID,
      name: product.name,
      category: product.category,
      price: product.price,
      originalPrice: product.originalPrice ?? null,
      discount: product.discount ?? null,
      image: product.image ?? null,
      description: product.description ?? null,
      quantity: product.quantity ?? 0,
      isNew: product.isNew ? 1 : 0,
      inStock: product.inStock ? 1 : 0,
    };

    res.status(201).json(mapProduct(newProduct));
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.post('/api/products/batch', async (req, res) => {
  const products = req.body;
  if (!Array.isArray(products)) {
    return res.status(400).json({ error: 'Expected array of products' });
  }

  try {
    const results = [];
    for (const product of products) {
      if (!validateProduct(product)) {
        continue; // skip invalid
      }

      const category = await dbGet('SELECT id FROM categories WHERE name = ?', [product.category]);
      if (!category) continue;

      const result = await dbRun(
        'INSERT OR IGNORE INTO products (name, categoryId, price, originalPrice, discount, image, description, quantity, isNew, inStock) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [product.name, category.id, product.price, product.originalPrice ?? null, product.discount ?? null, product.image ?? null, product.description ?? null, product.quantity ?? 0, product.isNew ? 1 : 0, product.inStock ? 1 : 0]
      );

      if (result.lastID) {
        results.push(result.lastID);
      }
    }

    res.status(201).json({ inserted: results.length });
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.put('/api/products/:id', async (req, res) => {
  const id = Number(req.params.id);
  const update = req.body;

  try {
    const product = await dbGet('SELECT * FROM products WHERE id = ?', [id]);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const category = update.category ? await dbGet('SELECT id FROM categories WHERE name = ?', [update.category]) : null;
    const updatedProduct = {
      ...product,
      ...update,
      categoryId: category ? category.id : product.categoryId,
    };

    await dbRun(
      'UPDATE products SET name = ?, categoryId = ?, price = ?, originalPrice = ?, discount = ?, image = ?, description = ?, quantity = ?, isNew = ?, inStock = ? WHERE id = ?',
      [updatedProduct.name, updatedProduct.categoryId, updatedProduct.price, updatedProduct.originalPrice ?? null, updatedProduct.discount ?? null, updatedProduct.image ?? null, updatedProduct.description ?? null, updatedProduct.quantity ?? 0, updatedProduct.isNew ? 1 : 0, updatedProduct.inStock ? 1 : 0, id]
    );

    res.json(mapProduct(updatedProduct));
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.delete('/api/products/:id', async (req, res) => {
  const id = Number(req.params.id);

  try {
    const result = await dbRun('DELETE FROM products WHERE id = ?', [id]);
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.get('/api/orders', async (_req, res) => {
  try {
    const orders = await dbAll('SELECT * FROM orders ORDER BY date DESC');
    res.json(orders.map(mapOrder));
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.post('/api/orders', async (req, res) => {
  const order = req.body;
  if (!validateOrder(order)) {
    return res.status(400).json({ error: 'Invalid order payload' });
  }

  try {
    const items = JSON.stringify(order.items);
    const createdAt = order.date || new Date().toISOString();
    const status = order.status || 'pending';

    const result = await dbRun(
      'INSERT INTO orders (date, name, phone, address, items, total, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [createdAt, order.name, order.phone, order.address, items, order.total, status]
    );

    const newOrder = {
      id: result.lastID,
      date: createdAt,
      name: order.name,
      phone: order.phone,
      address: order.address,
      items: order.items,
      total: order.total,
      status,
    };

    res.status(201).json(newOrder);
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.put('/api/orders/:id', async (req, res) => {
  const id = Number(req.params.id);
  const update = req.body;

  try {
    const order = await dbGet('SELECT * FROM orders WHERE id = ?', [id]);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    const updatedOrder = {
      ...order,
      ...update,
      items: update.items ? JSON.stringify(update.items) : order.items,
      date: order.date,
      total: update.total !== undefined ? update.total : order.total,
      status: update.status || order.status,
    };

    await dbRun(
      'UPDATE orders SET name = ?, phone = ?, address = ?, items = ?, total = ?, status = ? WHERE id = ?',
      [updatedOrder.name, updatedOrder.phone, updatedOrder.address, updatedOrder.items, updatedOrder.total, updatedOrder.status, id]
    );

    if (order.status !== 'delivered' && updatedOrder.status === 'delivered') {
      const existingSale = await dbGet('SELECT id FROM sales WHERE orderId = ?', [id]);

      if (!existingSale) {
        await dbRun(
          'INSERT INTO sales (orderId, customer, amount, status, date) VALUES (?, ?, ?, ?, ?)',
          [id, updatedOrder.name, updatedOrder.total, 'completed', new Date().toISOString()]
        );
      }

      const orderItems = updatedOrder.items ? JSON.parse(updatedOrder.items) : [];
      await deductProductQuantity(orderItems);
    }

    res.json(mapOrder(updatedOrder));
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.get('/api/enquiries', async (_req, res) => {
  try {
    const enquiries = await dbAll('SELECT * FROM enquiries ORDER BY date DESC');
    res.json(enquiries.map(mapEnquiry));
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.post('/api/enquiries', async (req, res) => {
  const enquiry = req.body;
  if (!validateEnquiry(enquiry)) {
    return res.status(400).json({ error: 'Invalid enquiry payload' });
  }

  try {
    const createdAt = enquiry.date || new Date().toISOString();
    const resolved = enquiry.resolved ? 1 : 0;

    const result = await dbRun(
      'INSERT INTO enquiries (name, phone, message, date, resolved) VALUES (?, ?, ?, ?, ?)',
      [enquiry.name, enquiry.phone, enquiry.message, createdAt, resolved]
    );

    res.status(201).json({
      id: result.lastID,
      name: enquiry.name,
      phone: enquiry.phone,
      message: enquiry.message,
      date: createdAt,
      resolved: Boolean(resolved),
    });
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.put('/api/enquiries/:id', async (req, res) => {
  const id = Number(req.params.id);
  const update = req.body;

  try {
    const enquiry = await dbGet('SELECT * FROM enquiries WHERE id = ?', [id]);

    if (!enquiry) {
      return res.status(404).json({ error: 'Enquiry not found' });
    }

    const updatedEnquiry = {
      ...enquiry,
      ...update,
      resolved: update.resolved !== undefined ? (update.resolved ? 1 : 0) : enquiry.resolved,
    };

    await dbRun(
      'UPDATE enquiries SET name = ?, phone = ?, message = ?, date = ?, resolved = ? WHERE id = ?',
      [updatedEnquiry.name, updatedEnquiry.phone, updatedEnquiry.message, updatedEnquiry.date, updatedEnquiry.resolved, id]
    );

    res.json(mapEnquiry(updatedEnquiry));
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.delete('/api/enquiries/:id', async (req, res) => {
  const id = Number(req.params.id);

  try {
    const result = await dbRun('DELETE FROM enquiries WHERE id = ?', [id]);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Enquiry not found' });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.get('/api/sales', async (_req, res) => {
  try {
    const sales = await dbAll('SELECT * FROM sales ORDER BY date DESC');
    res.json(sales.map(mapSale));
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.post('/api/sales', async (req, res) => {
  const sale = req.body;
  if (!validateSale(sale)) {
    return res.status(400).json({ error: 'Invalid sale payload' });
  }

  try {
    const createdAt = sale.date || new Date().toISOString();

    const result = await dbRun(
      'INSERT INTO sales (orderId, customer, amount, status, date) VALUES (?, ?, ?, ?, ?)',
      [sale.orderId ?? null, sale.customer, sale.amount, sale.status || 'completed', createdAt]
    );

    res.status(201).json({
      id: result.lastID,
      orderId: sale.orderId ?? null,
      customer: sale.customer,
      amount: sale.amount,
      status: sale.status || 'completed',
      date: createdAt,
    });
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.put('/api/sales/:id', async (req, res) => {
  const id = Number(req.params.id);
  const update = req.body;

  try {
    const sale = await dbGet('SELECT * FROM sales WHERE id = ?', [id]);

    if (!sale) {
      return res.status(404).json({ error: 'Sale not found' });
    }

    const updatedSale = { ...sale, ...update };

    await dbRun(
      'UPDATE sales SET orderId = ?, customer = ?, amount = ?, status = ?, date = ? WHERE id = ?',
      [updatedSale.orderId ?? null, updatedSale.customer, updatedSale.amount, updatedSale.status, updatedSale.date, id]
    );

    res.json(mapSale(updatedSale));
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.delete('/api/sales/:id', async (req, res) => {
  const id = Number(req.params.id);

  try {
    const result = await dbRun('DELETE FROM sales WHERE id = ?', [id]);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Sale not found' });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.get('/api/purchases', async (_req, res) => {
  try {
    const purchases = await dbAll('SELECT * FROM purchases ORDER BY date DESC');
    res.json(purchases.map(mapPurchase));
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.post('/api/purchases', async (req, res) => {
  const purchase = req.body;
  if (!validatePurchase(purchase)) {
    return res.status(400).json({ error: 'Invalid purchase payload' });
  }

  try {
    const createdAt = purchase.date || new Date().toISOString();

    const result = await dbRun(
      'INSERT INTO purchases (supplier, amount, date) VALUES (?, ?, ?)',
      [purchase.supplier, purchase.amount, createdAt]
    );

    res.status(201).json({
      id: result.lastID,
      supplier: purchase.supplier,
      amount: purchase.amount,
      date: createdAt,
    });
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.put('/api/purchases/:id', async (req, res) => {
  const id = Number(req.params.id);
  const update = req.body;

  try {
    const purchase = await dbGet('SELECT * FROM purchases WHERE id = ?', [id]);

    if (!purchase) {
      return res.status(404).json({ error: 'Purchase not found' });
    }

    const updatedPurchase = { ...purchase, ...update };

    await dbRun(
      'UPDATE purchases SET supplier = ?, amount = ?, date = ? WHERE id = ?',
      [updatedPurchase.supplier, updatedPurchase.amount, updatedPurchase.date, id]
    );

    res.json(mapPurchase(updatedPurchase));
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.delete('/api/purchases/:id', async (req, res) => {
  const id = Number(req.params.id);

  try {
    const result = await dbRun('DELETE FROM purchases WHERE id = ?', [id]);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Purchase not found' });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log(`Backend API listening on http://localhost:${PORT}`);
})
.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Please terminate the process using that port or run with a different PORT.`);
    console.error('Suggestion: PORT=5001 npm run backend');
    process.exit(1);
  } else {
    throw err;
  }
});
