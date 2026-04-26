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
