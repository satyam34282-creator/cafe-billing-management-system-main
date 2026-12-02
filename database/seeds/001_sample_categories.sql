INSERT INTO categories (name)
SELECT 'Hot Coffee' WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Hot Coffee');

INSERT INTO categories (name)
SELECT 'Tea' WHERE NOT EXISTS (SELECT 1 FROM categories WHERE name = 'Tea');
