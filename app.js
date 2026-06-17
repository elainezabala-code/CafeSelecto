
// ==========================================
// 1. BASE DE DATOS DE PRODUCTOS
// ==========================================
const PRODUCTOS = [
    // --- CATEGORÍA: CAFÉ (12 Productos, de Cafe 1 a Cafe 12 y Café 5)
    // Precios por encima de $35.000 COP
    {
        id: "cafe-1",
        nombre: "Café Huila Origen Único",
        categoria: "cafe",
        precioBase: 38000,
        imagen: "cafe-1.jpg",
        origen: "Huila",
        tueste: "Medio",
        proceso: "Lavado",
        altura: "1.800 msnm",
        perfil: "Chocolate, Caramelo, Naranja Dulce",
        descripcion: "Este lote clásico del departamento del Huila destaca por su dulzura pronunciada, cuerpo balanceado y acidez cítrica brillante. Ideal para preparar en cafetera de filtro o espresso. Presentaciones disponibles: 250 gr, 340 gr, 500 gr y 1 kg."
    },
    {
        id: "cafe-2",
        nombre: "Café Nariño Volcánico",
        categoria: "cafe",
        precioBase: 42000,
        imagen: "cafe-2.jpg",
        origen: "Nariño",
        tueste: "Claro",
        proceso: "Lavado",
        altura: "2.100 msnm",
        perfil: "Jazmín, Durazno, Té Negro, Miel",
        descripcion: "Cultivado a alturas extremas en el suelo volcánico y rico en nutrientes de Nariño. Ofrece una taza limpia, con una acidez brillante y notas florales sumamente finas y delicadas. Presentaciones disponibles: 250 gr, 340 gr, 500 gr y 1 kg."
    },
    {
        id: "cafe-3",
        nombre: "Café Antioquia Tradicional",
        categoria: "cafe",
        precioBase: 36000,
        imagen: "cafe-3.jpg",
        origen: "Antioquia",
        tueste: "Medio",
        proceso: "Lavado",
        altura: "1.750 msnm",
        perfil: "Chocolate Amargo, Avellana, Panela",
        descripcion: "Un café con cuerpo medio-alto y excelente dulzura que recuerda a la caña de azúcar, complementado por sutiles notas a frutos secos tostados. Un clásico antioqueño. Presentaciones disponibles: 250 gr, 340 gr, 500 gr y 1 kg."
    },
    {
        id: "cafe-4",
        nombre: "Café Sierra Nevada Orgánico",
        categoria: "cafe",
        precioBase: 39500,
        imagen: "cafe-4.jpg",
        origen: "Sierra Nevada",
        tueste: "Oscuro",
        proceso: "Lavado",
        altura: "1.600 msnm",
        perfil: "Tabaco Dulce, Cacao, Almendra Tostada",
        descripcion: "Café de cultivo orgánico bajo sombra en la majestuosa Sierra Nevada de Santa Marta. Posee una acidez baja, cuerpo denso y un final achocolatado sumamente persistente. Presentaciones disponibles: 250 gr, 340 gr, 500 gr y 1 kg."
    },
    {
        id: "cafe-5",
        nombre: "Café Pink Bourbon Exótico",
        categoria: "cafe",
        precioBase: 55000,
        imagen: "cafe-5.jpg", // Nombre con tilde
        origen: "Huila",
        tueste: "Claro",
        proceso: "Honey",
        altura: "1.900 msnm",
        perfil: "Toronja Rosada, Frutos Rojos, Flor de Azahar",
        descripcion: "Variedad exótica de alta calificación en taza. El proceso Honey resalta su dulzura natural y le otorga un perfil jugoso con complejas notas florales y de frutas de carozo. Presentaciones disponibles: 250 gr, 340 gr, 500 gr y 1 kg."
    },
    {
        id: "cafe-6",
        nombre: "Café Santander Silvestre",
        categoria: "cafe",
        precioBase: 37000,
        imagen: "cafe-6.jpg",
        origen: "Sierra Nevada", // O región cercana para filtros
        tueste: "Medio",
        proceso: "Lavado",
        altura: "1.700 msnm",
        perfil: "Caramelo, Vainilla, Manzana Roja",
        descripcion: "Café balanceado de notas dulces marcadas y acidez media. Excelente para quienes buscan una taza suave, reconfortante y con mucho carácter tradicional. Presentaciones disponibles: 250 gr, 340 gr, 500 gr y 1 kg."
    },
    {
        id: "cafe-7",
        nombre: "Café Tolima Natural",
        categoria: "cafe",
        precioBase: 45000,
        imagen: "cafe-7.jpg",
        origen: "Nariño", // Región cercana para filtros
        tueste: "Medio",
        proceso: "Natural",
        altura: "1.850 msnm",
        perfil: "Piña, Mango, Fruta de la Pasión, Licoroso",
        descripcion: "Este lote procesado de forma natural (secado en cereza) despliega un perfil exótico de frutas tropicales y un cuerpo denso y cremoso que envuelve el paladar. Presentaciones disponibles: 250 gr, 340 gr, 500 gr y 1 kg."
    },
    {
        id: "cafe-8",
        nombre: "Café Quindío Suave",
        categoria: "cafe",
        precioBase: 36500,
        imagen: "cafe-8.jpg",
        origen: "Antioquia", // Para que filtre con Antioquia o Huila
        tueste: "Medio",
        proceso: "Lavado",
        altura: "1.650 msnm",
        perfil: "Melaza, Cacao Suave, Ralladura de Naranja",
        descripcion: "Proveniente del corazón cultural del eje cafetero. Representa la taza clásica colombiana, con un balance perfecto entre acidez fina, dulzor de panela y cuerpo medio. Presentaciones disponibles: 250 gr, 340 gr, 500 gr y 1 kg."
    },
    {
        id: "cafe-9",
        nombre: "Café Brasil",
        categoria: "cafe",
        precioBase: 58000,
        imagen: "cafe-9.jpg",
        origen: "Huila", // Para filtro
        tueste: "Claro",
        proceso: "Natural", // Fermentación anaeróbica natural
        altura: "1.950 msnm",
        perfil: "Vino Tinto, Canela, Cerezas al Marrasquino",
        descripcion: "Lote especial con fermentación extendida de 48 horas en tanques sellados sin oxígeno. Otorga una taza compleja con notas que recuerdan a licores finos y especias dulces. Presentaciones disponibles: 250 gr, 340 gr, 500 gr y 1 kg."
    },
    {
        id: "cafe-10",
        nombre: "Café Cauca Frutal",
        categoria: "cafe",
        precioBase: 44000,
        imagen: "cafe-10.jpg",
        origen: "Nariño", // Filtro
        tueste: "Claro",
        proceso: "Natural",
        altura: "1.800 msnm",
        perfil: "Mora, Fresa Madura, Nibs de Cacao",
        descripcion: "Café secado lentamente al sol con su cereza completa, potenciando al máximo la absorción de los azúcares del mucílago y dando notas intensas de frutos rojos. Presentaciones disponibles: 250 gr, 340 gr, 500 gr y 1 kg."
    },
    {
        id: "cafe-11",
        nombre: "Café Geisha Colección Especial",
        categoria: "cafe",
        precioBase: 65000,
        imagen: "cafe-11.jpg",
        origen: "Huila", // Filtro
        tueste: "Claro",
        proceso: "Lavado",
        altura: "2.050 msnm",
        perfil: "Bergamota, Jazmín, Durazno Blanco, Melón",
        descripcion: "La joya de la corona. Café variedad Geisha con una taza sumamente limpia, acidez cítrica fina, fragancia floral arrolladora y un perfil de sabor elegante y sedoso. Presentaciones disponibles: 250 gr, 340 gr, 500 gr y 1 kg."
    },
    {
        id: "cafe-12",
        nombre: "Café Cundinamarca Tueste Oscuro",
        categoria: "cafe",
        precioBase: 35800,
        imagen: "cafe-12.jpg",
        origen: "Sierra Nevada", // Filtro
        tueste: "Oscuro",
        proceso: "Lavado",
        altura: "1.600 msnm",
        perfil: "Chocolate Negro 80%, Melaza, Nuez de Nogal",
        descripcion: "Desarrollado especialmente para los amantes del espresso denso y fuerte. Tueste oscuro controlado que maximiza el cuerpo y las notas tostadas dulces sin amargor excesivo. Presentaciones disponibles: 250 gr, 340 gr, 500 gr y 1 kg."
    },

    // --- CATEGORÍA: KITS DE REGALO (9 Productos, de Kit 1 a Kit 9)
    
    {
        id: "kit-1",
        nombre: "Kit Barista Goteador V60",
        categoria: "kits",
        precioBase: 95000,
        imagen: "kit-1.jpg",
        descripcion: "El kit de inicio perfecto para los amantes del filtrado. Incluye goteador V60 de cerámica japonesa, jarra servidora de vidrio borosilicato de 600ml y un paquete de 40 filtros de papel de alta calidad."
    },
    {
        id: "kit-2",
        nombre: "Kit Prensa Francesa Cobre",
        categoria: "kits",
        precioBase: 88000,
        imagen: "kit-2.jpg",
        descripcion: "Cafetera de prensa francesa con capacidad de 800ml. Fabricada en vidrio borosilicato resistente al calor y estructura metálica con acabado de cobre elegante. Incluye filtro de doble malla de acero."
    },
    {
        id: "kit-3",
        nombre: "Kit Molino Manual Profesional",
        categoria: "kits",
        precioBase: 125000,
        imagen: "kit-3.jpg",
        descripcion: "Molino manual de café con muelas cónicas de cerámica y cuerpo de acero inoxidable. Cuenta con perilla de ajuste de molienda de alta precisión para preparar desde espresso fino hasta prensa francesa gruesa."
    },
    {
        id: "kit-4",
        nombre: "Kit Hervidor Cuello de Ganso",
        categoria: "kits",
        precioBase: 148000,
        imagen: "kit-4.jpg",
        descripcion: "Tetera hervidora cuello de ganso de 1.0 litro en acero inoxidable de grado alimenticio. Su pico delgado permite un control absoluto del flujo y dirección del agua para vertidos estables y precisos en filtros."
    },
    {
        id: "kit-5",
        nombre: "Kit Chemex de Vidrio y Madera",
        categoria: "kits",
        precioBase: 165000,
        imagen: "kit-5.jpg",
        descripcion: "Elegante cafetera Chemex para 6 tazas fabricada en vidrio soplado de laboratorio. Cuenta con collarín de madera pulida y lazo de cuero genuino. El diseño ideal para extraer tazas limpias y aromáticas."
    },
    {
        id: "kit-6",
        nombre: "Kit Aeropress Cafetera de Viaje",
        categoria: "kits",
        precioBase: 139000,
        imagen: "kit-6.jpg",
        descripcion: "El método de extracción más versátil y resistente. Utiliza presión de aire para extraer sabores completos y complejos rápidamente. Incluye la cafetera original Aeropress, embudo, cuchara y 100 microfiltros."
    },
    {
        id: "kit-7",
        nombre: "Kit Báscula Digital Inteligente",
        categoria: "kits",
        precioBase: 78000,
        imagen: "kit-7.jpg",
        descripcion: "Gramaera digital barista de alta precisión con resolución de 0.1g y peso máximo de 3kg. Cuenta con pantalla LED de alta visibilidad, panel táctil resistente a salpicaduras y cronómetro integrado para vertidos perfectos."
    },
    {
        id: "kit-8",
        nombre: "Kit Sifón Japonés Científico",
        categoria: "kits",
        precioBase: 195000,
        imagen: "kit-8.jpg",
        descripcion: "Cafetera de sifón al vacío para 5 tazas. Combina física y barismo para ofrecer una taza espectacularmente limpia y muy aromática. Incluye quemador de alcohol, cuchara medidora y filtros de tela reutilizables."
    },
    {
        id: "kit-9",
        nombre: "Kit Experiencia Barista Completa",
        categoria: "kits",
        precioBase: 295000,
        imagen: "kit-9.jpg",
        descripcion: "El regalo definitivo para los entusiastas. Incluye molino manual, báscula digital con temporizador, goteador V60 de vidrio, servidor de 600ml, paquete de filtros de papel y un termo metálico con indicador de temperatura digital."
    },

    // --- CATEGORÍA: PACKS ESPECIALES (6 Productos, de Pack 1 a Pack 6)
    // Precios por encima de $65.000 COP
    {
        id: "pack-1",
        nombre: "Pack Trilogía de Orígenes",
        categoria: "packs",
        precioBase: 89000,
        imagen: "pack-1.jpg",
        descripcion: "Explora la riqueza cafetera del país con tres bolsas de café de especialidad de 250g cada una: Huila, Nariño y Antioquia. Una degustación ideal para entrenar el paladar y descubrir tus perfiles favoritos."
    },
    {
        id: "pack-2",
        nombre: "Pack Ritual de la Mañana V60",
        categoria: "packs",
        precioBase: 119000,
        imagen: "pack-2.jpg",
        descripcion: "La combinación perfecta para iniciar tu día. Incluye un kit de goteador V60 de cerámica, servidor de vidrio y una bolsa de café de especialidad de 250g (Origen Huila) recién tostado a elección."
    },
    {
        id: "pack-3",
        nombre: "Pack Degustación de Procesos",
        categoria: "packs",
        precioBase: 98000,
        imagen: "pack-3.jpg",
        descripcion: "Entiende el impacto del beneficio en taza con tres bolsas de 250g de un mismo productor en tres procesos diferentes: Lavado tradicional (taza limpia), Honey dulce (meloso) y Natural exótico (afrutado)."
    },
    {
        id: "pack-4",
        nombre: "Pack Explorador Cafetero Aeropress",
        categoria: "packs",
        precioBase: 168000,
        imagen: "pack-4.jpg",
        descripcion: "Equípate para la aventura. Incluye la cafetera portátil Aeropress de viaje, 100 filtros de papel y una bolsa de 250g de Café Tolima Natural molido grueso, perfecto para preparaciones en campo o la oficina."
    },
    {
        id: "pack-5",
        nombre: "Pack Café & Antojo Palermo",
        categoria: "packs",
        precioBase: 68000,
        imagen: "pack-5.jpg",
        descripcion: "La combinación perfecta para la tarde. Una caja de regalo de lujo que contiene una bolsa de café de especialidad de 250g (Tueste Medio) y un paquete de alfajores artesanales premium rellenos de abundante dulce de leche."
    },
    {
        id: "pack-6",
        nombre: "Pack Colección Tostador de Oro",
        categoria: "packs",
        precioBase: 185000,
        imagen: "pack-6.jpg",
        descripcion: "Nuestra selección más exclusiva. Incluye dos bolsas de 250g de micro-lotes presidenciales con calificaciones SCA mayores a 88 puntos (Pink Bourbon y Geisha) y una taza de cata profesional de cerámica grabada."
    }
    ,
    // --- CATEGORÍA: UTENSILIOS (métodos y accesorios de preparación)
    {
        id: "ut-1",
        nombre: "V60 Goteador de Cerámica (01)",
        categoria: "utensilios",
        precioBase: 65000,
        imagen: "V60.jpg",
        descripcion: "Goteador V60 en cerámica con estrías internas para un flujo uniforme. Ideal para extraer claridad y brillo en taza; compatible con filtros V60 de papel."
    },
    {
        id: "ut-2",
        nombre: "Chemex de Vidrio 6 Tazas",
        categoria: "utensilios",
        precioBase: 175000,
        imagen: "chemex.jpg",
        descripcion: "Chemex clásico de vidrio con collarín de madera y filtro cónico. Produce una taza limpia y con cuerpo equilibrado; incluye guía de uso y es apto para 4-6 tazas."
    },
    {
        id: "ut-3",
        nombre: "AeroPress Original",
        categoria: "utensilios",
        precioBase: 129000,
        imagen: "aeropress.jpg",
        descripcion: "Método por presión rápido y versátil. Incluye cámara, émbolo, filtro y embudo; ofrece extracción limpia y concentrada en menos de 2 minutos. Perfecto para viajes."
    },
    {
        id: "ut-4",
        nombre: "Hervidor Cuello de Ganso 1.0L",
        categoria: "utensilios",
        precioBase: 139000,
        imagen: "hervidor_de_agua.jpg",
        descripcion: "Hervidor de acero inoxidable con pico cuello de ganso para vertidos de alta precisión. Capacidad 1.0 L, acabado mate y mango ergonómico; ideal para pour-over."
    },
    {
        id: "ut-5",
        nombre: "Prensa Francesa 800 ml",
        categoria: "utensilios",
        precioBase: 79000,
        imagen: "Prensafrancesa.jpg",
        descripcion: "Prensa francesa en vidrio borosilicato y filtro de doble malla para extracciones con cuerpo. Capacidad 800 ml (4 tazas aprox.), fácil de limpiar."
    },
    {
        id: "ut-6",
        nombre: "Molino Manual Profesional (Muelas Cerámicas)",
        categoria: "utensilios",
        precioBase: 135000,
        imagen: "molino_cafe.jpg",
        descripcion: "Molino manual con muelas cónicas de cerámica y ajuste micrométrico. Diseño portátil y construcción robusta; rendimiento estable para espresso y filtro."
    },
    {
        id: "ut-7",
        nombre: "Jarra Servidora de Vidrio 600 ml",
        categoria: "utensilios",
        precioBase: 42000,
        imagen: "jarra_vidrio.jpg",
        descripcion: "Jarra servidora de vidrio borosilicato con pico vertedor fino y capacidad 600 ml; ideal para servir tras preparaciones por vertido."
    },
    {
        id: "ut-8",
        nombre: "Filtros de Papel V60 (x40)",
        categoria: "utensilios",
        precioBase: 15000,
        imagen: "filtros_papel.jpg",
        descripcion: "Paquete de 40 filtros de papel para V60, sin blanquear, corte preciso para extracciones consistentes y sabores limpios."
    }
    ,
    {
        id: "ut-9",
        nombre: "Moka Negra - Cafetera Italiana",
        categoria: "utensilios",
        precioBase: 48000,
        imagen: "moka_negra.jpg",
        descripcion: "Cafetera Moka tradicional en acabado negro, preparada para stovetop. Extrae un café concentrado y aromático. Capacidad 3-6 tazas según modelo."
    },
    {
        id: "ut-10",
        nombre: "Moka Plateada - Cafetera Clásica",
        categoria: "utensilios",
        precioBase: 52000,
        imagen: "moka_plateada.jpg",
        descripcion: "Moka en acabado plateado de aluminio pulido. Diseño clásico italiano que ofrece extracción intensa en fogón o cocina. Fácil limpieza."
    },
    {
        id: "ut-11",
        nombre: "Moka Roja - Edición Color",
        categoria: "utensilios",
        precioBase: 52000,
        imagen: "moka_roja.jpg",
        descripcion: "Moka de color rojo brillante, versión estética y funcional de la cafetera italiana. Ideal para cocina doméstica y regalo."
    }
    ,
    {
        id: "ut-12",
        nombre: "Hervidor de Agua Plata 1.0L",
        categoria: "utensilios",
        precioBase: 149000,
        imagen: "hervidor_de_agua_plata.jpg",
        descripcion: "Hervidor de acero inoxidable en acabado plata con pico cuello de ganso. Capacidad 1.0 L, ideal para vertidos precisos y control de temperatura al preparar pour-over."
    },
    {
        id: "ut-13",
        nombre: "Repuesto para V60 (x3)",
        categoria: "utensilios",
        precioBase: 12000,
        imagen: "repuesto_para_V60.jpg",
        descripcion: "Pack de 3 repuestos y piezas compatibles con goteadores V60: juntas y anillos de sellado para mantener el rendimiento del equipo."
    },
    {
        id: "ut-14",
        nombre: "Pocillo 'Café de Colombia'",
        categoria: "utensilios",
        precioBase: 22000,
        imagen: "pocillo_cafe_de_colombia.jpg",
        descripcion: "Pocillo cerámico con diseño institucional 'Café de Colombia'. Ideal para servicio en tienda o para regalo."
    },
    {
        id: "ut-15",
        nombre: "Pocillo Color",
        categoria: "utensilios",
        precioBase: 18000,
        imagen: "pocillo_color.jpg",
        descripcion: "Pocillo de color liso, esmaltado, apto para uso diario. Capacidad estándar de taza de café."
    },
    {
        id: "ut-16",
        nombre: "Pocillo Estampado",
        categoria: "utensilios",
        precioBase: 22000,
        imagen: "pocillo_estampado.jpg",
        descripcion: "Pocillo con estampado artístico, ideal para tienda y colecciones temáticas. Resistente al microondas y lavavajillas."
    },
    {
        id: "ut-17",
        nombre: "Pocillo Rojo",
        categoria: "utensilios",
        precioBase: 18000,
        imagen: "pocillo_rojo.jpg",
        descripcion: "Pocillo esmaltado en rojo intenso, para un toque de color en el servicio de café."
    }
    ,
    {
        id: "ut-18",
        nombre: "Sifón Moca",
        categoria: "utensilios",
        precioBase: 195000,
        imagen: "sifon_moca.jpg",
        descripcion: "Sifón Moca (sifón de vacío) para extracción por vacío que entrega una taza limpia y aromática. Incluye quemador y accesorios básicos."
    }
 ];

