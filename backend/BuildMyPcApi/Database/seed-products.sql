USE BuildMyPcDb;

-- 1. Specifikimet e produkteve ekzistuese
UPDATE Products SET Socket = 'LGA1700', Wattage = 181 WHERE Name = 'Intel Core i5-14600K';
UPDATE Products SET Socket = 'AM5',     Wattage = 88  WHERE Name = 'Ryzen 5 7600';
UPDATE Products SET Wattage = 200, LengthMm = 267     WHERE Name = 'GeForce RTX 4070';
UPDATE Products SET Wattage = 145, LengthMm = 240     WHERE Name = 'GeForce RTX 5060';
UPDATE Products SET MemoryType = 'DDR5', MemorySlots = 2 WHERE Name = 'Corsair Vengeance 32GB DDR5';

-- 2. Produkte të reja
-- Category: 0=CPU, 1=Pllakë amë, 2=RAM, 3=GPU, 4=Ruajtje, 5=PSU, 6=Kuti, 7=Ftohës
INSERT INTO Products
    (Name, Brand, Category, Price, Stock, ImageUrl, Socket, MemoryType, MemorySlots, Wattage, FormFactor, LengthMm, HeightMm, IsActive, CreatedAt)
VALUES
-- CPU
('AMD Ryzen 7 7800X3D',            'AMD',          0, 449.99,  10, NULL, 'AM5',     NULL,   NULL, 120,  NULL,   NULL, NULL, 1, SYSUTCDATETIME()),
('Intel Core i9-14900K',           'Intel',        0, 589.99,   6, NULL, 'LGA1700', NULL,   NULL, 253,  NULL,   NULL, NULL, 1, SYSUTCDATETIME()),

-- Pllaka amë
('ASUS TUF Gaming B650-Plus',      'ASUS',         1, 199.99,   8, NULL, 'AM5',     'DDR5', 4,    NULL, 'ATX',  NULL, NULL, 1, SYSUTCDATETIME()),
('MSI PRO B760M-A DDR4',           'MSI',          1, 139.99,  10, NULL, 'LGA1700', 'DDR4', 4,    NULL, 'mATX', NULL, NULL, 1, SYSUTCDATETIME()),
('Gigabyte B650I Aorus Ultra',     'Gigabyte',     1, 259.99,   5, NULL, 'AM5',     'DDR5', 2,    NULL, 'ITX',  NULL, NULL, 1, SYSUTCDATETIME()),
('ASUS Prime Z790-P',              'ASUS',         1, 219.99,   7, NULL, 'LGA1700', 'DDR5', 4,    NULL, 'ATX',  NULL, NULL, 1, SYSUTCDATETIME()),

-- RAM
('Kingston Fury Beast 16GB DDR4',  'Kingston',     2,  44.99,  20, NULL, NULL,      'DDR4', 2,    NULL, NULL,   NULL, NULL, 1, SYSUTCDATETIME()),
('G.Skill Trident Z5 64GB DDR5',   'G.Skill',      2, 219.99,   6, NULL, NULL,      'DDR5', 4,    NULL, NULL,   NULL, NULL, 1, SYSUTCDATETIME()),

-- GPU
('AMD Radeon RX 7800 XT',          'AMD',          3, 499.99,   7, NULL, NULL,      NULL,   NULL, 263,  NULL,   280,  NULL, 1, SYSUTCDATETIME()),
('GeForce RTX 4090',               'NVIDIA',       3, 1799.99,  3, NULL, NULL,      NULL,   NULL, 450,  NULL,   336,  NULL, 1, SYSUTCDATETIME()),

-- Ruajtje
('Samsung 990 Pro 1TB',            'Samsung',      4, 109.99,  15, NULL, NULL,      NULL,   NULL, NULL, NULL,   NULL, NULL, 1, SYSUTCDATETIME()),
('Crucial MX500 1TB',              'Crucial',      4,  69.99,  20, NULL, NULL,      NULL,   NULL, NULL, NULL,   NULL, NULL, 1, SYSUTCDATETIME()),

-- PSU
('Corsair RM850x',                 'Corsair',      5, 139.99,  10, NULL, NULL,      NULL,   NULL, 850,  NULL,   NULL, NULL, 1, SYSUTCDATETIME()),
('Seasonic Focus GX-650',          'Seasonic',     5,  99.99,  10, NULL, NULL,      NULL,   NULL, 650,  NULL,   NULL, NULL, 1, SYSUTCDATETIME()),
('be quiet! System Power 10 450W', 'be quiet!',    5,  54.99,  12, NULL, NULL,      NULL,   NULL, 450,  NULL,   NULL, NULL, 1, SYSUTCDATETIME()),

-- Kuti
('Fractal Design North',           'Fractal',      6, 139.99,   6, NULL, NULL,      NULL,   NULL, NULL, 'ATX',  355,  170,  1, SYSUTCDATETIME()),
('NZXT H5 Flow',                   'NZXT',         6,  94.99,   9, NULL, NULL,      NULL,   NULL, NULL, 'ATX',  365,  165,  1, SYSUTCDATETIME()),
('Cooler Master NR200',            'Cooler Master',6,  99.99,   5, NULL, NULL,      NULL,   NULL, NULL, 'ITX',  330,  155,  1, SYSUTCDATETIME()),

-- Ftohës
('Arctic Freezer 36',              'Arctic',       7,  34.99,  25, NULL, 'AM4,AM5,LGA1700,LGA1851', NULL, NULL, 220, NULL, NULL, 159, 1, SYSUTCDATETIME()),
('Noctua NH-L9a-AM5',              'Noctua',       7,  54.99,   8, NULL, 'AM5',     NULL,   NULL, 65,   NULL,   NULL, 37,   1, SYSUTCDATETIME());

-- 3. Kontrollo
SELECT Id, Name, Category, Socket, MemoryType, MemorySlots, Wattage, FormFactor, LengthMm, HeightMm
FROM Products
WHERE IsActive = 1
ORDER BY Category, Name;