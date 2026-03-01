-- Seed data for Multi-Agent Delivery Platform

INSERT INTO customers (name, missed_deliveries, preferred_time_window, success_rate) VALUES
('Alice Johnson', 1, '09:00-12:00', 0.92),
('Bob Smith', 3, '14:00-18:00', 0.75),
('Carol Williams', 0, '10:00-15:00', 0.98),
('David Brown', 5, '08:00-11:00', 0.60),
('Eve Davis', 2, '12:00-16:00', 0.82),
('Frank Miller', 0, '09:00-17:00', 0.95),
('Grace Wilson', 4, '15:00-19:00', 0.68),
('Henry Moore', 1, '10:00-14:00', 0.88),
('Ivy Taylor', 2, '11:00-15:00', 0.80),
('Jack Anderson', 0, '09:00-13:00', 0.96);

INSERT INTO sellers (name, avg_prep_time, delay_rate) VALUES
('QuickBite Restaurant', 15.0, 0.08),
('Fresh Market Store', 25.0, 0.12),
('TechGadgets Hub', 5.0, 0.05),
('Home Essentials', 20.0, 0.18),
('Gourmet Kitchen', 35.0, 0.22);

INSERT INTO drivers (name, on_time_rate, cancellation_rate, success_rate) VALUES
('Mike R.', 0.95, 0.02, 0.96),
('Sarah L.', 0.88, 0.05, 0.90),
('Tom K.', 0.78, 0.10, 0.82),
('Lisa M.', 0.92, 0.03, 0.94),
('James P.', 0.85, 0.07, 0.87),
('Amy W.', 0.97, 0.01, 0.98),
('Chris D.', 0.70, 0.15, 0.72),
('Nina S.', 0.90, 0.04, 0.91);