function normalizeImagePath(path) {
    if (!path) return path;
    let cleaned = path.replace(/\\/g, "/").trim();
    cleaned = cleaned.replace(/\s+/g, "-");
    cleaned = cleaned.replace(/^(.\/)?(?:images\/)+/i, "images/");

    const parts = cleaned.split("/");
    const fileName = parts.pop() || "";
    const normalizedFileName = fileName
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();

    return [...parts, normalizedFileName].join("/");
}

// Ajustar las rutas de las imágenes para que apunten a la subcarpeta 'images/'
PRODUCTOS.forEach(p => {
    if (p.imagen) {
        let ni = normalizeImagePath(p.imagen);
        if (!ni.startsWith("images/")) ni = "images/" + ni;
        p.imagen = ni;
    }
});

// ==========================================
// 1.b. Agregar como productos las imágenes que están en la carpeta `images/`
// (Se añadió manualmente la lista de archivos presentes en el workspace.)
// Estas imágenes se asignan a la categoría `kits` o `packs` según su nombre.
const IMAGES_FOLDER_FILES = [
    "aeropress.jpg",
    "cafe-1.jpg",
    "cafe-10.jpg",
    "cafe-11.jpg",
    "cafe-12.jpg",
    "cafe-2.jpg",
    "cafe-3.jpg",
    "cafe-4.jpg",
    "cafe-5.jpg",
    "cafe-6.jpg",
    "cafe-7.jpg",
    "cafe-8.jpg",
    "cafe-9.jpg",
    "cafeteras.jpg",
    "carrito-1.png",
    "chemex.jpg",
    "filtros_papel.jpg",
    "hervidor_de_agua.jpg",
    "hervidor_de_agua_plata.jpg",
    "jarra_vidrio.jpg",
    "kit-1.jpg",
    "kit-2.jpg",
    "kit-3.jpg",
    "kit-4.jpg",
    "kit-5.jpg",
    "kit-6.jpg",
    "kit-7.jpg",
    "kit-8.jpg",
    "kit-9.jpg",
    "logo.jpg",
    "metodos_cafe.jpg",
    "moka_negra.jpg",
    "moka_plateada.jpg",
    "moka_roja.jpg",
    "molino_cafe.jpg",
    "pack-1.jpg",
    "pack-2.jpg",
    "pack-3.jpg",
    "pack-4.jpg",
    "pack-5.jpg",
    "pack-6.jpg",
    "placeholder.svg",
    "pocillo_cafe_de_colombia.jpg",
    "pocillo_color.jpg",
    "pocillo_estampado.jpg",
    "pocillo_rojo.jpg",
    "Prensafrancesa.jpg",
    "repuesto_para_V60.jpg",
    "sifon_moca.jpg",
    "V60.jpg"
];

