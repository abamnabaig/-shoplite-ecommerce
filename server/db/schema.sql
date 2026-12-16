CREATE TABLE IF NOT EXISTS products (
id SERIAL PRIMARY KEY, title VARCHAR(100) NOT NULL CHECK(char_length(title)>=3),
description TEXT, price NUMERIC(10,2) NOT NULL CHECK(price>0),
category VARCHAR(20) NOT NULL CHECK(category IN ('electronics','clothing','books','home','sports')),
image TEXT NOT NULL, stock INTEGER NOT NULL DEFAULT 0 CHECK(stock>=0),
rating NUMERIC(2,1) NOT NULL DEFAULT 0 CHECK(rating BETWEEN 0 AND 5),
created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW());
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_price ON products(price);
