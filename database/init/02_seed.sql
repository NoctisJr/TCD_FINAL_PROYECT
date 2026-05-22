INSERT INTO categories (name, slug) VALUES
    ('Volcanes Activos', 'volcanes-activos'),
    ('Alta Dificultad', 'alta-dificultad'),
    ('Eco-Tours', 'eco-tours'),
    ('Familiar', 'familiar'),
    ('Expediciones', 'expediciones');

INSERT INTO products (name, description, country, altitude_m, difficulty, price) VALUES
    ('Cotopaxi',
     'Uno de los volcanes activos más altos del mundo. La ascensión comienza en el refugio José Ribas a 4.800 m y sigue por glaciares hasta la cumbre. La vista desde la cima abarca la cordillera de los Andes y en días despejados se pueden distinguir hasta seis volcanes. Se requiere aclimatación previa de al menos tres días en Quito o Latacunga.',
     'Ecuador', 5897, 'Experto', 285.00),

    ('Chimborazo',
     'El punto más alejado del centro de la Tierra gracias al ensanchamiento ecuatorial del planeta. La ruta Whymper atraviesa campos de nieve perpetua y requiere crampones y piolet. Desde la cumbre Veintimilla se contempla una panorámica de los Andes ecuatorianos que incluye el Cotopaxi y el Tungurahua.',
     'Ecuador', 6268, 'Experto', 320.00),

    ('Villarrica',
     'Uno de los volcanes más activos de Sudamérica. El ascenso nocturno permite presenciar el resplandor del lago de lava dentro del cráter. La bajada se realiza en trineo sobre la pendiente de nieve. Situado en la región de La Araucanía, el volcán domina el lago Villarrica y la ciudad de Pucón.',
     'Chile', 2847, 'Moderado', 180.00),

    ('Osorno',
     'Volcán cónico perfecto que emerge junto al lago Llanquihue en la Región de Los Lagos. Llamado el Fuji chileno por su silueta, la ruta normal asciende por el faldeo sur-este a través de campos de lava solidificada y nieve. La cumbre ofrece vistas al lago Todos Los Santos y al volcán Calbuco.',
     'Chile', 2652, 'Moderado', 160.00),

    ('Arenal',
     'Símbolo volcánico de Costa Rica. Aunque su actividad eruptiva principal cesó en 2010, continúa liberando gases y pequeñas coladas. Los senderos circundan las coladas de lava de 1968 entre bosque tropical. La base del volcán alberga aguas termales y una rica biodiversidad del bosque lluvioso.',
     'Costa Rica', 1670, 'Facil', 120.00),

    ('Poás',
     'Uno de los cráteres activos más grandes del mundo con un lago de ácido sulfúrico de color turquesa. El acceso al mirador principal se realiza en 30 minutos desde el parqueo del parque nacional. Ocasionalmente el volcán lanza géiseres de agua ácida. Rodeado de bosque nuboso con quetzales y colibríes.',
     'Costa Rica', 2708, 'Facil', 95.00),

    ('Acatenango',
     'La tercera cumbre más alta de Centroamérica y el mejor punto de observación del activo Volcán de Fuego. La expedición nocturna permite presenciar desde el campamento las erupciones del Fuego iluminando el cielo. El ascenso atraviesa bosque de pinos y páramo hasta la cumbre con vistas al lago Atitlán.',
     'Guatemala', 3976, 'Dificil', 145.00),

    ('Pacaya',
     'El volcán más accesible de Guatemala, en erupción continua desde 1965. Los flujos de lava activos permiten acercarse a la actividad volcánica en tiempo real. Desde la cumbre se aprecia la planicie costera del Pacífico y en noches claras las luces de Ciudad de Guatemala.',
     'Guatemala', 2552, 'Facil', 85.00),

    ('Tungurahua',
     'Llamado el volcán que ruge, el Tungurahua ha registrado erupciones importantes en 1999, 2006 y 2016. El ascenso parte del pueblo de Pondoa a 2.400 m y trepa por flancos cubiertos de ceniza y vegetación pionera. Las noches despejadas revelan el resplandor del interior del cráter desde los refugios.',
     'Ecuador', 5023, 'Dificil', 240.00),

    ('Misti',
     'El volcán que preside Arequipa, segunda ciudad del Perú. La ruta estándar inicia en el campamento base a 4.600 m y sigue por pendientes de arena volcánica hasta el cráter interior donde se encuentran fumarolas activas. La vista incluye la ciudad blanca de Arequipa y el cañón del Colca.',
     'Perú', 5822, 'Experto', 295.00),

    ('Lonquimay',
     'Volcán en la Araucanía chilena con una caldera de 700 m de diámetro parcialmente cubierta de nieve. La ruta norte-este ofrece paisajes de bosque de araucarias milenarias. En invierno es destino de esquí de travesía. El sector del cráter Navidad, abierto en 1988, exhibe conos de escoria y coladas enfriadas.',
     'Chile', 2865, 'Moderado', 155.00),

    ('Irazú',
     'El volcán más alto de Costa Rica con el cráter principal que alberga una laguna de color verde esmeralda. Desde la cumbre, en días de alta visibilidad, se pueden observar simultáneamente el océano Pacífico y el mar Caribe. Los cráteres secundarios Diego de la Haya y Playa Hermosa complementan el recorrido.',
     'Costa Rica', 3432, 'Facil', 110.00);

INSERT INTO product_images (product_id, url, is_primary, display_order)
SELECT p.id, CONCAT('https://picsum.photos/seed/', LOWER(REPLACE(p.name, ' ', '-')), '-1/800/600'), 1, 0
FROM products p;

INSERT INTO product_images (product_id, url, is_primary, display_order)
SELECT p.id, CONCAT('https://picsum.photos/seed/', LOWER(REPLACE(p.name, ' ', '-')), '-2/800/600'), 0, 1
FROM products p;

INSERT INTO product_images (product_id, url, is_primary, display_order)
SELECT p.id, CONCAT('https://picsum.photos/seed/', LOWER(REPLACE(p.name, ' ', '-')), '-3/800/600'), 0, 2
FROM products p;

INSERT INTO product_images (product_id, url, is_primary, display_order)
SELECT p.id, CONCAT('https://picsum.photos/seed/', LOWER(REPLACE(p.name, ' ', '-')), '-4/800/600'), 0, 3
FROM products p;

INSERT INTO product_images (product_id, url, is_primary, display_order)
SELECT p.id, CONCAT('https://picsum.photos/seed/', LOWER(REPLACE(p.name, ' ', '-')), '-5/800/600'), 0, 4
FROM products p;

INSERT INTO product_categories (product_id, category_id)
SELECT p.id, c.id FROM products p, categories c
WHERE p.difficulty IN ('Dificil','Experto') AND c.slug = 'alta-dificultad';

INSERT INTO product_categories (product_id, category_id)
SELECT p.id, c.id FROM products p, categories c
WHERE p.name IN ('Cotopaxi','Villarrica','Tungurahua','Pacaya') AND c.slug = 'volcanes-activos';

INSERT INTO product_categories (product_id, category_id)
SELECT p.id, c.id FROM products p, categories c
WHERE p.difficulty = 'Facil' AND c.slug = 'familiar';

INSERT INTO product_categories (product_id, category_id)
SELECT p.id, c.id FROM products p, categories c
WHERE p.difficulty = 'Experto' AND c.slug = 'expediciones';

INSERT INTO product_categories (product_id, category_id)
SELECT p.id, c.id FROM products p, categories c
WHERE p.name IN ('Arenal','Poás','Irazú','Osorno','Lonquimay') AND c.slug = 'eco-tours';
