CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'ADMIN',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS coins (
    id SERIAL PRIMARY KEY,
    code VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    price DECIMAL(12, 2) NOT NULL,
    stock_quantity INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO users (username, password, role) 
VALUES ('admin', '$2a$10$wN8uN/H1d8W2O1Pz.y0c7e2d9a3b4c5d6e7f8g9h0i1j2k3l4', 'ADMIN')
ON CONFLICT (username) DO NOTHING;

INSERT INTO coins (code, name, category, price, stock_quantity) VALUES
('GOLD-001', 'Gold Eagle 1oz', 'Gold', 2500.00, 10),
('SILV-001', 'Silver Maple Leaf 1oz', 'Silver', 35.50, 50),
('COMM-001', 'Commemorative Thai Baht', 'Rare', 150.00, 5);