// Asegurar que las rutas usen exactamente los nombres de archivo presentes
// en la carpeta `images/` (preservando mayúsculas/minúsculas reales del archivo).
PRODUCTOS.forEach(p => {
    if (!p.imagen) return;
    const candidate = p.imagen.replace(/^images\//i, "").toLowerCase();
    const match = IMAGES_FOLDER_FILES.find(f => f.toLowerCase() === candidate);
    if (match) {
        p.imagen = `images/${match}`;
    }
});

const addedImages = new Set();
const existingProductImages = new Set(
    PRODUCTOS
        .filter(p => p.imagen)
        .map(p => {
            let ni = normalizeImagePath(p.imagen);
            if (!ni.startsWith("images/")) ni = "images/" + ni;
            return ni;
        })
);

IMAGES_FOLDER_FILES.forEach((fileName, idx) => {
    // Excluir imágenes que no son de catálogo visual (logo, iconos de carrito)
    const skipNames = ["logo.jpg", "carrito-1.png"];
    if (skipNames.includes(fileName.toLowerCase())) return;

    const normalizedFileName = normalizeImagePath(fileName).replace(/^images\//, "");
    const imagePath = `images/${normalizedFileName}`;

    // Ignorar archivos ya presentes como productos existentes
    if (existingProductImages.has(imagePath)) return;
    if (addedImages.has(imagePath)) return;

    let category = null;
    if (normalizedFileName.startsWith("kit-")) category = "kits";
    else if (normalizedFileName.startsWith("pack-")) category = "packs";
    else return;

    addedImages.add(imagePath);

    PRODUCTOS.push({
        id: `${category}-${Date.now()}-${idx}`,
        nombre: fileName.replace(/\.[^/.]+$/, ""),
        categoria: category,
        precioBase: 0,
        imagen: imagePath,
        descripcion: `Imagen de ${category}: ${fileName}`
    });
});

// Diagnóstico: verificar desde el navegador que cada archivo en `images/` responde
async function checkImagesAvailability() {
    if (!window || !fetch) return;
    const missing = [];
    await Promise.all(IMAGES_FOLDER_FILES.map(async (f) => {
        try {
            const res = await fetch(`images/${f}`, { method: 'HEAD' });
            if (!res.ok) missing.push({ file: f, status: res.status });
        } catch (err) {
            missing.push({ file: f, error: String(err) });
        }
    }));

    if (missing.length) {
        console.warn('checkImagesAvailability: archivos faltantes o inaccesibles en images/:', missing);
    } else {
        console.log('checkImagesAvailability: todas las imágenes en images/ respondieron correctamente.');
    }
}

window.addEventListener('load', () => setTimeout(checkImagesAvailability, 600));

// ==========================================
// 2. GESTIÓN DEL ESTADO GLOBAL
// ==========================================
let carrito = JSON.parse(localStorage.getItem("cart_cafe_selecto")) || [];
let filtroCategoria = "todos";
let filtroBúsqueda = "";
let filtrosAvanzados = {
    origen: "todos",
    tueste: "todos",
    proceso: "todos"
};
let ordenActual = "predeterminado";
let usuarioActual = null;

// Multiplicadores de precio para presentaciones de café
const PRECIOS_PRESENTACION = {
    "250 gr": 0,          // Precio base
    "340 gr": 8000,       // Base + $8.000
    "500 gr": 20000,      // Base + $20.000
    "1 kg": 45000         // Base + $45.000
};

// ==========================================
// 3. SELECTORES DEL DOM
// ==========================================
let gridProductos = document.getElementById("productos-grid");
const inputBúsqueda = document.getElementById("input-busqueda");
const tabsCategorías = document.querySelectorAll(".tab-btn");
const btnFiltrosAvanzados = document.getElementById("btn-filtros-avanzados");
const panelFiltrosAvanzados = document.getElementById("panel-filtros-avanzados");
const selectOrden = document.getElementById("select-orden");
const selectOrigen = document.getElementById("filtro-origen");
const selectTueste = document.getElementById("filtro-tueste");
const selectProceso = document.getElementById("filtro-proceso");
const btnLimpiarFiltros = document.getElementById("btn-limpiar-filtros");
const btnMenuMobile = document.getElementById("btn-menu-mobile");
const menuEnlaces = document.querySelector(".menu-enlaces");
const menuLinks = document.querySelectorAll(".menu-enlaces a");

// Selectores del Carrito Drawer
const btnAbrirCarrito = document.getElementById("btn-abrir-carrito");
const btnCerrarCarrito = document.getElementById("btn-cerrar-carrito");
const carritoOverlay = document.getElementById("carrito-overlay");
const carritoDrawer = document.getElementById("carrito-drawer");
const btnAbrirAuth = document.getElementById("btn-abrir-auth");
const btnVerHistorial = document.getElementById("btn-ver-historial");
const btnLogout = document.getElementById("btn-logout");

const authModal = document.getElementById("auth-modal");
const btnCerrarAuth = document.getElementById("btn-cerrar-auth");
const authToggleLogin = document.getElementById("auth-toggle-login");
const authToggleRegister = document.getElementById("auth-toggle-register");
const authFormLogin = document.getElementById("auth-form-login");
const authFormRegister = document.getElementById("auth-form-register");
const switchToRegister = document.getElementById("switch-to-register");
const switchToLogin = document.getElementById("switch-to-login");

const historialModal = document.getElementById("historial-modal");
const btnCerrarHistorial = document.getElementById("btn-cerrar-historial");
const historialBody = document.getElementById("historial-body");
const carritoItemsContenedor = document.getElementById("carrito-items");
const txtSubtotal = document.getElementById("carrito-subtotal");
const txtEnvio = document.getElementById("carrito-envio");
const txtTotal = document.getElementById("carrito-total");
const contadorNav = document.getElementById("contador-carrito");
const btnProcederPago = document.getElementById("btn-proceder-pago");
const btnComenzarCompra = document.getElementById("btn-comenzar-compra");

// Selectores de Modales
const modalDetalle = document.getElementById("product-modal");
const btnCerrarModalDetalle = document.getElementById("btn-cerrar-modal-prod");
const cuerpoDetalleModal = document.getElementById("modal-detalle-cuerpo");

// Selectores de Checkout Modal
const modalCheckout = document.getElementById("checkout-modal");
const btnCerrarCheckout = document.getElementById("btn-cerrar-modal-checkout");
const chkFormEnvio = document.getElementById("form-checkout-envio");
const chkPanelPago = document.getElementById("form-checkout-pago");
const chkPanelExito = document.getElementById("checkout-exito");
const cabeceraPaso1 = document.getElementById("cabecera-paso-1");
const cabeceraPaso2 = document.getElementById("cabecera-paso-2");
const cabeceraPaso3 = document.getElementById("cabecera-paso-3");

const btnVolverEnvio = document.getElementById("btn-volver-envio");
const btnFinalizarCompra = document.getElementById("btn-finalizar-compra");
const btnCheckoutCerrarTienda = document.getElementById("btn-checkout-cerrar-tienda");

const chkResumenSubtotal = document.getElementById("chk-resumen-subtotal");
const chkResumenEnvio = document.getElementById("chk-resumen-envio");
const chkResumenTotal = document.getElementById("chk-resumen-total");

const ordenCodigoSpan = document.getElementById("orden-codigo");
const ordenEmailSpan = document.getElementById("orden-email");

// Contenedor de notificaciones
const toastContainer = document.getElementById("toast-container");

// ==========================================
// 4. FUNCIONES DE NOTIFICACIÓN (TOASTS)
// ==========================================
function showToast(mensaje, tipo = "exito") {
    const toast = document.createElement("div");
    toast.className = `toast ${tipo}`;
    
    const icono = tipo === "exito" 
        ? '<i class="fa-solid fa-circle-check"></i>' 
        : '<i class="fa-solid fa-circle-exclamation"></i>';
        
    toast.innerHTML = `
        ${icono}
        <span>${mensaje}</span>
    `;
    
    toastContainer.appendChild(toast);
    
    // Fuerza reflow para que se active la animación de entrada
    setTimeout(() => {
        toast.classList.add("mostrar");
    }, 50);
    
    // Cierra el toast automáticamente después de 3.5 segundos
    setTimeout(() => {
        toast.classList.remove("mostrar");
        setTimeout(() => {
            toast.remove();
        }, 400);
    }, 3500);
}

// ==========================================
// 5. RENDERIZADO DE PRODUCTOS & FILTROS
// ==========================================
function formatPrice(number) {
    return "COP $" + number.toLocaleString("es-CO");
}

function filtrarProductos() {
    return PRODUCTOS.filter(producto => {
        // Filtro por categoría principal
        const matchesCategoria = filtroCategoria === "todos" || producto.categoria === filtroCategoria;
        
        // Filtro por búsqueda de texto
        const query = filtroBúsqueda.toLowerCase().trim();
        const matchesBúsqueda = !query || 
            producto.nombre.toLowerCase().includes(query) ||
            producto.descripcion.toLowerCase().includes(query) ||
            (producto.perfil && producto.perfil.toLowerCase().includes(query)) ||
            (producto.origen && producto.origen.toLowerCase().includes(query));
            
        // Filtros avanzados (solo aplican a café)
        let matchesOrigen = true;
        let matchesTueste = true;
        let matchesProceso = true;
        
        if (producto.categoria === "cafe") {
            matchesOrigen = filtrosAvanzados.origen === "todos" || producto.origen === filtrosAvanzados.origen;
            matchesTueste = filtrosAvanzados.tueste === "todos" || producto.tueste === filtrosAvanzados.tueste;
            matchesProceso = filtrosAvanzados.proceso === "todos" || producto.proceso === filtrosAvanzados.proceso;
        }
        
        return matchesCategoria && matchesBúsqueda && matchesOrigen && matchesTueste && matchesProceso;
    });
}

function ordenarProductos(lista) {
    const orden = selectOrden.value;
    
    if (orden === "precio-menor") {
        return [...lista].sort((a, b) => a.precioBase - b.precioBase);
    } else if (orden === "precio-mayor") {
        return [...lista].sort((a, b) => b.precioBase - a.precioBase);
    } else if (orden === "nombre-az") {
        return [...lista].sort((a, b) => a.nombre.localeCompare(b.nombre));
    }
    
    // "predeterminado" no altera el orden original (destacados)
    return lista;
}

function renderProductos() {
    try {
        if (!gridProductos) {
            gridProductos = document.getElementById("productos-grid");
            if (!gridProductos) {
                console.error('No se encontró el contenedor `productos-grid`.');
                return;
            }
        }
        gridProductos.innerHTML = "";
        
        let productosFiltrados = filtrarProductos();
        productosFiltrados = ordenarProductos(productosFiltrados);

        // Depuración: mostrar cantidad y primeras rutas de imagen
        console.log("renderProductos: count=", productosFiltrados.length, productosFiltrados.slice(0, 6).map(p => p.imagen));
        
        if (productosFiltrados.length === 0) {
            // Mostrar debug visible cuando no hay productos para ayudar a diagnosticar
            const sampleProductos = PRODUCTOS.slice(0, 10).map(p => `ID: ${p.id} · cat: ${p.categoria} · img: ${p.imagen}`).join("<br>");
            gridProductos.innerHTML = `
                <div class="no-productos debug">
                    <i class="fa-solid fa-mug-hot"></i>
                    <h3>No se encontraron productos</h3>
                    <p>Productos totales en memoria: <strong>${PRODUCTOS.length}</strong></p>
                    <p>Productos filtrados: <strong>${productosFiltrados.length}</strong></p>
                    <p>Primeros productos (muestra):</p>
                    <div style="font-family:monospace;font-size:0.9rem;color:#4b4b4b">${sampleProductos}</div>
                    <p style="margin-top:0.6rem;color:#a00">Si esperabas ver productos, revisa las rutas mostradas arriba.</p>
                </div>
            `;
            return;
        }
        
        productosFiltrados.forEach((producto, index) => {
        const tarjeta = document.createElement("article");
        tarjeta.className = "tarjeta-prod";
        tarjeta.style.animation = `fadeIn 0.4s ease forwards ${index * 0.05}s`;
        tarjeta.style.opacity = "0";
        
        // Determinar etiquetas de categoría
        let badgeCatText = "Producto";
        if (producto.categoria === "cafe") badgeCatText = "Café";
        else if (producto.categoria === "kits") badgeCatText = "Kit";
        else if (producto.categoria === "packs") badgeCatText = "Pack";
        
        // Bloque específico para mostrar información de café en grano
        let badgesCafeHTML = "";
        if (producto.categoria === "cafe") {
            badgesCafeHTML = `
                <div class="cafe-badges">
                    <span class="badge-cafe badge-origen">${producto.origen}</span>
                    <span class="badge-cafe badge-proceso">${producto.proceso}</span>
                </div>
            `;
        }
        
        // Agregar manejadores seguros de fallos en imágenes locales
        const imgPath = producto.imagen;

        // Badge y contenedores
        const badgeSpan = document.createElement("span");
        badgeSpan.className = "badge-categoria";
        badgeSpan.textContent = badgeCatText;

        const imagenDiv = document.createElement("div");
        imagenDiv.className = "tarjeta-prod-imagen";

        const imgEl = document.createElement("img");
        imgEl.alt = producto.nombre;
        imgEl.loading = "lazy";
        imgEl.decoding = "async";
        imgEl.style.display = 'block';
        imgEl.style.maxWidth = '100%';
        imgEl.style.height = '100%';
        const fallbackUrl = 'images/placeholder.svg';
        imgEl.src = encodeURI(imgPath);
        imgEl.onload = () => {
            console.log('Imagen cargada OK:', imgPath);
        };
        imgEl.onerror = () => {
            console.error('No se pudo cargar la imagen:', imgPath);
            imgEl.src = fallbackUrl;
            imgEl.title = imgPath;
        };

        imagenDiv.appendChild(imgEl);

        const infoDiv = document.createElement("div");
        infoDiv.className = "tarjeta-prod-info";
        infoDiv.innerHTML = `${badgesCafeHTML}
            <h3 class="tarjeta-prod-titulo"><a href="#" class="link-detalle" data-id="${producto.id}">${producto.nombre}</a></h3>
            <p class="tarjeta-prod-desc">${producto.descripcion.substring(0, 115)}...</p>
            <div class="tarjeta-prod-footer">
                <div class="tarjeta-prod-precio">
                    <span class="precio-label">Precio</span>
                    <span class="precio-monto">${formatPrice(producto.precioBase)}</span>
                </div>
                <button class="btn-agregar-rapido" data-id="${producto.id}" aria-label="Agregar al carrito">
                    <i class="fa-solid fa-plus"></i>
                </button>
            </div>`;

        tarjeta.appendChild(badgeSpan);
        tarjeta.appendChild(imagenDiv);
        tarjeta.appendChild(infoDiv);

        gridProductos.appendChild(tarjeta);
    });
    
    // Asignar eventos a los links de detalle de producto
    const linksDetalle = gridProductos.querySelectorAll(".link-detalle");
    linksDetalle.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const idProd = link.getAttribute("data-id");
            abrirDetalleProducto(idProd);
        });
    });
    
    // Asignar eventos al botón de agregar rápido
    const btnsAgregarRapido = gridProductos.querySelectorAll(".btn-agregar-rapido");
    btnsAgregarRapido.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const idProd = btn.getAttribute("data-id");
            agregarAlCarritoRapido(idProd);
        });
    });
    } catch (err) {
        console.error('Error rendering productos:', err);
        if (gridProductos) {
            gridProductos.innerHTML = `<div class="no-productos debug"><h3>Error al renderizar productos</h3><pre style="white-space:pre-wrap;color:#a00">${err && err.message ? err.message : String(err)}</pre></div>`;
        }
    }
}

