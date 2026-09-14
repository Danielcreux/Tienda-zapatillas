const image = (filename) => [`./assets/products/${filename}.webp`];

/** Imagen verificada para cada producto del catálogo. */
export const PRODUCT_IMAGES = Object.freeze({
    1: image('nike-air-max-270-react'),
    2: [
        './assets/products/nike-dunk-low-retro.webp',
        './assets/products/nike-dunk-low-retro-michigan.webp',
        './assets/products/nike-dunk-low-retro-syracuse.webp'
    ],
    3: image('nike-metcon-8-amp'),
    4: image('nike-air-force-1-07'),
    5: image('nike-pegasus-40'),
    6: image('adidas-ultraboost-5-dna'),
    7: image('adidas-nmd-r1-primeblue'),
    8: image('adidas-superstar'),
    9: image('adidas-forum-84-low'),
    10: image('jordan-1-retro-high'),
    11: image('jordan-4-retro'),
    12: image('jordan-11-retro'),
    13: image('puma-rs-x-geometric'),
    14: image('puma-future-rider-twofold'),
    15: image('puma-cali-dream'),
    16: image('new-balance-990v5'),
    17: image('new-balance-574-core'),
    18: image('new-balance-fresh-foam-1080v12'),
    19: image('converse-chuck-taylor-all-star'),
    20: image('vans-old-skool'),
    21: image('reebok-classic-leather'),
    22: image('asics-gel-kayano-29'),
    23: image('under-armour-curry-flow-10'),
    24: image('balenciaga-triple-s')
});

/**
 * Acabados respaldados por una fotografia real del catalogo.
 * Los productos con una sola entrada no muestran selector de color.
 */
export const PRODUCT_COLORS = Object.freeze({
    1: [{ name: 'Blanco/Gris claro', code: '#e5e7eb', imageIndex: 0 }],
    2: [
        { name: 'Panda (blanco/negro)', code: '#111111', imageIndex: 0 },
        { name: 'Michigan (amarillo/marino)', code: '#eab308', imageIndex: 1 },
        { name: 'Syracuse (blanco/naranja)', code: '#f97316', imageIndex: 2 }
    ],
    3: [{ name: 'Gris humo/Naranja', code: '#6b7280', imageIndex: 0 }],
    4: [{ name: 'Triple White', code: '#f8fafc', imageIndex: 0 }],
    5: [{ name: 'Blanco/Gris', code: '#e5e7eb', imageIndex: 0 }],
    6: [{ name: 'Cloud White', code: '#f8fafc', imageIndex: 0 }],
    7: [{ name: 'Blanco/Lila claro', code: '#ddd6fe', imageIndex: 0 }],
    8: [{ name: 'White/Core Black', code: '#f8fafc', imageIndex: 0 }],
    9: [{ name: 'Crema/Oro', code: '#d6c6a5', imageIndex: 0 }],
    10: [{ name: 'Amarillo ocre/Negro', code: '#d49b16', imageIndex: 0 }],
    11: [{ name: 'Military Black', code: '#d1d5db', imageIndex: 0 }],
    12: [{ name: 'Cherry (blanco/rojo)', code: '#dc2626', imageIndex: 0 }],
    13: [{ name: 'Blanco/Multicolor', code: '#e5e7eb', imageIndex: 0 }],
    14: [{ name: 'Multicolor', code: '#84cc16', imageIndex: 0 }],
    15: [{ name: 'Blanco/Gris', code: '#e5e7eb', imageIndex: 0 }],
    16: [{ name: 'Grey', code: '#9ca3af', imageIndex: 0 }],
    17: [{ name: 'Oliva/Gris', code: '#6b705c', imageIndex: 0 }],
    18: [{ name: 'Gris claro', code: '#d1d5db', imageIndex: 0 }],
    19: [{ name: 'Optical White/Red', code: '#f8fafc', imageIndex: 0 }],
    20: [{ name: 'Black/White', code: '#111111', imageIndex: 0 }],
    21: [{ name: 'White', code: '#f8fafc', imageIndex: 0 }],
    22: [{ name: 'Azul eléctrico', code: '#0ea5e9', imageIndex: 0 }],
    23: [{ name: 'Blanco/Dorado', code: '#f8fafc', imageIndex: 0 }],
    24: [{ name: 'Beige', code: '#d6c7b0', imageIndex: 0 }]
});
