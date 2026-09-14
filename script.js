import { storage } from './js/core/storage.js';
import { filterCatalog, sortCatalog, PRODUCTS_PER_PAGE } from './js/core/catalog.js';
import { createProductCard as buildProductCard, createStarRating as buildStarRating } from './js/components/product-card.js';
import { createThemeController } from './js/ui/theme.js';
import { PRODUCT_COLORS, PRODUCT_IMAGES } from './js/data/product-images.js';

// SportStep Premium - aplicación principal
function initializeApp() {
    // ========== DATA ==========
    // ========== DATA ==========
const products = [
    {
        id: 1,
        brand: "NIKE",
        title: "Air Max 270 React",
        description: "Las Nike Air Max 270 React combinan la amortiguación Air más grande de Nike con la comodidad React para un look moderno y una sensación increíble.",
        category: "lifestyle",
        price: 159.99,
        originalPrice: 199.99,
        discount: 20,
        rating: 4.7,
        reviews: 342,
        colors: [
            { name: "Midnight Navy", code: "#1e3a8a", imageIndex: 0 },
            { name: "University Red", code: "#dc2626", imageIndex: 1 },
            { name: "Phantom", code: "#000000", imageIndex: 2 }
        ],
        sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12, 13],
        availableSizes: [7, 8, 9, 10, 11, 12],
        images: [],
        features: [
            "Unidad Air Max 270 para máxima amortiguación",
            "Tecnología React para comodidad todo el día",
            "Parte superior transpirable de malla",
            "Suela de goma duradera",
            "Diseño moderno y atemporal"
        ],
        badge: "NUEVO",
        brandLogo: "nike"
    },
    {
        id: 2,
        brand: "NIKE",
        title: "Dunk Low Retro",
        description: "Un clásico del baloncesto reinventado para las calles. Las Dunk Low Retro ofrecen estilo atemporal y comodidad duradera.",
        category: "lifestyle",
        price: 119.99,
        originalPrice: 149.99,
        discount: 20,
        rating: 4.4,
        reviews: 412,
        colors: [
            { name: "Panda", code: "#000000", imageIndex: 0 },
            { name: "Michigan", code: "#dc2626", imageIndex: 1 },
            { name: "Syracuse", code: "#f59e0b", imageIndex: 2 }
        ],
        sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12, 13],
        availableSizes: [7, 8, 9, 10, 11, 12],
        images: [],
        features: [
            "Diseño clásico low-top",
            "Cuero premium duradero",
            "Amortiguación Zoom Air",
            "Suela de goma de tracción",
            "Estilo versátil y atemporal"
        ],
        badge: "POPULAR",
        brandLogo: "nike"
    },
    {
        id: 3,
        brand: "NIKE",
        title: "Metcon 8 AMP",
        description: "Diseñadas para los entrenamientos más intensos, las Metcon 8 AMP ofrecen estabilidad excepcional y durabilidad para CrossFit y entrenamiento funcional.",
        category: "training",
        price: 139.99,
        originalPrice: 169.99,
        discount: 18,
        rating: 4.5,
        reviews: 324,
        colors: [
            { name: "Black/Volt", code: "#000000", imageIndex: 0 },
            { name: "White/Red", code: "#ffffff", imageIndex: 1 },
            { name: "Blue Hero", code: "#2563eb", imageIndex: 2 }
        ],
        sizes: [7, 8, 9, 10, 11, 12, 13],
        availableSizes: [8, 9, 10, 11, 12],
        images: [],
        features: [
            "Diseño específico para entrenamiento cruzado",
            "Material Hyperlift para levantamientos pesados",
            "Zona de tracción pegajosa para rope climbs",
            "Parte superior transpirable y flexible",
            "Drop-in Midsole para mayor estabilidad"
        ],
        badge: "NUEVO",
        brandLogo: "nike"
    },
    {
        id: 4,
        brand: "NIKE",
        title: "Air Force 1 '07",
        description: "El modelo de básquetbol que se convirtió en un icono cultural. Las Air Force 1 '07 mantienen el diseño clásico con detalles modernos.",
        category: "lifestyle",
        price: 109.99,
        originalPrice: null,
        discount: 0,
        rating: 4.8,
        reviews: 856,
        colors: [
            { name: "Triple White", code: "#ffffff", imageIndex: 0 },
            { name: "Black/White", code: "#000000", imageIndex: 1 }
        ],
        sizes: [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12, 13],
        availableSizes: [7, 8, 9, 10, 11, 12],
        images: [],
        features: [
            "Diseño clásico low-top",
            "Cuero premium de alta calidad",
            "Amortiguación Air-Sole",
            "Suela de cupsole de goma",
            "Icono cultural desde 1982"
        ],
        badge: "ICONO",
        brandLogo: "nike"
    },
    {
        id: 5,
        brand: "NIKE",
        title: "Pegasus 40",
        description: "La zapatilla de running más versátil de Nike, perfeccionada durante 40 generaciones. Ideal para todos los tipos de corredores.",
        category: "running",
        price: 129.99,
        originalPrice: 149.99,
        discount: 13,
        rating: 4.6,
        reviews: 423,
        colors: [
            { name: "Electric Green", code: "#10b981", imageIndex: 0 },
            { name: "Ocean Blue", code: "#3b82f6", imageIndex: 1 },
            { name: "Black/White", code: "#000000", imageIndex: 2 }
        ],
        sizes: [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12, 13],
        availableSizes: [7, 8, 9, 10, 11, 12],
        images: [],
        features: [
            "Amortiguación React suave y receptiva",
            "Malla transpirable Engineered Mesh",
            "Sistema de ajuste Flywire",
            "Suela de goma duradera",
            "40 años de innovación"
        ],
        badge: "RUNNING",
        brandLogo: "nike"
    },
    {
        id: 6,
        brand: "ADIDAS",
        title: "Ultraboost 5.0 DNA",
        description: "Las Ultraboost 5.0 DNA ofrecen el retorno de energía más alto jamás visto en unas Ultraboost, combinado con un diseño moderno y adaptativo.",
        category: "running",
        price: 189.99,
        originalPrice: 229.99,
        discount: 17,
        rating: 4.9,
        reviews: 512,
        colors: [
            { name: "Core Black", code: "#000000", imageIndex: 0 },
            { name: "Cloud White", code: "#ffffff", imageIndex: 1 },
            { name: "Solar Red", code: "#dc2626", imageIndex: 2 }
        ],
        sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
        availableSizes: [7.5, 8.5, 9.5, 10.5, 11],
        images: [],
        features: [
            "Tecnología Boost para máxima energía",
            "Parte superior Primeknit 360",
            "Sistema de ajuste Lace-Free",
            "Suela Continental™ Rubber",
            "Perfecta para running y lifestyle"
        ],
        badge: "MÁS VENDIDO",
        brandLogo: "adidas"
    },
    {
        id: 7,
        brand: "ADIDAS",
        title: "NMD_R1 Primeblue",
        description: "Las NMD_R1 Primeblue combinan tecnología de running con estilo urbano, utilizando materiales reciclados para un futuro más sostenible.",
        category: "lifestyle",
        price: 149.99,
        originalPrice: 179.99,
        discount: 17,
        rating: 4.3,
        reviews: 218,
        colors: [
            { name: "Core Black", code: "#000000", imageIndex: 0 },
            { name: "Glory Blue", code: "#3b82f6", imageIndex: 1 },
            { name: "Cloud White", code: "#ffffff", imageIndex: 2 }
        ],
        sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
        availableSizes: [7.5, 8.5, 9.5, 10.5],
        images: [],
        features: [
            "Materiales Primeblue reciclados",
            "Tecnología Boost para comodidad",
            "Diseño moderno con bloques de color EVA",
            "Parte superior de malla transpirable",
            "Suela ligera de goma"
        ],
        badge: "ECO",
        brandLogo: "adidas"
    },
    {
        id: 8,
        brand: "ADIDAS",
        title: "Superstar",
        description: "Las icónicas Superstar de adidas, famosas por su puntera de concha y su diseño atemporal. Un clásico que nunca pasa de moda.",
        category: "lifestyle",
        price: 99.99,
        originalPrice: null,
        discount: 0,
        rating: 4.7,
        reviews: 689,
        colors: [
            { name: "White/Black", code: "#ffffff", imageIndex: 0 },
            { name: "Core Black", code: "#000000", imageIndex: 1 },
            { name: "Metallic Gold", code: "#fbbf24", imageIndex: 2 }
        ],
        sizes: [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
        availableSizes: [7, 8, 9, 10, 11],
        images: [],
        features: [
            "Puntera de concha icónica",
            "Cuero premium de alta calidad",
            "Suela de goma vulcanizada",
            "Diseño low-top versátil",
            "Icono desde los años 70"
        ],
        badge: "CLÁSICO",
        brandLogo: "adidas"
    },
    {
        id: 9,
        brand: "ADIDAS",
        title: "Forum 84 Low",
        description: "Las Forum 84 Low reviven el espíritu del baloncesto de los 80 con un diseño retro y detalles premium para el estilo urbano contemporáneo.",
        category: "lifestyle",
        price: 119.99,
        originalPrice: 139.99,
        discount: 14,
        rating: 4.5,
        reviews: 287,
        colors: [
            { name: "Cloud White/Core Black", code: "#ffffff", imageIndex: 0 },
            { name: "Royal Blue", code: "#1d4ed8", imageIndex: 1 }
        ],
        sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
        availableSizes: [7.5, 8.5, 9.5, 10.5, 11],
        images: [],
        features: [
            "Diseño retro de los años 80",
            "Correas de velcro ajustables",
            "Cuero premium de alta calidad",
            "Amortiguación Cloudfoam",
            "Suela de goma de tracción"
        ],
        badge: "RETRO",
        brandLogo: "adidas"
    },
    {
        id: 10,
        brand: "JORDAN",
        title: "Air Jordan 1 Retro High",
        description: "El clásico que cambió el juego. Las Air Jordan 1 Retro High combinan estilo original con comodidad moderna para un look atemporal.",
        category: "basketball",
        price: 179.99,
        originalPrice: null,
        discount: 0,
        rating: 4.8,
        reviews: 428,
        colors: [
            { name: "Bred", code: "#000000", imageIndex: 0 },
            { name: "Royal", code: "#1e40af", imageIndex: 1 },
            { name: "Shadow", code: "#374151", imageIndex: 2 }
        ],
        sizes: [8, 9, 10, 11, 12, 13, 14, 15],
        availableSizes: [9, 10, 11, 12, 13],
        images: [],
        features: [
            "Diseño clásico de alta top",
            "Cuero premium de alta calidad",
            "Amortiguación Air-Sole",
            "Suela de tracción herringbone",
            "Detalles de la marca Jumpman"
        ],
        badge: "EDICIÓN LIMITADA",
        brandLogo: "jordan"
    },
    {
        id: 11,
        brand: "JORDAN",
        title: "Jordan 4 Retro",
        description: "Las Jordan 4 Retro presentan un diseño innovador con detalles de malla y plástico, ofreciendo un look distintivo y comodidad premium.",
        category: "basketball",
        price: 219.99,
        originalPrice: null,
        discount: 0,
        rating: 4.9,
        reviews: 312,
        colors: [
            { name: "Fire Red", code: "#dc2626", imageIndex: 0 },
            { name: "Military Black", code: "#374151", imageIndex: 1 },
            { name: "University Blue", code: "#1d4ed8", imageIndex: 2 }
        ],
        sizes: [7, 8, 9, 10, 11, 12, 13, 14],
        availableSizes: [8, 9, 10, 11, 12],
        images: [],
        features: [
            "Diseño distintivo con detalles de malla",
            "Sistema de cordones de herradura",
            "Amortiguación Air-Sole visible",
            "Suela de goma de tracción multidireccional",
            "Placa de torsión para estabilidad"
        ],
        badge: "PREMIUM",
        brandLogo: "jordan"
    },
    {
        id: 12,
        brand: "JORDAN",
        title: "Jordan 11 Retro",
        description: "Las Jordan 11 Retro presentan un diseño elegante con patent leather y detalles de malla, ofreciendo un look sofisticado y rendimiento excepcional.",
        category: "basketball",
        price: 239.99,
        originalPrice: null,
        discount: 0,
        rating: 4.9,
        reviews: 267,
        colors: [
            { name: "Concord", code: "#ffffff", imageIndex: 0 },
            { name: "Bred", code: "#000000", imageIndex: 1 },
            { name: "Cool Grey", code: "#6b7280", imageIndex: 2 }
        ],
        sizes: [7, 8, 9, 10, 11, 12, 13, 14],
        availableSizes: [8, 9, 10, 11, 12],
        images: [],
        features: [
            "Patent leather de alta calidad",
            "Diseño elegante y sofisticado",
            "Amortiguación Air-Sole full-length",
            "Suela de carbono para estabilidad",
            "Malla transpirable"
        ],
        badge: "EXCLUSIVO",
        brandLogo: "jordan"
    },
    {
        id: 13,
        brand: "PUMA",
        title: "RS-X Geometric",
        description: "Las RS-X Geometric presentan un diseño audaz inspirado en los años 80 con tecnología RS para una amortiguación superior y estilo futurista.",
        category: "lifestyle",
        price: 119.99,
        originalPrice: 159.99,
        discount: 25,
        rating: 4.2,
        reviews: 156,
        colors: [
            { name: "Digital Violet", code: "#7c3aed", imageIndex: 0 },
            { name: "Neo Green", code: "#10b981", imageIndex: 1 },
            { name: "Solar Orange", code: "#f59e0b", imageIndex: 2 }
        ],
        sizes: [6, 7, 8, 9, 10, 11],
        availableSizes: [7, 8, 9, 10],
        images: [],
        features: [
            "Tecnología RS para amortiguación reactiva",
            "Diseño geométrico futurista",
            "Parte superior de malla y cuero sintético",
            "Suela de goma RS",
            "Estilo urbano llamativo"
        ],
        badge: "OFERTA",
        brandLogo: "puma"
    },
    {
        id: 14,
        brand: "PUMA",
        title: "Future Rider Twofold",
        description: "Las Future Rider Twofold combinan estilo retro running con comodidad moderna, ofreciendo un look vintage con tecnología contemporánea.",
        category: "lifestyle",
        price: 89.99,
        originalPrice: 119.99,
        discount: 25,
        rating: 4.3,
        reviews: 198,
        colors: [
            { name: "Puma White/Blue", code: "#ffffff", imageIndex: 0 },
            { name: "Black/Red", code: "#000000", imageIndex: 1 },
            { name: "Olive Green", code: "#3f6212", imageIndex: 2 }
        ],
        sizes: [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
        availableSizes: [7, 8, 9, 10, 11],
        images: [],
        features: [
            "Diseño retro running de los 80s",
            "Tecnología SoftFoam+ para comodidad",
            "Parte superior de malla transpirable",
            "Suela de goma Rider",
            "Estilo vintage con toque moderno"
        ],
        badge: "VINTAGE",
        brandLogo: "puma"
    },
    {
        id: 15,
        brand: "PUMA",
        title: "Cali Dream",
        description: "Las Cali Dream ofrecen un estilo inspirado en la costa oeste de los 90s, con detalles vintage y comodidad premium para el día a día.",
        category: "lifestyle",
        price: 94.99,
        originalPrice: 124.99,
        discount: 24,
        rating: 4.1,
        reviews: 167,
        colors: [
            { name: "White/Blue", code: "#ffffff", imageIndex: 0 },
            { name: "Pink/White", code: "#f472b6", imageIndex: 1 },
            { name: "Black/Gold", code: "#000000", imageIndex: 2 }
        ],
        sizes: [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10],
        availableSizes: [6, 7, 8, 9],
        images: [],
        features: [
            "Estilo vintage de los 90s",
            "Parte superior de piel sintética y gamuza",
            "Amortiguación SoftFoam+",
            "Suela de goma Cali",
            "Detalles de costura expuesta"
        ],
        badge: "NUEVO",
        brandLogo: "puma"
    },
    {
        id: 16,
        brand: "NEW BALANCE",
        title: "990v5 Made in USA",
        description: "Las 990v5 representan lo mejor de New Balance, con construcción artesanal en USA y tecnología ENCAP para soporte y comodidad premium.",
        category: "lifestyle",
        price: 174.99,
        originalPrice: null,
        discount: 0,
        rating: 4.6,
        reviews: 287,
        colors: [
            { name: "Grey", code: "#6b7280", imageIndex: 0 },
            { name: "Navy", code: "#1e3a8a", imageIndex: 1 }
        ],
        sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
        availableSizes: [7.5, 8.5, 9.5, 10.5, 11],
        images: [],
        features: [
            "Construcción Made in USA",
            "Tecnología ENCAP para soporte",
            "Parte superior de malla y cuero premium",
            "Suela NDurance para mayor durabilidad",
            "Amortiguación dual-density"
        ],
        badge: "PREMIUM",
        brandLogo: "newbalance"
    },
    {
        id: 17,
        brand: "NEW BALANCE",
        title: "574 Core",
        description: "Las 574 Core son un ícono de New Balance, combinando estilo clásico running con comodidad duradera y versatilidad para cualquier ocasión.",
        category: "lifestyle",
        price: 89.99,
        originalPrice: null,
        discount: 0,
        rating: 4.4,
        reviews: 432,
        colors: [
            { name: "Grey/White", code: "#6b7280", imageIndex: 0 },
            { name: "Navy/Red", code: "#1e3a8a", imageIndex: 1 },
            { name: "Black/White", code: "#000000", imageIndex: 2 }
        ],
        sizes: [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
        availableSizes: [7, 8, 9, 10, 11],
        images: [],
        features: [
            "Diseño clásico running",
            "Amortiguación ENCAP",
            "Parte superior de mezcla de materiales",
            "Suela de goma duradera",
            "Versátil para cualquier ocasión"
        ],
        badge: "ICONO",
        brandLogo: "newbalance"
    },
    {
        id: 18,
        brand: "NEW BALANCE",
        title: "Fresh Foam 1080v12",
        description: "Las Fresh Foam 1080v12 ofrecen la máxima comodidad para running de larga distancia, con tecnología Fresh Foam para una transición suave.",
        category: "running",
        price: 149.99,
        originalPrice: 169.99,
        discount: 12,
        rating: 4.7,
        reviews: 198,
        colors: [
            { name: "Black/White", code: "#000000", imageIndex: 0 },
            { name: "Blue/Grey", code: "#3b82f6", imageIndex: 1 },
            { name: "Green/White", code: "#10b981", imageIndex: 2 }
        ],
        sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12, 13],
        availableSizes: [7.5, 8.5, 9.5, 10.5, 11, 12],
        images: [],
        features: [
            "Tecnología Fresh Foam para máxima comodidad",
            "Parte superior Hypoknit adaptativa",
            "Suela de goma NDurance",
            "Diseño específico para neutral pronation",
            "Ideal para largas distancias"
        ],
        badge: "RUNNING",
        brandLogo: "newbalance"
    },
    {
        id: 19,
        brand: "CONVERSE",
        title: "Chuck Taylor All Star",
        description: "El ícono cultural que define generaciones. Las Chuck Taylor All Star ofrecen estilo atemporal y versatilidad para cualquier ocasión.",
        category: "lifestyle",
        price: 69.99,
        originalPrice: null,
        discount: 0,
        rating: 4.5,
        reviews: 1245,
        colors: [
            { name: "Black", code: "#000000", imageIndex: 0 },
            { name: "White", code: "#ffffff", imageIndex: 1 },
            { name: "Red", code: "#dc2626", imageIndex: 2 }
        ],
        sizes: [5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
        availableSizes: [7, 8, 9, 10, 11],
        images: [],
        features: [
            "Diseño clásico high-top",
            "Lona duradera de algodón",
            "Suela de goma vulcanizada",
            "Parche del tobillo icónico",
            "Estilo atemporal desde 1917"
        ],
        badge: "ICONO",
        brandLogo: "converse"
    },
    {
        id: 20,
        brand: "VANS",
        title: "Old Skool",
        description: "Las Old Skool de Vans presentan el diseño clásico con la icónica franja lateral, ofreciendo estilo skate auténtico y durabilidad.",
        category: "lifestyle",
        price: 74.99,
        originalPrice: null,
        discount: 0,
        rating: 4.6,
        reviews: 987,
        colors: [
            { name: "Black/White", code: "#000000", imageIndex: 0 },
            { name: "Checkerboard", code: "#ffffff", imageIndex: 1 },
            { name: "Red/White", code: "#dc2626", imageIndex: 2 }
        ],
        sizes: [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
        availableSizes: [7, 8, 9, 10, 11],
        images: [],
        features: [
            "Franja lateral icónica",
            "Lona duradera",
            "Suela waffle de goma",
            "Diseño low-top versátil",
            "Amortiguación comfyCush"
        ],
        badge: "SKATE",
        brandLogo: "vans"
    },
    {
        id: 21,
        brand: "REEBOK",
        title: "Classic Leather",
        description: "Las Classic Leather de Reebok reviven el estilo retro de los 80s con cuero premium y comodidad moderna para el uso diario.",
        category: "lifestyle",
        price: 84.99,
        originalPrice: 109.99,
        discount: 23,
        rating: 4.3,
        reviews: 234,
        colors: [
            { name: "White/Black", code: "#ffffff", imageIndex: 0 },
            { name: "Navy/White", code: "#1e3a8a", imageIndex: 1 },
            { name: "Grey/White", code: "#6b7280", imageIndex: 2 }
        ],
        sizes: [6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12],
        availableSizes: [7, 8, 9, 10, 11],
        images: [],
        features: [
            "Cuero premium de alta calidad",
            "Estilo retro de los 80s",
            "Amortiguación EVA suave",
            "Suela de goma duradera",
            "Logo vector clásico"
        ],
        badge: "RETRO",
        brandLogo: "reebok"
    },
    {
        id: 22,
        brand: "ASICS",
        title: "Gel-Kayano 29",
        description: "Las Gel-Kayano 29 ofrecen estabilidad superior para corredores que necesitan soporte, con tecnología GEL para máxima absorción de impactos.",
        category: "running",
        price: 159.99,
        originalPrice: 179.99,
        discount: 11,
        rating: 4.8,
        reviews: 156,
        colors: [
            { name: "Black/Silver", code: "#000000", imageIndex: 0 },
            { name: "White/Blue", code: "#ffffff", imageIndex: 1 },
            { name: "Red/Black", code: "#dc2626", imageIndex: 2 }
        ],
        sizes: [7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5, 11, 12, 13],
        availableSizes: [7.5, 8.5, 9.5, 10.5, 11, 12],
        images: [],
        features: [
            "Tecnología GEL para absorción de impactos",
            "Sistema Dynamic DuoMax de estabilidad",
            "Parte superior jacquard-mesh",
            "Suela AHAR de goma duradera",
            "Diseño específico para overpronation"
        ],
        badge: "ESTABILIDAD",
        brandLogo: "asics"
    },
    {
        id: 23,
        brand: "UNDER ARMOUR",
        title: "Curry Flow 10",
        description: "Las Curry Flow 10 están diseñadas específicamente para Stephen Curry, ofreciendo rendimiento de élite en baloncesto con tecnología Flow.",
        category: "basketball",
        price: 149.99,
        originalPrice: 169.99,
        discount: 12,
        rating: 4.7,
        reviews: 89,
        colors: [
            { name: "Warriors Blue", code: "#1d4ed8", imageIndex: 0 },
            { name: "Black/Red", code: "#000000", imageIndex: 1 },
            { name: "White/Blue", code: "#ffffff", imageIndex: 2 }
        ],
        sizes: [8, 9, 10, 11, 12, 13, 14, 15],
        availableSizes: [9, 10, 11, 12, 13],
        images: [],
        features: [
            "Tecnología UA Flow sin goma",
            "Diseño específico para baloncesto",
            "Parte superior Warp 2.0",
            "Trazón multidireccional",
            "Firmada por Stephen Curry"
        ],
        badge: "ÉLITE",
        brandLogo: "underarmour"
    },
    {
        id: 24,
        brand: "BALENCIAGA",
        title: "Triple S",
        description: "Las Triple S de Balenciaga definieron la tendencia de las zapatillas oversize, combinando estilo vanguardista con construcción artesanal.",
        category: "lifestyle",
        price: 899.99,
        originalPrice: null,
        discount: 0,
        rating: 4.2,
        reviews: 45,
        colors: [
            { name: "White/Black/Red", code: "#ffffff", imageIndex: 0 },
            { name: "Black/White", code: "#000000", imageIndex: 1 },
            { name: "Clear Sole", code: "#f3f4f6", imageIndex: 2 }
        ],
        sizes: [7, 8, 9, 10, 11, 12],
        availableSizes: [8, 9, 10, 11],
        images: [],
        features: [
            "Diseño oversize distintivo",
            "Construcción artesanal premium",
            "Suela triple apilada",
            "Materiales de alta calidad",
            "Silueta vanguardista"
        ],
        badge: "LUJO",
        brandLogo: "balenciaga"
    }
];

    products.forEach((product) => {
        product.images = PRODUCT_IMAGES[product.id] ?? product.images;
        product.colors = PRODUCT_COLORS[product.id] ?? [];
    });

    // ========== TAMAÑO GUIDE DATA ==========
    const sizeGuideData = {
        us: {
            label: "US (Hombre)",
            measurements: {
                '7': { eu: '40', uk: '6.5', cm: '25' },
                '7.5': { eu: '40.5', uk: '7', cm: '25.5' },
                '8': { eu: '41', uk: '7.5', cm: '26' },
                '8.5': { eu: '42', uk: '8', cm: '26.5' },
                '9': { eu: '42.5', uk: '8.5', cm: '27' },
                '9.5': { eu: '43', uk: '9', cm: '27.5' },
                '10': { eu: '44', uk: '9.5', cm: '28' },
                '10.5': { eu: '44.5', uk: '10', cm: '28.5' },
                '11': { eu: '45', uk: '10.5', cm: '29' },
                '12': { eu: '46', uk: '11.5', cm: '30' },
                '13': { eu: '47', uk: '12.5', cm: '31' }
            }
        },
        eu: {
            label: "EU",
            measurements: {
                '40': { us: '7', uk: '6.5', cm: '25' },
                '40.5': { us: '7.5', uk: '7', cm: '25.5' },
                '41': { us: '8', uk: '7.5', cm: '26' },
                '42': { us: '8.5', uk: '8', cm: '26.5' },
                '42.5': { us: '9', uk: '8.5', cm: '27' },
                '43': { us: '9.5', uk: '9', cm: '27.5' },
                '44': { us: '10', uk: '9.5', cm: '28' },
                '44.5': { us: '10.5', uk: '10', cm: '28.5' },
                '45': { us: '11', uk: '10.5', cm: '29' },
                '46': { us: '12', uk: '11.5', cm: '30' },
                '47': { us: '13', uk: '12.5', cm: '31' }
            }
        }
    };

    // ========== PAGO FICTICIO DATA ==========
    const paymentMethods = [
        { id: 'card', name: 'Tarjeta de Crédito/Débito', icon: 'fas fa-credit-card' },
        { id: 'paypal', name: 'PayPal', icon: 'fab fa-paypal' },
        { id: 'google', name: 'Google Pay', icon: 'fab fa-google-pay' },
        { id: 'apple', name: 'Apple Pay', icon: 'fab fa-apple-pay' }
    ];

    // ========== STATE ==========
    let state = {
        currentFilter: 'all',
        currentBrand: 'all',
        maxPrice: 1000,
        currentSort: 'featured',
        searchTerm: '',
        visibleCount: PRODUCTS_PER_PAGE,
        currentProducts: [...products],
        showFavorites: false,
        cart: storage.get('sportstep_cart', []),
        wishlist: storage.get('sportstep_wishlist', []),
        selectedProduct: null,
        selectedColor: 0,
        selectedSize: null,
        selectedQuantity: 1,
        currentImageIndex: 0,
        sizeGuideOpen: false,
        checkoutOpen: false
    };

    let lastFocusedElement = null;

    function lockPage(focusTarget) {
        lastFocusedElement = document.activeElement;
        document.body.style.overflow = 'hidden';
        window.setTimeout(() => focusTarget?.focus(), 0);
    }

    function unlockPage() {
        const anotherLayerIsOpen = [...document.querySelectorAll('.modal-overlay')]
            .some(modal => modal.style.display === 'flex');
        if (!anotherLayerIsOpen && !elements.cartSidebar?.classList.contains('active')) {
            document.body.style.overflow = 'auto';
        }
        lastFocusedElement?.focus?.();
        lastFocusedElement = null;
    }

    // ========== DOM ELEMENTS ==========
    const elements = {
        productsGrid: document.getElementById('products-grid'),
        productsCount: document.getElementById('products-count'),
        cartCount: document.getElementById('cart-count'),
        wishlistCount: document.getElementById('wishlist-count'),
        cartSidebar: document.getElementById('cart-sidebar'),
        productModal: document.getElementById('product-modal'),
        cartItems: document.getElementById('cart-items'),
        cartSubtotal: document.getElementById('cart-subtotal'),
        cartShipping: document.getElementById('cart-shipping'),
        cartTotal: document.getElementById('cart-total'),
        toastContainer: document.getElementById('toast-container'),
        priceValue: document.getElementById('price-value'),
        priceSlider: document.getElementById('price-slider'),
        themeToggle: document.getElementById('theme-toggle'),
        cartBtn: document.getElementById('cart-btn'),
        cartClose: document.getElementById('cart-close'),
        modalClose: document.getElementById('modal-close'),
        continueShopping: document.getElementById('continue-shopping'),
        checkoutBtn: document.getElementById('checkout-btn'),
        loadMoreBtn: document.getElementById('load-more'),
        exploreBtn: document.querySelector('.explore-btn'),
        mainImage: document.getElementById('modal-main-image'),
        prevBtn: document.querySelector('.prev-btn'),
        nextBtn: document.querySelector('.next-btn'),
        logo: document.querySelector('.logo'),
        sizeGuideLink: document.querySelector('.size-guide-link'),
        body: document.body
    };

    const theme = createThemeController({
        body: elements.body,
        toggle: elements.themeToggle,
        storage
    });

    // ========== INITIALIZATION ==========
    function init() {
        renderProducts();
        updateCartCount();
        updateWishlistCount();
        setupEventListeners();
        loadCartItems();
        theme.init();
        
        // Add initial animation
        elements.body.classList.add('loaded');

    }

    // ========== GALERÍA NAVEGATION ==========
    function setupGalleryNavigation() {
        if (elements.prevBtn) {
            elements.prevBtn.addEventListener('click', showPreviousImage);
        }
        
        if (elements.nextBtn) {
            elements.nextBtn.addEventListener('click', showNextImage);
        }
        
        // También navegación con flechas del teclado
        document.addEventListener('keydown', (e) => {
            if (elements.productModal.style.display === 'flex') {
                if (e.key === 'ArrowLeft') {
                    showPreviousImage();
                } else if (e.key === 'ArrowRight') {
                    showNextImage();
                }
            }
        });
    }

    function showPreviousImage() {
        if (!state.selectedProduct) return;
        
        state.currentImageIndex--;
        if (state.currentImageIndex < 0) {
            state.currentImageIndex = state.selectedProduct.images.length - 1;
        }
        
        updateGalleryImage();
    }

    function showNextImage() {
        if (!state.selectedProduct) return;
        
        state.currentImageIndex++;
        if (state.currentImageIndex >= state.selectedProduct.images.length) {
            state.currentImageIndex = 0;
        }
        
        updateGalleryImage();
    }

    function updateGalleryImage() {
        if (!state.selectedProduct || !elements.mainImage) return;

        state.currentImageIndex = Math.min(
            state.currentImageIndex,
            state.selectedProduct.images.length - 1
        );
        
        // Actualizar imagen principal
        elements.mainImage.src = state.selectedProduct.images[state.currentImageIndex];
        elements.mainImage.alt = `${state.selectedProduct.title} - Imagen ${state.currentImageIndex + 1}`;
        
        // Actualizar thumbnail activo
        document.querySelectorAll('.thumbnail').forEach((thumb, index) => {
            thumb.classList.toggle('active', index === state.currentImageIndex);
        });
        
        // Actualizar color seleccionado si corresponde
        const selectedImage = state.selectedProduct.images[state.currentImageIndex];
        const colorIndex = state.selectedProduct.colors.findIndex(color => 
            color.imageIndex === state.currentImageIndex
        );
        
        if (colorIndex !== -1 && colorIndex !== state.selectedColor) {
            state.selectedColor = colorIndex;
            updateColorSelection();
        }
    }

    // ========== TAMAÑO GUIDE FUNCTIONS ==========
    function setupSizeGuide() {
        if (elements.sizeGuideLink) {
            elements.sizeGuideLink.addEventListener('click', (e) => {
                e.preventDefault();
                openSizeGuide();
            });
        }
    }

    function openSizeGuide() {
        const sizeGuideModal = document.createElement('div');
        sizeGuideModal.className = 'modal-overlay size-guide-modal';
        sizeGuideModal.setAttribute('role', 'dialog');
        sizeGuideModal.setAttribute('aria-modal', 'true');
        sizeGuideModal.setAttribute('aria-label', 'Guia de tallas');
        sizeGuideModal.innerHTML = `
            <div class="modal-container size-guide-container">
                <button class="modal-close size-guide-close" type="button" aria-label="Cerrar guia de tallas">
                    <i class="fas fa-times"></i>
                </button>
                
                <div class="size-guide-content">
                    <h2><i class="fas fa-ruler-combined"></i> Guía de Tallas</h2>
                    <p class="guide-subtitle">Encuentra tu talla perfecta comparando con nuestra tabla</p>
                    
                    <div class="size-tabs">
                        <button class="size-tab active" data-system="us">US (Hombre)</button>
                        <button class="size-tab" data-system="eu">EU</button>
                    </div>
                    
                    <div class="size-table-container">
                        <table class="size-table">
                            <thead>
                                <tr>
                                    <th>Talla</th>
                                    <th>EU</th>
                                    <th>UK</th>
                                    <th>CM (Pie)</th>
                                </tr>
                            </thead>
                            <tbody id="size-table-body">
                                <!-- Las filas se generarán dinámicamente -->
                            </tbody>
                        </table>
                    </div>
                    
                    <div class="measurement-guide">
                        <h3><i class="fas fa-info-circle"></i> Cómo medir tu pie</h3>
                        <div class="measurement-steps">
                            <div class="step">
                                <div class="step-number">1</div>
                                <div class="step-content">
                                    <h4>Coloca el pie sobre una hoja</h4>
                                    <p>Párate sobre una hoja de papel con el talón contra la pared</p>
                                </div>
                            </div>
                            <div class="step">
                                <div class="step-number">2</div>
                                <div class="step-content">
                                    <h4>Marca la punta del pie</h4>
                                    <p>Traza una línea en el punto más largo de tu pie</p>
                                </div>
                            </div>
                            <div class="step">
                                <div class="step-number">3</div>
                                <div class="step-content">
                                    <h4>Mide la distancia</h4>
                                    <p>Usa una regla para medir desde el talón hasta la marca</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="size-tips">
                        <h3><i class="fas fa-lightbulb"></i> Consejos</h3>
                        <ul>
                            <li>Mide ambos pies y usa la medida más larga</li>
                            <li>Haz la medición al final del día cuando los pies están más grandes</li>
                            <li>Usa calcetines similares a los que usarás con las zapatillas</li>
                            <li>Si estás entre dos tallas, elige la más grande</li>
                        </ul>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(sizeGuideModal);
        
        // Mostrar modal
        setTimeout(() => {
            sizeGuideModal.style.display = 'flex';
            lockPage(sizeGuideModal.querySelector('.size-guide-close'));
        }, 10);
        
        // Configurar eventos
        setupSizeGuideEvents(sizeGuideModal);
        loadSizeTable('us');
    }

    function setupSizeGuideEvents(modal) {
        const closeBtn = modal.querySelector('.size-guide-close');
        const tabs = modal.querySelectorAll('.size-tab');

        const closeSizeGuide = () => {
            modal.style.animation = 'slideOut 0.3s ease forwards';
            setTimeout(() => {
                modal.remove();
                unlockPage();
            }, 300);
        };

        closeBtn.addEventListener('click', closeSizeGuide);
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeSizeGuide();
            }
        });
        
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                loadSizeTable(tab.dataset.system);
            });
        });
    }

    function loadSizeTable(system) {
        const tableBody = document.getElementById('size-table-body');
        if (!tableBody) return;
        
        const systemData = sizeGuideData[system];
        tableBody.innerHTML = '';
        
        Object.entries(systemData.measurements).forEach(([size, measurements]) => {
            const row = document.createElement('tr');
            
            if (system === 'us') {
                row.innerHTML = `
                    <td class="size-cell">${size}</td>
                    <td>${measurements.eu}</td>
                    <td>${measurements.uk}</td>
                    <td>${measurements.cm} cm</td>
                `;
            } else {
                row.innerHTML = `
                    <td class="size-cell">${size}</td>
                    <td>${measurements.us}</td>
                    <td>${measurements.uk}</td>
                    <td>${measurements.cm} cm</td>
                `;
            }
            
            tableBody.appendChild(row);
        });
    }

    // ========== PAGO FUNCTIONS ==========
    function setupCheckout() {
        if (elements.checkoutBtn) {
            elements.checkoutBtn.addEventListener('click', openCheckout);
        }
    }

    function openCheckout() {
        if (state.cart.length === 0) {
            showToast('Tu carrito está vacío', 'warning');
            return;
        }
        
        const checkoutModal = document.createElement('div');
        checkoutModal.className = 'modal-overlay checkout-modal';
        checkoutModal.setAttribute('role', 'dialog');
        checkoutModal.setAttribute('aria-modal', 'true');
        checkoutModal.setAttribute('aria-label', 'Pago seguro');
        checkoutModal.innerHTML = `
            <div class="modal-container checkout-container">
                <button class="modal-close checkout-close" type="button" aria-label="Cerrar pago">
                    <i class="fas fa-times"></i>
                </button>
                
                <div class="checkout-content">
                    <div class="checkout-header">
                        <h2><i class="fas fa-lock"></i> Pago Seguro</h2>
                        <p class="checkout-subtitle">Completa tu pedido de forma segura</p>
                    </div>
                    
                    <div class="checkout-grid">
                        <div class="order-summary">
                            <h3><i class="fas fa-receipt"></i> Resumen del Pedido</h3>
                            <div class="summary-items" id="checkout-items">
                                <!-- Los items se cargarán aquí -->
                            </div>
                            <div class="summary-totals">
                                <div class="total-row">
                                    <span>Subtotal</span>
                                    <span id="checkout-subtotal">$0.00</span>
                                </div>
                                <div class="total-row">
                                    <span>Envío</span>
                                    <span id="checkout-shipping">$0.00</span>
                                </div>
                                <div class="total-row grand-total">
                                    <span>Total</span>
                                    <span id="checkout-total">$0.00</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="payment-section">
                            <div class="payment-methods">
                                <h3><i class="fas fa-credit-card"></i> Método de Pago</h3>
                                <div class="method-options" id="payment-methods">
                                    <!-- Métodos de pago se cargarán aquí -->
                                </div>
                            </div>
                            
                            <div class="card-details" id="card-details">
                                <div class="form-group">
                                    <label for="card-number">Número de Tarjeta</label>
                                    <div class="input-with-icon">
                                        <i class="fas fa-credit-card"></i>
                                        <input type="text" id="card-number" placeholder="1234 5678 9012 3456" maxlength="19">
                                    </div>
                                </div>
                                
                                <div class="form-row">
                                    <div class="form-group">
                                        <label for="card-expiry">Fecha de Expiración</label>
                                        <input type="text" id="card-expiry" placeholder="MM/AA" maxlength="5">
                                    </div>
                                    <div class="form-group">
                                        <label for="card-cvc">CVC</label>
                                        <input type="text" id="card-cvc" placeholder="123" maxlength="3">
                                    </div>
                                </div>
                                
                                <div class="form-group">
                                    <label for="card-name">Nombre en la Tarjeta</label>
                                    <input type="text" id="card-name" placeholder="JUAN PEREZ">
                                </div>
                            </div>
                            
                            <div class="shipping-info">
                                <h3><i class="fas fa-shipping-fast"></i> Información de Envío</h3>
                                <div class="form-group">
                                    <label for="shipping-address">Dirección</label>
                                    <input type="text" id="shipping-address" placeholder="Calle Principal 123">
                                </div>
                                
                                <div class="form-row">
                                    <div class="form-group">
                                        <label for="shipping-city">Ciudad</label>
                                        <input type="text" id="shipping-city" placeholder="Madrid">
                                    </div>
                                    <div class="form-group">
                                        <label for="shipping-zip">Código Postal</label>
                                        <input type="text" id="shipping-zip" placeholder="28001">
                                    </div>
                                </div>
                            </div>
                            
                            <div class="checkout-actions">
                                <button class="btn-secondary back-to-cart" id="back-to-cart">
                                    <i class="fas fa-arrow-left"></i> Volver al Carrito
                                </button>
                                <button class="btn-primary confirm-payment" id="confirm-payment">
                                    <i class="fas fa-lock"></i> Confirmar Pago
                                </button>
                            </div>
                            
                            <div class="security-notice">
                                <i class="fas fa-shield-alt"></i>
                                <div>
                                    <p><strong>Pago 100% Seguro</strong></p>
                                    <p>Tus datos están protegidos con encriptación SSL de 256-bit</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(checkoutModal);
        
        // Mostrar modal
        setTimeout(() => {
            checkoutModal.style.display = 'flex';
            lockPage(checkoutModal.querySelector('.checkout-close'));
        }, 10);
        
        // Cargar datos del checkout
        loadCheckoutData(checkoutModal);
        setupCheckoutEvents(checkoutModal);
    }

    function loadCheckoutData(modal) {
        // Calcular totales
        const subtotal = state.cart.reduce((total, item) => {
            const product = products.find(p => p.id === item.productId);
            return total + (product.price * item.quantity);
        }, 0);
        
        const shipping = subtotal > 50 ? 0 : 9.99;
        const total = subtotal + shipping;
        
        // Actualizar totales
        modal.querySelector('#checkout-subtotal').textContent = `$${subtotal.toFixed(2)}`;
        modal.querySelector('#checkout-shipping').textContent = shipping === 0 ? 'Gratis' : `$${shipping.toFixed(2)}`;
        modal.querySelector('#checkout-total').textContent = `$${total.toFixed(2)}`;
        
        // Cargar items del carrito
        const itemsContainer = modal.querySelector('#checkout-items');
        itemsContainer.innerHTML = state.cart.map(item => {
            const product = products.find(p => p.id === item.productId);
            if (!product) return '';
            
            return `
                <div class="checkout-item">
                    <img src="${product.images[product.colors[item.colorIndex]?.imageIndex ?? 0]}" alt="${product.title}">
                    <div class="item-details">
                        <h4>${product.title}</h4>
                        <p>Talla: ${item.size} • Cantidad: ${item.quantity}</p>
                    </div>
                    <div class="item-price">$${(product.price * item.quantity).toFixed(2)}</div>
                </div>
            `;
        }).join('');
        
        // Cargar métodos de pago
        const methodsContainer = modal.querySelector('#payment-methods');
        methodsContainer.innerHTML = paymentMethods.map(method => `
            <button class="method-option" type="button" data-method="${method.id}" aria-pressed="false">
                <i class="${method.icon}"></i>
                <span>${method.name}</span>
            </button>
        `).join('');
    }

    function setupCheckoutEvents(modal) {
        const closeBtn = modal.querySelector('.checkout-close');
        const backBtn = modal.querySelector('#back-to-cart');
        const confirmBtn = modal.querySelector('#confirm-payment');
        const methodOptions = modal.querySelectorAll('.method-option');
        const cardNumber = modal.querySelector('#card-number');
        const cardExpiry = modal.querySelector('#card-expiry');
        const cardCvc = modal.querySelector('#card-cvc');
        const cardName = modal.querySelector('#card-name');
        
        const closeCheckout = (openCart = false) => {
            modal.style.animation = 'slideOut 0.3s ease forwards';
            setTimeout(() => {
                modal.remove();
                if (openCart) elements.cartSidebar.classList.add('active');
                unlockPage();
            }, 300);
        };

        closeBtn.addEventListener('click', () => closeCheckout());
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeCheckout();
            }
        });
        
        // Volver al carrito
        backBtn.addEventListener('click', () => {
            closeCheckout(true);
        });
        
        // Seleccionar método de pago
        methodOptions.forEach(option => {
            option.addEventListener('click', () => {
                methodOptions.forEach(opt => opt.classList.remove('selected'));
                methodOptions.forEach(opt => opt.setAttribute('aria-pressed', 'false'));
                option.classList.add('selected');
                option.setAttribute('aria-pressed', 'true');
                
                // Mostrar/ocultar detalles de tarjeta
                const method = option.dataset.method;
                const cardDetails = modal.querySelector('#card-details');
                cardDetails.style.display = method === 'card' ? 'block' : 'none';
            });
        });
        
        // Formatear número de tarjeta
        if (cardNumber) {
            cardNumber.addEventListener('input', formatCardNumber);
        }
        
        if (cardExpiry) {
            cardExpiry.addEventListener('input', formatCardExpiry);
        }
        
        if (cardCvc) {
            cardCvc.addEventListener('input', formatCardCVC);
        }
        
        // Confirmar pago
        confirmBtn.addEventListener('click', () => {
            if (validatePaymentForm(modal)) {
                processPayment(modal);
            }
        });
    }

    function formatCardNumber(e) {
        let value = e.target.value.replace(/\D/g, '');
        value = value.replace(/(.{4})/g, '$1 ').trim();
        e.target.value = value.substring(0, 19);
    }

    function formatCardExpiry(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 2) {
            value = value.substring(0, 2) + '/' + value.substring(2, 4);
        }
        e.target.value = value.substring(0, 5);
    }

    function formatCardCVC(e) {
        let value = e.target.value.replace(/\D/g, '');
        e.target.value = value.substring(0, 3);
    }

    function validatePaymentForm(modal) {
        const selectedMethod = modal.querySelector('.method-option.selected');
        
        if (!selectedMethod) {
            showToast('Por favor selecciona un método de pago', 'warning');
            return false;
        }
        
        const method = selectedMethod.dataset.method;
        
        if (method === 'card') {
            const cardNumber = modal.querySelector('#card-number').value;
            const cardExpiry = modal.querySelector('#card-expiry').value;
            const cardCvc = modal.querySelector('#card-cvc').value;
            const cardName = modal.querySelector('#card-name').value;
            
            if (!cardNumber || cardNumber.replace(/\s/g, '').length !== 16) {
                showToast('Número de tarjeta inválido', 'error');
                return false;
            }
            
            if (!cardExpiry || !/^\d{2}\/\d{2}$/.test(cardExpiry)) {
                showToast('Fecha de expiración inválida', 'error');
                return false;
            }
            
            if (!cardCvc || cardCvc.length !== 3) {
                showToast('CVC inválido', 'error');
                return false;
            }
            
            if (!cardName || cardName.trim().length < 3) {
                showToast('Nombre en la tarjeta inválido', 'error');
                return false;
            }
        }
        
        const shippingAddress = modal.querySelector('#shipping-address').value;
        const shippingCity = modal.querySelector('#shipping-city').value;
        const shippingZip = modal.querySelector('#shipping-zip').value;
        
        if (!shippingAddress || !shippingCity || !shippingZip) {
            showToast('Por favor completa la información de envío', 'warning');
            return false;
        }
        
        return true;
    }

    function processPayment(modal) {
        // Mostrar estado de procesamiento
        const confirmBtn = modal.querySelector('#confirm-payment');
        const originalText = confirmBtn.innerHTML;
        
        confirmBtn.innerHTML = `
            <i class="fas fa-spinner fa-spin"></i>
            Procesando pago...
        `;
        confirmBtn.disabled = true;
        
        // Simular procesamiento de pago
        setTimeout(() => {
            // Éxito del pago
            showToast('¡Pago procesado exitosamente!', 'success');
            
            // Crear confirmación de pedido
            createOrderConfirmation();
            
            // Limpiar carrito
            state.cart = [];
            storage.remove('sportstep_cart');
            updateCartCount();
            
            // Cerrar modales
            modal.style.animation = 'slideOut 0.3s ease forwards';
            setTimeout(() => {
                modal.remove();
                if (elements.cartSidebar.classList.contains('active')) {
                    elements.cartSidebar.classList.remove('active');
                }
            }, 300);
            
        }, 2000);
    }

    function createOrderConfirmation() {
        const confirmationModal = document.createElement('div');
        confirmationModal.className = 'modal-overlay confirmation-modal';
        confirmationModal.setAttribute('role', 'dialog');
        confirmationModal.setAttribute('aria-modal', 'true');
        confirmationModal.setAttribute('aria-label', 'Pedido confirmado');
        confirmationModal.innerHTML = `
            <div class="modal-container confirmation-container">
                <button class="modal-close confirmation-close" type="button" aria-label="Cerrar confirmacion">
                    <i class="fas fa-times"></i>
                </button>
                <div class="confirmation-content">
                    <div class="confirmation-icon success">
                        <i class="fas fa-check-circle"></i>
                    </div>
                    
                    <h2>¡Pedido Confirmado!</h2>
                    <p class="order-number">Número de pedido: #${Math.floor(100000 + Math.random() * 900000)}</p>
                    
                    <div class="confirmation-details">
                        <div class="detail-item">
                            <i class="fas fa-box"></i>
                            <div>
                                <h4>Tu pedido está siendo procesado</h4>
                                <p>Recibirás un email de confirmación en breve</p>
                            </div>
                        </div>
                        
                        <div class="detail-item">
                            <i class="fas fa-shipping-fast"></i>
                            <div>
                                <h4>Envío estimado</h4>
                                <p>2-3 días hábiles</p>
                            </div>
                        </div>
                        
                        <div class="detail-item">
                            <i class="fas fa-map-marker-alt"></i>
                            <div>
                                <h4>Seguimiento del pedido</h4>
                                <p>Disponible en tu cuenta</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="confirmation-actions">
                        <button class="btn-primary continue-shopping-confirm" id="continue-shopping-confirm">
                            <i class="fas fa-shopping-bag"></i>
                            Seguir Comprando
                        </button>
                        <button class="btn-secondary view-order" id="view-order">
                            <i class="fas fa-receipt"></i>
                            Ver Detalles del Pedido
                        </button>
                    </div>
                    
                    <div class="thank-you-message">
                        <p>¡Gracias por tu compra en <strong>SportStep</strong>!</p>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(confirmationModal);
        
        // Mostrar modal
        setTimeout(() => {
            confirmationModal.style.display = 'flex';
            lockPage(confirmationModal.querySelector('.confirmation-close'));
        }, 10);
        
        // Configurar eventos
        const continueBtn = confirmationModal.querySelector('#continue-shopping-confirm');
        const viewBtn = confirmationModal.querySelector('#view-order');

        const closeConfirmation = () => {
            confirmationModal.style.animation = 'slideOut 0.3s ease forwards';
            setTimeout(() => {
                confirmationModal.remove();
                unlockPage();
            }, 300);
        };

        confirmationModal.querySelector('.confirmation-close').addEventListener('click', closeConfirmation);
        continueBtn.addEventListener('click', closeConfirmation);
        
        viewBtn.addEventListener('click', () => {
            showToast('Esta función estará disponible en tu cuenta', 'info');
        });
        
        confirmationModal.addEventListener('click', (e) => {
            if (e.target === confirmationModal) {
                closeConfirmation();
            }
        });
    }

    // ========== RENDER FUNCTIONS (mantener igual) ==========
    function renderProducts() {
        const catalogProducts = state.showFavorites
            ? products.filter(product => state.wishlist.includes(product.id))
            : products;
        const filtered = filterCatalog(catalogProducts, {
            category: state.currentFilter,
            brand: state.currentBrand,
            maxPrice: state.maxPrice,
            search: state.searchTerm
        });
        const sorted = sortCatalog(filtered, state.currentSort);
        const displayed = sorted.slice(0, state.visibleCount);
        
        elements.productsGrid.innerHTML = '';
        elements.productsCount.querySelector('.count-number').textContent = displayed.length;
        elements.loadMoreBtn.hidden = displayed.length >= sorted.length;
        
        if (displayed.length === 0) {
            elements.productsGrid.innerHTML = `
                <div class="no-products">
                    <i class="fas fa-search"></i>
                    <h3>No se encontraron productos</h3>
                    <p>Intenta con otros filtros o términos de búsqueda</p>
                </div>
            `;
            return;
        }

        displayed.forEach(product => {
            const productCard = buildProductCard(product);
            elements.productsGrid.appendChild(productCard);
        });

    }

    // ========== MODAL FUNCTIONS (actualizada) ==========
    function openProductModal(productId, initialColor = 0) {
        const product = products.find(p => p.id === productId);
        if (!product) return;

        state.selectedProduct = product;
        state.selectedColor = Math.min(initialColor, product.colors.length - 1);
        state.selectedSize = product.availableSizes[0] || null;
        state.selectedQuantity = 1;
        state.currentImageIndex = product.colors[state.selectedColor]?.imageIndex ?? 0;
        
        updateProductModal(product);
        elements.productModal.style.display = 'flex';
        lockPage(elements.modalClose);
    }

    function updateProductModal(product) {
        // Actualizar información básica
        document.getElementById('modal-brand').textContent = product.brand;
        document.getElementById('modal-title').textContent = product.title;
        document.getElementById('modal-description').textContent = product.description;
        document.getElementById('modal-stars').innerHTML = buildStarRating(product.rating);
        document.getElementById('modal-reviews').textContent = `(${product.reviews} reviews)`;
        
        // Actualizar precio
        const priceEl = document.getElementById('modal-price');
        const originalPriceEl = document.getElementById('modal-original-price');
        const discountEl = document.getElementById('modal-discount');
        
        priceEl.textContent = `$${product.price.toFixed(2)}`;
        
        if (product.originalPrice) {
            originalPriceEl.textContent = `$${product.originalPrice.toFixed(2)}`;
            discountEl.textContent = `-${product.discount}%`;
            originalPriceEl.style.display = 'inline';
            discountEl.style.display = 'inline';
        } else {
            originalPriceEl.style.display = 'none';
            discountEl.style.display = 'none';
        }
        
        // Actualizar imágenes
        elements.mainImage.src = product.images[state.currentImageIndex];
        elements.mainImage.alt = `${product.brand} ${product.title}`;
        const hasGallery = product.images.length > 1;
        elements.prevBtn.hidden = !hasGallery;
        elements.nextBtn.hidden = !hasGallery;
        
        // Actualizar thumbnails
        const thumbnailContainer = document.getElementById('thumbnail-container');
        thumbnailContainer.parentElement.hidden = !hasGallery;
        thumbnailContainer.innerHTML = product.images.map((img, index) => `
            <img src="${img}" alt="${product.title} - vista ${index + 1}" loading="lazy" decoding="async"
                 class="thumbnail ${index === state.currentImageIndex ? 'active' : ''}"
                 data-index="${index}">
        `).join('');
        
        // Actualizar opciones de color
        const colorOptions = document.getElementById('color-options');
        colorOptions.closest('.option-group').hidden = product.colors.length <= 1;
        colorOptions.innerHTML = product.colors.map((color, index) => `
            <button class="color-option-modal ${index === state.selectedColor ? 'selected' : ''}" type="button"
                 style="background-color: ${color.code}"
                 data-index="${index}"
                 title="${color.name}" aria-label="Seleccionar ${color.name}"
                 aria-pressed="${index === state.selectedColor}"></button>
        `).join('');

        const wishlistButton = elements.productModal.querySelector('.wishlist-modal-btn');
        const isFavorite = state.wishlist.includes(product.id);
        wishlistButton.classList.toggle('active', isFavorite);
        wishlistButton.setAttribute('aria-pressed', String(isFavorite));
        wishlistButton.querySelector('i').className = isFavorite ? 'fas fa-heart' : 'far fa-heart';
        
        // Actualizar opciones de tamaño
        const sizeOptions = document.getElementById('size-options');
        sizeOptions.innerHTML = product.sizes.map(size => {
            const isAvailable = product.availableSizes.includes(size);
            const isSelected = state.selectedSize === size;
            return `
                <button class="size-option ${isAvailable ? '' : 'unavailable'} ${isSelected ? 'selected' : ''}" type="button"
                     data-size="${size}" ${!isAvailable ? 'disabled' : ''} aria-pressed="${isSelected}">
                    ${size}
                </button>
            `;
        }).join('');
        
        // Actualizar cantidad
        document.getElementById('quantity-input').value = state.selectedQuantity;
    }

    // ========== CART FUNCTIONS (mantener igual) ==========
    function updateCartCount() {
        const itemCount = state.cart.reduce((total, item) => total + item.quantity, 0);
        elements.cartCount.textContent = itemCount;
        elements.cartBtn.setAttribute('aria-label', `Abrir carrito, ${itemCount} ${itemCount === 1 ? 'producto' : 'productos'}`);
    }

    function updateWishlistCount() {
        const itemCount = state.wishlist.length;
        elements.wishlistCount.textContent = itemCount;
        document.getElementById('wishlist-btn')?.setAttribute(
            'aria-label',
            `Abrir favoritos, ${itemCount} ${itemCount === 1 ? 'producto' : 'productos'}`
        );
    }

    function toggleWishlist(productId) {
        const index = state.wishlist.indexOf(productId);
        if (index === -1) {
            state.wishlist.push(productId);
            showToast('Producto guardado en favoritos', 'success');
        } else {
            state.wishlist.splice(index, 1);
            showToast('Producto eliminado de favoritos', 'info');
        }
        storage.set('sportstep_wishlist', state.wishlist);
        updateWishlistCount();
        if (state.showFavorites) renderProducts();
        updateProductModal(state.selectedProduct);
    }

    function loadCartItems() {
        const cartItems = document.getElementById('cart-items');
        const cartSummary = document.getElementById('cart-summary');
        
        if (state.cart.length === 0) {
            cartItems.innerHTML = `
                <div class="empty-cart">
                    <div class="empty-cart-icon">
                        <i class="fas fa-shopping-bag"></i>
                    </div>
                    <h4>Tu carrito está vacío</h4>
                    <p>Añade algunos productos para comenzar</p>
                    <button class="btn-primary continue-shopping" id="continue-shopping">
                        Seguir Comprando
                    </button>
                </div>
            `;
            cartSummary.style.display = 'none';
            return;
        }
        
        cartSummary.style.display = 'block';
        
        let subtotal = 0;
        cartItems.innerHTML = state.cart.map(item => {
            const product = products.find(p => p.id === item.productId);
            if (!product) return '';
            
            const itemTotal = product.price * item.quantity;
            subtotal += itemTotal;
            const color = product.colors[item.colorIndex] || product.colors[0];
            
            return `
                <div class="cart-item" data-id="${item.id}">
                    <img src="${product.images[color.imageIndex]}" alt="${product.title}, ${color.name}" class="cart-item-image">
                    <div class="cart-item-details">
                        <h4 class="cart-item-title">${product.title}</h4>
                        <p class="cart-item-info">${product.brand} • Talla: ${item.size} • ${color.name}</p>
                        <p class="cart-item-price">$${product.price.toFixed(2)}</p>
                    </div>
                    <div class="cart-item-quantity">
                        <button class="quantity-control minus" data-id="${item.id}">-</button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-control plus" data-id="${item.id}">+</button>
                    </div>
                    <button class="cart-item-remove" data-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
        }).join('');
        
        const shipping = subtotal > 50 ? 0 : 9.99;
        const total = subtotal + shipping;
        
        elements.cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
        elements.cartShipping.textContent = shipping === 0 ? 'Gratis' : `$${shipping.toFixed(2)}`;
        elements.cartTotal.textContent = `$${total.toFixed(2)}`;
    }

    function addToCart(productId, size = null, colorIndex = 0, quantity = 1) {
        const product = products.find(p => p.id === productId);
        if (!product) return;
        
        const selectedSize = size || product.availableSizes[0];
        if (!selectedSize) {
            showToast('Por favor selecciona una talla', 'warning');
            return;
        }
        
        const existingIndex = state.cart.findIndex(item => 
            item.productId === productId && 
            item.size === selectedSize && 
            item.colorIndex === colorIndex
        );
        
        if (existingIndex !== -1) {
            state.cart[existingIndex].quantity += quantity;
        } else {
            const cartItem = {
                id: Date.now(),
                productId,
                size: selectedSize,
                colorIndex,
                quantity
            };
            state.cart.push(cartItem);
        }
        
        storage.set('sportstep_cart', state.cart);
        updateCartCount();
        loadCartItems();
        showToast(`${product.title} añadido al carrito`, 'success');
    }

    function updateCartItemQuantity(itemId, change) {
        const itemIndex = state.cart.findIndex(item => item.id === itemId);
        if (itemIndex === -1) return;
        
        const newQuantity = state.cart[itemIndex].quantity + change;
        
        if (newQuantity < 1) {
            state.cart.splice(itemIndex, 1);
        } else if (newQuantity <= 10) {
            state.cart[itemIndex].quantity = newQuantity;
        } else {
            showToast('Cantidad máxima: 10 unidades', 'warning');
            return;
        }
        
        storage.set('sportstep_cart', state.cart);
        updateCartCount();
        loadCartItems();
    }

    function removeCartItem(itemId) {
        state.cart = state.cart.filter(item => item.id !== itemId);
        storage.set('sportstep_cart', state.cart);
        updateCartCount();
        loadCartItems();
        showToast('Producto eliminado del carrito', 'info');
    }

    // ========== TOAST NOTIFICATIONS ==========
    function showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icons = {
            success: 'fas fa-check-circle',
            error: 'fas fa-exclamation-circle',
            warning: 'fas fa-exclamation-triangle',
            info: 'fas fa-info-circle'
        };
        
        toast.innerHTML = `
            <i class="toast-icon ${icons[type]}"></i>
            <div class="toast-content">
                <div class="toast-title">${type.charAt(0).toUpperCase() + type.slice(1)}</div>
                <div class="toast-message">${message}</div>
            </div>
            <button class="toast-close">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        elements.toastContainer.appendChild(toast);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            toast.style.animation = 'slideOutRight 0.3s ease forwards';
            setTimeout(() => toast.remove(), 300);
        }, 5000);
        
        // Close button
        toast.querySelector('.toast-close').addEventListener('click', () => {
            toast.style.animation = 'slideOutRight 0.3s ease forwards';
            setTimeout(() => toast.remove(), 300);
        });
    }

    function updateCardColor(card, productId, colorIndex) {
        const product = products.find(item => item.id === productId);
        const color = product?.colors[colorIndex];
        const image = card.querySelector('.product-image');
        if (!product || !color || !image) return;

        card.querySelectorAll('.color-dot').forEach((dot, index) => {
            const isSelected = index === colorIndex;
            dot.classList.toggle('active', isSelected);
            dot.setAttribute('aria-pressed', String(isSelected));
        });

        const alternateImage = product.images[color.imageIndex];
        image.src = alternateImage || product.images[0];
        image.alt = `${product.brand} ${product.title}, color ${color.name}`;
        card.dataset.selectedColor = String(colorIndex);
        image.classList.remove('color-changing');
        void image.offsetWidth;
        image.classList.add('color-changing');
        window.setTimeout(() => image.classList.remove('color-changing'), 280);
    }

    // ========== EVENT HANDLERS ==========
    function setupEventListeners() {
        // Theme toggle
        elements.themeToggle.addEventListener('click', () => theme.toggle());
        
        // Cart toggle
        elements.cartBtn.addEventListener('click', () => {
            elements.cartSidebar.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
        
        elements.cartClose.addEventListener('click', () => {
            elements.cartSidebar.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
        
        // Modal close
        elements.modalClose.addEventListener('click', closeModal);
        
        // Continue shopping
        elements.continueShopping.addEventListener('click', () => {
            elements.cartSidebar.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
        
        // Checkout
        setupCheckout();
        
        // Load more
        elements.loadMoreBtn.addEventListener('click', () => {
            state.visibleCount += PRODUCTS_PER_PAGE;
            renderProducts();
        });
        
        // Explore button
        elements.exploreBtn.addEventListener('click', () => {
            document.querySelector('.filters-section').scrollIntoView({ 
                behavior: 'smooth' 
            });
        });
        
        // Gallery navigation
        setupGalleryNavigation();
        
        // Size guide
        setupSizeGuide();
        
        // Quick view and add to cart from product grid
        elements.productsGrid.addEventListener('click', (e) => {
            const quickViewBtn = e.target.closest('.quick-view-btn');
            const quickAddBtn = e.target.closest('.quick-add');
            const colorDot = e.target.closest('.color-dot');
            const productCard = e.target.closest('.product-card');

            if (colorDot && productCard) {
                const productId = parseInt(productCard.dataset.id);
                const colorIndex = parseInt(colorDot.dataset.colorIndex);
                updateCardColor(productCard, productId, colorIndex);
                return;
            }
            
            if (quickViewBtn) {
                const productId = parseInt(quickViewBtn.dataset.id);
                openProductModal(productId, parseInt(productCard?.dataset.selectedColor || '0'));
            }
            
            if (quickAddBtn) {
                const productId = parseInt(quickAddBtn.dataset.id);
                addToCart(productId, null, parseInt(productCard?.dataset.selectedColor || '0'));
            }
            
            if (productCard && !quickViewBtn && !quickAddBtn) {
                const productId = parseInt(productCard.dataset.id);
                openProductModal(productId, parseInt(productCard.dataset.selectedColor || '0'));
            }
        });
        
        // Product modal interactions
        elements.productModal.addEventListener('click', (e) => {
            const target = e.target;
            
            // Close modal on overlay click
            if (target === elements.productModal) {
                closeModal();
            }
            
            // Thumbnail selection
            if (target.classList.contains('thumbnail')) {
                const index = parseInt(target.dataset.index);
                state.currentImageIndex = index;
                updateGalleryImage();
                
                // Update selected color if applicable
                const colorIndex = state.selectedProduct.colors.findIndex(color => 
                    color.imageIndex === index
                );
                if (colorIndex !== -1 && colorIndex !== state.selectedColor) {
                    state.selectedColor = colorIndex;
                    updateColorSelection();
                }
            }
            
            // Color selection
            if (target.classList.contains('color-option-modal')) {
                state.selectedColor = parseInt(target.dataset.index);
                updateColorSelection();
                
                // Update to corresponding image
                const color = state.selectedProduct.colors[state.selectedColor];
                if (color && color.imageIndex < state.selectedProduct.images.length) {
                    state.currentImageIndex = color.imageIndex;
                    updateGalleryImage();
                }
            }
            
            // Size selection
            if (target.classList.contains('size-option') && !target.classList.contains('unavailable')) {
                state.selectedSize = parseInt(target.dataset.size);
                document.querySelectorAll('.size-option').forEach(opt => {
                    opt.classList.remove('selected');
                });
                target.classList.add('selected');
            }
            
            // Quantity controls
            const quantityButton = target.closest('.quantity-btn');
            if (quantityButton) {
                const isMinus = quantityButton.classList.contains('minus-btn');
                const quantityInput = document.getElementById('quantity-input');
                
                if (isMinus && state.selectedQuantity > 1) {
                    state.selectedQuantity--;
                } else if (!isMinus && state.selectedQuantity < 10) {
                    state.selectedQuantity++;
                }
                
                quantityInput.value = state.selectedQuantity;
            }

            if (target.closest('.wishlist-modal-btn')) {
                toggleWishlist(state.selectedProduct.id);
            }
            
            // Add to cart from modal
            if (target.id === 'modal-add-to-cart' || target.closest('#modal-add-to-cart')) {
                if (!state.selectedSize) {
                    showToast('Por favor selecciona una talla', 'warning');
                    return;
                }
                
                addToCart(
                    state.selectedProduct.id,
                    state.selectedSize,
                    state.selectedColor,
                    state.selectedQuantity
                );
                
                setTimeout(() => {
                    closeModal();
                }, 1000);
            }
        });
        
        // Cart interactions (delegated)
        elements.cartItems.addEventListener('click', (e) => {
            const target = e.target;
            if (target.closest('.continue-shopping')) {
                elements.cartSidebar.classList.remove('active');
                document.body.style.overflow = 'auto';
                return;
            }
            const itemId = target.dataset.id ? parseInt(target.dataset.id) : 
                          target.closest('[data-id]')?.dataset.id;
            
            if (!itemId) return;
            
            if (target.classList.contains('minus') || target.closest('.minus')) {
                updateCartItemQuantity(itemId, -1);
            } else if (target.classList.contains('plus') || target.closest('.plus')) {
                updateCartItemQuantity(itemId, 1);
            } else if (target.classList.contains('cart-item-remove') || 
                      target.closest('.cart-item-remove')) {
                removeCartItem(itemId);
            }
        });
        
        // Close modal with ESC key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const transientModal = [...document.querySelectorAll('.size-guide-modal, .checkout-modal, .confirmation-modal')]
                    .reverse()
                    .find(modal => modal.style.display === 'flex');
                if (transientModal) {
                    transientModal.querySelector('.modal-close')?.click();
                    return;
                }
                closeModal();
                elements.cartSidebar.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });

        document.getElementById('quantity-input').addEventListener('change', (e) => {
            const nextQuantity = Math.max(1, Math.min(10, parseInt(e.target.value) || 1));
            state.selectedQuantity = nextQuantity;
            e.target.value = nextQuantity;
        });

        document.getElementById('wishlist-btn')?.addEventListener('click', () => {
            if (!state.wishlist.length) {
                showToast('Todavia no tienes productos favoritos', 'info');
                return;
            }
            state.showFavorites = !state.showFavorites;
            state.visibleCount = PRODUCTS_PER_PAGE;
            renderProducts();
            document.getElementById('wishlist-btn').classList.toggle('active', state.showFavorites);
            document.querySelector('.products-section').scrollIntoView({ behavior: 'smooth' });
            showToast(state.showFavorites ? 'Mostrando tus favoritos' : 'Mostrando todo el catalogo', 'info');
        });

        document.querySelector('.user-btn')?.addEventListener('click', () => {
            showToast('El area de cliente estara disponible proximamente', 'info');
        });
        
        // Search functionality
        const searchInput = document.querySelector('.search-input');
        searchInput.addEventListener('input', (e) => {
            state.searchTerm = e.target.value.trim().toLowerCase();
            state.visibleCount = PRODUCTS_PER_PAGE;
            renderProducts();
        });
        
        // Filter chips
        document.querySelectorAll('.filter-chip').forEach(chip => {
            chip.addEventListener('click', () => {
                document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                state.currentFilter = chip.dataset.filter;
                state.visibleCount = PRODUCTS_PER_PAGE;
                renderProducts();
            });
        });

        // Category shortcuts in the main navigation
        document.querySelectorAll('[data-nav-filter]').forEach(link => {
            link.addEventListener('click', () => {
                const selectedFilter = link.dataset.navFilter;
                const matchingChip = document.querySelector(`.filter-chip[data-filter="${selectedFilter}"]`);

                document.querySelectorAll('.filter-chip').forEach(chip => chip.classList.remove('active'));
                matchingChip?.classList.add('active');
                state.currentFilter = selectedFilter;
                state.visibleCount = PRODUCTS_PER_PAGE;
                renderProducts();
            });
        });
        
        // Brand filters
        document.querySelectorAll('.brand-filter').forEach(filter => {
            filter.addEventListener('click', () => {
                document.querySelectorAll('.brand-filter').forEach(f => f.classList.remove('active'));
                filter.classList.add('active');
                state.currentBrand = filter.dataset.brand;
                state.visibleCount = PRODUCTS_PER_PAGE;
                renderProducts();
            });
        });
        
        // Price slider
        elements.priceSlider.addEventListener('input', (e) => {
            state.maxPrice = parseInt(e.target.value);
            elements.priceValue.textContent = `$0 - $${state.maxPrice}`;
            state.visibleCount = PRODUCTS_PER_PAGE;
            renderProducts();
        });
        
        // Sort select
        document.querySelector('.sort-select').addEventListener('change', (e) => {
            state.currentSort = e.target.value;
            state.visibleCount = PRODUCTS_PER_PAGE;
            renderProducts();
        });
    }

    function updateColorSelection() {
        document.querySelectorAll('.color-option-modal').forEach((opt, index) => {
            opt.classList.toggle('selected', index === state.selectedColor);
            opt.setAttribute('aria-pressed', String(index === state.selectedColor));
        });
    }

    function closeModal() {
        if (elements.productModal.style.display !== 'flex') return;
        elements.productModal.style.display = 'none';
        unlockPage();
    }

    // ========== INITIALIZE ==========
    init();
}

initializeApp();

// Add custom styles for new components
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    /* ====== TAMAÑO GUIDE STYLES ====== */
    .size-guide-modal .modal-container {
        max-width: 800px;
        max-height: 90vh;
        overflow-y: auto;
    }
    
    .size-guide-content {
        padding: var(--spacing-2xl);
    }
    
    .size-guide-content h2 {
        font-size: 2rem;
        margin-bottom: var(--spacing-sm);
        display: flex;
        align-items: center;
        gap: var(--spacing-sm);
    }
    
    .guide-subtitle {
        color: var(--text-secondary);
        margin-bottom: var(--spacing-xl);
    }
    
    .size-tabs {
        display: flex;
        gap: var(--spacing-sm);
        margin-bottom: var(--spacing-lg);
    }
    
    .size-tab {
        padding: var(--spacing-md) var(--spacing-xl);
        background: var(--bg-secondary);
        border: 2px solid var(--border-color);
        border-radius: var(--radius-full);
        color: var(--text-secondary);
        font-weight: 600;
        cursor: pointer;
        transition: all var(--transition-normal);
    }
    
    .size-tab:hover {
        border-color: var(--primary-color);
        color: var(--primary-color);
    }
    
    .size-tab.active {
        background: var(--gradient-primary);
        color: white;
        border-color: transparent;
    }
    
    .size-table-container {
        overflow-x: auto;
        margin: var(--spacing-xl) 0;
        border-radius: var(--radius-lg);
        border: 1px solid var(--border-color);
    }
    
    .size-table {
        width: 100%;
        border-collapse: collapse;
        background: var(--bg-card);
    }
    
    .size-table th {
        background: var(--bg-tertiary);
        padding: var(--spacing-lg);
        text-align: left;
        font-weight: 600;
        color: var(--text-primary);
        border-bottom: 2px solid var(--border-color);
    }
    
    .size-table td {
        padding: var(--spacing-md) var(--spacing-lg);
        border-bottom: 1px solid var(--border-color);
        color: var(--text-secondary);
    }
    
    .size-table tr:hover {
        background: var(--bg-secondary);
    }
    
    .size-table .size-cell {
        font-weight: 700;
        color: var(--primary-color);
    }
    
    .measurement-guide {
        background: var(--bg-secondary);
        border-radius: var(--radius-lg);
        padding: var(--spacing-xl);
        margin: var(--spacing-xl) 0;
    }
    
    .measurement-guide h3 {
        font-size: 1.25rem;
        margin-bottom: var(--spacing-lg);
        display: flex;
        align-items: center;
        gap: var(--spacing-sm);
    }
    
    .measurement-steps {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: var(--spacing-lg);
    }
    
    .step {
        display: flex;
        gap: var(--spacing-md);
    }
    
    .step-number {
        width: 36px;
        height: 36px;
        background: var(--gradient-primary);
        color: white;
        border-radius: var(--radius-full);
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        flex-shrink: 0;
    }
    
    .step-content h4 {
        font-size: 1rem;
        margin-bottom: var(--spacing-xs);
        color: var(--text-primary);
    }
    
    .step-content p {
        font-size: 0.875rem;
        color: var(--text-secondary);
    }
    
    .size-tips {
        background: var(--bg-tertiary);
        border-radius: var(--radius-lg);
        padding: var(--spacing-xl);
        border-left: 4px solid var(--primary-color);
    }
    
    .size-tips h3 {
        font-size: 1.25rem;
        margin-bottom: var(--spacing-md);
        display: flex;
        align-items: center;
        gap: var(--spacing-sm);
    }
    
    .size-tips ul {
        list-style: none;
        padding-left: var(--spacing-md);
    }
    
    .size-tips li {
        margin-bottom: var(--spacing-sm);
        color: var(--text-secondary);
        position: relative;
        padding-left: var(--spacing-lg);
    }
    
    .size-tips li:before {
        content: '✓';
        position: absolute;
        left: 0;
        color: var(--primary-color);
        font-weight: bold;
    }
    
    /* ====== CHECKOUT STYLES ====== */
    .checkout-modal .modal-container {
        max-width: 1000px;
        max-height: 90vh;
        overflow-y: auto;
    }
    
    .checkout-content {
        padding: var(--spacing-2xl);
    }
    
    .checkout-header {
        text-align: center;
        margin-bottom: var(--spacing-2xl);
    }
    
    .checkout-header h2 {
        font-size: 2rem;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: var(--spacing-sm);
        margin-bottom: var(--spacing-sm);
    }
    
    .checkout-subtitle {
        color: var(--text-secondary);
    }
    
    .checkout-grid {
        display: grid;
        grid-template-columns: 1fr 1.5fr;
        gap: var(--spacing-2xl);
    }
    
    .order-summary, .payment-section {
        background: var(--bg-card);
        border-radius: var(--radius-xl);
        padding: var(--spacing-xl);
        border: 1px solid var(--border-color);
    }
    
    .order-summary h3, .payment-section h3 {
        font-size: 1.25rem;
        margin-bottom: var(--spacing-lg);
        display: flex;
        align-items: center;
        gap: var(--spacing-sm);
    }
    
    .summary-items {
        max-height: 300px;
        overflow-y: auto;
        margin-bottom: var(--spacing-lg);
    }
    
    .checkout-item {
        display: flex;
        align-items: center;
        gap: var(--spacing-md);
        padding: var(--spacing-md);
        background: var(--bg-secondary);
        border-radius: var(--radius-md);
        margin-bottom: var(--spacing-sm);
    }
    
    .checkout-item img {
        width: 60px;
        height: 60px;
        object-fit: cover;
        border-radius: var(--radius-sm);
    }
    
    .item-details {
        flex: 1;
    }
    
    .item-details h4 {
        font-size: 0.875rem;
        margin-bottom: 4px;
        color: var(--text-primary);
    }
    
    .item-details p {
        font-size: 0.75rem;
        color: var(--text-tertiary);
    }
    
    .item-price {
        font-weight: 700;
        color: var(--primary-color);
    }
    
    .summary-totals {
        border-top: 2px solid var(--border-color);
        padding-top: var(--spacing-lg);
    }
    
    .total-row {
        display: flex;
        justify-content: space-between;
        margin-bottom: var(--spacing-sm);
        color: var(--text-secondary);
    }
    
    .total-row.grand-total {
        font-size: 1.25rem;
        font-weight: 700;
        color: var(--text-primary);
        margin-top: var(--spacing-md);
        padding-top: var(--spacing-md);
        border-top: 1px solid var(--border-color);
    }
    
    .method-options {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: var(--spacing-sm);
        margin-bottom: var(--spacing-xl);
    }
    
    .method-option {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--spacing-sm);
        padding: var(--spacing-lg);
        background: var(--bg-secondary);
        border: 2px solid var(--border-color);
        border-radius: var(--radius-lg);
        cursor: pointer;
        transition: all var(--transition-normal);
    }
    
    .method-option:hover {
        border-color: var(--primary-color);
    }
    
    .method-option.selected {
        background: var(--gradient-primary);
        border-color: transparent;
        color: white;
    }
    
    .method-option i {
        font-size: 1.5rem;
    }
    
    .method-option span {
        font-size: 0.875rem;
        font-weight: 600;
        text-align: center;
    }
    
    .card-details {
        margin: var(--spacing-xl) 0;
        padding: var(--spacing-xl);
        background: var(--bg-secondary);
        border-radius: var(--radius-lg);
    }
    
    .form-group {
        margin-bottom: var(--spacing-lg);
    }
    
    .form-group label {
        display: block;
        margin-bottom: var(--spacing-sm);
        font-weight: 600;
        color: var(--text-primary);
    }
    
    .form-group input {
        width: 100%;
        padding: var(--spacing-md);
        background: var(--bg-primary);
        border: 2px solid var(--border-color);
        border-radius: var(--radius-md);
        color: var(--text-primary);
        font-size: 1rem;
        transition: all var(--transition-normal);
    }
    
    .form-group input:focus {
        outline: none;
        border-color: var(--primary-color);
        box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1);
    }
    
    .input-with-icon {
        position: relative;
    }
    
    .input-with-icon i {
        position: absolute;
        left: var(--spacing-md);
        top: 50%;
        transform: translateY(-50%);
        color: var(--text-tertiary);
    }
    
    .input-with-icon input {
        padding-left: calc(var(--spacing-md) * 3);
    }
    
    .form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: var(--spacing-lg);
    }
    
    .shipping-info {
        margin: var(--spacing-xl) 0;
        padding-top: var(--spacing-xl);
        border-top: 1px solid var(--border-color);
    }
    
    .checkout-actions {
        display: flex;
        gap: var(--spacing-md);
        margin: var(--spacing-xl) 0;
    }
    
    .security-notice {
        display: flex;
        align-items: center;
        gap: var(--spacing-md);
        padding: var(--spacing-lg);
        background: var(--bg-secondary);
        border-radius: var(--radius-lg);
        border-left: 4px solid #10b981;
    }
    
    .security-notice i {
        font-size: 1.5rem;
        color: #10b981;
    }
    
    .security-notice p {
        font-size: 0.875rem;
        color: var(--text-secondary);
    }
    
    .security-notice strong {
        color: var(--text-primary);
    }
    
    /* ====== ORDER CONFIRMATION STYLES ====== */
    .confirmation-modal .modal-container {
        max-width: 600px;
    }
    
    .confirmation-content {
        padding: var(--spacing-2xl);
        text-align: center;
    }
    
    .confirmation-icon {
        width: 80px;
        height: 80px;
        background: var(--gradient-primary);
        border-radius: var(--radius-full);
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto var(--spacing-xl);
        color: white;
        font-size: 2.5rem;
    }
    
    .confirmation-icon.success {
        background: linear-gradient(135deg, #10b981 0%, #34d399 100%);
    }
    
    .confirmation-content h2 {
        font-size: 2rem;
        margin-bottom: var(--spacing-sm);
    }
    
    .order-number {
        color: var(--text-secondary);
        font-size: 1.125rem;
        margin-bottom: var(--spacing-2xl);
    }
    
    .confirmation-details {
        display: flex;
        flex-direction: column;
        gap: var(--spacing-lg);
        margin: var(--spacing-xl) 0;
    }
    
    .detail-item {
        display: flex;
        align-items: center;
        gap: var(--spacing-lg);
        padding: var(--spacing-lg);
        background: var(--bg-secondary);
        border-radius: var(--radius-lg);
        text-align: left;
    }
    
    .detail-item i {
        font-size: 1.5rem;
        color: var(--primary-color);
    }
    
    .detail-item h4 {
        font-size: 1rem;
        margin-bottom: 4px;
        color: var(--text-primary);
    }
    
    .detail-item p {
        font-size: 0.875rem;
        color: var(--text-secondary);
    }
    
    .confirmation-actions {
        display: flex;
        gap: var(--spacing-md);
        margin: var(--spacing-xl) 0;
    }
    
    .thank-you-message {
        padding-top: var(--spacing-xl);
        border-top: 1px solid var(--border-color);
        color: var(--text-secondary);
    }
    
    .thank-you-message strong {
        color: var(--primary-color);
    }
    
    /* ====== ANIMATIONS ====== */
    @keyframes slideOut {
        from { transform: translateY(0); opacity: 1; }
        to { transform: translateY(50px); opacity: 0; }
    }
    
    /* ====== RESPONSIVE ADJUSTMENTS ====== */
    @media (max-width: 768px) {
        .checkout-grid {
            grid-template-columns: 1fr;
        }
        
        .confirmation-actions {
            flex-direction: column;
        }
        
        .checkout-actions {
            flex-direction: column;
        }
        
        .form-row {
            grid-template-columns: 1fr;
        }
        
        .size-guide-content,
        .checkout-content {
            padding: var(--spacing-lg);
        }
    }
`;
document.head.appendChild(additionalStyles);