// ==========================================
// 6. GESTIÓN DEL CARRITO DE COMPRAS
// ==========================================
function actualizarContadorCarrito() {
    const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    contadorNav.textContent = totalItems;
}

function calcularTotalesCarrito() {
    let subtotal = 0;
    carrito.forEach(item => {
        // Encontrar precio unitario real con presentación
        const precioUnitario = item.precioBase + (PRECIOS_PRESENTACION[item.presentacion] || 0);
        subtotal += precioUnitario * item.cantidad;
    });
    
    // Costo del envío
    // Envío gratis en compras mayores a $150.000 COP
    let envio = subtotal > 0 ? 8000 : 0;
    if (subtotal >= 150000) {
        envio = 0;
    }
    
    const total = subtotal + envio;
    
    txtSubtotal.textContent = formatPrice(subtotal);
    txtEnvio.textContent = envio === 0 ? "¡Gratis!" : formatPrice(envio);
    txtTotal.textContent = formatPrice(total);
    
    // Actualizar también los datos en la pantalla de checkout
    if (chkResumenSubtotal) {
        chkResumenSubtotal.textContent = formatPrice(subtotal);
        chkResumenEnvio.textContent = envio === 0 ? "¡Gratis!" : formatPrice(envio);
        chkResumenTotal.textContent = formatPrice(total);
    }
}

