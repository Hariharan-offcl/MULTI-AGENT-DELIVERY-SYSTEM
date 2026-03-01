-- Multi-Agent Delivery Intelligence Platform
-- Database Schema

CREATE TABLE IF NOT EXISTS customers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    missed_deliveries INT DEFAULT 0,
    preferred_time_window VARCHAR(50) DEFAULT '09:00-17:00',
    success_rate FLOAT DEFAULT 0.85,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS sellers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    avg_prep_time FLOAT DEFAULT 30.0,
    delay_rate FLOAT DEFAULT 0.15,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS drivers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    on_time_rate FLOAT DEFAULT 0.90,
    cancellation_rate FLOAT DEFAULT 0.05,
    success_rate FLOAT DEFAULT 0.92,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
    id SERIAL PRIMARY KEY,
    customer_id INT REFERENCES customers(id),
    seller_id INT REFERENCES sellers(id),
    driver_id INT REFERENCES drivers(id),
    customer_score FLOAT,
    seller_score FLOAT,
    driver_score FLOAT,
    route_score FLOAT,
    confidence_score FLOAT,
    final_decision VARCHAR(50),
    reasoning TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
