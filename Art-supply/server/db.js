import sqlite3 from 'sqlite3';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { categories, products } from './data.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STORE_DIR = path.join(__dirname, 'data', 'store');
const DB_FILE = path.join(STORE_DIR, 'app.db');

if (!fs.existsSync(STORE_DIR)) {
  fs.mkdirSync(STORE_DIR, { recursive: true });
}

const db = new sqlite3.Database(DB_FILE);

db.serialize(() => {
  db.run(`PRAGMA foreign_keys = ON`);

  db.run(`
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      categoryId INTEGER,
      price REAL NOT NULL,
      originalPrice REAL,
      discount REAL,
      image TEXT,
      description TEXT,
      quantity INTEGER NOT NULL DEFAULT 0,
      isNew INTEGER NOT NULL DEFAULT 0,
      inStock INTEGER NOT NULL DEFAULT 1,
      FOREIGN KEY(categoryId) REFERENCES categories(id)
    )
  `);

  db.all(`PRAGMA table_info(products)`, (err, columns) => {
    if (err) {
      throw err;
    }
    const hasQuantity = columns.some((col) => col.name === 'quantity');
    if (!hasQuantity) {
      db.run(`ALTER TABLE products ADD COLUMN quantity INTEGER NOT NULL DEFAULT 0`);
    }
  });

  db.run(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY,
      date TEXT NOT NULL,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      address TEXT NOT NULL,
      items TEXT NOT NULL,
      total REAL NOT NULL,
      status TEXT NOT NULL
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      message TEXT NOT NULL,
      date TEXT NOT NULL,
      resolved INTEGER NOT NULL DEFAULT 0
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS sales (
      id INTEGER PRIMARY KEY,
      orderId INTEGER,
      customer TEXT NOT NULL,
      amount REAL NOT NULL,
      status TEXT NOT NULL,
      date TEXT NOT NULL,
      FOREIGN KEY(orderId) REFERENCES orders(id)
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS purchases (
      id INTEGER PRIMARY KEY,
      supplier TEXT NOT NULL,
      amount REAL NOT NULL,
      date TEXT NOT NULL
    )
  `);

  // Seed categories
  const insertCategory = db.prepare(
    `INSERT OR IGNORE INTO categories (id, name, slug) VALUES (?, ?, ?)`
  );
  for (const category of categories) {
    insertCategory.run(category.id, category.name, category.slug);
  }
  insertCategory.finalize();

  // NOTE: Product seeding disabled - products are only added through admin interface
  // If you want to restore default products, uncomment the code below:
  /*
  const insertProduct = db.prepare(
    `INSERT OR IGNORE INTO products (id, name, categoryId, price, originalPrice, discount, image, description, quantity, isNew, inStock)
     VALUES (?, ?, (SELECT id FROM categories WHERE name = ?), ?, ?, ?, ?, ?, ?, ?, ?)`
  );

  for (const product of products) {
    insertProduct.run(
      product.id,
      product.name,
      product.category,
      product.price,
      product.originalPrice ?? null,
      product.discount ?? null,
      product.image ?? null,
      product.description ?? null,
      product.quantity ?? 0,
      product.isNew ? 1 : 0,
      product.inStock ? 1 : 0
    );
  }

  insertProduct.finalize();
  */
});

export default db;