function renderCarrito() {
    actualizarContadorCarrito();
    calcularTotalesCarrito();
    
    // Verificar si el carrito está vacío
    if (carrito.length === 0) {
        carritoItemsContenedor.innerHTML = `
            <div class="carrito-vacio">
                <i class="fa-solid fa-mug-hot"></i>
                <p>Tu carrito está vacío.</p>
                <a href="#tienda" class="boton boton-secundario btn-ir-tienda" id="btn-comenzar-compra-vacio">Explorar Tienda</a>
            </div>
        `;
        document.getElementById("carrito-footer").style.display = "none";
        
        // Agregar evento al botón ir tienda en el carrito vacío
        const btnVacio = document.getElementById("btn-comenzar-compra-vacio");
        if (btnVacio) {
            btnVacio.addEventListener("click", cerrarCarrito);
        }
        return;
    }
    
    document.getElementById("carrito-footer").style.display = "block";
    carritoItemsContenedor.innerHTML = "";
    
    carrito.forEach((item, index) => {
        const itemElement = document.createElement("div");
        itemElement.className = "carrito-item";
        
        const precioUnitario = item.precioBase + (PRECIOS_PRESENTACION[item.presentacion] || 0);
        const subtotalItem = precioUnitario * item.cantidad;
        
        // Opciones a mostrar si es café
        let opcionesHTML = "";
        if (item.categoria === "cafe") {
            opcionesHTML = `<div class="carrito-item-opciones">${item.presentacion} | Molienda: ${item.molienda}</div>`;
        }
        
        itemElement.innerHTML = `
            <div class="carrito-item-img">
                <img loading="lazy" src="${encodeURI(item.imagen)}" alt="${item.nombre}" onerror="this.onerror=null; this.src='images/placeholder.svg'">
            </div>
            <div class="carrito-item-detalles">
                <h4 class="carrito-item-titulo">${item.nombre}</h4>
                ${opcionesHTML}
                <div class="carrito-item-control">
                    <div class="cantidad-ajustador">
                        <button class="btn-cant btn-disminuir" data-index="${index}">-</button>
                        <span class="cant-valor">${item.cantidad}</span>
                        <button class="btn-cant btn-aumentar" data-index="${index}">+</button>
                    </div>
                    <span class="carrito-item-precio">${formatPrice(subtotalItem)}</span>
                </div>
            </div>
            <button class="btn-eliminar-item" data-index="${index}" aria-label="Eliminar producto">
                <i class="fa-solid fa-trash-can"></i>
            </button>
        `;
        
        carritoItemsContenedor.appendChild(itemElement);
    });
    
    // Asignar eventos de cantidad y eliminar
    carritoItemsContenedor.querySelectorAll(".btn-aumentar").forEach(btn => {
        btn.addEventListener("click", () => {
            const idx = parseInt(btn.getAttribute("data-index"));
            carrito[idx].cantidad += 1;
            guardarCarritoLocal();
            renderCarrito();
        });
    });
    
    carritoItemsContenedor.querySelectorAll(".btn-disminuir").forEach(btn => {
        btn.addEventListener("click", () => {
            const idx = parseInt(btn.getAttribute("data-index"));
            if (carrito[idx].cantidad > 1) {
                carrito[idx].cantidad -= 1;
            } else {
                // Eliminar si es 1
                carrito.splice(idx, 1);
                showToast("Producto eliminado del carrito");
            }
            guardarCarritoLocal();
            renderCarrito();
        });
    });
    
    carritoItemsContenedor.querySelectorAll(".btn-eliminar-item").forEach(btn => {
        btn.addEventListener("click", () => {
            const idx = parseInt(btn.getAttribute("data-index"));
            carrito.splice(idx, 1);
            showToast("Producto eliminado del carrito");
            guardarCarritoLocal();
            renderCarrito();
        });
    });
}

function guardarCarritoLocal() {
    localStorage.setItem("cart_cafe_selecto", JSON.stringify(carrito));
}

function guardarOrdenUsuario(ordenNum, email, total) {
    if (!usuarioActual || !db) return;
    const ordenData = {
        userId: usuarioActual.uid,
        email,
        total,
        items: carrito,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };

    db.collection("orders").add(ordenData)
        .then(() => {
            console.log("Orden guardada en historial:", ordenNum);
        })
        .catch((error) => {
            console.error("Error guardando orden en Firestore:", error);
        });
}

function cargarHistorialUsuario() {
    if (!usuarioActual || !db) {
        historialBody.innerHTML = "<p>No hay usuario autenticado.</p>";
        return;
    }

    historialBody.innerHTML = "<p>Cargando historial...</p>";
    db.collection("orders")
        .where("userId", "==", usuarioActual.uid)
        .orderBy("createdAt", "desc")
        .get()
        .then((snapshot) => {
            if (snapshot.empty) {
                historialBody.innerHTML = "<p>No se encontraron compras anteriores.</p>";
                return;
            }

            const rows = snapshot.docs.map(doc => {
                const data = doc.data();
                const fecha = data.createdAt ? data.createdAt.toDate().toLocaleString() : "Sin fecha";
                return `
                    <div class="historial-item">
                        <h4>Orden ${doc.id}</h4>
                        <p><strong>Fecha:</strong> ${fecha}</p>
                        <p><strong>Total:</strong> ${formatPrice(data.total || 0)}</p>
                        <p><strong>Productos:</strong> ${data.items ? data.items.length : 0}</p>
                    </div>
                `;
            }).join("");

            historialBody.innerHTML = rows;
        })
        .catch((error) => {
            historialBody.innerHTML = "<p>Error cargando el historial.</p>";
            console.error("Error al leer historial:", error);
        });
}

function actualizarUIAuth(user) {
    usuarioActual = user;

    if (user) {
        btnAbrirAuth?.classList.add("oculto");
        btnLogout?.classList.remove("oculto");
        btnVerHistorial?.classList.remove("oculto");
        if (authModal) authModal.classList.remove("activo");
    } else {
        btnAbrirAuth?.classList.remove("oculto");
        btnLogout?.classList.add("oculto");
        btnVerHistorial?.classList.add("oculto");
    }
}

function abrirModalAuth() {
    if (!authModal) return;
    authModal.classList.add("activo");
    document.body.style.overflow = "hidden";
}

function cerrarModalAuth() {
    if (!authModal) return;
    authModal.classList.remove("activo");
    document.body.style.overflow = "";
}

