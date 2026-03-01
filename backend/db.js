/**
 * Express API Gateway — Database Connection
 * Uses pg pool for PostgreSQL, falls back to in-memory SQLite-like store
 */
const { Pool } = require('pg');
require('dotenv').config();

// Check if PostgreSQL is configured
const usePG = process.env.DATABASE_URL || process.env.PG_HOST;

let pool = null;
let inMemoryOrders = [];

if (usePG) {
  pool = new Pool({
    connectionString: process.env.DATABASE_URL || undefined,
    host: process.env.PG_HOST || 'localhost',
    port: parseInt(process.env.PG_PORT || '5432'),
    database: process.env.PG_DATABASE || 'delivery_system',
    user: process.env.PG_USER || 'postgres',
    password: process.env.PG_PASSWORD || 'postgres',
  });
}

/**
 * Initialize database tables (if using PostgreSQL)
 */
async function initDB() {
  if (!pool) {
    console.log('📦 Using in-memory storage (no PostgreSQL configured)');
    return;
  }

  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id SERIAL PRIMARY KEY,
        customer_score FLOAT,
        seller_score FLOAT,
        driver_score FLOAT,
        route_score FLOAT,
        confidence_score FLOAT,
        final_decision VARCHAR(50),
        reasoning TEXT,
        input_data JSONB,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('🗄️  PostgreSQL connected and tables ready');
  } catch (err) {
    console.log('⚠️  PostgreSQL not available, falling back to in-memory storage');
    console.log('   Error:', err.message);
    pool = null;
  }
}

/**
 * Save an order evaluation result
 */
async function saveOrder(orderData) {
  if (pool) {
    const result = await pool.query(
      `INSERT INTO orders (customer_score, seller_score, driver_score, route_score,
        confidence_score, final_decision, reasoning, input_data)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [
        orderData.customer_score,
        orderData.seller_score,
        orderData.driver_score,
        orderData.route_score,
        orderData.confidence_score,
        orderData.final_decision,
        orderData.reasoning,
        JSON.stringify(orderData.input_data || {})
      ]
    );
    return result.rows[0];
  } else {
    const order = {
      id: inMemoryOrders.length + 1,
      ...orderData,
      created_at: new Date().toISOString()
    };
    inMemoryOrders.unshift(order);
    return order;
  }
}

/**
 * Get all orders
 */
async function getOrders(limit = 50) {
  if (pool) {
    const result = await pool.query(
      'SELECT * FROM orders ORDER BY created_at DESC LIMIT $1',
      [limit]
    );
    return result.rows;
  } else {
    return inMemoryOrders.slice(0, limit);
  }
}

module.exports = { initDB, saveOrder, getOrders };
