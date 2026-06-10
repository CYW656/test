CREATE TABLE IF NOT EXISTS transactions (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    category VARCHAR(100) NOT NULL,
    type VARCHAR(16) NOT NULL,
    amount DECIMAL(12, 2) NOT NULL,
    transaction_date DATE NOT NULL,
    note VARCHAR(255),
    created_at DATETIME NOT NULL,
    updated_at DATETIME NOT NULL
);

CREATE TABLE IF NOT EXISTS users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(100) NOT NULL,
    display_name VARCHAR(100) NOT NULL
);

INSERT INTO transactions (category, type, amount, transaction_date, note, created_at, updated_at)
SELECT '工资', 'INCOME', 12000.00, CURDATE(), '月薪到账', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM transactions);

INSERT INTO users (username, password, display_name)
SELECT 'admin', '123456', '系统管理员'
WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = 'admin');