function mostrarLogin() {
    authFormLogin?.classList.add("activo");
    authFormLogin?.classList.remove("oculto");
    authFormRegister?.classList.remove("activo");
    authFormRegister?.classList.add("oculto");
    authToggleLogin?.classList.add("activo");
    authToggleRegister?.classList.remove("activo");
    document.getElementById("auth-modal-title").textContent = "Bienvenido a Café Selecto";
}

function mostrarRegistro() {
    authFormRegister?.classList.add("activo");
    authFormRegister?.classList.remove("oculto");
    authFormLogin?.classList.remove("activo");
    authFormLogin?.classList.add("oculto");
    authToggleRegister?.classList.add("activo");
    authToggleLogin?.classList.remove("activo");
    document.getElementById("auth-modal-title").textContent = "Crea tu cuenta";
}

function abrirHistorial() {
    if (!historialModal) return;
    historialModal.classList.add("activo");
    document.body.style.overflow = "hidden";
    cargarHistorialUsuario();
}

function cerrarHistorial() {
    if (!historialModal) return;
    historialModal.classList.remove("activo");
    document.body.style.overflow = "";
}

function iniciarAuth() {
    if (!firebaseAuthDisponible()) return;
    auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);
    auth.onAuthStateChanged((user) => {
        actualizarUIAuth(user);
    });
}

function firebaseAuthDisponible() {
    if (!auth) return false;
    if (typeof auth.signInWithEmailAndPassword !== "function") return false;
    if (typeof auth.createUserWithEmailAndPassword !== "function") return false;

    const apiKey = auth.app && auth.app.options ? auth.app.options.apiKey : "";
    if (!apiKey || /^TU_/i.test(apiKey)) return false;

    return true;
}

function restaurarSesionLocal() {
    try {
        const session = JSON.parse(localStorage.getItem("local_user_session") || "null");
        if (session && session.email) {
            usuarioActual = { email: session.email };
        } else {
            usuarioActual = null;
        }
    } catch (_) {
        usuarioActual = null;
    }
}

function registrarUsuarioLocal(email, password) {
    const users = JSON.parse(localStorage.getItem("local_users") || "[]");
    if (users.find(u => u.email === email)) {
        showToast("Ya existe un usuario con ese correo.", "error");
        return;
    }

    users.push({ email, password });
    localStorage.setItem("local_users", JSON.stringify(users));
    localStorage.setItem("local_user_session", JSON.stringify({ email }));

    usuarioActual = { email };
    actualizarUIAuth(usuarioActual);
    showToast("Registro exitoso. Sesión iniciada.", "exito");
}

function iniciarSesionLocal(email, password) {
    const users = JSON.parse(localStorage.getItem("local_users") || "[]");
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
        showToast("Credenciales incorrectas.", "error");
        return;
    }

    localStorage.setItem("local_user_session", JSON.stringify({ email }));
    usuarioActual = { email };
    actualizarUIAuth(usuarioActual);
    showToast("Sesión iniciada correctamente.", "exito");
}

function registrarUsuario(email, password) {
    // Usar Firebase solo cuando está realmente configurado
    if (firebaseAuthDisponible()) {
        auth.createUserWithEmailAndPassword(email, password)
            .then(() => {
                showToast("Registro exitoso. ¡Bienvenida!", "exito");
                cerrarModalAuth();
            })
            .catch((error) => {
                showToast(error.message, "error");
            });
        return;
    }

    try {
        registrarUsuarioLocal(email, password);
    } catch (err) {
        showToast("Error al registrar localmente: " + String(err), "error");
    }
}

function iniciarSesion(email, password) {
    // Usar Firebase solo cuando está realmente configurado
    if (firebaseAuthDisponible()) {
        auth.signInWithEmailAndPassword(email, password)
            .then(() => {
                showToast("Sesión iniciada correctamente.", "exito");
                cerrarModalAuth();
            })
            .catch((error) => {
                showToast(error.message, "error");
            });
        return;
    }

    try {
        iniciarSesionLocal(email, password);
    } catch (err) {
        showToast("Error al iniciar sesión localmente: " + String(err), "error");
    }
}

function cerrarSesion() {
    if (firebaseAuthDisponible()) {
        auth.signOut()
            .then(() => {
                showToast("Has cerrado sesión.", "exito");
            })
            .catch((error) => {
                showToast(error.message, "error");
            });
        return;
    }

    localStorage.removeItem("local_user_session");
    usuarioActual = null;
    actualizarUIAuth(null);
    showToast("Has cerrado sesión.", "exito");
}

function toggleAuthForms(event) {
    event.preventDefault();
    if (event.target === authToggleRegister || event.target.id === "switch-to-register") {
        mostrarRegistro();
    } else {
        mostrarLogin();
    }
}

function setupAuthEventListeners() {
    if (btnAbrirAuth) {
        btnAbrirAuth.addEventListener("click", abrirModalAuth);
        console.log('setupAuthEventListeners: btnAbrirAuth listener attached');
    } else {
        console.warn('setupAuthEventListeners: btnAbrirAuth NOT found');
    }
    if (btnCerrarAuth) btnCerrarAuth.addEventListener("click", cerrarModalAuth);
    if (authToggleLogin) authToggleLogin.addEventListener("click", toggleAuthForms);
    if (authToggleRegister) authToggleRegister.addEventListener("click", toggleAuthForms);
    if (switchToRegister) switchToRegister.addEventListener("click", toggleAuthForms);
    if (switchToLogin) switchToLogin.addEventListener("click", toggleAuthForms);
    if (btnLogout) btnLogout.addEventListener("click", cerrarSesion);
    if (btnVerHistorial) btnVerHistorial.addEventListener("click", abrirHistorial);
    if (btnCerrarHistorial) btnCerrarHistorial.addEventListener("click", cerrarHistorial);

    if (authFormLogin) {
        authFormLogin.addEventListener("submit", (e) => {
            e.preventDefault();
            const email = document.getElementById("login-email").value.trim();
            const password = document.getElementById("login-password").value;
            iniciarSesion(email, password);
        });
    }

    if (authFormRegister) {
        authFormRegister.addEventListener("submit", (e) => {
            e.preventDefault();
            const email = document.getElementById("register-email").value.trim();
            const password = document.getElementById("register-password").value;
            registrarUsuario(email, password);
        });
    }

    // Delegated click listener as fallback (robust against event handler issues)
    document.addEventListener('click', (e) => {
        const t = e.target;
        if (!t) return;
        if (t.id === 'btn-abrir-auth' || t.closest && t.closest('#btn-abrir-auth')) {
            abrirModalAuth();
        }
    });
    console.log('setupAuthEventListeners: delegated click listener installed');
}

function initFirebaseAuth() {
    setupAuthEventListeners();

    if (firebaseAuthDisponible()) {
        iniciarAuth();
    } else {
        restaurarSesionLocal();
        ajustarUIAuthInicial();
    }

    mostrarLogin();
}

function ajustarUIAuthInicial() {
    if (usuarioActual) {
        btnAbrirAuth?.classList.add("oculto");
        btnLogout?.classList.remove("oculto");
        btnVerHistorial?.classList.remove("oculto");
    } else {
        btnAbrirAuth?.classList.remove("oculto");
        btnLogout?.classList.add("oculto");
        btnVerHistorial?.classList.add("oculto");
    }
}

function calcularTotalCarrito() {
    let subtotal = 0;
    carrito.forEach(item => {
        const precioUnitario = item.precioBase + (PRECIOS_PRESENTACION[item.presentacion] || 0);
        subtotal += precioUnitario * item.cantidad;
    });
    let envio = subtotal > 0 ? 8000 : 0;
    if (subtotal >= 150000) envio = 0;
    return subtotal + envio;
}

function obtenerEmailUsuario() {
    return usuarioActual ? usuarioActual.email : document.getElementById("chk-email").value.trim();
}

function obtenerSubtotalCarrito() {
    let subtotal = 0;
    carrito.forEach(item => {
        const precioUnitario = item.precioBase + (PRECIOS_PRESENTACION[item.presentacion] || 0);
        subtotal += precioUnitario * item.cantidad;
    });
    return subtotal;
}

function obtenerEnvioCarrito() {
    const subtotal = obtenerSubtotalCarrito();
    return subtotal >= 150000 ? 0 : (subtotal > 0 ? 8000 : 0);
}

function guardarOrdenSiEsUsuario(ordenNum) {
    if (!usuarioActual) return;
    const email = usuarioActual.email || "";
    const total = obtenerTotalCarrito();
    guardarOrdenUsuario(ordenNum, email, total);
}

function obtenerTotalCarrito() {
    return obtenerSubtotalCarrito() + obtenerEnvioCarrito();
}

function inicializarUsuarioYUI() {
    ajustarUIAuthInicial();
}

function iniciarAuthYUI() {
    initFirebaseAuth();
}

function cerrarAuthModales() {
    cerrarHistorial();
    cerrarModalAuth();
}

function mostrarErrorAuth(message) {
    showToast(message, "error");
}

function mostrarExitoAuth(message) {
    showToast(message, "exito");
}

function updateAuthUIBasedOnState(user) {
    actualizarUIAuth(user);
}

function abrirCarrito() {
    carritoOverlay.classList.add("activo");
    carritoDrawer.classList.add("activo");
    document.body.style.overflow = "hidden";
}

function cerrarCarrito() {
    carritoOverlay.classList.remove("activo");
    carritoDrawer.classList.remove("activo");
    document.body.style.overflow = ""; // Reactiva scroll
}

