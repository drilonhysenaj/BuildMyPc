-- BuildMyPC: produktet testuese (25 produkte, me specifikime dhe foto)
-- Ekzekutoje NJË herë në një databazë të re, pas `dotnet ef database update`.
-- Category: 0=CPU, 1=Pllakë amë, 2=RAM, 3=GPU, 4=Ruajtje, 5=PSU, 6=Kuti, 7=Ftohës

USE BuildMyPcDb;

INSERT INTO Products
    (Name, Brand, Category, Price, Stock, ImageUrl, Socket, MemoryType, MemorySlots, Wattage, FormFactor, LengthMm, HeightMm, IsActive, CreatedAt)
VALUES
-- CPU
('Ryzen 5 7600',                   'AMD',           0,  199.99, 15, '/products/ryzen-5-7600.png',               'AM5',     NULL,   NULL, 88,   NULL,   NULL, NULL, 1, SYSUTCDATETIME()),
('AMD Ryzen 7 7800X3D',            'AMD',           0,  449.99, 10, '/products/ryzen-7-7800x3d.png',            'AM5',     NULL,   NULL, 120,  NULL,   NULL, NULL, 1, SYSUTCDATETIME()),
('Intel Core i5-14600K',           'Intel',         0,  319.99, 15, '/products/core-i5-14600k.png',             'LGA1700', NULL,   NULL, 181,  NULL,   NULL, NULL, 1, SYSUTCDATETIME()),
('Intel Core i9-14900K',           'Intel',         0,  589.99,  6, '/products/core-i9-14900k.png',             'LGA1700', NULL,   NULL, 253,  NULL,   NULL, NULL, 1, SYSUTCDATETIME()),

-- Pllaka amë
('ASUS TUF Gaming B650-Plus',      'ASUS',          1,  199.99,  8, '/products/asus-tuf-b650-plus.png',         'AM5',     'DDR5', 4,    NULL, 'ATX',  NULL, NULL, 1, SYSUTCDATETIME()),
('MSI PRO B760M-A DDR4',           'MSI',           1,  139.99, 10, '/products/msi-pro-b760m-a.png',            'LGA1700', 'DDR4', 4,    NULL, 'mATX', NULL, NULL, 1, SYSUTCDATETIME()),
('Gigabyte B650I Aorus Ultra',     'Gigabyte',      1,  259.99,  5, '/products/gigabyte-b650i-aorus-ultra.png', 'AM5',     'DDR5', 2,    NULL, 'ITX',  NULL, NULL, 1, SYSUTCDATETIME()),
('ASUS Prime Z790-P',              'ASUS',          1,  219.99,  7, '/products/asus-prime-z790-p.png',          'LGA1700', 'DDR5', 4,    NULL, 'ATX',  NULL, NULL, 1, SYSUTCDATETIME()),

-- RAM
('Corsair Vengeance 32GB DDR5',    'Corsair',       2,  100.90, 13, '/products/corsair-vengeance-ddr5.png',     NULL,      'DDR5', 2,    NULL, NULL,   NULL, NULL, 1, SYSUTCDATETIME()),
('Kingston Fury Beast 16GB DDR4',  'Kingston',      2,   44.99, 20, '/products/kingston-fury-beast-ddr4.png',   NULL,      'DDR4', 2,    NULL, NULL,   NULL, NULL, 1, SYSUTCDATETIME()),
('G.Skill Trident Z5 64GB DDR5',   'G.Skill',       2,  219.99,  6, '/products/gskill-trident-z5.png',          NULL,      'DDR5', 4,    NULL, NULL,   NULL, NULL, 1, SYSUTCDATETIME()),

-- GPU
('GeForce RTX 4070',               'NVIDIA',        3,  599.99,  4, '/products/rtx-4070.png',                   NULL,      NULL,   NULL, 200,  NULL,   267,  NULL, 1, SYSUTCDATETIME()),
('GeForce RTX 5060',               'NVIDIA',        3,  329.99,  9, '/products/rtx-5060.png',                   NULL,      NULL,   NULL, 145,  NULL,   240,  NULL, 1, SYSUTCDATETIME()),
('AMD Radeon RX 7800 XT',          'AMD',           3,  499.99,  7, '/products/rx-7800-xt.png',                 NULL,      NULL,   NULL, 263,  NULL,   280,  NULL, 1, SYSUTCDATETIME()),
('GeForce RTX 4090',               'NVIDIA',        3, 1799.99,  3, '/products/rtx-4090.png',                   NULL,      NULL,   NULL, 450,  NULL,   336,  NULL, 1, SYSUTCDATETIME()),

-- Ruajtje
('Samsung 990 Pro 1TB',            'Samsung',       4,  109.99, 15, '/products/samsung-990-pro.png',            NULL,      NULL,   NULL, NULL, NULL,   NULL, NULL, 1, SYSUTCDATETIME()),
('Crucial MX500 1TB',              'Crucial',       4,   69.99, 20, '/products/crucial-mx500.png',              NULL,      NULL,   NULL, NULL, NULL,   NULL, NULL, 1, SYSUTCDATETIME()),

-- PSU
('Corsair RM850x',                 'Corsair',       5,  139.99, 10, '/products/corsair-rm850x.png',             NULL,      NULL,   NULL, 850,  NULL,   NULL, NULL, 1, SYSUTCDATETIME()),
('Seasonic Focus GX-650',          'Seasonic',      5,   99.99, 10, '/products/seasonic-focus-gx-650.png',      NULL,      NULL,   NULL, 650,  NULL,   NULL, NULL, 1, SYSUTCDATETIME()),
('be quiet! System Power 10 450W', 'be quiet!',     5,   54.99, 12, '/products/bequiet-system-power-10.png',    NULL,      NULL,   NULL, 450,  NULL,   NULL, NULL, 1, SYSUTCDATETIME()),

-- Kuti
('Fractal Design North',           'Fractal',       6,  139.99,  6, '/products/fractal-north.png',              NULL,      NULL,   NULL, NULL, 'ATX',  355,  170,  1, SYSUTCDATETIME()),
('NZXT H5 Flow',                   'NZXT',          6,   94.99,  9, '/products/nzxt-h5-flow.png',               NULL,      NULL,   NULL, NULL, 'ATX',  365,  165,  1, SYSUTCDATETIME()),
('Cooler Master NR200',            'Cooler Master', 6,   99.99,  5, '/products/coolermaster-nr200.png',         NULL,      NULL,   NULL, NULL, 'ITX',  330,  155,  1, SYSUTCDATETIME()),

-- Ftohës
('Arctic Freezer 36',              'Arctic',        7,   34.99, 25, '/products/arctic-freezer-36.png',          'AM4,AM5,LGA1700,LGA1851', NULL, NULL, 220, NULL, NULL, 159, 1, SYSUTCDATETIME()),
('Noctua NH-L9a-AM5',              'Noctua',        7,   54.99,  8, '/products/noctua-nh-l9a-am5.png',          'AM5',     NULL,   NULL, 65,   NULL,   NULL, 37,   1, SYSUTCDATETIME());