// Agregar rápido al carrito (con valores por defecto)
function agregarAlCarritoRapido(idProd) {
    const producto = PRODUCTOS.find(p => p.id === idProd);
    if (!producto) return;
    
    if (producto.categoria === "cafe") {
        // Al ser café, requiere peso y molienda. Abrimos el modal para que elija
        abrirDetalleProducto(idProd);
        return;
    }
    
    // Si es kit o pack, agregar directamente
    const itemCarritoExistente = carrito.find(item => item.id === idProd);
    
    if (itemCarritoExistente) {
        itemCarritoExistente.cantidad += 1;
    } else {
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            categoria: producto.categoria,
            precioBase: producto.precioBase,
            imagen: producto.imagen,
            cantidad: 1,
            // Valores por defecto no usados para Kits/Packs
            presentacion: "N/A",
            molienda: "N/A"
        });
    }
    
    guardarCarritoLocal();
    renderCarrito();
    showToast(`¡${producto.nombre} añadido al carrito!`);
    abrirCarrito();
}

// ==========================================
// 7. MODAL DETALLE DE PRODUCTO
// ==========================================
function abrirDetalleProducto(idProd) {
    const producto = PRODUCTOS.find(p => p.id === idProd);
    if (!producto) return;
    
    // Variables temporales de selección para el modal
    let pesoSeleccionado = "250 gr";
    let moliendaSeleccionada = "En Grano";
    let cantidadSeleccionada = 1;
    
    cuerpoDetalleModal.innerHTML = "";
    
    // Construir contenido dinámico
    const detalleContenedor = document.createElement("div");
    detalleContenedor.className = "detalle-cuerpo-grid";
    
    let fichaTecnicaHTML = "";
    let selectoresHTML = "";
    
    // Si el producto es café, agregamos ficha técnica y selectores de molienda y peso
    if (producto.categoria === "cafe") {
        fichaTecnicaHTML = `
            <div class="ficha-tecnica">
                <div class="ficha-item"><strong>Región</strong> <span>${producto.origen}</span></div>
                <div class="ficha-item"><strong>Beneficio</strong> <span>${producto.proceso}</span></div>
                <div class="ficha-item"><strong>Tueste</strong> <span>${producto.tueste}</span></div>
                <div class="ficha-item"><strong>Altura</strong> <span>${producto.altura}</span></div>
                <div class="ficha-item" style="grid-column: 1 / -1;"><strong>Notas de Taza</strong> <span>${producto.perfil}</span></div>
            </div>
        `;
        
        selectoresHTML = `
            <div class="selector-seccion">
                <h5>Presentación</h5>
                <div class="chips-grid" id="chips-peso">
                    <button class="chip-btn seleccionado" data-valor="250 gr">250 gr</button>
                    <button class="chip-btn" data-valor="340 gr">340 gr</button>
                    <button class="chip-btn" data-valor="500 gr">500 gr</button>
                    <button class="chip-btn" data-valor="1 kg">1 kg</button>
                </div>
            </div>
            <div class="selector-seccion">
                <h5>Molienda</h5>
                <div class="chips-grid" id="chips-molienda">
                    <button class="chip-btn seleccionado" data-valor="En Grano">En Grano</button>
                    <button class="chip-btn" data-valor="Espresso">Espresso (Fino)</button>
                    <button class="chip-btn" data-valor="Filtro">Filtro (V60/Chemex)</button>
                    <button class="chip-btn" data-valor="Prensa">Prensa Francesa</button>
                </div>
            </div>
        `;
    }
    
    let subtotalModal = producto.precioBase;
    
        detalleContenedor.innerHTML = `
        <div class="detalle-img-bloque">
            <img loading="lazy" src="${encodeURI(producto.imagen)}" alt="${producto.nombre}" onerror="this.onerror=null; this.src='images/placeholder.svg'">
        </div>
        <div class="detalle-info-bloque">
            <span class="detalle-categoria">${producto.categoria === "cafe" ? "Café" : producto.categoria === "kits" ? "Kit" : "Pack"}</span>
            <h2 class="detalle-titulo">${producto.nombre}</h2>
            <div class="detalle-precio" id="modal-precio">${formatPrice(subtotalModal)}</div>
            <p class="detalle-desc">${producto.descripcion}</p>
            
            ${fichaTecnicaHTML}
            ${selectoresHTML}
            
            <div class="detalle-comprar-caja">
                <div class="detalle-cantidad">
                    <button class="btn-modal-cant" id="btn-modal-disminuir">-</button>
                    <span class="modal-cant-valor" id="modal-cant-display">1</span>
                    <button class="btn-modal-cant" id="btn-modal-aumentar">+</button>
                </div>
                <button class="boton boton-primario boton-bloque" id="btn-modal-agregar">
                    <i class="fa-solid fa-cart-plus"></i> Agregar al Carrito
                </button>
            </div>
        </div>
    `;
    
    cuerpoDetalleModal.appendChild(detalleContenedor);
    
    // Funciones internas del modal para actualizar el precio mostrado
    function actualizarPrecioModal() {
        const adicionalPresentacion = producto.categoria === "cafe" ? PRECIOS_PRESENTACION[pesoSeleccionado] : 0;
        subtotalModal = (producto.precioBase + adicionalPresentacion) * cantidadSeleccionada;
        document.getElementById("modal-precio").textContent = formatPrice(subtotalModal);
    }
    
    // Eventos de Chips de Peso
    if (producto.categoria === "cafe") {
        const btnPesos = detalleContenedor.querySelectorAll("#chips-peso .chip-btn");
        btnPesos.forEach(btn => {
            btn.addEventListener("click", () => {
                btnPesos.forEach(b => b.classList.remove("seleccionado"));
                btn.classList.add("seleccionado");
                pesoSeleccionado = btn.getAttribute("data-valor");
                actualizarPrecioModal();
            });
        });
        
        // Eventos de Chips de Molienda
        const btnMoliendas = detalleContenedor.querySelectorAll("#chips-molienda .chip-btn");
        btnMoliendas.forEach(btn => {
            btn.addEventListener("click", () => {
                btnMoliendas.forEach(b => b.classList.remove("seleccionado"));
                btn.classList.add("seleccionado");
                moliendaSeleccionada = btn.getAttribute("data-valor");
            });
        });
    }
    
    // Eventos de Cantidad en Modal
    const btnAumentar = detalleContenedor.querySelector("#btn-modal-aumentar");
    const btnDisminuir = detalleContenedor.querySelector("#btn-modal-disminuir");
    const displayCantidad = detalleContenedor.querySelector("#modal-cant-display");
    
    btnAumentar.addEventListener("click", () => {
        cantidadSeleccionada += 1;
        displayCantidad.textContent = cantidadSeleccionada;
        actualizarPrecioModal();
    });
    
    btnDisminuir.addEventListener("click", () => {
        if (cantidadSeleccionada > 1) {
            cantidadSeleccionada -= 1;
            displayCantidad.textContent = cantidadSeleccionada;
            actualizarPrecioModal();
        }
    });
    
    // Evento de Agregar al Carrito desde el Modal
    const btnAgregarModal = detalleContenedor.querySelector("#btn-modal-agregar");
    btnAgregarModal.addEventListener("click", () => {
        // Buscar si ya existe un item idéntico en el carrito (mismo ID, mismo peso y misma molienda)
        const itemExistenteIndex = carrito.findIndex(item => 
            item.id === producto.id && 
            item.presentacion === pesoSeleccionado && 
            item.molienda === moliendaSeleccionada
        );
        
        if (itemExistenteIndex > -1) {
            // Aumentar la cantidad del existente
            carrito[itemExistenteIndex].cantidad += cantidadSeleccionada;
        } else {
            // Añadir nuevo item al carrito
            carrito.push({
                id: producto.id,
                nombre: producto.nombre,
                categoria: producto.categoria,
                precioBase: producto.precioBase,
                imagen: producto.imagen,
                cantidad: cantidadSeleccionada,
                presentacion: producto.categoria === "cafe" ? pesoSeleccionado : "N/A",
                molienda: producto.categoria === "cafe" ? moliendaSeleccionada : "N/A"
            });
        }
        
        guardarCarritoLocal();
        renderCarrito();
        cerrarDetalleModal();
        showToast(`¡${producto.nombre} (${producto.categoria === "cafe" ? pesoSeleccionado : "1 ud"}) agregado!`);
        abrirCarrito();
    });
    
    // Abrir ventana modal
    modalDetalle.classList.add("activo");
    document.body.style.overflow = "hidden";
}

function cerrarDetalleModal() {
    modalDetalle.classList.remove("activo");
    document.body.style.overflow = "";
}

// ==========================================
// 8. MODAL DE CHECKOUT (COMPRA INTERACTIVA)
// ==========================================
function abrirCheckout() {
    if (carrito.length === 0) {
        showToast("Tu carrito está vacío. Agrega productos para pagar.", "error");
        return;
    }
    
    cerrarCarrito();
    
    // Resetear vistas del Checkout
    cabeceraPaso1.className = "paso activo";
    cabeceraPaso2.className = "paso";
    cabeceraPaso3.className = "paso";
    
    chkFormEnvio.className = "checkout-paso-form activo";
    chkPanelPago.className = "checkout-paso-form";
    chkPanelExito.className = "checkout-paso-form";
    
    // Calcular totales finales
    calcularTotalesCarrito();
    
    modalCheckout.classList.add("activo");
    document.body.style.overflow = "hidden";
}

function cerrarCheckout() {
    modalCheckout.classList.remove("activo");
    document.body.style.overflow = "";
}

// Control del Formulario de Envío (Paso 1 -> Paso 2)
chkFormEnvio.addEventListener("submit", (e) => {
    e.preventDefault();
    
    // Ir al Paso 2: Pago
    cabeceraPaso1.className = "paso";
    cabeceraPaso2.className = "paso activo";
    
    chkFormEnvio.className = "checkout-paso-form";
    chkPanelPago.className = "checkout-paso-form activo";
});

// Volver al Paso 1 desde el Paso 2
btnVolverEnvio.addEventListener("click", () => {
    cabeceraPaso2.className = "paso";
    cabeceraPaso1.className = "paso activo";
    
    chkPanelPago.className = "checkout-paso-form";
    chkFormEnvio.className = "checkout-paso-form activo";
});

// Controlar visualización de los detalles de método de pago
const radioMetodosPago = document.querySelectorAll('input[name="metodo-pago"]');
const panelPagoTarjeta = document.getElementById("detalles-pago-tarjeta");
const panelPagoPse = document.getElementById("detalles-pago-pse");
const panelPagoContraentrega = document.getElementById("detalles-pago-contraentrega");

radioMetodosPago.forEach(radio => {
    radio.addEventListener("change", () => {
        const seleccion = radio.value;
        
        panelPagoTarjeta.style.display = seleccion === "tarjeta" ? "block" : "none";
        panelPagoPse.style.display = seleccion === "pse" ? "block" : "none";
        panelPagoContraentrega.style.display = seleccion === "contraentrega" ? "block" : "none";
    });
});

// Finalizar la compra (Paso 2 -> Paso 3)
btnFinalizarCompra.addEventListener("click", () => {
    // Validaciones básicas de campos según la opción elegida
    const metodoSeleccionado = document.querySelector('input[name="metodo-pago"]:checked').value;
    
    if (metodoSeleccionado === "tarjeta") {
        const ccNum = document.getElementById("cc-numero").value.trim();
        const ccExp = document.getElementById("cc-exp").value.trim();
        const ccCvv = document.getElementById("cc-cvv").value.trim();
        
        if (!ccNum || !ccExp || !ccCvv) {
            showToast("Por favor, completa los campos de tu tarjeta de crédito.", "error");
            return;
        }
    }
    
    // Generar código de compra y limpiar carrito
    const ordenNum = "CS-2026-" + Math.floor(100000 + Math.random() * 900000);
    const emailUsuario = document.getElementById("chk-email").value;
    
    ordenCodigoSpan.textContent = ordenNum;
    ordenEmailSpan.textContent = emailUsuario;
    
    // Avanzar a paso 3 de éxito
    cabeceraPaso2.className = "paso";
    cabeceraPaso3.className = "paso activo";
    
    chkPanelPago.className = "checkout-paso-form";
    chkPanelExito.className = "checkout-paso-form activo";
    
    // Limpiar carrito de compras
    carrito = [];
    guardarCarritoLocal();
    renderCarrito();
    
    showToast("¡Compra finalizada con éxito!", "exito");
});

// ==========================================
// 9. EVENT LISTENERS GENERALES Y FILTROS
// ==========================================

// Buscador
    if (inputBúsqueda) inputBúsqueda.addEventListener("input", (e) => {
        filtroBúsqueda = e.target.value;
        renderProductos();
    });

// Tabs de Categorías principales
tabsCategorías.forEach(tab => {
    tab.addEventListener("click", () => {
        tabsCategorías.forEach(t => t.classList.remove("activo"));
        tab.classList.add("activo");
        filtroCategoria = tab.getAttribute("data-categoria");
        
        // Si no es cafe, ocultar el panel de filtros avanzados
        if (filtroCategoria !== "cafe" && filtroCategoria !== "todos") {
            if (panelFiltrosAvanzados) panelFiltrosAvanzados.classList.remove("mostrar");
            if (btnFiltrosAvanzados) btnFiltrosAvanzados.classList.remove("activo");
        }
        
        renderProductos();
    });
});

// Abrir/Cerrar panel de filtros avanzados
if (btnFiltrosAvanzados) btnFiltrosAvanzados.addEventListener("click", () => {
    if (panelFiltrosAvanzados) panelFiltrosAvanzados.classList.toggle("mostrar");
    btnFiltrosAvanzados.classList.toggle("activo");
});

// Filtros selectores avanzados
if (selectOrigen) selectOrigen.addEventListener("change", (e) => {
    filtrosAvanzados.origen = e.target.value;
    renderProductos();
});

if (selectTueste) selectTueste.addEventListener("change", (e) => {
    filtrosAvanzados.tueste = e.target.value;
    renderProductos();
});

if (selectProceso) selectProceso.addEventListener("change", (e) => {
    filtrosAvanzados.proceso = e.target.value;
    renderProductos();
});

// Ordenar select
if (selectOrden) selectOrden.addEventListener("change", () => {
    renderProductos();
});

// Limpiar filtros
if (btnLimpiarFiltros) btnLimpiarFiltros.addEventListener("click", (e) => {
    e.preventDefault();
    
    if (selectOrigen) selectOrigen.value = "todos";
    if (selectTueste) selectTueste.value = "todos";
    if (selectProceso) selectProceso.value = "todos";
    
    filtrosAvanzados = {
        origen: "todos",
        tueste: "todos",
        proceso: "todos"
    };
    
    if (inputBúsqueda) inputBúsqueda.value = "";
    filtroBúsqueda = "";
    
    renderProductos();
    showToast("Filtros limpiados");
});

// Menú de navegación móvil
if (btnMenuMobile) btnMenuMobile.addEventListener("click", () => {
    if (menuEnlaces) menuEnlaces.classList.toggle("activo");
});

menuLinks.forEach(link => {
    link.addEventListener("click", () => {
        if (menuEnlaces) menuEnlaces.classList.remove("activo");
    });
});

// Eventos abrir/cerrar carrito
if (btnAbrirCarrito) btnAbrirCarrito.addEventListener("click", abrirCarrito);
if (btnCerrarCarrito) btnCerrarCarrito.addEventListener("click", cerrarCarrito);
if (carritoOverlay) carritoOverlay.addEventListener("click", cerrarCarrito);

// Eventos abrir/cerrar modales
if (btnCerrarModalDetalle) btnCerrarModalDetalle.addEventListener("click", cerrarDetalleModal);
if (modalDetalle) modalDetalle.addEventListener("click", (e) => {
    if (e.target === modalDetalle) cerrarDetalleModal();
});

// Checkout
if (btnProcederPago) btnProcederPago.addEventListener("click", abrirCheckout);
if (btnCerrarCheckout) btnCerrarCheckout.addEventListener("click", cerrarCheckout);
if (modalCheckout) modalCheckout.addEventListener("click", (e) => {
    if (e.target === modalCheckout) cerrarCheckout();
});

if (btnCheckoutCerrarTienda) btnCheckoutCerrarTienda.addEventListener("click", () => {
    cerrarCheckout();
    window.location.href = "#tienda";
});

// Auto-formatear espaciado de tarjeta de crédito
const ccInput = document.getElementById("cc-numero");
if (ccInput) {
    ccInput.addEventListener("input", (e) => {
        let value = e.target.value.replace(/\D/g, "");
        let formatted = value.match(/.{1,4}/g);
        e.target.value = formatted ? formatted.join(" ") : "";
    });
}

// Auto-formatear expiración de tarjeta (MM/AA)
const expInput = document.getElementById("cc-exp");
if (expInput) {
    expInput.addEventListener("input", (e) => {
        let value = e.target.value.replace(/\D/g, "");
        if (value.length > 2) {
            e.target.value = value.substring(0, 2) + "/" + value.substring(2, 4);
        } else {
            e.target.value = value;
        }
    });
}

// Evitar que el click dentro del modal cierre el modal
const modalCajas = document.querySelectorAll(".modal-contenedor");
modalCajas.forEach(caja => {
    caja.addEventListener("click", (e) => {
        e.stopPropagation();
    });
});

// ==========================================
// 10. INICIALIZACIÓN
// ==========================================
window.addEventListener("DOMContentLoaded", () => {
    console.log('DOMContentLoaded: PRODUCTOS.length =', PRODUCTOS.length);
    // Reset de filtros al iniciar para mostrar todos los productos
    filtroCategoria = "todos";
    filtroBúsqueda = "";
    filtrosAvanzados = {
        origen: "todos",
        tueste: "todos",
        proceso: "todos"
    };

    if (inputBúsqueda) inputBúsqueda.value = "";
    if (selectOrigen) selectOrigen.value = "todos";
    if (selectTueste) selectTueste.value = "todos";
    if (selectProceso) selectProceso.value = "todos";

    tabsCategorías.forEach((tab, index) => {
        tab.classList.toggle("activo", index === 0);
    });

    // Renderizado inicial — protegido para mostrar errores en UI si algo falla
    try {
        renderProductos();
        renderCarrito();
    } catch (err) {
        console.error('Error during initial render:', err);
        if (gridProductos) {
            gridProductos.innerHTML = `<div class="no-productos debug"><h3>Error al renderizar productos</h3><pre style="white-space:pre-wrap;color:#a00">${err && err.message ? err.message : String(err)}</pre></div>`;
        }
    }

    setTimeout(() => {
        if (gridProductos && gridProductos.children.length === 0) {
            gridProductos.innerHTML = `<div class="no-productos debug"><h3>No se cargaron los productos</h3><p>Por favor revisa la consola del navegador para ver errores.</p></div>`;
        }
    }, 2500);

    try {
        initFirebaseAuth();
    } catch (err) {
        console.error('Error initializing Firebase auth:', err);
    }
    
    // Mensaje de bienvenida
    setTimeout(() => {
        showToast("☕ ¡Bienvenido a Café Selecto! Disfruta la experiencia del buen café.", "exito");
    }, 1200);
});
