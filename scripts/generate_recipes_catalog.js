/**
 * Generador y Validador del Catálogo de Recetas 3x1 de HabitFlow
 * Code Ahumada • 100% Frank Suárez (Dieta 3x1, Sistema Nervioso Excitado, Hígado y Embarazo Sano)
 *
 * Genera data/recipes_catalog.json con:
 * - 210 desayunos únicos (30 por cada una de las 7 subcategorías)
 * - 12 almuerzos + 12 cenas + 8 colaciones/meriendas = 32 recetas extra (242 recetas totales)
 * - Validación estricta de unicidad, proporciones 3x1, seguridad alimentaria en embarazo y vocabulario latino.
 */

const fs = require('fs');
const path = require('path');

const BREAKFAST_SUBCATEGORIES = [
  { id: 'huevos', label: 'Huevos & Omelettes', emoji: '🥚' },
  { id: 'palta_tostones', label: 'Palta & Tostones 3x1', emoji: '🥑' },
  { id: 'proteinas_blancas', label: 'Pollo, Pavo & Pescado', emoji: '🍗' },
  { id: 'lacteos_dulces', label: 'Yogur, Quesos & Dulces 3x1', emoji: '🧀' },
  { id: 'batidos', label: 'Batidos Metabólicos', emoji: '🥤' },
  { id: 'jugos_verdes', label: 'Jugos Verdes Matutinos', emoji: '🥬' },
  { id: 'embarazo_suave', label: 'Embarazo & Digestión Suave', emoji: '🤰' }
];

// Consejos variados de Frank Suárez por temática (se asignan de forma coherente)
const FRANK_TIPS = {
  huevos: [
    'Arrancar la mañana con huevos bien cocidos aporta colina y proteína completa que despierta la tiroides y evita el hambre ansiosa a media mañana.',
    'El huevo entero es el patrón oro de proteína en la Dieta 3x1: no dispara la insulina y mantiene la energía parejita durante horas.',
    'Combinar huevos con hojas verdes suma magnesio y potasio, dos minerales clave para calmar el sistema nervioso excitado.',
    'Mantener el pan o carbohidrato en solo 1/4 del plato impide los picos de glucosa que frenan la quema de grasa.',
    'Cocinar a fuego suave con aceite de oliva protege las grasas saludables y facilita una digestión liviana desde temprano.',
    'Sumar vegetales salteados al omelette multiplica el volumen de Tipo A sin sumar calorías vacías ni sobrecargar el hígado.'
  ],
  palta_tostones: [
    'La palta es un superalimento del metabolismo: su potasio y magnesio relajan el sistema nervioso excitado y estabilizan la presión.',
    'En el tostón 3x1, una sola rebanada fina de pan integral alcanza para disfrutar sin exceder el 25% Tipo E.',
    'Las grasas monoinsaturadas de la palta y el aceite de oliva enlentecen la entrada de glucosa a la sangre y prolongan la saciedad.',
    'Agregar semillas de chía o sésamo sobre la palta aporta fibra soluble y calcio natural para proteger el metabolismo.',
    'El jugo de limón fresco sobre la palta no solo evita que se oxide: ayuda al hígado a activar las enzimas digestivas de la mañana.',
    'Priorizar proteína junto a la palta convierte una tostada común en un verdadero desayuno metabólico quemagrasa.'
  ],
  proteinas_blancas: [
    'Para el sistema nervioso excitado, las proteínas blancas como pollo, pavo y pescados magros son las más livianas y fáciles de digerir.',
    'Desayunar proteína blanca con vegetales verdes mantiene el hígado despejado y el metabolismo encendido sin pesadez estomacal.',
    'El pescado blanco aporta aminoácidos limpios y minerales que favorecen un ritmo nervioso tranquilo durante toda la jornada.',
    'Controlar el cuadrante Tipo E (1/4 del plato) permite disfrutar batata, choclo o pan integral sin disparar la insulina.',
    'Comer primero las verduras y la proteína antes del carbohidrato reduce notablemente la curva de glucosa posprandial.',
    'Una cocción a la plancha o al vapor sin frituras cuida la vesícula y ayuda a revertir el hígado graso.'
  ],
  lacteos_dulces: [
    'El yogur griego natural sin azúcar y la ricota magra aportan proteína real sin la carga de azúcar de los yogures comerciales.',
    'La canela de Ceilán mejora la sensibilidad celular a la insulina, ideal cuando buscás un toque dulce 100% 3x1.',
    'Los frutos rojos (frutillas, arándanos y frambuesas) son las frutas más amigables del método por su baja carga de fructosa.',
    'Reemplazar harinas refinadas por coco rallado o harina de almendras te deja disfrutar panqueques sin disparar el hambre.',
    'Las semillas de chía hidratadas forman un gel natural que protege el estómago y suaviza la absorción de carbohidratos.',
    'Un toque de frutos secos aporta grasas buenas que le avisan al cerebro que ya estás satisfecho.'
  ],
  batidos: [
    'Un batido 3x1 siempre debe tener buena base proteica y grasas saludables para evitar el efecto rebote de hambre a la hora.',
    'Licuar fruta entera en porción chica con proteína y fibra evita el golpe de fructosa directa al hígado de los jugos azucarados.',
    'La leche de almendras o de coco sin azúcar es una base excelente porque aporta cremosidad con casi cero glucosa.',
    'Tomar el batido despacio, saboreando cada sorbo, mejora la señal de saciedad hacia el cerebro.',
    'Sumar semillas de chía o lino molido transforma un batido rápido en un desayuno completo de liberación sostenida.',
    'En mañanas apuradas, un batido proteico medido te salva de caer en medialunas o galletitas llenas de harina y azúcar.'
  ],
  jugos_verdes: [
    'Frank Suárez llama al jugo verde "magia líquida": está repleto de magnesio y potasio bioasimilables que calman el sistema nervioso excitado.',
    'La clorofila de las hojas verdes oxigena la sangre y ayuda al hígado a limpiar residuos acumulados sin sobrecargarlo.',
    'Acompañar el jugo verde con una proteína Tipo A (huevos duros, queso magro o almendras) completa un desayuno 3x1 duradero.',
    'Usar solo un cuarto de manzana verde o unas gotas de limón le da frescura al jugo verde sin elevar la glucosa.',
    'El pepino y el apio hidratan a nivel celular y favorecen la eliminación natural de líquidos retenidos.',
    'Tomar tu jugo verde recién preparado aprovecha al máximo las enzimas vivas y los minerales de los vegetales frescos.'
  ],
  embarazo_suave: [
    'En el embarazo, cada desayuno 3x1 con proteína bien cocida y vegetales suaves estabiliza tu glucosa y protege el desarrollo del bebé.',
    'Todos los huevos deben estar 100% cuajados y los lácteos siempre pasteurizados para cuidar tu digestión y la seguridad del embarazo.',
    'Fraccionar los carbohidratos en el 25% Tipo E evita bajones de azúcar, náuseas matutinas y somnolencia después de comer.',
    'La palta, la espinaca bien cocida y las semillas de sésamo aportan folatos naturales, potasio y calcio de excelente absorción.',
    'Una comida tibia, sin frituras ni cafeína fuerte, mima el estómago sensible y favorece un sistema nervioso sereno.',
    'Hidratarte con agua fresca antes y después del desayuno ayuda a prevenir acidez y mantiene la energía pareja todo el día.'
  ]
};

function slugifyId(prefix, idx) {
  return `${prefix}_${String(idx + 1).padStart(2, '0')}`;
}

function buildHuevosRecipes() {
  const specs = [
    {
      title: 'Omelette de Espinaca, Champiñones y Mozzarella con Tostada Integral',
      emoji: '🍳', prepTime: '12 min', calories: 380, protein: 26, carbs: 16, fat: 24, typeA: 75,
      summary: 'Clásico omelette 3x1 alto en proteína y hojas verdes para arrancar el metabolismo sin picos de insulina.',
      itemsA: ['3 huevos de campo bien cocidos', '1 taza de espinacas frescas picadas', '1/2 taza de champiñones fileteados', '40g de queso mozzarella pasteurizado', '1 cdita de aceite de oliva virgen extra'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Batí los 3 huevos con una pizca de sal marina y pimienta negra.',
        'Salteá los champiñones y la espinaca 2 minutos en sartén antiadherente con aceite de oliva.',
        'Volcá los huevos batidos y cociná a fuego bajo tapado hasta que cuajen por completo.',
        'Sumá la mozzarella, doblá al medio y serví con la tostada integral ocupando solo 1/4 del plato.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Huevos Revueltos con Tomates Cherry, Albahaca y Galleta de Arroz',
      emoji: '🍅', prepTime: '10 min', calories: 340, protein: 22, carbs: 15, fat: 21, typeA: 75,
      summary: 'Revuelto mediterráneo liviano y aromático, ideal para digestiones tranquilas.',
      itemsA: ['3 huevos enteros bien cocidos', '8 tomates cherry cortados al medio', 'Hojas frescas de albahaca', '30g de queso port salut pasteurizado en cubos', '1 cdita de aceite de oliva'],
      itemsE: ['2 galletas de arroz integral finas'],
      steps: [
        'Salteá los tomates cherry 2 minutos en sartén con aceite de oliva y sal marina.',
        'Agregá los huevos batidos y revolvé a fuego suave hasta que queden bien cocidos y jugosos.',
        'Incorporá el queso en cubos y la albahaca fresca en el último minuto.',
        'Serví ocupando 3/4 del plato y acompañá con las 2 galletas de arroz.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Omelette de Zapallito Verde, Cebolla de Verdeo y Queso Crema Magro',
      emoji: '🥒', prepTime: '14 min', calories: 350, protein: 23, carbs: 14, fat: 22, typeA: 78,
      summary: 'Textura tierna y suave gracias al zapallito salteado, excelente para el hígado.',
      itemsA: ['3 huevos enteros', '1 zapallito verde chico rallado y escurrido', '2 tallos de cebolla de verdeo picada', '1 cda de queso crema descremado pasteurizado', '1 cdita de aceite de oliva'],
      itemsE: ['1 rebanada fina de pan de centeno tostado'],
      steps: [
        'Salteá el zapallito rallado y la cebolla de verdeo 4 minutos hasta evaporar el exceso de agua.',
        'Batí los huevos con sal marina y volcalos sobre los vegetales en la sartén.',
        'Cociná tapado a fuego mínimo hasta que esté totalmente firme por dentro.',
        'Untá el queso crema en el centro, plegá y serví junto a la rebanada de centeno.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Frittata Rápida de Brócoli al Vapor, Ricota y Semillas de Sésamo',
      emoji: '🥦', prepTime: '15 min', calories: 365, protein: 27, carbs: 13, fat: 22, typeA: 80,
      summary: 'Rica en sulforafano depurativo para el hígado y calcio natural de las semillas.',
      itemsA: ['3 huevos de campo', '1 taza de floretes de brócoli cocidos al vapor', '2 cdas de ricota magra pasteurizada', '1 cdita de semillas de sésamo tostadas', '1 cdita de aceite de oliva'],
      itemsE: ['1/3 taza de frutillas frescas cortadas'],
      steps: [
        'Picá el brócoli ya cocido al vapor en trozos pequeños y distribuilo en una sartén aceitada.',
        'Mezclá los huevos batidos con la ricota desmenuzada y una pizca de orégano.',
        'Volcá sobre el brócoli y cociná tapado 6 minutos a fuego bajo hasta cuajar por completo.',
        'Espolvoreá el sésamo y acompañá con las frutillas frescas en 1/4 del plato.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Huevos Revueltos con Espárragos Tiernos, Queso Reggianito y Manzana Verde',
      emoji: '🥚', prepTime: '12 min', calories: 355, protein: 25, carbs: 15, fat: 21, typeA: 75,
      summary: 'Combinación fresca que une proteína limpia con espárragos depurativos.',
      itemsA: ['3 huevos enteros bien cocidos', '6 espárragos verdes tiernos troceados', '20g de queso reggianito pasteurizado rallado', '1 cdita de aceite de oliva'],
      itemsE: ['1/2 manzana verde en gajos finos con canela'],
      steps: [
        'Salteá los espárragos en sartén caliente con aceite de oliva durante 4 minutos.',
        'Volcá los huevos batidos y revolvé suavemente hasta lograr una cocción completa.',
        'Apagá el fuego y sumá el queso rallado para fundir con el calor residual.',
        'Serví los huevos con espárragos y en un rincón del plato los gajos de manzana verde.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Nidos de Zapallito Rellenos con Huevo al Horno y Batata Dorada',
      emoji: '🥧', prepTime: '18 min', calories: 370, protein: 22, carbs: 19, fat: 22, typeA: 75,
      summary: 'Presentación gourmet y liviana hecha al horno sin frituras.',
      itemsA: ['2 huevos grandes bien cuajados', '1 zapallito redondo ahuecado y precocido', '30g de queso port salut pasteurizado', 'Orégano y aceite de oliva'],
      itemsE: ['3 rodajas finas de batata cocida al horno'],
      steps: [
        'Cortá el zapallito al medio, ahuecalo y cocinalo 5 minutos al vapor o microondas.',
        'Rompé 1 huevo en cada mitad, condimentá con sal marina y orégano y cubrí con queso.',
        'Horneá a 190°C durante 12 minutos hasta que claras y yemas estén completamente firmes.',
        'Emplatá los dos nidos con las 3 rodajas de batata horneada como 25% Tipo E.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Omelette de Rúcula, Tomate Seco Hidratado y Queso Cabra Pasteurizado',
      emoji: '🌿', prepTime: '11 min', calories: 375, protein: 24, carbs: 14, fat: 25, typeA: 78,
      summary: 'Sabores intensos y amargos saludables que estimulan la bilis y el metabolismo.',
      itemsA: ['3 huevos de campo', '1 taza de rúcula fresca', '3 tomates secos hidratados y picados', '35g de queso fresco pasteurizado', '1 cdita de aceite de oliva'],
      itemsE: ['1 tostada fina de pan integral de masa madre'],
      steps: [
        'Batí los huevos con pimienta y sal marina.',
        'Cociná la base del omelette en sartén con aceite de oliva a fuego lento hasta cuajar bien.',
        'Rellená con la rúcula, los tomates secos picados y el queso desgranado.',
        'Doblá, dejá templar 1 minuto y serví junto a la tostada de masa madre.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Muffins Salados de Huevo, Morrón Rojo y Espinaca con Arándanos',
      emoji: '🧁', prepTime: '18 min', calories: 345, protein: 23, carbs: 15, fat: 21, typeA: 76,
      summary: 'Ideales para dejar preparados de la noche anterior y calentar en 1 minuto.',
      itemsA: ['3 huevos batidos', '1/3 taza de morrón rojo en cubitos', '1/2 taza de espinaca picada', '30g de queso mozzarella pasteurizado', '1 cdita de aceite de oliva'],
      itemsE: ['1/3 taza de arándanos frescos'],
      steps: [
        'Pincelá 3 moldes de silicona con aceite de oliva y repartí el morrón, la espinaca y el queso.',
        'Cubrí con los huevos batidos condimentados con sal marina y nuez moscada.',
        'Horneá 15 minutos a 180°C hasta que estén dorados y bien firmes en el centro.',
        'Serví los 3 muffins tibios acompañados por los arándanos frescos.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Revuelto Cremoso de Huevos, Acelga Salteada y Semillas de Girasol',
      emoji: '🥬', prepTime: '12 min', calories: 360, protein: 24, carbs: 15, fat: 22, typeA: 76,
      summary: 'Desayuno económico, casero y cargado de clorofila para limpiar el organismo.',
      itemsA: ['3 huevos de campo bien cocidos', '1 taza de hojas de acelga picadas sin penca', '1 cda de semillas de girasol peladas', '1 cdita de aceite de oliva', '1 cda de queso crema pasteurizado'],
      itemsE: ['1 rebanada fina de pan integral con semillas'],
      steps: [
        'Rehogá la acelga picada 3 minutos en aceite de oliva con una pizca de ajo en polvo.',
        'Incorporá los huevos batidos y cociná revolviendo suavemente hasta que estén totalmente cuajados.',
        'Sumá el queso crema fuera del fuego para dar cremosidad y coroná con las semillas.',
        'Acompañá con 1 sola rebanada fina de pan integral tostado.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tortilla Individual de Coliflor Rallado, Huevo y Perejil Fresco',
      emoji: '🥘', prepTime: '15 min', calories: 340, protein: 23, carbs: 14, fat: 21, typeA: 78,
      summary: 'Alternativa liviana a la tortilla de papa tradicional, con menos de un cuarto de carbohidratos.',
      itemsA: ['3 huevos enteros', '1 taza de coliflor rallado crudo (tipo arroz)', '2 cdas de perejil fresco picado', '25g de queso rallado pasteurizado', '1 cdita de aceite de oliva'],
      itemsE: ['1/2 taza de frutillas o 1 mandarina chica'],
      steps: [
        'Salteá el coliflor rallado 4 minutos en sartén con aceite de oliva y sal marina.',
        'Mezclá en un bol los huevos batidos, el coliflor tibio, el perejil y el queso.',
        'Volcá en sartén chica antiadherente y cociná 4 minutos de cada lado a fuego bajo.',
        'Serví la tortilla bien cuajada junto a la porción chica de fruta.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Huevos Duros en Rodajas con Ensalada de Pepino, Aceite de Oliva y Tostada',
      emoji: '🥒', prepTime: '10 min', calories: 335, protein: 21, carbs: 16, fat: 20, typeA: 75,
      summary: 'Fresco, súper práctico para verano y listo en minutos si ya tenés huevos hervidos.',
      itemsA: ['3 huevos duros (10 min de hervor)', '1/2 pepino fresco en rodajas finas', '5 aceitunas verdes descarozadas', '1 cda de aceite de oliva y limón'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Pelá los 3 huevos duros y cortalos en rodajas parejas.',
        'Armá una cama fresca con el pepino fileteado y las aceitunas.',
        'Acomodá los huevos encima y rociá con aceite de oliva, limón y sal marina.',
        'Completá el cuadrante Tipo E con la tostada integral crocante.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Omelette Enrollado con Puerro Rehogado, Queso Cuartirolo y Pera Chica',
      emoji: '🍳', prepTime: '13 min', calories: 370, protein: 25, carbs: 17, fat: 22, typeA: 75,
      summary: 'El dulzor suave del puerro cocido combina genial con el queso derretido.',
      itemsA: ['3 huevos enteros', '1/2 tallo de puerro en rodajas muy finas', '40g de queso cuartirolo pasteurizado', '1 cdita de aceite de oliva'],
      itemsE: ['1/2 pera fresca en láminas'],
      steps: [
        'Sudá el puerro a fuego bajo con aceite de oliva y 1 cda de agua por 4 minutos.',
        'Verté los huevos batidos sobre el puerro formando una capa pareja.',
        'Cuando cuaje por completo, colocá el queso y enrollá suavemente con espátula.',
        'Serví caliente con la media pera fresca al costado.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Huevos Revueltos con Panceta Crocante, Media Palta y Frutillas',
      emoji: '🥓', prepTime: '10 min', calories: 420, protein: 24, carbs: 11, fat: 32, typeA: 80,
      summary: 'Clásico cetogénico 3x1 de alta saciedad para perfiles pasivos o días de alta demanda.',
      itemsA: ['3 huevos revueltos bien cocidos', '2 tiras finas de panceta ahumada dorada', '1/2 palta fileteada con sal marina y limón'],
      itemsE: ['5 frutillas frescas cortadas'],
      steps: [
        'Dorá las tiras de panceta en sartén seca hasta que queden crocantes y escurrí en papel.',
        'En la sartén limpia con fuego bajo, cociná los huevos batidos hasta que estén bien cuajados.',
        'Fileteá la media palta con unas gotas de limón.',
        'Serví 3/4 del plato con huevos, panceta y palta, y 1/4 con las frutillas.'
      ],
      excited: false, pregnancy: false, liver: false
    },
    {
      title: 'Omelette de Berenjena Asada, Tomate y Queso Port Salut',
      emoji: '🍆', prepTime: '14 min', calories: 350, protein: 24, carbs: 15, fat: 21, typeA: 76,
      summary: 'Berenjena tierna con toque mediterráneo, súper liviana y amiga del hígado.',
      itemsA: ['3 huevos enteros', '1/2 taza de berenjena en cubitos asada', '1/2 tomate perita sin semillas en cubos', '35g de queso port salut pasteurizado', '1 cdita de aceite de oliva'],
      itemsE: ['2 galletas de arroz integral'],
      steps: [
        'Salteá la berenjena en cubitos con aceite de oliva y orégano durante 5 minutos.',
        'Sumá el tomate picado y luego los huevos batidos.',
        'Cociná tapado hasta que el centro esté 100% firme y colocá el queso encima.',
        'Doblá el omelette y acompañá con las 2 galletas de arroz.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Huevos a la Provenzal Suave con Chauchas Verdes y Papa Chica con Piel',
      emoji: '🫛', prepTime: '15 min', calories: 365, protein: 23, carbs: 18, fat: 21, typeA: 75,
      summary: 'Chauchas crujientes y huevos revueltos con una guarnición medida de papines.',
      itemsA: ['3 huevos enteros bien cocidos', '1 taza de chauchas verdes cocidas al vapor', 'Perejil picado y una pizca mínima de ajo cocido', '1 cdita de aceite de oliva'],
      itemsE: ['2 papines chicos hervidos con piel en rodajas'],
      steps: [
        'Salteá las chauchas ya cocidas en sartén con aceite de oliva y perejil por 2 minutos.',
        'Agregá los huevos batidos y revolvé hasta lograr una cocción firme y pareja.',
        'Calentá los papines con piel cortados en rodajas con una pizca de pimentón dulce.',
        'Armá el plato respetando 3/4 de huevos con chauchas y 1/4 de papines.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Revuelto de Claras y Huevos con Zapallito Largo, Cúrcuma y Pan Integral',
      emoji: '✨', prepTime: '11 min', calories: 320, protein: 27, carbs: 15, fat: 16, typeA: 77,
      summary: 'Extra proteico y antiinflamatorio gracias a la cúrcuma y la pimienta suave.',
      itemsA: ['2 huevos enteros + 2 claras bien cocidas', '1 taza de zapallito largo (zucchini) en medias lunas', '1/4 cdita de cúrcuma en polvo', '1 cdita de aceite de oliva'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Salteá el zapallito en medias lunas con aceite de oliva y cúrcuma por 3 minutos.',
        'Volcá los huevos y las claras batidas con sal marina.',
        'Cociná a fuego medio-bajo revolviendo hasta que no quede líquido.',
        'Serví caliente acompañado por la tostada integral.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Omelette Caprese de Tomate Perita, Mozzarella y Orégano Fresco',
      emoji: '🧀', prepTime: '10 min', calories: 365, protein: 25, carbs: 14, fat: 23, typeA: 76,
      summary: 'Rápido, colorido y con el sabor clásico caprese adaptado al desayuno 3x1.',
      itemsA: ['3 huevos de campo', '1 tomate perita chico en rodajas finas', '40g de queso mozzarella pasteurizado', 'Orégano fresco y 1 cdita de oliva'],
      itemsE: ['1 rebanada fina de pan de semillas tostado'],
      steps: [
        'Batí los huevos con sal marina y cocinalos en sartén con aceite de oliva a fuego bajo.',
        'Acomodá las rodajas finas de tomate y la mozzarella sobre la mitad del omelette.',
        'Tapá 2 minutos para fundir el queso y asegurar cocción completa del huevo.',
        'Plegá, espolvoreá orégano fresco y serví con la tostada de semillas.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tortilla Esponjosa de Espinaca, Ricota y Semillas de Chía',
      emoji: '🥗', prepTime: '14 min', calories: 345, protein: 26, carbs: 13, fat: 21, typeA: 79,
      summary: 'Suave por dentro y dorada por fuera, con plus de omega-3 vegetal.',
      itemsA: ['3 huevos enteros', '1 taza de espinaca fresca salteada', '2 cdas de ricota descremada pasteurizada', '1 cdita de semillas de chía', '1 cdita de aceite de oliva'],
      itemsE: ['1/2 kiwi en rodajas o 4 frutillas'],
      steps: [
        'Mezclá los huevos batidos con la ricota, la espinaca salteada escurrida y la chía.',
        'Volcá la mezcla en sartén chica aceitada y tapá a fuego mínimo 5 minutos.',
        'Dala vuelta con un plato y dorá 3 minutos del otro lado hasta cocción total.',
        'Serví con las rodajas de kiwi o frutillas en 1/4 del plato.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Huevos al Horno sobre Cama de Salsa de Tomate Casera (Shakshuka Suave)',
      emoji: '🍲', prepTime: '16 min', calories: 355, protein: 22, carbs: 18, fat: 21, typeA: 75,
      summary: 'Versión suave sin picante de la shakshuka, con huevos completamente cuajados.',
      itemsA: ['3 huevos grandes bien cuajados', '1 taza de salsa de tomate natural casera con morrón y cebolla', '25g de queso fresco pasteurizado', '1 cdita de aceite de oliva'],
      itemsE: ['1 rebanada fina de pan integral tostado para mojar'],
      steps: [
        'Calentá la salsa de tomate natural en sartén profunda con orégano y sal marina.',
        'Hacé 3 huecos y cascá los huevos adentro; tapá la sartén.',
        'Cociná 8 minutos a fuego bajo hasta que claras y yemas queden 100% firmes.',
        'Sumá el queso desmenuzado y disfrutá con 1 sola tostada integral.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Omelette de Champiñones, Cebolla Caramelizada Sin Azúcar y Queso Gouda',
      emoji: '🍄', prepTime: '15 min', calories: 385, protein: 26, carbs: 15, fat: 24, typeA: 77,
      summary: 'Sabor profundo de cafetería en versión 100% metabólica.',
      itemsA: ['3 huevos de campo', '3/4 taza de champiñones frescos', '1/3 cebolla blanca dorada lentamente en agua y oliva', '35g de queso gouda pasteurizado'],
      itemsE: ['1 tostada chica de pan integral'],
      steps: [
        'Rehogá la cebolla en pluma con 1 cdita de oliva y chorritos de agua hasta dorar sin azúcar.',
        'Agregá los champiñones fileteados y salteá 3 minutos más.',
        'Volcá los huevos batidos, cociná tapado hasta cuajar totalmente y sumá el queso gouda.',
        'Doblá el omelette y acompañá con la tostada integral.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Huevos Revueltos con Morrón Amarillo, Cilantro y Palta en Cubos',
      emoji: '🫑', prepTime: '11 min', calories: 390, protein: 22, carbs: 14, fat: 27, typeA: 78,
      summary: 'Fresco y colorido, cargado de vitamina C y grasas monoinsaturadas.',
      itemsA: ['3 huevos enteros bien cocidos', '1/2 morrón amarillo en cubitos', '1/3 palta en cubos con limón', 'Cilantro fresco y 1 cdita de oliva'],
      itemsE: ['2 galletas de arroz integral o 1 tortilla chica de maíz'],
      steps: [
        'Salteá el morrón amarillo en cubitos 3 minutos con aceite de oliva.',
        'Incorporá los huevos batidos y cociná revolviendo hasta lograr cocción completa.',
        'Serví en el plato junto a los cubos de palta con limón y cilantro.',
        'Acompañá en el cuadrante Tipo E con las galletas de arroz o media tortilla.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Panqueque Salado de Huevo y Espinaca Relleno con Queso y Tomate',
      emoji: '🌯', prepTime: '12 min', calories: 350, protein: 25, carbs: 14, fat: 21, typeA: 77,
      summary: 'Masa verde sin harina hecha solo con huevo y espinaca licuada.',
      itemsA: ['3 huevos de campo', '1 puñado grande de espinaca fresca', '40g de queso port salut pasteurizado', '1/2 tomate en cubitos sin semillas'],
      itemsE: ['1/3 taza de arándanos o frutillas frescas'],
      steps: [
        'Licuá los huevos con la espinaca y una pizca de sal marina hasta lograr una mezcla verde lisa.',
        'Volcá en sartén antiadherente aceitada y cociná 3 minutos por lado como un panqueque firme.',
        'Rellená con el queso y el tomate en cubitos y doblá como wrap.',
        'Serví tibio con la porción medida de frutos rojos al costado.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Huevos Duros Rellenos con Pasta de Palta y Queso Crema con Tostada',
      emoji: '🥚', prepTime: '12 min', calories: 370, protein: 21, carbs: 15, fat: 25, typeA: 76,
      summary: 'Bocados cremosos y frescos sin mayonesa industrial.',
      itemsA: ['3 huevos duros cortados al medio', '1/3 palta pisada con limón', '1 cda de queso crema descremado pasteurizado', 'Ciboulette picada'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Cortá los huevos duros por la mitad y retirales las yemas en un bol chico.',
        'Pisá las yemas con la palta, el queso crema, sal marina y gotas de limón.',
        'Rellená las mitades de clara con la pasta cremosa y decorá con ciboulette.',
        'Serví con 1 tostada integral fina como 1/4 del plato.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Omelette de Repollo Morado Salteado, Zanahoria y Queso Dambo',
      emoji: '🟣', prepTime: '13 min', calories: 360, protein: 24, carbs: 16, fat: 22, typeA: 75,
      summary: 'El repollo morado aporta antocianinas antioxidantes y fibra crujiente.',
      itemsA: ['3 huevos de campo', '3/4 taza de repollo morado cortado en juliana fina', '2 cdas de zanahoria rallada', '35g de queso dambo pasteurizado', '1 cdita de aceite de oliva'],
      itemsE: ['2 galletas de arroz integral'],
      steps: [
        'Salteá el repollo morado y la zanahoria 4 minutos con oliva hasta que ablanden un poco.',
        'Verté los huevos batidos y cociná tapado a fuego suave hasta cuajar totalmente.',
        'Colocá el queso dambo, doblá el omelette y dejá fundir 1 minuto.',
        'Serví acompañado por las 2 galletas de arroz.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Revuelto de Huevo con Alcauciles Tiernos, Limón y Aceite de Oliva',
      emoji: '🌿', prepTime: '11 min', calories: 355, protein: 23, carbs: 15, fat: 22, typeA: 77,
      summary: 'Los corazones de alcaucil son grandes aliados de la salud hepática.',
      itemsA: ['3 huevos enteros bien cocidos', '3 corazones de alcaucil cocidos y fileteados', '25g de queso parmesano pasteurizado', '1 cdita de aceite de oliva y ralladura de limón'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Dorá ligeramente los corazones de alcaucil fileteados en aceite de oliva.',
        'Volcá los huevos batidos y cociná a fuego bajo hasta que estén 100% firmes.',
        'Terminá con queso parmesano y una pizca de ralladura de limón.',
        'Emplatá ocupando 3/4 del plato y acompañá con la tostada integral.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Mini Tartaleta Sin Masa de Huevo, Calabaza Controlada y Queso Azul Suave',
      emoji: '🥧', prepTime: '20 min', calories: 375, protein: 24, carbs: 16, fat: 24, typeA: 75,
      summary: 'Sin harina: base 100% de vegetales y huevo horneado con toque intenso de queso.',
      itemsA: ['3 huevos batidos', '1/2 taza de espinaca cocida', '30g de queso azul (roquefort) o port salut', '1 cdita de aceite de oliva'],
      itemsE: ['1/3 taza de cubitos de calabaza asada'],
      steps: [
        'Colocá la espinaca y los cubitos de calabaza asada en una cazuela individual aceitada.',
        'Cubrí con los huevos batidos con pimienta y sumá trocitos de queso por arriba.',
        'Horneá 16 minutos a 180°C hasta que el centro esté completamente cuajado.',
        'Dejá entibiar 2 minutos antes de servir.'
      ],
      excited: true, pregnancy: false, liver: true
    },
    {
      title: 'Huevos Poché sobre Espinacas Salteadas con Aceite de Oliva y Centeno',
      emoji: '🥚', prepTime: '12 min', calories: 350, protein: 22, carbs: 16, fat: 21, typeA: 75,
      summary: 'Clásico de brunch con yema blanda (no recomendado en embarazo, ideal para Cristian).',
      itemsA: ['3 huevos poché con yema jugosa', '2 tazas de espinaca fresca salteada', '1 cda de semillas de zapallo', '1 cdita de aceite de oliva'],
      itemsE: ['1 rebanada fina de pan de centeno tostado'],
      steps: [
        'Salteá las espinacas en sartén con aceite de oliva y sal marina 2 minutos.',
        'Cociná los huevos poché en agua apenas hirviendo con 1 cdita de vinagre durante 3 minutos.',
        'Disponé los huevos sobre el colchón de espinacas y sumá semillas de zapallo.',
        'Serví inmediatamente junto a la tostada fina de centeno.'
      ],
      excited: true, pregnancy: false, liver: true
    },
    {
      title: 'Omelette de Hongos Portobello, Espinaca Baby y Semillas de Lino',
      emoji: '🍄', prepTime: '13 min', calories: 360, protein: 24, carbs: 14, fat: 23, typeA: 78,
      summary: 'Portobellos carnosos con lino molido para sumar fibra y omega-3 desde temprano.',
      itemsA: ['3 huevos enteros bien cocidos', '2 hongos portobello fileteados', '1 taza de espinaca baby', '1 cdita de semillas de lino molidas', '1 cdita de aceite de oliva'],
      itemsE: ['1/2 taza de frambuesas o frutillas frescas'],
      steps: [
        'Salteá los portobellos con aceite de oliva 3 minutos hasta dorar y sumá la espinaca.',
        'Agregá los huevos batidos con el lino molido y sal marina.',
        'Cociná tapado a fuego suave hasta que esté completamente cuajado.',
        'Doblá y serví acompañado por la porción de frutos rojos.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Huevos Revueltos con Arvejas Tiernas, Cebolla de Verdeo y Queso Fresco',
      emoji: '🫛', prepTime: '11 min', calories: 365, protein: 25, carbs: 18, fat: 21, typeA: 75,
      summary: 'Inspirado en el revuelto rioplatense, liviano y sin papas fritas.',
      itemsA: ['3 huevos de campo bien cocidos', '2 tallos de cebolla de verdeo', '35g de queso fresco pasteurizado en cubos', '1 cdita de aceite de oliva'],
      itemsE: ['1/3 taza de arvejas frescas cocidas (25% Tipo E)'],
      steps: [
        'Rehogá la cebolla de verdeo en sartén con aceite de oliva durante 2 minutos.',
        'Sumá las arvejas ya cocidas y calentá 1 minuto.',
        'Volcá los huevos batidos y cociná revolviendo suavemente hasta cocción completa.',
        'Agregá los cubos de queso fresco al final y serví tibio.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Omelette Blanco de Claras, Huevo Entero, Pepino Grillado y Palta',
      emoji: '🥑', prepTime: '12 min', calories: 340, protein: 26, carbs: 13, fat: 20, typeA: 79,
      summary: 'Ultra liviano en grasas saturadas y súper alto en proteína limpia para definir.',
      itemsA: ['1 huevo entero + 3 claras', '1/2 taza de zapallito o pepino en láminas', '1/3 palta fileteada con limón', '1 cdita de aceite de oliva'],
      itemsE: ['2 galletas de arroz integral'],
      steps: [
        'Batí el huevo con las 3 claras, sal marina y perejil picado.',
        'Cociná en sartén antiadherente con aceite de oliva y las láminas de zapallito a fuego bajo.',
        'Asegurá que quede totalmente cocido, plegá y serví con la palta fileteada.',
        'Acompañá en el cuadrante Tipo E con las 2 galletas de arroz.'
      ],
      excited: true, pregnancy: true, liver: true
    }
  ];

  return specs.map((s, idx) => ({
    id: slugifyId('des_huevo', idx),
    category: 'desayuno',
    subcategory: 'huevos',
    title: s.title,
    emoji: s.emoji,
    prepTime: s.prepTime,
    calories: s.calories,
    protein: s.protein,
    carbs: s.carbs,
    fat: s.fat,
    typeAPercent: s.typeA,
    typeEPercent: 100 - s.typeA,
    summary: s.summary,
    itemsA: s.itemsA,
    itemsE: s.itemsE,
    instructions: s.steps,
    frankTip: FRANK_TIPS.huevos[idx % FRANK_TIPS.huevos.length],
    excitedFriendly: s.excited,
    pregnancySafe: s.pregnancy,
    liverFriendly: s.liver
  }));
}

function buildPaltaTostonesRecipes() {
  const specs = [
    {
      title: 'Tostón 3x1 de Palta Pisada, Huevos Revueltos y Semillas de Chía',
      emoji: '🥑', prepTime: '10 min', calories: 375, protein: 19, carbs: 17, fat: 25, typeA: 75,
      summary: 'El clásico de palta adaptado a la regla 3x1 con proteína bien cocida.',
      itemsA: ['1/2 palta pisada con limón y aceite de oliva', '2 huevos revueltos bien cocidos', '1 cdita de semillas de chía', 'Hojas de rúcula fresca'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Tostá la rebanada de pan integral hasta que quede bien crocante.',
        'Pisá la media palta con tenedor, jugo de limón, sal marina y aceite de oliva.',
        'Cociná los 2 huevos revueltos en sartén hasta que estén completamente firmes.',
        'Untá la palta sobre la tostada, sumá la rúcula y los huevos, y terminá con chía.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tostón de Centeno con Palta, Ricota Pasteurizada y Tomates Cherry',
      emoji: '🍅', prepTime: '8 min', calories: 345, protein: 16, carbs: 17, fat: 23, typeA: 76,
      summary: 'Sin cocción: fresco, cremoso y listo en menos de 10 minutos.',
      itemsA: ['1/2 palta en láminas', '3 cdas de ricota magra pasteurizada', '6 tomates cherry al medio', '1 cdita de aceite de oliva y orégano'],
      itemsE: ['1 rebanada fina de pan de centeno tostado'],
      steps: [
        'Mezclá la ricota con un chorrito de aceite de oliva, sal marina y orégano.',
        'Untá la ricota sobre el pan de centeno recién tostado.',
        'Acomodá las láminas de palta y los tomates cherry por encima.',
        'Rociá con unas gotas de limón fresco y serví de inmediato.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tostón 3x1 con Pasta de Palta, Huevos Poché y Mix de Semillas',
      emoji: '🍳', prepTime: '14 min', calories: 365, protein: 18, carbs: 18, fat: 24, typeA: 75,
      summary: 'Clásico de brunch con yema fluida (ideal Cristian; para embarazo elegir la versión con huevo duro).',
      itemsA: ['1/2 palta pisada con oliva', '2 huevos poché con yema tierna', '1 cda de semillas de sésamo y girasol', 'Hojas de rúcula'],
      itemsE: ['1 rebanada de pan de semillas tostado'],
      steps: [
        'Tostá el pan de semillas hasta que quede crujiente.',
        'Untá la palta pisada con limón y sal marina, y acomodá las hojas de rúcula.',
        'Cociná los huevos poché 3 minutos en agua con unas gotas de vinagre.',
        'Montá los huevos sobre la palta y espolvoreá las semillas.'
      ],
      excited: true, pregnancy: false, liver: true
    },
    {
      title: 'Tostón Proteico de Palta, Pechuga Desmechada y Pepino Crocante',
      emoji: '🍗', prepTime: '9 min', calories: 385, protein: 28, carbs: 16, fat: 22, typeA: 78,
      summary: 'Excelente opción para aprovechar pollo ya cocido y sumar proteína magra temprano.',
      itemsA: ['1/2 palta en cubos con limón', '90g de pechuga de pollo cocida desmechada', '5 rodajas de pepino fresco', '1 cdita de aceite de oliva y perejil'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Mezclá la pechuga desmechada con aceite de oliva, limón y sal marina.',
        'Untá la mitad de la palta sobre la tostada integral crocante.',
        'Sumá el pollo condimentado y el resto de la palta en cubitos.',
        'Completá el plato con las rodajas de pepino fresco al costado.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Galletas de Arroz con Palta, Huevo Duro Rallado y Ciboulette',
      emoji: '🥚', prepTime: '9 min', calories: 340, protein: 17, carbs: 16, fat: 22, typeA: 76,
      summary: 'Sin gluten, súper liviano y con la textura esponjosa del huevo duro rallado.',
      itemsA: ['1/2 palta pisada con limón', '2 huevos duros rallados finos', 'Ciboulette fresca picada', '1 cdita de aceite de oliva'],
      itemsE: ['2 galletas de arroz integral sin sal'],
      steps: [
        'Untá las 2 galletas de arroz con la palta pisada y una pizca de sal marina.',
        'Rallá los 2 huevos duros (10 min de cocción) directamente por encima.',
        'Rociá con hilo de aceite de oliva y ciboulette picada.',
        'Serví con 1 huevo duro extra al costado si buscás mayor saciedad.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tostón Mediterráneo de Palta, Queso Cottage Pasteurizado y Aceitunas',
      emoji: '🫒', prepTime: '7 min', calories: 355, protein: 18, carbs: 16, fat: 24, typeA: 77,
      summary: 'Combinación cremosa de queso cottage y palta con grasas saludables mediterráneas.',
      itemsA: ['1/2 palta fileteada', '3 cdas de queso cottage pasteurizado', '5 aceitunas negras en rodajas', 'Hojas de albahaca y oliva'],
      itemsE: ['1 rebanada fina de pan integral de masa madre'],
      steps: [
        'Tostá la rebanada de masa madre hasta dorar.',
        'Distribuí el queso cottage escurrido sobre la tostada.',
        'Sumá la palta fileteada, las aceitunas y las hojas de albahaca.',
        'Terminá con pimienta recién molida y unas gotas de aceite de oliva.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tostón de Palta, Salmón Cocido a la Plancha y Eneldo Fresco',
      emoji: '🐟', prepTime: '12 min', calories: 410, protein: 27, carbs: 16, fat: 26, typeA: 78,
      summary: 'Omega-3 de máxima calidad con salmón 100% cocido y palta cítrica.',
      itemsA: ['1/2 palta pisada con ralladura de limón', '90g de salmón rosado bien cocido a la plancha', 'Eneldo fresco o perejil', 'Hojas de espinaca fresca'],
      itemsE: ['1 rebanada fina de pan de centeno tostado'],
      steps: [
        'Cociná el salmón a la plancha 4 minutos por lado hasta que quede bien cocido en el centro.',
        'Untá la palta con limón sobre la tostada de centeno.',
        'Desmenuzá el salmón tibio encima y sumá las hojas de espinaca.',
        'Decorá con eneldo fresco y serví enseguida.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tostón de Palta con Queso Port Salut Fundido y Tomate Asado',
      emoji: '🧀', prepTime: '11 min', calories: 370, protein: 18, carbs: 17, fat: 25, typeA: 75,
      summary: 'Tostón tibio y reconfortante para mañanas frescas.',
      itemsA: ['1/2 palta en láminas', '45g de queso port salut pasteurizado', '2 rodajas de tomate doradas vuelta y vuelta', 'Orégano y oliva'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Dorá las rodajas de tomate 1 minuto por lado en sartén con una pizca de orégano.',
        'Llevá la tostada con el queso port salut al horno o sartén tapada hasta fundir.',
        'Agregá el tomate asado y por encima las láminas frescas de palta.',
        'Terminá con sal marina y un toque de limón.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tostón de Palta, Pavo Natural en Fetas y Brotes de Alfalfa',
      emoji: '🦃', prepTime: '8 min', calories: 345, protein: 24, carbs: 16, fat: 20, typeA: 77,
      summary: 'Proteína blanca súper magra, ideal para el sistema nervioso excitado.',
      itemsA: ['1/2 palta pisada con limón', '80g de pechuga de pavo horneada en fetas finas', '1 puñado de hojas de rúcula o lechuga tierna', '1 cdita de aceite de oliva'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Untá la palta pisada sobre el pan integral recién tostado.',
        'Colocá las fetas de pechuga de pavo horneada formando capas.',
        'Sumá las hojas verdes lavadas y escurridas por encima.',
        'Rociá con aceite de oliva y una pizca de pimienta.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tostón Caprese de Palta, Mozzarella Bocconcini y Reducción de Limón',
      emoji: '🌿', prepTime: '8 min', calories: 365, protein: 17, carbs: 16, fat: 25, typeA: 76,
      summary: 'Fresco y elegante, con bolitas de mozzarella pasteurizada y albahaca.',
      itemsA: ['1/2 palta en cubos', '50g de bocconcini de mozzarella pasteurizados', '5 tomates cherry', 'Albahaca fresca y aceite de oliva'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Cortá los bocconcini y los tomates cherry al medio.',
        'Distribuí los cubos de palta pisados suavemente sobre la tostada.',
        'Sumá la mozzarella, los tomates y la albahaca fresca.',
        'Condimentá con aceite de oliva, limón y sal marina.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tostón de Batata Horneada (Sin Pan) con Palta, Huevo Duro y Sésamo',
      emoji: '🍠', prepTime: '15 min', calories: 350, protein: 16, carbs: 19, fat: 22, typeA: 75,
      summary: 'La lámina de batata asada reemplaza al pan como 25% Tipo E natural sin gluten.',
      itemsA: ['1/2 palta pisada con limón', '2 huevos duros en rodajas', '1 cdita de semillas de sésamo negro', 'Hojas de espinaca fresca'],
      itemsE: ['2 láminas finas de batata cocidas al horno o tostadora'],
      steps: [
        'Cortá 2 láminas longitudinales finas de batata y hornealas 12 minutos hasta tiernizar.',
        'Untalas con la palta pisada con sal marina y jugo de limón.',
        'Acomodá las rodajas de huevo duro y las hojas de espinaca.',
        'Espolvoreá con semillas de sésamo y serví tibio.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tostón de Palta, Atún al Natural y Cebolla Morada Fina',
      emoji: '🐟', prepTime: '8 min', calories: 375, protein: 29, carbs: 16, fat: 21, typeA: 78,
      summary: 'Ultra proteico y rápido para mañanas de oficina (perfil Cristian).',
      itemsA: ['1/2 palta pisada con limón', '1/2 lata (85g) de atún al natural bien escurrido', '2 aros finos de cebolla morada', 'Perejil fresco y aceite de oliva'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Escurrí muy bien el atún y mezclalo con aceite de oliva, limón y perejil.',
        'Untá la palta sobre la tostada integral crocante.',
        'Colocá la ensalada de atún encima y decorá con la cebolla morada.',
        'Acompañá con unas hojas verdes al costado para completar el 75% Tipo A.'
      ],
      excited: true, pregnancy: false, liver: true
    },
    {
      title: 'Tostón de Palta, Champiñones Salteados y Queso Parmesano',
      emoji: '🍄', prepTime: '11 min', calories: 360, protein: 16, carbs: 17, fat: 25, typeA: 76,
      summary: 'Contraste delicioso entre palta fría y champiñones tibios dorados.',
      itemsA: ['1/2 palta pisada con limón', '3/4 taza de champiñones salteados con tomillo', '25g de queso parmesano pasteurizado en lascas', '1 huevo duro extra al costado'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Salteá los champiñones fileteados 4 minutos con aceite de oliva y tomillo.',
        'Untá la tostada con la palta pisada y sal marina.',
        'Colocá los champiñones tibios encima y coroná con lascas de parmesano.',
        'Serví junto al huevo duro cortado al medio para reforzar la proteína.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tostón de Palta, Queso Crema Magro y Rabanitos Crocantes',
      emoji: '🥗', prepTime: '8 min', calories: 335, protein: 15, carbs: 16, fat: 23, typeA: 77,
      summary: 'El rabanito fresco es depurativo hepático y suma un toque crocante único.',
      itemsA: ['1/2 palta fileteada', '2 cdas de queso crema descremado pasteurizado', '3 rabanitos en láminas muy finas', '1 huevo duro en cuartos al costado'],
      itemsE: ['1 rebanada fina de pan de centeno tostado'],
      steps: [
        'Untá la tostada de centeno con el queso crema descremado.',
        'Acomodá las láminas de palta y los rabanitos frescos bien lavados.',
        'Rociá con aceite de oliva, limón y sal marina.',
        'Acompañá con el huevo duro en cuartos para completar el balance proteico.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tostón de Palta y Guacamole Suave con Omelette Fino Doblado',
      emoji: '🌮', prepTime: '11 min', calories: 385, protein: 21, carbs: 17, fat: 25, typeA: 76,
      summary: 'Guacamole casero sin picante acompañado por un omelette tierno bien cocido.',
      itemsA: ['1/2 palta pisada con tomate y cilantro', '2 huevos en omelette fino bien cocido', 'Jugo de limón y aceite de oliva'],
      itemsE: ['1 rebanada fina de pan integral o 1 tortilla chica de maíz tostada'],
      steps: [
        'Prepará un guacamole suave pisando la palta con cubitos de tomate, limón y cilantro.',
        'Cociná un omelette fino con los 2 huevos hasta que quede 100% cuajado.',
        'Untá el guacamole sobre la tostada o tortilla tostada y apoyá el omelette doblado encima.',
        'Serví caliente con ensaladita verde al costado.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tostón de Palta, Merluza Desmenuzada al Limón y Rúcula',
      emoji: '🐟', prepTime: '12 min', calories: 365, protein: 28, carbs: 16, fat: 21, typeA: 78,
      summary: 'Pescado blanco liviano que se digiere en minutos, perfecto para Excitado y Embarazo.',
      itemsA: ['1/2 palta pisada', '100g de filet de merluza cocido a la plancha y desmenuzado', '1 taza de rúcula fresca', '1 cdita de aceite de oliva y limón'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Cociná la merluza a la plancha con gotas de limón hasta que se desarme en lascas blancas.',
        'Untá la palta sobre la tostada integral crocante.',
        'Sumá la rúcula y la merluza tibia condimentada con oliva y sal marina.',
        'Serví inmediatamente.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tostón de Palta, Semillas de Zapallo Tostadas y Queso Cuartirolo',
      emoji: '🎃', prepTime: '8 min', calories: 380, protein: 18, carbs: 16, fat: 26, typeA: 76,
      summary: 'Las semillas de zapallo aportan zinc y magnesio esenciales para el descanso y la tiroides.',
      itemsA: ['1/2 palta fileteada', '40g de queso cuartirolo pasteurizado en láminas', '1 cda de semillas de zapallo peladas', '1 huevo duro al costado'],
      itemsE: ['1 rebanada fina de pan integral con semillas'],
      steps: [
        'Tostá ligeramente las semillas de zapallo en sartén seca 2 minutos.',
        'Acomodá el queso cuartirolo y la palta sobre el pan tostado.',
        'Espolvoreá las semillas tibias y rociá con gotas de limón.',
        'Acompañá en el plato con 1 huevo duro partido al medio.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tostón de Palta, Zapallito Grillado y Ricota al Orégano',
      emoji: '🥒', prepTime: '11 min', calories: 345, protein: 17, carbs: 16, fat: 23, typeA: 76,
      summary: 'Súper suave para el estómago, combinando verduras tibias y crema de ricota.',
      itemsA: ['1/2 palta en rodajas', '4 láminas de zapallito verde grillado', '3 cdas de ricota magra pasteurizada con orégano', '1 huevo duro picado'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Grillá las láminas de zapallito 2 minutos por lado en sartén con una gota de oliva.',
        'Untá la ricota condimentada sobre la tostada.',
        'Intercalá las láminas de zapallito y palta, y coroná con el huevo duro picado.',
        'Serví tibio.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tostón de Palta, Espinaca Baby, Nueces y Queso Fresco',
      emoji: '🥜', prepTime: '8 min', calories: 390, protein: 16, carbs: 16, fat: 29, typeA: 78,
      summary: 'Alto en omega-3 vegetal y potasio para alimentar el cerebro desde la mañana.',
      itemsA: ['1/2 palta pisada con limón', '1 taza de espinaca baby', '4 nueces mariposa picadas', '40g de queso fresco pasteurizado'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Untá la palta sobre la tostada integral tibia.',
        'Colocá encima el queso fresco en láminas y las hojas de espinaca baby.',
        'Espolvoreá las nueces picadas y un hilo fino de aceite de oliva.',
        'Serví acompañado de un vaso grande de agua fresca.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tostón de Galleta de Arroz con Palta, Pavo y Pepino con Eneldo',
      emoji: '🥒', prepTime: '7 min', calories: 330, protein: 23, carbs: 15, fat: 19, typeA: 77,
      summary: 'Opción sin harina de trigo, fresca y ultra rápida de armar.',
      itemsA: ['1/2 palta fileteada', '80g de pechuga de pavo natural cocida', '6 rodajas de pepino fresco', 'Eneldo o perejil y limón'],
      itemsE: ['2 galletas de arroz integral'],
      steps: [
        'Untá una capa fina de palta sobre las 2 galletas de arroz.',
        'Acomodá las fetas de pavo cocido y el resto de la palta en láminas.',
        'Decorá con las rodajas de pepino, limón y eneldo fresco.',
        'Consumí al momento para mantener la galleta crocante.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tostón de Palta, Huevos Revueltos con Cúrcuma y Tomate Picado',
      emoji: '✨', prepTime: '11 min', calories: 375, protein: 19, carbs: 17, fat: 25, typeA: 75,
      summary: 'Desayuno antiinflamatorio con color dorado natural y alta saciedad.',
      itemsA: ['1/2 palta pisada con limón', '2 huevos revueltos bien cocidos con 1/4 cdita de cúrcuma', '1/2 tomate en cubitos', '1 cdita de aceite de oliva'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Cociná los 2 huevos batidos con cúrcuma y sal marina hasta que estén completamente firmes.',
        'Untá la palta sobre la tostada integral crocante.',
        'Colocá el revuelto dorado por encima y sumá los cubitos de tomate fresco.',
        'Terminá con pimienta negra suave y serví.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tostón de Palta, Morrón Asado y Queso Port Salut Light',
      emoji: '🫑', prepTime: '10 min', calories: 355, protein: 17, carbs: 17, fat: 23, typeA: 76,
      summary: 'El morrón asado aporta dulzor natural sin azúcar y vitamina C.',
      itemsA: ['1/2 palta en láminas', '2 tiras de morrón rojo asado sin piel', '45g de queso port salut descremado pasteurizado', '1 huevo duro al costado'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Colocá el queso port salut sobre la tostada tibia.',
        'Sumá las tiras de morrón asado y las láminas de palta con limón.',
        'Rociá con aceite de oliva y orégano.',
        'Serví acompañado del huevo duro para completar el 75% Tipo A.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tostón 3x1 de Palta, Brócoli Picado al Vapor y Huevo Revuelto',
      emoji: '🥦', prepTime: '12 min', calories: 365, protein: 20, carbs: 16, fat: 24, typeA: 78,
      summary: 'Doble dosis de vegetales verdes alcalinizantes para arrancar con el pie derecho.',
      itemsA: ['1/2 palta pisada con oliva', '1/2 taza de brócoli cocido al vapor bien picado', '2 huevos revueltos firmes', 'Semillas de sésamo'],
      itemsE: ['1 rebanada fina de pan de centeno tostado'],
      steps: [
        'Mezclá el brócoli tibio picado con los huevos revueltos bien cocidos.',
        'Untá la palta sobre la tostada de centeno.',
        'Montá los huevos con brócoli encima y espolvoreá sésamo.',
        'Serví caliente.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tostón de Palta, Jamón Cocido Natural y Queso Dambo con Tomate',
      emoji: '🥪', prepTime: '8 min', calories: 370, protein: 21, carbs: 16, fat: 24, typeA: 75,
      summary: 'Clásico salado argentino en versión 3x1 equilibrada (perfil general/pasivo).',
      itemsA: ['1/2 palta fileteada', '2 fetas de jamón cocido natural', '30g de queso dambo pasteurizado', '3 rodajas de tomate fresco'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Tostá el pan integral hasta que quede firme.',
        'Untá la palta pisada con una pizca de sal marina.',
        'Acomodá las fetas de jamón cocido natural, el queso y el tomate.',
        'Serví con hojas verdes al costado para completar las 3/4 partes Tipo A.'
      ],
      excited: false, pregnancy: false, liver: true
    },
    {
      title: 'Tostón de Palta, Pollo Grillado al Limón y Semillas de Girasol',
      emoji: '🍗', prepTime: '11 min', calories: 390, protein: 29, carbs: 16, fat: 22, typeA: 78,
      summary: 'Gran aporte proteico matutino con grasa vegetal y toque crujiente.',
      itemsA: ['1/2 palta en cubos', '100g de tiritas de pechuga grillada al limón', '1 cda de semillas de girasol', 'Hojas de lechuga criolla'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Cociná las tiritas de pechuga a la plancha 5 minutos con limón y orégano.',
        'Untá la tostada con la palta pisada y acomodá la lechuga.',
        'Colocá el pollo tibio encima y espolvoreá las semillas de girasol.',
        'Serví de inmediato.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tostón de Palta, Hummus de Berenjena Casero y Huevo Duro',
      emoji: '🍆', prepTime: '10 min', calories: 360, protein: 17, carbs: 17, fat: 24, typeA: 76,
      summary: 'Pasta de berenjena asada (baba ganoush suave) + palta + proteína limpia.',
      itemsA: ['1/2 palta fileteada', '2 cdas de pasta de berenjena asada con oliva y limón', '2 huevos duros en rodajas', 'Perejil fresco'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Untá la pasta de berenjena asada sobre la tostada crocante.',
        'Acomodá las láminas de palta y las rodajas de huevo duro encima.',
        'Rociá con aceite de oliva, limón y perejil picado.',
        'Serví fresco.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tostón de Palta, Espárragos Grillados y Ricota con Limón',
      emoji: '🌿', prepTime: '12 min', calories: 350, protein: 17, carbs: 16, fat: 23, typeA: 77,
      summary: 'Desayuno verde depurativo que ayuda a desinflamar desde temprano.',
      itemsA: ['1/2 palta pisada', '5 espárragos verdes grillados', '3 cdas de ricota descremada pasteurizada', 'Ralladura de limón y oliva'],
      itemsE: ['1 rebanada fina de pan de centeno tostado'],
      steps: [
        'Grillá los espárragos 4 minutos en sartén con unas gotas de aceite de oliva.',
        'Mezclá la ricota con ralladura de limón y sal marina y untá la tostada.',
        'Agregá la palta pisada y los espárragos tibios por encima.',
        'Serví acompañado de un vaso de agua con limón.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tostón de Palta, Queso Fresco y Frutillas con Pimienta Suave y Oliva',
      emoji: '🍓', prepTime: '8 min', calories: 355, protein: 16, carbs: 17, fat: 24, typeA: 75,
      summary: 'Toque agridulce fresco donde las frutillas y la tostada comparten el 25% Tipo E.',
      itemsA: ['1/2 palta en láminas', '45g de queso fresco pasteurizado', '1 cdita de semillas de chía', '1 cdita de aceite de oliva y hojas de menta'],
      itemsE: ['1/2 tostada integral fina + 3 frutillas fileteadas'],
      steps: [
        'Acomodá el queso fresco y la palta sobre la media tostada integral.',
        'Sumá las frutillas fileteadas bien lavadas y la chía.',
        'Rociá con unas gotas de aceite de oliva y decorá con menta fresca.',
        'Disfrutá un desayuno liviano y antioxidante.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tostón de Palta, Huevos Revueltos con Espinaca y Semillas de Lino',
      emoji: '🥬', prepTime: '11 min', calories: 380, protein: 20, carbs: 16, fat: 25, typeA: 77,
      summary: 'Combina hierro vegetal, vitamina K, colina y grasas buenas en un solo plato.',
      itemsA: ['1/2 palta pisada con limón', '2 huevos revueltos bien cocidos con 1 taza de espinaca', '1 cdita de lino molido', '1 cdita de aceite de oliva'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Salteá la espinaca 2 minutos y agregá los huevos batidos hasta que estén totalmente firmes.',
        'Untá la tostada integral con la palta pisada.',
        'Colocá el revuelto verde encima y espolvoreá el lino molido.',
        'Serví caliente.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tostón de Palta, Trucha Horneada Desmenuzada y Pepino Fresco',
      emoji: '🐟', prepTime: '12 min', calories: 385, protein: 27, carbs: 16, fat: 23, typeA: 78,
      summary: 'Pescado de agua fría bajo en mercurio, súper nutritivo para cerebro y corazón.',
      itemsA: ['1/2 palta fileteada con limón', '95g de trucha bien cocida al horno desmenuzada', '6 rodajas de pepino fresco', 'Perejil y aceite de oliva'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Desmenuzá la trucha ya cocida revisando que no tenga espinas y rociala con limón.',
        'Untá la palta sobre la tostada integral crocante.',
        'Colocá la trucha encima y completá el plato con pepino fresco con oliva.',
        'Serví inmediatamente.'
      ],
      excited: true, pregnancy: true, liver: true
    }
  ];

  return specs.map((s, idx) => ({
    id: slugifyId('des_palta', idx),
    category: 'desayuno',
    subcategory: 'palta_tostones',
    title: s.title,
    emoji: s.emoji,
    prepTime: s.prepTime,
    calories: s.calories,
    protein: s.protein,
    carbs: s.carbs,
    fat: s.fat,
    typeAPercent: s.typeA,
    typeEPercent: 100 - s.typeA,
    summary: s.summary,
    itemsA: s.itemsA,
    itemsE: s.itemsE,
    instructions: s.steps,
    frankTip: FRANK_TIPS.palta_tostones[idx % FRANK_TIPS.palta_tostones.length],
    excitedFriendly: s.excited,
    pregnancySafe: s.pregnancy,
    liverFriendly: s.liver
  }));
}

function buildProteinasBlancasRecipes() {
  const specs = [
    {
      title: 'Pechuga de Pollo a la Plancha con Espinacas Salteadas y Rodajas de Batata',
      emoji: '🍗', prepTime: '14 min', calories: 370, protein: 34, carbs: 19, fat: 15, typeA: 75,
      summary: 'Desayuno estrella para Sistema Nervioso Excitado: proteína blanca magra y hojas verdes.',
      itemsA: ['130g de pechuga de pollo en bifes finos', '1.5 tazas de espinaca salteada con oliva', '1/4 palta en cubos', 'Jugo de limón y orégano'],
      itemsE: ['3 rodajas finas de batata cocida al horno'],
      steps: [
        'Cociná los bifes finos de pechuga a la plancha 4 minutos por lado con limón y orégano.',
        'Salteá la espinaca 2 minutos con 1 cdita de aceite de oliva y sal marina.',
        'Calentá las rodajas de batata cocida.',
        'Emplatá 3/4 de pollo, espinaca y palta, y 1/4 con la batata.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Rollitos de Pechuga de Pavo con Queso Port Salut, Pepino y Galleta de Arroz',
      emoji: '🦃', prepTime: '7 min', calories: 330, protein: 29, carbs: 15, fat: 16, typeA: 78,
      summary: 'Cero cocción y listo en 5 minutos para mañanas aceleradas.',
      itemsA: ['110g de pechuga de pavo horneada en fetas', '40g de queso port salut pasteurizado en bastones', '1 taza de bastones de pepino y apio', '1 cdita de aceite de oliva'],
      itemsE: ['2 galletas de arroz integral'],
      steps: [
        'Enrollá cada feta de pavo alrededor de un bastón de queso port salut.',
        'Cortá el pepino y el apio en bastones frescos y rocialos con gotas de limón.',
        'Acomodá los rollitos y vegetales ocupando 3/4 del plato.',
        'Completá el cuadrante Tipo E con las 2 galletas de arroz.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Filet de Merluza al Limón con Zapallitos Grillados y Tostada Integral',
      emoji: '🐟', prepTime: '14 min', calories: 340, protein: 31, carbs: 16, fat: 15, typeA: 77,
      summary: 'Pescado blanco ultra liviano para activar el metabolismo sin sobrecargar el hígado.',
      itemsA: ['140g de filet de merluza fresco', '1 zapallito verde en rodajas grillado', '1 cdita de aceite de oliva', 'Perejil fresco y limón'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Grillá las rodajas de zapallito 3 minutos por lado con aceite de oliva y sal marina.',
        'Cociná la merluza a la plancha tapada 4 minutos por lado con jugo de limón hasta cocción completa.',
        'Serví el pescado con perejil fresco y los zapallitos ocupando 3/4 del plato.',
        'Acompañá con 1 tostada integral fina.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Salteado Matutino de Pollo, Brócoli y Morrón Rojo con Arroz Yamaní Medido',
      emoji: '🥦', prepTime: '15 min', calories: 380, protein: 33, carbs: 20, fat: 16, typeA: 75,
      summary: 'Wok liviano y completo para días largos donde necesitás energía real.',
      itemsA: ['130g de cubitos de pechuga de pollo', '1 taza de brócoli cocido al vapor', '1/2 morrón rojo en tiritas', '1 cdita de aceite de oliva'],
      itemsE: ['3 cdas soperas de arroz yamaní cocido (1/4 plato)'],
      steps: [
        'Dorá los cubitos de pollo en sartén con aceite de oliva y cúrcuma por 6 minutos.',
        'Sumá el morrón y el brócoli y salteá 3 minutos más.',
        'Calentá las 3 cucharadas de arroz yamaní ya cocido.',
        'Serví el salteado en 3/4 del plato y el arroz en el cuarto restante.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Wrap en Hoja de Lechuga con Pollo Desmechado, Palta y Choclo Suave',
      emoji: '🥬', prepTime: '10 min', calories: 365, protein: 30, carbs: 18, fat: 18, typeA: 76,
      summary: 'Fresco y crujiente: hojas de lechuga como envoltorio natural sin harinas.',
      itemsA: ['120g de pechuga de pollo cocida desmechada', '1/3 palta en cubos', '3 hojas grandes de lechuga mantecosa', 'Tomate en cubos y limón'],
      itemsE: ['3 cdas de granos de choclo amarillo cocidos'],
      steps: [
        'Mezclá el pollo desmechado con la palta, tomate en cubos, oliva y limón.',
        'Lavá y secá bien las 3 hojas grandes de lechuga.',
        'Rellená las hojas con la preparación de pollo formando tacos frescos.',
        'Serví acompañados por las 3 cucharadas de choclo en un extremo del plato.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Trucha a la Plancha con Espárragos Tiernos y Media Manzana Verde',
      emoji: '🐟', prepTime: '14 min', calories: 375, protein: 31, carbs: 15, fat: 20, typeA: 78,
      summary: 'Trucha patagónica rica en omega-3 y baja en mercurio, apta para toda la familia.',
      itemsA: ['140g de filet de trucha despinado', '6 espárragos verdes salteados', '1 cdita de aceite de oliva y limón', 'Hojas de rúcula'],
      itemsE: ['1/2 manzana verde fresca en gajos'],
      steps: [
        'Salteá los espárragos en aceite de oliva durante 4 minutos.',
        'Cociná la trucha a la plancha 4 minutos por lado hasta que esté 100% cocida.',
        'Emplatá la trucha sobre la rúcula con los espárragos y gotas de limón.',
        'Completá el 25% Tipo E con la media manzana verde fresca.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Pavo Salteado con Champiñones, Cebolla de Verdeo y Pan de Centeno',
      emoji: '🍄', prepTime: '12 min', calories: 355, protein: 32, carbs: 16, fat: 16, typeA: 77,
      summary: 'Proteína magra de pavo con hongos ricos en selenio para la tiroides.',
      itemsA: ['130g de pechuga de pavo en tiritas', '3/4 taza de champiñones fileteados', '2 tallos de cebolla de verdeo', '1 cdita de aceite de oliva'],
      itemsE: ['1 rebanada fina de pan de centeno tostado'],
      steps: [
        'Salteá las tiritas de pavo en sartén con aceite de oliva y tomillo por 5 minutos.',
        'Agregá los champiñones y la cebolla de verdeo y cociná 3 minutos más.',
        'Rectificá con sal marina y perejil fresco.',
        'Serví caliente junto a 1 sola rebanada fina de pan de centeno.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Ensalada Tibia de Pechuga, Rúcula, Queso Fresco y Frutillas',
      emoji: '🍓', prepTime: '11 min', calories: 360, protein: 32, carbs: 14, fat: 18, typeA: 79,
      summary: 'Combinación fresca y liviana ideal para mañanas cálidas.',
      itemsA: ['120g de pechuga grillada en láminas', '2 tazas de rúcula y espinaca baby', '35g de queso fresco pasteurizado', '1 cda de aceite de oliva y limón'],
      itemsE: ['5 frutillas frescas fileteadas'],
      steps: [
        'Grillá la pechuga con orégano y limón 4 minutos por lado y cortala en láminas.',
        'Disponé la rúcula y la espinaca en el plato y rociá con aceite de oliva.',
        'Sumá la pechuga tibia y los cubitos de queso fresco.',
        'Coronalo con las frutillas frescas ocupando solo el cuadrante Tipo E.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Brótola al Vapor con Hierbas, Chauchas Verdes y Papines con Piel',
      emoji: '🐟', prepTime: '16 min', calories: 350, protein: 31, carbs: 18, fat: 15, typeA: 75,
      summary: 'Pescado blanco tiernísimo de digestión súper amigable.',
      itemsA: ['150g de filet de brótola fresca', '1 taza de chauchas verdes al vapor', '1 cda de aceite de oliva, limón y perejil'],
      itemsE: ['2 papines chicos hervidos con piel'],
      steps: [
        'Cociná al vapor la brótola con rodajas de limón y laurel durante 10 minutos hasta cocción total.',
        'Cociná las chauchas y los papines con piel hasta que estén tiernos.',
        'Emplatá el pescado y las chauchas rociados con aceite de oliva y perejil.',
        'Colocá los 2 papines en el cuadrante Tipo E.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Omelette Relleno de Pechuga de Pollo, Espinaca y Galleta de Arroz',
      emoji: '🍳', prepTime: '12 min', calories: 390, protein: 36, carbs: 14, fat: 20, typeA: 79,
      summary: 'Doble proteína blanca (pollo + huevo) para máxima saciedad hasta el mediodía.',
      itemsA: ['2 huevos enteros bien cocidos', '80g de pechuga de pollo cocida en cubitos', '1 taza de espinaca salteada', '1 cdita de aceite de oliva'],
      itemsE: ['2 galletas de arroz integral'],
      steps: [
        'Salteá la espinaca con los cubitos de pollo cocido 2 minutos en aceite de oliva.',
        'Volcá los 2 huevos batidos y cociná tapado hasta que esté completamente cuajado.',
        'Plegá el omelette y serví caliente.',
        'Acompañá con las 2 galletas de arroz como porción controlada Tipo E.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Hamburguesitas Caseras de Pollo y Zapallito con Ensalada y Pan Integral',
      emoji: '🍗', prepTime: '15 min', calories: 375, protein: 33, carbs: 16, fat: 18, typeA: 76,
      summary: 'Medallones livianos sin harinas ni fritura, jugosos gracias al zapallito rallado.',
      itemsA: ['130g de pollo picado magro mezclado con zapallito rallado y perejil', '1 taza de ensalada de lechuga y tomate cherry', '1 cdita de aceite de oliva'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Mezclá el pollo picado con zapallito escurrido, sal marina y orégano y armá 2 medallones.',
        'Cocinalos a la plancha tapados 5 minutos por lado hasta cocción interna total.',
        'Serví con la ensalada fresca aliñada con oliva.',
        'Acompañá con la tostada integral en el cuadrante Tipo E.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Salmón Rosado al Horno con Coliflor Salteado y Arándanos Frescos',
      emoji: '🐟', prepTime: '16 min', calories: 405, protein: 31, carbs: 14, fat: 24, typeA: 80,
      summary: 'Antiinflamatorio natural, rico en omega-3 EPA/DHA para cerebro y corazón.',
      itemsA: ['130g de salmón rosado bien cocido al horno', '1 taza de floretes de coliflor salteados con cúrcuma', 'Jugo de limón y perejil'],
      itemsE: ['1/3 taza de arándanos frescos'],
      steps: [
        'Horneá el salmón con limón y sal marina 14 minutos a 190°C hasta que esté bien cocido.',
        'Salteá el coliflor precocido 3 minutos con cúrcuma y aceite de oliva.',
        'Emplatá el salmón con el coliflor ocupando 3/4 del plato.',
        'Serví los arándanos frescos en un cuenco chico como 25% Tipo E.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tacos Matutinos de Pavo en Hojas de Acelga Tierna y Calabaza Asada',
      emoji: '🌮', prepTime: '13 min', calories: 350, protein: 30, carbs: 17, fat: 16, typeA: 76,
      summary: 'Hojas verdes blanqueadas rellenas de pavo jugoso y una porción justa de calabaza.',
      itemsA: ['130g de pechuga de pavo en cubitos salteada', '3 hojas grandes de acelga blanqueadas 30 seg', '1/4 palta en láminas', '1 cdita de aceite de oliva'],
      itemsE: ['1/3 taza de calabaza asada al horno'],
      steps: [
        'Salteá los cubitos de pavo con aceite de oliva, sal marina y orégano 5 minutos.',
        'Pasá las hojas de acelga por agua caliente 30 segundos para ablandarlas y secalas.',
        'Rellená las hojas con el pavo y la palta formando rollitos.',
        'Serví junto a la porción medida de calabaza asada.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Ensalada Proteica de Atún al Natural, Huevo Duro, Pepino y Crutones',
      emoji: '🥗', prepTime: '9 min', calories: 370, protein: 34, carbs: 14, fat: 18, typeA: 78,
      summary: 'Súper práctica y fresca para días con poco tiempo (perfil Cristian).',
      itemsA: ['1 lata chica (120g) de atún al natural escurrido', '1 huevo duro picado', '1 taza de pepino, rúcula y tomates cherry', '1 cda de aceite de oliva y limón'],
      itemsE: ['2 cdas de crutones de pan integral tostados'],
      steps: [
        'Colocá la rúcula, el pepino y los tomates cherry en un bol.',
        'Sumá el atún bien escurrido y el huevo duro en cuartos.',
        'Aliñá con aceite de oliva, limón y sal marina.',
        'Coronalo con los crutones integrales crocantes.'
      ],
      excited: true, pregnancy: false, liver: true
    },
    {
      title: 'Pollo al Limón y Tomillo con Ensalada de Repollo Blanco y Manzana Verde',
      emoji: '🍏', prepTime: '13 min', calories: 360, protein: 33, carbs: 16, fat: 16, typeA: 76,
      summary: 'Fresco y crujiente: el repollo blanco finamente cortado activa la digestión.',
      itemsA: ['130g de pechuga de pollo a la plancha con tomillo', '1.5 tazas de repollo blanco en juliana fina', '1 cda de aceite de oliva y limón'],
      itemsE: ['1/2 manzana verde en bastoncitos mezclada en la ensalada'],
      steps: [
        'Cociná la pechuga a la plancha con limón y tomillo 5 minutos por lado.',
        'Mezclá el repollo en juliana con los bastoncitos de manzana verde, oliva y limón.',
        'Cortá la pechuga tibia en tiras sobre la ensalada fresca.',
        'Serví respetando 3/4 de pollo y repollo y 1/4 de manzana.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Budincito Salado Rápido de Merluza, Huevo y Espinaca con Pan Integral',
      emoji: '🥧', prepTime: '18 min', calories: 360, protein: 32, carbs: 15, fat: 17, typeA: 77,
      summary: 'Suave como un soufflé liviano, ideal para variar el desayuno con pescado blanco.',
      itemsA: ['110g de merluza cocida desmenuzada', '2 huevos batidos', '1/2 taza de espinaca cocida escurrida', '1 cdita de aceite de oliva y nuez moscada'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Mezclá la merluza desmenuzada sin espinas con la espinaca picada y los huevos batidos.',
        'Volcá en una cazuela aceitada y horneá 14 minutos a 180°C hasta cuajar completamente.',
        'Dejá reposar 2 minutos antes de servir.',
        'Acompañá con la tostada integral fina.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Pechuga Desmechada Tibia con Puré de Palta y Galletas de Arroz',
      emoji: '🥑', prepTime: '9 min', calories: 380, protein: 31, carbs: 16, fat: 20, typeA: 77,
      summary: 'Rápido y saciante, ideal para llevar en vianda si desayunás en el trabajo.',
      itemsA: ['120g de pechuga de pollo cocida desmechada', '1/2 palta pisada con limón y cilantro', '5 tomates cherry', '1 cdita de aceite de oliva'],
      itemsE: ['2 galletas de arroz integral'],
      steps: [
        'Entibiá la pechuga desmechada con una pizca de sal marina y orégano.',
        'Pisá la palta con jugo de limón y aceite de oliva.',
        'Serví el pollo con el puré de palta y los tomates cherry ocupando 3/4 del plato.',
        'Usá las 2 galletas de arroz como base crocante Tipo E.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Bifes de Pechuga de Pavo con Berenjena a la Plancha y Quinoa Medida',
      emoji: '🦃', prepTime: '15 min', calories: 375, protein: 33, carbs: 19, fat: 16, typeA: 75,
      summary: 'Pavo magro con berenjena tierna y una porción justa de quinoa cocida.',
      itemsA: ['130g de bife de pechuga de pavo', '5 rodajas de berenjena grillada', '1 cdita de aceite de oliva y orégano'],
      itemsE: ['3 cdas soperas de quinoa bien lavada y cocida'],
      steps: [
        'Grillá las rodajas de berenjena con oliva y sal marina 3 minutos por lado.',
        'Cociná la pechuga de pavo a la plancha hasta que quede bien cocida y jugosa.',
        'Calentá las 3 cucharadas de quinoa cocida.',
        'Armá el plato con 3/4 de pavo y berenjena y 1/4 de quinoa.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Lenguado a la Plancha con Tomates Cherry Salteados y Puré de Calabaza',
      emoji: '🐟', prepTime: '15 min', calories: 345, protein: 30, carbs: 17, fat: 15, typeA: 76,
      summary: 'Pescado delicado de sabor suave, perfecto para el desayuno metabólico.',
      itemsA: ['140g de filet de lenguado fresco', '8 tomates cherry salteados con albahaca', '1 cdita de aceite de oliva y limón'],
      itemsE: ['1/3 taza de puré de calabaza horneada'],
      steps: [
        'Salteá los tomates cherry en aceite de oliva 2 minutos con albahaca fresca.',
        'Cociná el lenguado a la plancha 3 minutos por lado con limón hasta que esté opaco y firme.',
        'Serví el lenguado con los tomates en 3/4 del plato.',
        'Sumá el puré de calabaza tibio en el cuadrante Tipo E.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Sartén de Pollo, Zapallito Amarillo, Espinaca y Semillas de Sésamo',
      emoji: '🥘', prepTime: '13 min', calories: 365, protein: 32, carbs: 15, fat: 18, typeA: 78,
      summary: 'Todo en una sola sartén, colorido y libre de harinas refinadas.',
      itemsA: ['130g de pechuga de pollo en tiras', '1 taza de zapallito en cubos', '1 taza de espinaca fresca', '1 cdita de sésamo y 1 cdita de oliva'],
      itemsE: ['1/2 pera fresca o 4 frutillas al final'],
      steps: [
        'Salteá las tiras de pollo en sartén con aceite de oliva 6 minutos hasta cocción total.',
        'Agregá los cubos de zapallito y cociná 3 minutos más.',
        'Incorporá la espinaca en el último minuto hasta que apenas reduzca.',
        'Espolvoreá el sésamo y completá el 25% Tipo E con la fruta fresca.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Pechuga Rellena de Espinaca y Ricota (Fría o Tibia) con Tostada Integral',
      emoji: '🍗', prepTime: '10 min', calories: 375, protein: 35, carbs: 16, fat: 17, typeA: 76,
      summary: 'Ideal para preparar el domingo en rodajas y desayunar en 2 minutos toda la semana.',
      itemsA: ['3 rodajas gruesas de arrollado casero de pechuga con espinaca y ricota pasteurizada', '1 taza de hojas verdes con oliva y limón'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Cortá 3 rodajas del arrollado de pechuga previamente horneado (podés comerlo tibio o frío).',
        'Armá una ensalada fresca de hojas verdes con aceite de oliva y limón.',
        'Disponé las rodajas y la ensalada en 3/4 del plato.',
        'Acompañá con 1 tostada integral fina.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Revuelto de Claras, Pechuga de Pavo y Espárragos con Frutillas',
      emoji: '🥚', prepTime: '11 min', calories: 335, protein: 35, carbs: 13, fat: 14, typeA: 80,
      summary: 'Bomba de proteína magra y cero pesadez para quemar grasa desde las 7 AM.',
      itemsA: ['3 claras + 1 huevo entero bien cocido', '70g de pechuga de pavo cocida en cubitos', '5 espárragos troceados', '1 cdita de aceite de oliva'],
      itemsE: ['5 frutillas frescas'],
      steps: [
        'Salteá los espárragos y el pavo en sartén con aceite de oliva 3 minutos.',
        'Volcá el huevo y las claras batidas y cociná revolviendo hasta que cuaje por completo.',
        'Condimentá con sal marina y perejil fresco.',
        'Serví acompañado por las frutillas frescas en el cuadrante Tipo E.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Filet de Merluza a la Criolla Suave con Morrón y Cebolla + Galleta de Arroz',
      emoji: '🐟', prepTime: '15 min', calories: 345, protein: 30, carbs: 17, fat: 15, typeA: 76,
      summary: 'Aroma casero a la criolla sin frituras, cocinado en sus propios jugos.',
      itemsA: ['140g de filet de merluza', '1/2 tomate, 1/3 morrón y cebolla en tiras finas', '1 cdita de aceite de oliva y laurel'],
      itemsE: ['2 galletas de arroz integral'],
      steps: [
        'Colocá en sartén tapada la cebolla, el morrón y el tomate con oliva y 2 cdas de agua.',
        'Apoyá el filet de merluza encima, tapá y cociná 10 minutos a fuego bajo hasta cocción total.',
        'Serví el pescado bañado en sus vegetales tiernos.',
        'Acompañá con las 2 galletas de arroz.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Bowl Salado de Pollo, Pepino, Palta, Huevo Duro y Choclo Medido',
      emoji: '🥗', prepTime: '10 min', calories: 400, protein: 34, carbs: 18, fat: 21, typeA: 76,
      summary: 'Bowl equilibrado estilo 3x1 con texturas crocantes y alta saciedad.',
      itemsA: ['110g de pechuga de pollo cocida en cubos', '1 huevo duro en cuartos', '1/3 palta y 1/2 pepino en cubos', '1 cdita de aceite de oliva y limón'],
      itemsE: ['3 cdas de granos de choclo cocidos'],
      steps: [
        'Disponé el pepino, la palta y el pollo en un bowl mediano.',
        'Sumá el huevo duro cortado en cuartos.',
        'Agregá las 3 cucharadas de choclo en un solo borde (25% Tipo E).',
        'Rociá con aceite de oliva, limón y sal marina.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Pollo al Curry Suave y Cúrcuma con Zapallito y Pan de Centeno',
      emoji: '✨', prepTime: '14 min', calories: 365, protein: 32, carbs: 16, fat: 17, typeA: 76,
      summary: 'Especias aromáticas suaves (sin picante) que estimulan la digestión matutina.',
      itemsA: ['130g de cubitos de pechuga de pollo', '1 taza de zapallito verde en cubos', '1/3 cdita de cúrcuma y curry suave', '1 cda de yogur griego natural pasteurizado'],
      itemsE: ['1 rebanada fina de pan de centeno tostado'],
      steps: [
        'Cociná los cubos de pollo en sartén con aceite de oliva y las especias por 6 minutos.',
        'Agregá el zapallito y salteá 3 minutos hasta que quede tierno.',
        'Apagá el fuego e incorporá la cucharada de yogur griego para dar cremosidad.',
        'Serví junto a la tostada fina de centeno.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Pescado Blanco (Abadejo) al Horno con Limón, Acelga y Batata Chica',
      emoji: '🐟', prepTime: '16 min', calories: 355, protein: 31, carbs: 19, fat: 15, typeA: 75,
      summary: 'Abadejo jugoso al horno acompañado de hojas verdes y batata dulce controlada.',
      itemsA: ['140g de filet de abadejo', '1.5 tazas de acelga salteada con aceite de oliva', 'Jugo de limón y perejil'],
      itemsE: ['3 rodajas finas de batata al horno'],
      steps: [
        'Horneá el abadejo con limón, oliva y sal marina 12 minutos a 190°C.',
        'Salteá la acelga picada 3 minutos con aceite de oliva.',
        'Emplatá el pescado y la acelga ocupando 3/4 del plato.',
        'Colocá las 3 rodajas de batata en el cuadrante Tipo E.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Pechuga de Pavo a la Plancha con Tomates Asados, Queso y Kiwi',
      emoji: '🥝', prepTime: '12 min', calories: 350, protein: 31, carbs: 14, fat: 17, typeA: 78,
      summary: 'El kiwi aporta vitamina C y enzimas digestivas naturales para arrancar liviano.',
      itemsA: ['120g de bife de pavo a la plancha', '1 tomate en rodajas asado con orégano', '25g de queso port salut pasteurizado fundido', '1 cdita de aceite de oliva'],
      itemsE: ['1 kiwi chico pelado y fileteado'],
      steps: [
        'Cociná el pavo a la plancha 4 minutos por lado y fundí el queso arriba en el último minuto.',
        'Asá las rodajas de tomate en la misma plancha con orégano.',
        'Serví en 3/4 del plato con un chorrito de aceite de oliva.',
        'Disfrutá el kiwi fileteado como 25% Tipo E.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Sartén de Pollo Desmechado, Palta Tibia, Cilantro y Tortilla de Maíz',
      emoji: '🌮', prepTime: '10 min', calories: 380, protein: 30, carbs: 18, fat: 20, typeA: 75,
      summary: 'Estilo mexicano liviano con una sola tortilla chica de maíz tostada.',
      itemsA: ['120g de pollo cocido desmechado', '1/2 palta en cubos', 'Tomate en cubos y cilantro fresco', '1 cdita de aceite de oliva y limón'],
      itemsE: ['1 tortilla chica de maíz tostada en triángulos'],
      steps: [
        'Calentá el pollo desmechado con comino suave, sal marina y aceite de oliva.',
        'Sumá el tomate y el cilantro y retirá del fuego.',
        'Acomodá los cubos de palta con limón por encima.',
        'Serví acompañado por los triángulos de 1 tortilla de maíz tostada.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Trucha al Papillote con Puerro, Zanahoria y Galletas de Arroz',
      emoji: '🐟', prepTime: '16 min', calories: 365, protein: 30, carbs: 16, fat: 19, typeA: 77,
      summary: 'Cocción en paquete que conserva intactos los jugos, minerales y omega-3.',
      itemsA: ['140g de trucha fresca', '1/2 puerro y 1/4 zanahoria en juliana fina', '1 cdita de aceite de oliva y rodaja de limón'],
      itemsE: ['2 galletas de arroz integral'],
      steps: [
        'Colocá la trucha sobre papel aluminio o manteca junto al puerro, la zanahoria, oliva y limón.',
        'Cerrá bien el paquete y horneá 14 minutos a 190°C hasta cocción completa.',
        'Abrí con cuidado el papillote y serví con sus jugos naturales.',
        'Acompañá con las 2 galletas de arroz.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Ensalada Templada de Pollo, Espárragos, Almendras y Mandarina',
      emoji: '🍊', prepTime: '12 min', calories: 375, protein: 32, carbs: 16, fat: 20, typeA: 77,
      summary: 'Frescura cítrica y crocante de almendras para un desayuno energético 3x1.',
      itemsA: ['120g de pechuga a la plancha en tiras', '6 espárragos verdes salteados', '10 almendras tostadas', '1.5 tazas de hojas verdes y oliva'],
      itemsE: ['1 mandarina chica en gajos'],
      steps: [
        'Salteá los espárragos y cociná la pechuga a la plancha con limón.',
        'Armá la base de hojas verdes con aceite de oliva y sal marina.',
        'Sumá el pollo tibio, los espárragos y las almendras picadas.',
        'Colocá los gajos de mandarina como el 25% Tipo E.'
      ],
      excited: true, pregnancy: true, liver: true
    }
  ];

  return specs.map((s, idx) => ({
    id: slugifyId('des_prot', idx),
    category: 'desayuno',
    subcategory: 'proteinas_blancas',
    title: s.title,
    emoji: s.emoji,
    prepTime: s.prepTime,
    calories: s.calories,
    protein: s.protein,
    carbs: s.carbs,
    fat: s.fat,
    typeAPercent: s.typeA,
    typeEPercent: 100 - s.typeA,
    summary: s.summary,
    itemsA: s.itemsA,
    itemsE: s.itemsE,
    instructions: s.steps,
    frankTip: FRANK_TIPS.proteinas_blancas[idx % FRANK_TIPS.proteinas_blancas.length],
    excitedFriendly: s.excited,
    pregnancySafe: s.pregnancy,
    liverFriendly: s.liver
  }));
}

function buildLacteosDulcesRecipes() {
  const specs = [
    {
      title: 'Bowl de Yogur Griego Natural con Nueces, Canela y Arándanos',
      emoji: '🫐', prepTime: '4 min', calories: 310, protein: 21, carbs: 15, fat: 18, typeA: 76,
      summary: 'Cremoso, fresco y con canela reguladora de glucosa para mañanas dulces sin culpas.',
      itemsA: ['180g de yogur griego natural pasteurizado sin azúcar', '20g de nueces partidas', '1 cdita de semillas de chía', 'Canela de Ceilán'],
      itemsE: ['1/3 taza de arándanos frescos'],
      steps: [
        'Serví el yogur griego bien frío en un bowl.',
        'Espolvoreá canela de Ceilán y las semillas de chía.',
        'Sumá las nueces crocantes partidas.',
        'Coroná con los arándanos frescos lavados (el 25% Tipo E).'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Ricota Tibia a la Canela con Manzana Verde Salteada y Almendras',
      emoji: '🍏', prepTime: '9 min', calories: 325, protein: 22, carbs: 17, fat: 18, typeA: 75,
      summary: 'Sabor a tarta de manzana tibia, sin harina y sin azúcar agregada.',
      itemsA: ['150g de ricota magra pasteurizada', '15 almendras fileteadas', 'Canela y extracto puro de vainilla', '1 cdita de aceite de coco'],
      itemsE: ['1/2 manzana verde en cubitos salteada'],
      steps: [
        'Salteá los cubitos de manzana verde 4 minutos en sartén con aceite de coco y canela.',
        'Mezclá la ricota con unas gotas de vainilla y entibiala 30 segundos.',
        'Serví la ricota en un bowl, sumá la manzana tibia encima y coroná con almendras.',
        'Disfrutá con un toque extra de canela.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Panquequitos 3x1 de Huevo, Coco Rallado y Queso Crema con Frutillas',
      emoji: '🥞', prepTime: '11 min', calories: 350, protein: 20, carbs: 14, fat: 24, typeA: 78,
      summary: 'Sin harina de trigo: esponjosos, perfumados y saciantes.',
      itemsA: ['2 huevos de campo', '2 cdas de queso crema pasteurizado', '2 cdas de coco rallado sin azúcar', 'Esencia de vainilla y canela'],
      itemsE: ['5 frutillas frescas fileteadas'],
      steps: [
        'Batí los huevos con el queso crema, el coco rallado y la vainilla hasta integrar.',
        'Cociná 3 panquequitos en sartén antiadherente a fuego bajo 2 minutos por lado hasta cocción completa.',
        'Apilalos en el plato y espolvoreá canela.',
        'Decorá con las frutillas frescas ocupando el 25% Tipo E.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Pudín de Chía y Yogur Griego con Frambuesas y Pistachos',
      emoji: '🥥', prepTime: '5 min', calories: 335, protein: 19, carbs: 15, fat: 22, typeA: 77,
      summary: 'Textura de postre saludable lleno de fibra prebiótica y calcio.',
      itemsA: ['150g de yogur griego natural pasteurizado', '2 cdas de semillas de chía hidratadas en 80 ml de leche de almendras', '15g de pistachos pelados sin sal'],
      itemsE: ['1/3 taza de frambuesas frescas'],
      steps: [
        'Hidratá la chía en la leche de almendras sin azúcar al menos 20 minutos (o la noche previa).',
        'Intercalá capas de pudín de chía y yogur griego en un vaso o bowl.',
        'Agregá los pistachos picados por encima.',
        'Completá con las frambuesas frescas.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Panqueque Proteico de Harina de Almendras, Ricota y Arándanos',
      emoji: '🥞', prepTime: '12 min', calories: 370, protein: 23, carbs: 15, fat: 24, typeA: 77,
      summary: 'Masa tierna de almendras que no dispara la glucosa en sangre.',
      itemsA: ['2 huevos enteros', '3 cdas de harina de almendras', '2 cdas de ricota magra pasteurizada', 'Vainilla y pizca de polvo de hornear'],
      itemsE: ['1/3 taza de arándanos frescos'],
      steps: [
        'Mezclá los huevos, la ricota, la harina de almendras y la vainilla en un bol.',
        'Volcá en sartén aceitada con una gota de aceite de coco y cociná tapado a fuego bajo.',
        'Dalo vuelta cuando burbujee y terminá de dorar 2 minutos más hasta cocción total.',
        'Serví con los arándanos frescos por arriba.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Queso Cottage Pasteurizado con Pera Fresca, Semillas de Zapallo y Canela',
      emoji: '🍐', prepTime: '5 min', calories: 305, protein: 22, carbs: 16, fat: 16, typeA: 76,
      summary: 'Rico en caseína de liberación lenta que quita el hambre por horas.',
      itemsA: ['160g de queso cottage descremado pasteurizado', '1 cda de semillas de zapallo', '1 cda de semillas de chía', 'Canela en polvo'],
      itemsE: ['1/2 pera fresca cortada en cubitos'],
      steps: [
        'Colocá el queso cottage frío en un bowl mediano.',
        'Sumá las semillas de zapallo y chía para aportar textura crocante.',
        'Colocá los cubitos de media pera en un costado (1/4 del volumen).',
        'Espolvoreá abundante canela y serví.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tostada Integral con Ricota Batida, Vainilla, Nueces y Frutillas',
      emoji: '🍓', prepTime: '6 min', calories: 330, protein: 19, carbs: 18, fat: 19, typeA: 75,
      summary: 'Alternativa 3x1 al pan con mermelada: mucho más proteína y casi nada de azúcar.',
      itemsA: ['120g de ricota magra pasteurizada batida con vainilla', '15g de nueces picadas', '1 cdita de semillas de sésamo'],
      itemsE: ['1/2 rebanada fina de pan integral + 3 frutillas fileteadas'],
      steps: [
        'Batí la ricota con unas gotas de extracto de vainilla y una pizca de canela.',
        'Untá generosamente sobre la media tostada integral crocante.',
        'Colocá las frutillas fileteadas y espolvoreá las nueces y el sésamo.',
        'Serví el resto de la ricota en un cuenquito al costado para completar el 75% Tipo A.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Mug Cake Metabólico de Huevo, Cacao Amargo y Almendras con Frambuesas',
      emoji: '🍫', prepTime: '5 min', calories: 355, protein: 19, carbs: 14, fat: 24, typeA: 78,
      summary: 'Bizcochuelo en taza en 2 minutos, sin harinas ni azúcar refinada.',
      itemsA: ['2 huevos enteros', '2 cdas de harina de almendras', '1 cda de cacao amargo puro sin azúcar', '1 cda de yogur griego pasteurizado'],
      itemsE: ['1/3 taza de frambuesas o 4 frutillas'],
      steps: [
        'Mezclá en una taza grande los huevos, la harina de almendras, el cacao y el yogur.',
        'Cociná en microondas 2 minutos (o al horno 12 min) hasta que esté firme y bien cocido.',
        'Desmoldá en un plato y dejá entibiar 1 minuto.',
        'Acompañá con las frambuesas frescas como 25% Tipo E.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Yogur Griego con Mantequilla de Maní Natural Sin Azúcar y Manzana Verde',
      emoji: '🥜', prepTime: '5 min', calories: 350, protein: 22, carbs: 16, fat: 21, typeA: 76,
      summary: 'Combinación saciante y cremosa que frena los antojos dulces todo el día.',
      itemsA: ['170g de yogur griego natural pasteurizado', '1 cda al ras de pasta de maní 100% natural sin azúcar', '1 cdita de chía y canela'],
      itemsE: ['1/2 manzana verde en gajos finos'],
      steps: [
        'Mezclá el yogur griego con la canela y colocalo en un bowl.',
        'Sumá la cucharada de pasta de maní natural haciendo remolinos por encima.',
        'Espolvoreá las semillas de chía.',
        'Usá los gajos de manzana verde para dippear.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Queso Port Salut a la Plancha con Canela, Nueces y Compota de Pera Sin Azúcar',
      emoji: '🧀', prepTime: '8 min', calories: 345, protein: 21, carbs: 16, fat: 21, typeA: 76,
      summary: 'Queso doradito por fuera y cremoso por dentro con toque dulce natural.',
      itemsA: ['90g de queso port salut pasteurizado en 2 láminas gruesas', '15g de nueces picadas', 'Canela de Ceilán'],
      itemsE: ['3 cdas de pera cocida a la cacerola con agua y vainilla (sin azúcar)'],
      steps: [
        'Dorá las láminas de queso port salut en sartén antiadherente bien caliente 1 minuto por lado.',
        'Retirá al plato y colocá la compota tibia de pera en un rincón (25% Tipo E).',
        'Espolvoreá las nueces picadas y canela sobre el queso.',
        'Serví enseguida mientras el queso está tibio.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Crema de Ricota y Coco con Kiwi Fresco y Almendras Tostadas',
      emoji: '🥝', prepTime: '6 min', calories: 335, protein: 21, carbs: 15, fat: 20, typeA: 76,
      summary: 'Fresco y tropical, con alto aporte de vitamina C y proteínas lácteas.',
      itemsA: ['160g de ricota descremada pasteurizada', '1 cda de coco rallado sin azúcar', '12 almendras tostadas', 'Esencia de vainilla'],
      itemsE: ['1 kiwi chico pelado y en rodajas'],
      steps: [
        'Procesá o batí la ricota con 2 cdas de agua fría y vainilla hasta dejarla cremosa.',
        'Incorporá el coco rallado y serví en una copa o bowl.',
        'Acomodá las rodajas de kiwi en un borde y sumá las almendras tostadas.',
        'Serví bien fresco.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Waffles 3x1 de Queso Mozzarella y Huevo con Frutillas y Yogur',
      emoji: '🧇', prepTime: '10 min', calories: 365, protein: 25, carbs: 13, fat: 23, typeA: 79,
      summary: 'Los famosos "chaffles" sin harina, versión dulce suave con vainilla.',
      itemsA: ['2 huevos enteros', '50g de queso mozzarella pasteurizado rallado', '2 cdas de yogur griego natural', 'Canela y vainilla'],
      itemsE: ['5 frutillas frescas cortadas'],
      steps: [
        'Mezclá los huevos con la mozzarella rallada, vainilla y una pizca de canela.',
        'Cociná en wafflera o sartén chica 4 minutos hasta que queden bien dorados y firmes.',
        'Serví con las 2 cucharadas de yogur griego encima.',
        'Sumá las frutillas frescas como 25% Tipo E.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Yogur Griego con Semillas de Lino Molidas, Avellanas y Moras',
      emoji: '🫐', prepTime: '4 min', calories: 325, protein: 20, carbs: 14, fat: 20, typeA: 78,
      summary: 'Gran aliado del tránsito intestinal y la flora benéfica.',
      itemsA: ['180g de yogur griego natural pasteurizado', '1 cda de semillas de lino recién molidas', '15g de avellanas tostadas picadas'],
      itemsE: ['1/3 taza de moras o arándanos frescos'],
      steps: [
        'Mezclá el yogur griego con el lino molido.',
        'Agregá las avellanas tostadas partidas para sumar crocancia.',
        'Coroná con las moras frescas bien lavadas.',
        'Consumí acompañado de agua fresca para activar la fibra del lino.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Budincito Tibio de Ricota, Limón y Semillas de Amapola con Arándanos',
      emoji: '🍋', prepTime: '16 min', calories: 340, protein: 23, carbs: 15, fat: 20, typeA: 77,
      summary: 'Aroma a budín casero de limón pero 100% proteico y sin harinas.',
      itemsA: ['140g de ricota magra pasteurizada', '2 huevos enteros', 'Ralladura de medio limón y 1 cdita de chía o amapola', '1 cda de harina de coco'],
      itemsE: ['1/3 taza de arándanos frescos'],
      steps: [
        'Mezclá la ricota, los huevos, la harina de coco y la ralladura de limón.',
        'Volcá en una cazuela aceitada y horneá 14 minutos a 180°C hasta que cuaje por completo.',
        'Dejá entibiar 2 minutos y desmoldá.',
        'Serví con los arándanos frescos al costado.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Yogur Griego Estilo Stracciatella con Cacao Nibs y Frutillas',
      emoji: '🍫', prepTime: '4 min', calories: 320, protein: 20, carbs: 14, fat: 19, typeA: 77,
      summary: 'Crocancia de cacao puro al 100% con yogur frío y frutillas de estación.',
      itemsA: ['180g de yogur griego natural pasteurizado', '1 cda de nibs de cacao puro sin azúcar', '10 almendras picadas', 'Vainilla'],
      itemsE: ['5 frutillas frescas picadas'],
      steps: [
        'Perfumá el yogur griego con unas gotas de extracto de vainilla.',
        'Incorporá las almendras y los nibs de cacao puro.',
        'Sumá las frutillas picadas en un extremo del bowl.',
        'Serví bien frío.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Panqueque de Ricota y Avena Medida con Canela y Nueces',
      emoji: '🥞', prepTime: '10 min', calories: 345, protein: 21, carbs: 19, fat: 19, typeA: 75,
      summary: 'Con solo 2 cucharadas medidas de avena para respetar exactamente el 25% Tipo E.',
      itemsA: ['2 huevos enteros', '3 cdas de ricota magra pasteurizada', '15g de nueces picadas', 'Canela y vainilla'],
      itemsE: ['2 cdas soperas al ras de avena arrollada'],
      steps: [
        'Mezclá los huevos, la ricota, las 2 cdas de avena, canela y vainilla.',
        'Cociná en sartén antiadherente a fuego bajo 3 minutos por lado hasta cocción total.',
        'Serví en el plato y coroná con las nueces picadas y más canela.',
        'Acompañá con una infusión tibia sin azúcar.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Copa de Yogur Griego, Coco en Escamas, Chía y Durazno Medido',
      emoji: '🍑', prepTime: '5 min', calories: 315, protein: 19, carbs: 16, fat: 18, typeA: 76,
      summary: 'Dulce, liviano y súper refrescante para los días de calor.',
      itemsA: ['180g de yogur griego natural pasteurizado', '1 cda de escamas de coco sin azúcar', '1 cda de semillas de chía', '10 almendras'],
      itemsE: ['1/2 durazno fresco pelado en cubitos'],
      steps: [
        'Serví el yogur griego frío en una copa.',
        'Sumá las semillas de chía y las almendras partidas.',
        'Colocá el medio durazno en cubitos y decorá con las escamas de coco.',
        'Disfrutá de inmediato.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Rollitos de Queso Dambo y Pera con Nueces Pecanas',
      emoji: '🧀', prepTime: '6 min', calories: 350, protein: 20, carbs: 15, fat: 23, typeA: 76,
      summary: 'Contraste gourmet dulce-salado que se arma en 5 minutos sin prender fuego.',
      itemsA: ['80g de queso dambo pasteurizado en fetas', '20g de nueces pecanas', '1 puñado de hojas de rúcula'],
      itemsE: ['1/2 pera fresca en gajos finos'],
      steps: [
        'Enrollá cada gajo fino de pera con una feta de queso dambo y 2 hojas de rúcula.',
        'Acomodá los rollitos en el plato junto a las nueces pecanas.',
        'Espolvoreá una pizca mínima de canela o pimienta suave según tu gusto.',
        'Serví fresco.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Queso Crema Batido con Cacao Puro, Almendras y Frambuesas',
      emoji: '🍫', prepTime: '5 min', calories: 330, protein: 18, carbs: 14, fat: 22, typeA: 77,
      summary: 'Mousse express 3x1 sin azúcar que sacia el deseo de chocolate al instante.',
      itemsA: ['130g de queso crema descremado o ricota cremosa pasteurizada', '1 cda de cacao amargo puro', '15 almendras tostadas', 'Vainilla'],
      itemsE: ['1/3 taza de frambuesas frescas'],
      steps: [
        'Mezclá enérgicamente el queso crema con el cacao amargo y la vainilla hasta lograr una mousse lisa.',
        'Serví en un bowl chico.',
        'Sumá las almendras tostadas y las frambuesas frescas por encima.',
        'Disfrutá bien frío.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Yogur Griego Tibio con Compota de Manzana Verde, Canela y Girasol',
      emoji: '🍏', prepTime: '8 min', calories: 315, protein: 20, carbs: 16, fat: 18, typeA: 76,
      summary: 'Combina el contraste tibio de la manzana con el frescor proteico del yogur.',
      itemsA: ['180g de yogur griego natural pasteurizado', '2 cdas de semillas de girasol peladas', 'Canela de Ceilán'],
      itemsE: ['1/2 manzana verde cocida 5 min con agua y canela'],
      steps: [
        'Cociná la media manzana en cubos con 3 cdas de agua y canela hasta tiernizar.',
        'Serví el yogur griego en un bowl y colocá la manzana tibia en un borde.',
        'Espolvoreá las semillas de girasol por encima.',
        'Comé de inmediato.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tortilla Dulce de Claras, Huevo y Canela con Queso Crema y Arándanos',
      emoji: '🍳', prepTime: '9 min', calories: 325, protein: 25, carbs: 14, fat: 18, typeA: 78,
      summary: 'Alto en proteína y con un sabor suave a crep casero sin harinas.',
      itemsA: ['1 huevo + 2 claras', '2 cdas de queso crema pasteurizado', 'Canela y vainilla', '10 almendras picadas'],
      itemsE: ['1/3 taza de arándanos frescos'],
      steps: [
        'Batí el huevo y las claras con canela y esencia de vainilla.',
        'Cociná en sartén antiadherente como un crep fino 2 minutos por lado hasta cocción total.',
        'Untá el queso crema adentro, sumá las almendras y doblalo.',
        'Serví con los arándanos frescos al costado.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Ricota Cremosa con Semillas de Chía, Castañas de Cajú y Mandarina',
      emoji: '🍊', prepTime: '5 min', calories: 330, protein: 20, carbs: 16, fat: 20, typeA: 76,
      summary: 'Aroma cítrico y textura cremosa con minerales esenciales.',
      itemsA: ['160g de ricota magra pasteurizada', '15g de castañas de cajú sin sal', '1 cda de semillas de chía', 'Ralladura de mandarina'],
      itemsE: ['1 mandarina chica en gajos'],
      steps: [
        'Batí la ricota con ralladura de mandarina y las semillas de chía.',
        'Serví en un bowl y sumá las castañas de cajú partidas.',
        'Acomodá los gajos de mandarina en un costado del plato.',
        'Disfrutá fresco.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Café con Crema Pura, Almendras Tostadas y Chocolate 70% con Huevo Duro',
      emoji: '☕', prepTime: '6 min', calories: 350, protein: 16, carbs: 11, fat: 27, typeA: 82,
      summary: 'Opción gourmet metabólica para días rápidos (no recomendada en embarazo ni excitado fuerte por el café).',
      itemsA: ['1 taza de café recién hecho con 2 cdas de crema de leche pura', '2 huevos duros', '15 almendras tostadas'],
      itemsE: ['1 cuadrado (15g) de chocolate amargo 70% cacao'],
      steps: [
        'Prepará el café caliente e integrá la crema de leche sin azúcar.',
        'Serví los 2 huevos duros con una pizca de sal marina.',
        'Acompañá con las 15 almendras tostadas y el cuadrado de chocolate amargo.',
        'Disfrutá pausadamente.'
      ],
      excited: false, pregnancy: false, liver: true
    },
    {
      title: 'Yogur Griego con Semillas de Sésamo, Coco y Media Banana Verde Medida',
      emoji: '🍌', prepTime: '5 min', calories: 325, protein: 20, carbs: 18, fat: 18, typeA: 75,
      summary: 'La banana apenas verde aporta almidón resistente prebiótico en porción 3x1 controlada.',
      itemsA: ['180g de yogur griego natural pasteurizado', '1 cda de coco rallado sin azúcar', '1 cdita de semillas de sésamo', '10 nueces'],
      itemsE: ['1/3 de banana apenas verde en rodajas finas'],
      steps: [
        'Serví el yogur griego en un bowl con canela.',
        'Acomodá el tercio de banana en rodajas finas en un sector del bowl.',
        'Sumá el coco rallado, el sésamo y las nueces.',
        'Comé despacio combinando proteína y fruta.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Mini Cheesecake Proteico en Vaso con Yogur, Ricota y Frutillas',
      emoji: '🍰', prepTime: '6 min', calories: 330, protein: 23, carbs: 14, fat: 19, typeA: 78,
      summary: 'Sensación de cheesecake casero con 23g de proteína y cero azúcar agregada.',
      itemsA: ['100g de yogur griego pasteurizado + 80g de ricota magra pasteurizada', '2 cdas de almendras molidas como base', 'Vainilla y ralladura de limón'],
      itemsE: ['5 frutillas picadas con 1 cdita de chía'],
      steps: [
        'Colocá las almendras molidas con una pizca de canela en el fondo de un vaso.',
        'Mezclá el yogur, la ricota, la vainilla y la ralladura de limón y volcalo encima.',
        'Pisá 2 frutillas con la chía y sumá las otras 3 en cubos arriba.',
        'Serví frío.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Tostada de Semillas con Queso Cottage, Canela, Nueces y Manzana Verde',
      emoji: '🍏', prepTime: '6 min', calories: 340, protein: 19, carbs: 18, fat: 20, typeA: 75,
      summary: 'Crocante y equilibrada, con doble aporte de fibra soluble.',
      itemsA: ['120g de queso cottage pasteurizado', '15g de nueces picadas', 'Canela en polvo'],
      itemsE: ['1/2 tostada de pan de semillas + 4 láminas finas de manzana verde'],
      steps: [
        'Untá el queso cottage sobre la media tostada tibia.',
        'Acomodá las láminas finas de manzana verde encima.',
        'Espolvoreá nueces picadas y canela.',
        'Serví el resto del queso cottage al costado para mantener la relación 3x1.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Pudín de Chía con Leche de Coco, Proteína de Suero y Arándanos',
      emoji: '🥥', prepTime: '5 min', calories: 345, protein: 25, carbs: 14, fat: 20, typeA: 79,
      summary: 'Versión extra proteica del clásico pudín de chía de Frank Suárez.',
      itemsA: ['2 cdas de semillas de chía', '150 ml de leche de coco sin azúcar', '1/2 scoop (15g) de proteína isolate sin azúcar o 3 cdas yogur griego', 'Vainilla y nueces'],
      itemsE: ['1/3 taza de arándanos frescos'],
      steps: [
        'Disolvé la proteína o yogur en la leche de coco con vainilla y mezclá con la chía.',
        'Dejá reposar en heladera al menos 30 minutos hasta que espese.',
        'Sumá las nueces picadas y los arándanos frescos encima.',
        'Disfrutá bien frío.'
      ],
      excited: true, pregnancy: false, liver: true
    },
    {
      title: 'Creps de Huevo y Leche de Almendras Rellenos con Ricota y Frambuesas',
      emoji: '🌯', prepTime: '11 min', calories: 335, protein: 22, carbs: 14, fat: 20, typeA: 77,
      summary: 'Finos y flexibles, hechos sin harina para un desayuno dulce impecable.',
      itemsA: ['2 huevos enteros', '2 cdas de leche de almendras sin azúcar', '100g de ricota magra pasteurizada con vainilla', '10 almendras picadas'],
      itemsE: ['1/3 taza de frambuesas frescas'],
      steps: [
        'Batí los huevos con la leche de almendras y 1 cdita de coco rallado fino.',
        'Cociná 2 creps finitos en sartén antiadherente 2 minutos por lado hasta cocción total.',
        'Rellenalos con la ricota avainillada y las almendras.',
        'Enrollá y serví con las frambuesas frescas al costado.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Bowl de Yogur Griego, Semillas de Zapallo, Girasol y Ciruela Fresca',
      emoji: '🍑', prepTime: '5 min', calories: 320, protein: 20, carbs: 15, fat: 19, typeA: 77,
      summary: 'Mezcla de semillas ricas en magnesio con el toque ácido-dulce de la ciruela.',
      itemsA: ['180g de yogur griego natural pasteurizado', '1 cda de semillas de zapallo', '1 cda de semillas de girasol', 'Canela'],
      itemsE: ['1 ciruela fresca mediana cortada en gajos'],
      steps: [
        'Colocá el yogur griego en un bowl y espolvoreá canela.',
        'Sumá las semillas de zapallo y girasol por encima.',
        'Acomodá los gajos de ciruela en un cuadrante del bowl.',
        'Serví frío.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Panqueque de Calabaza Medida, Huevo y Queso Crema con Especias',
      emoji: '🎃', prepTime: '11 min', calories: 335, protein: 19, carbs: 17, fat: 20, typeA: 75,
      summary: 'Aroma otoñal a canela y nuez moscada con dulzor natural de calabaza.',
      itemsA: ['2 huevos enteros', '2 cdas de queso crema pasteurizado', '2 cdas de harina de almendras', 'Canela y nuez moscada'],
      itemsE: ['3 cdas de puré de calabaza horneada (25% Tipo E)'],
      steps: [
        'Batí los huevos con el puré de calabaza, el queso crema, la harina de almendras y las especias.',
        'Cociná 2 panqueques en sartén aceitada a fuego suave 3 minutos por lado hasta cocción firme.',
        'Serví tibios con un poquito extra de queso crema o nueces.',
        'Acompañá con infusión tibia sin azúcar.'
      ],
      excited: true, pregnancy: true, liver: true
    }
  ];

  return specs.map((s, idx) => ({
    id: slugifyId('des_lact', idx),
    category: 'desayuno',
    subcategory: 'lacteos_dulces',
    title: s.title,
    emoji: s.emoji,
    prepTime: s.prepTime,
    calories: s.calories,
    protein: s.protein,
    carbs: s.carbs,
    fat: s.fat,
    typeAPercent: s.typeA,
    typeEPercent: 100 - s.typeA,
    summary: s.summary,
    itemsA: s.itemsA,
    itemsE: s.itemsE,
    instructions: s.steps,
    frankTip: FRANK_TIPS.lacteos_dulces[idx % FRANK_TIPS.lacteos_dulces.length],
    excitedFriendly: s.excited,
    pregnancySafe: s.pregnancy,
    liverFriendly: s.liver
  }));
}

function buildBatidosRecipes() {
  const specs = [
    {
      title: 'Batido Metabólico de Proteína, Leche de Almendras y Frutos Rojos',
      emoji: '🥤', prepTime: '5 min', calories: 310, protein: 28, carbs: 14, fat: 15, typeA: 76,
      summary: 'Rápido, fresco y con aceite de coco para activar energía celular en mañanas apuradas.',
      itemsA: ['1 scoop (30g) de proteína isolate sin azúcar', '250 ml de leche de almendras sin azúcar', '1 cdita de aceite de coco virgen', '1 cda de semillas de chía'],
      itemsE: ['1/3 taza de frutos rojos (arándanos y frambuesas)'],
      steps: [
        'Colocá en la licuadora la leche de almendras bien fría y la proteína.',
        'Agregá el aceite de coco y las semillas de chía.',
        'Sumá los frutos rojos lavados.',
        'Licuá 45 segundos hasta lograr textura sedosa y bebé despacio.'
      ],
      excited: true, pregnancy: false, liver: true
    },
    {
      title: 'Licuado Cremoso de Yogur Griego, Palta, Vainilla y Frutillas',
      emoji: '🍓', prepTime: '5 min', calories: 335, protein: 19, carbs: 15, fat: 21, typeA: 77,
      summary: '100% comida real sin polvos procesados, seguro y suave para embarazo y excitado.',
      itemsA: ['160g de yogur griego natural pasteurizado', '1/4 palta madura', '150 ml de agua fresca o leche de almendras', '1 cdita de chía y vainilla'],
      itemsE: ['5 frutillas frescas lavadas'],
      steps: [
        'Colocá el yogur griego, la palta y el agua fresca en la licuadora.',
        'Agregá las frutillas, la chía y unas gotas de vainilla pura.',
        'Licuá 40 segundos hasta obtener una textura bien cremosa.',
        'Serví en vaso alto bien frío.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Batido Verde Cremoso de Espinaca, Yogur Griego, Almendras y Manzana Verde',
      emoji: '🍏', prepTime: '5 min', calories: 315, protein: 20, carbs: 16, fat: 18, typeA: 76,
      summary: 'Clorofila y proteína en un solo vaso, ideal para días de calor.',
      itemsA: ['160g de yogur griego pasteurizado', '1 puñado de espinaca lavada', '10 almendras', '150 ml de agua fría y gotas de limón'],
      itemsE: ['1/2 manzana verde sin semillas'],
      steps: [
        'Licuá primero la espinaca con el agua fría y las almendras durante 30 segundos.',
        'Agregá el yogur griego, la media manzana verde y el limón.',
        'Licuá 30 segundos más hasta que quede homogéneo y sin grumos.',
        'Serví inmediatamente.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Batido de Ricota Cremosa, Cacao Amargo, Canela y Frambuesas',
      emoji: '🍫', prepTime: '5 min', calories: 325, protein: 22, carbs: 14, fat: 19, typeA: 78,
      summary: 'Gusto a chocolatada saludable con proteína real de ricota pasteurizada.',
      itemsA: ['150g de ricota descremada pasteurizada', '200 ml de leche de almendras sin azúcar', '1 cda de cacao amargo puro', '1 cdita de chía y canela'],
      itemsE: ['1/3 taza de frambuesas frescas'],
      steps: [
        'Colocá la leche de almendras, la ricota, el cacao y la canela en la licuadora.',
        'Sumá las frambuesas y las semillas de chía.',
        'Licuá a máxima potencia 50 segundos hasta quedar bien espumoso.',
        'Serví con hielo si lo preferís bien helado.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Batido Tropical de Leche de Coco, Yogur Griego, Chía y Ananá Medido',
      emoji: '🍍', prepTime: '5 min', calories: 320, protein: 18, carbs: 16, fat: 19, typeA: 76,
      summary: 'La bromelina del ananá ayuda a la digestión en una porción controlada 3x1.',
      itemsA: ['150g de yogur griego pasteurizado', '150 ml de leche de coco sin azúcar', '1 cda de semillas de chía', '1 cdita de coco rallado'],
      itemsE: ['1 rodaja fina de ananá natural (1/3 taza)'],
      steps: [
        'Colocá la leche de coco, el yogur griego y el ananá en la licuadora.',
        'Agregá las semillas de chía y unos cubos de hielo.',
        'Licuá 45 segundos hasta lograr consistencia cremosa.',
        'Espolvoreá el coco rallado por encima y serví.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Batido Proteico de Vainilla, Pasta de Maní Natural y Arándanos',
      emoji: '🫐', prepTime: '5 min', calories: 345, protein: 29, carbs: 14, fat: 19, typeA: 78,
      summary: 'Alta densidad proteica y grasas buenas para días de entrenamiento o mucho trabajo.',
      itemsA: ['1 scoop de proteína isolate sabor vainilla sin azúcar', '250 ml de leche de almendras', '1 cdita colmada de pasta de maní natural'],
      itemsE: ['1/3 taza de arándanos frescos'],
      steps: [
        'Verté la leche de almendras fría en la licuadora.',
        'Sumá la proteína, la pasta de maní y los arándanos.',
        'Licuá 45 segundos con 3 cubos de hielo.',
        'Bebé pausadamente para favorecer la saciedad.'
      ],
      excited: true, pregnancy: false, liver: true
    },
    {
      title: 'Batido de Yogur Griego, Palta, Pepino, Limón y Kiwi',
      emoji: '🥝', prepTime: '5 min', calories: 310, protein: 18, carbs: 15, fat: 19, typeA: 77,
      summary: 'Refrescante y alcalinizante, con el toque ácido justo del kiwi y el limón.',
      itemsA: ['150g de yogur griego pasteurizado', '1/4 palta', '1/3 pepino pelado', '150 ml de agua fría y jugo de 1/2 limón'],
      itemsE: ['1 kiwi chico pelado'],
      steps: [
        'Colocá el agua fría, el pepino y la palta en la licuadora.',
        'Agregá el yogur griego, el kiwi y el jugo de limón.',
        'Licuá 45 segundos hasta obtener una bebida verde suave y fresca.',
        'Serví enseguida.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Batido de Proteína Vegetal de Arveja, Leche de Coco y Frutillas',
      emoji: '🍓', prepTime: '5 min', calories: 305, protein: 25, carbs: 14, fat: 16, typeA: 78,
      summary: '100% libre de lácteos, súper amigable para el sistema nervioso excitado.',
      itemsA: ['1 scoop de proteína vegetal sin azúcar', '250 ml de leche de coco sin azúcar', '1 cda de semillas de lino molidas'],
      itemsE: ['5 frutillas frescas'],
      steps: [
        'Colocá la leche de coco fría y la proteína vegetal en la licuadora.',
        'Sumá las semillas de lino y las frutillas lavadas.',
        'Licuá 45 segundos hasta lograr una textura uniforme.',
        'Serví de inmediato.'
      ],
      excited: true, pregnancy: false, liver: true
    },
    {
      title: 'Licuado Tibio de Leche de Almendras, Ricota, Canela y Manzana Verde',
      emoji: '🍏', prepTime: '6 min', calories: 315, protein: 20, carbs: 16, fat: 18, typeA: 76,
      summary: 'Ideal para mañanas de invierno cuando no tenés ganas de algo frío.',
      itemsA: ['140g de ricota magra pasteurizada', '200 ml de leche de almendras tibia sin azúcar', '10 almendras y canela de Ceilán'],
      itemsE: ['1/2 manzana verde cocida 2 min al vapor'],
      steps: [
        'Entibiá la leche de almendras sin hervir.',
        'Licuá con la ricota, las almendras, la canela y la media manzana tierna.',
        'Procesá 40 segundos hasta que quede súper cremoso.',
        'Serví en tazón grande con una pizca de canela.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Batido de Yogur Griego, Semillas de Zapallo, Vainilla y Pera',
      emoji: '🍐', prepTime: '5 min', calories: 330, protein: 21, carbs: 16, fat: 19, typeA: 76,
      summary: 'Cremoso, dulce natural y rico en magnesio y zinc.',
      itemsA: ['170g de yogur griego natural pasteurizado', '1 cda de semillas de zapallo', '150 ml de leche de almendras', 'Extracto puro de vainilla'],
      itemsE: ['1/2 pera fresca sin semillas'],
      steps: [
        'Procesá primero la leche de almendras con las semillas de zapallo 20 segundos.',
        'Sumá el yogur griego, la media pera y la vainilla.',
        'Licuá 35 segundos hasta que quede liso.',
        'Serví frío.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Batido de Café Frío, Proteína de Vainilla, Crema y Cacao (Sin Azúcar)',
      emoji: '☕', prepTime: '5 min', calories: 320, protein: 27, carbs: 8, fat: 19, typeA: 85,
      summary: 'Frappuccino metabólico keto-friendly (perfil general; evitar en embarazo o excitado).',
      itemsA: ['1 scoop de proteína isolate vainilla', '150 ml de café frío', '100 ml de leche de almendras', '1 cda de crema de leche y cacao puro'],
      itemsE: ['1/4 de banana chica o 1 cdita de nibs de cacao'],
      steps: [
        'Colocá el café frío, la leche de almendras y el hielo en la licuadora.',
        'Agregá la proteína, la crema de leche y el cacao amargo.',
        'Licuá 40 segundos hasta obtener espuma tipo frappé.',
        'Serví en vaso alto.'
      ],
      excited: false, pregnancy: false, liver: true
    },
    {
      title: 'Batido de Yogur Griego, Nueces, Canela y Durazno Fresco',
      emoji: '🍑', prepTime: '5 min', calories: 325, protein: 19, carbs: 16, fat: 20, typeA: 76,
      summary: 'Sabor suave de verano con grasas omega-3 de las nueces.',
      itemsA: ['170g de yogur griego natural pasteurizado', '15g de nueces', '150 ml de agua fresca o leche de almendras', 'Canela'],
      itemsE: ['1/2 durazno fresco pelado'],
      steps: [
        'Colocá todos los ingredientes en la licuadora con 2 cubitos de hielo.',
        'Licuá 45 segundos hasta que las nueces se integren bien.',
        'Espolvoreá una pizca de canela al servir.',
        'Consumí en sorbos tranquilos.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Batido Verde Proteico de Acelga Tierna, Palta, Proteína y Limón',
      emoji: '🥬', prepTime: '5 min', calories: 320, protein: 27, carbs: 11, fat: 18, typeA: 82,
      summary: 'Cremoso, sin azúcar y con alto aporte de potasio y magnesio.',
      itemsA: ['1 scoop de proteína sin sabor o vainilla', '1 taza de hojas tiernas de acelga', '1/4 palta', '250 ml de agua fría y jugo de 1/2 limón'],
      itemsE: ['1/3 manzana verde'],
      steps: [
        'Licuá la acelga con el agua fría durante 25 segundos.',
        'Sumá la palta, la proteína, la manzana verde y el jugo de limón.',
        'Procesá 35 segundos más hasta quedar cremoso.',
        'Serví de inmediato.'
      ],
      excited: true, pregnancy: false, liver: true
    },
    {
      title: 'Batido de Ricota, Leche de Coco, Limón y Arándanos',
      emoji: '🫐', prepTime: '5 min', calories: 330, protein: 21, carbs: 15, fat: 20, typeA: 77,
      summary: 'Estilo pie de limón y arándanos en versión bebible y 100% natural.',
      itemsA: ['150g de ricota descremada pasteurizada', '180 ml de leche de coco sin azúcar', 'Ralladura de 1/2 limón', '1 cdita de chía'],
      itemsE: ['1/3 taza de arándanos frescos'],
      steps: [
        'Colocá la leche de coco, la ricota y la ralladura de limón en la licuadora.',
        'Agregá los arándanos y las semillas de chía.',
        'Licuá 45 segundos hasta lograr un color violeta cremoso.',
        'Serví bien frío.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Batido de Yogur Griego, Semillas de Girasol, Vainilla y Ciruela',
      emoji: '🍑', prepTime: '5 min', calories: 315, protein: 20, carbs: 15, fat: 19, typeA: 77,
      summary: 'Rico en vitamina E y fibra soluble para empezar liviano.',
      itemsA: ['170g de yogur griego natural pasteurizado', '1 cda de semillas de girasol peladas', '150 ml de agua fresca', 'Vainilla'],
      itemsE: ['1 ciruela fresca descarozada'],
      steps: [
        'Licuá el agua fría con las semillas de girasol durante 25 segundos.',
        'Sumá el yogur griego, la ciruela y la vainilla.',
        'Licuá 35 segundos más hasta integrar por completo.',
        'Serví enseguida.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Batido Cremoso de Queso Cottage, Leche de Almendras y Frutillas',
      emoji: '🍓', prepTime: '5 min', calories: 310, protein: 24, carbs: 14, fat: 17, typeA: 78,
      summary: 'Textura de milkshake clásico con 24g de proteína limpia.',
      itemsA: ['160g de queso cottage pasteurizado', '180 ml de leche de almendras sin azúcar', '1 cdita de chía', 'Vainilla pura'],
      itemsE: ['5 frutillas frescas'],
      steps: [
        'Colocá el queso cottage y la leche de almendras en la licuadora.',
        'Sumá las frutillas, la vainilla y la chía.',
        'Licuá 50 segundos hasta que quede completamente liso y cremoso.',
        'Serví frío.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Batido de Proteína de Chocolate, Palta y Leche de Almendras con Moras',
      emoji: '🍫', prepTime: '5 min', calories: 340, protein: 28, carbs: 13, fat: 19, typeA: 80,
      summary: 'La palta le da una cremosidad de helado de chocolate sin sumar azúcar.',
      itemsA: ['1 scoop de proteína isolate chocolate sin azúcar', '1/4 palta madura', '250 ml de leche de almendras sin azúcar'],
      itemsE: ['1/3 taza de moras frescas'],
      steps: [
        'Colocá la leche de almendras, la palta y la proteína en la licuadora.',
        'Sumá las moras y 3 cubos de hielo.',
        'Licuá 45 segundos hasta lograr consistencia de mousse bebible.',
        'Serví inmediatamente.'
      ],
      excited: true, pregnancy: false, liver: true
    },
    {
      title: 'Licuado de Yogur Griego, Calabaza Asada, Canela y Almendras',
      emoji: '🎃', prepTime: '5 min', calories: 320, protein: 20, carbs: 17, fat: 18, typeA: 75,
      summary: 'Estilo "pumpkin spice" natural, cremoso y sin jarabes azucarados.',
      itemsA: ['170g de yogur griego natural pasteurizado', '150 ml de leche de almendras', '10 almendras', 'Canela y nuez moscada'],
      itemsE: ['3 cdas de puré de calabaza horneada fría'],
      steps: [
        'Licuá la leche de almendras con las almendras y las especias 25 segundos.',
        'Agregá el yogur griego y el puré de calabaza.',
        'Procesá 35 segundos hasta lograr textura sedosa.',
        'Serví con una pizca de canela arriba.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Batido de Leche de Almendras, Yogur, Semillas de Sésamo y Frambuesas',
      emoji: '🍓', prepTime: '5 min', calories: 315, protein: 19, carbs: 14, fat: 19, typeA: 78,
      summary: 'Excelente fuente de calcio natural y antioxidantes.',
      itemsA: ['160g de yogur griego pasteurizado', '180 ml de leche de almendras', '1 cda de semillas de sésamo integral', 'Vainilla'],
      itemsE: ['1/3 taza de frambuesas frescas'],
      steps: [
        'Licuá primero la leche de almendras con el sésamo 25 segundos.',
        'Agregá el yogur griego, la vainilla y las frambuesas.',
        'Procesá 35 segundos hasta integrar por completo.',
        'Serví bien frío.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Batido de Claras Pasteurizadas Cocidas en Polvo o Yogur con Coco y Arándanos',
      emoji: '🥥', prepTime: '5 min', calories: 310, protein: 22, carbs: 14, fat: 18, typeA: 78,
      summary: 'Suave y liviano en grasas pesadas, pensado para digestiones delicadas.',
      itemsA: ['180g de yogur griego descremado pasteurizado', '150 ml de leche de coco sin azúcar', '1 cda de coco rallado', '1 cdita de lino molido'],
      itemsE: ['1/3 taza de arándanos frescos'],
      steps: [
        'Colocá la leche de coco, el yogur y el lino en la licuadora.',
        'Sumá los arándanos y el coco rallado.',
        'Licuá 45 segundos hasta que quede homogéneo.',
        'Serví al momento.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Batido de Proteína, Leche de Almendras, Aceite de Coco y Mandarina',
      emoji: '🍊', prepTime: '5 min', calories: 315, protein: 27, carbs: 15, fat: 16, typeA: 76,
      summary: 'Cítrico y cremoso tipo mousse de naranja, activador de tiroides.',
      itemsA: ['1 scoop de proteína isolate vainilla', '220 ml de leche de almendras sin azúcar', '1 cdita de aceite de coco virgen'],
      itemsE: ['1 mandarina chica pelada sin semillas'],
      steps: [
        'Colocá la leche de almendras fría, la proteína y el aceite de coco en la licuadora.',
        'Sumá los gajos de mandarina sin semillas.',
        'Licuá 45 segundos con 2 cubitos de hielo.',
        'Serví inmediatamente.'
      ],
      excited: true, pregnancy: false, liver: true
    },
    {
      title: 'Licuado Verde Suave de Yogur, Pepino, Menta Fresca y Manzana Verde',
      emoji: '🌿', prepTime: '5 min', calories: 300, protein: 19, carbs: 15, fat: 17, typeA: 77,
      summary: 'Ultra refrescante, ayuda a desinflamar el abdomen desde temprano.',
      itemsA: ['170g de yogur griego pasteurizado', '1/2 pepino pelado', '5 hojas de menta fresca', '10 almendras y 150 ml de agua'],
      itemsE: ['1/2 manzana verde'],
      steps: [
        'Licuá el agua fría con el pepino, las almendras y la menta 25 segundos.',
        'Agregá el yogur griego y la media manzana verde.',
        'Procesá 35 segundos hasta quedar espumoso.',
        'Serví frío.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Batido de Ricota, Castañas de Cajú, Vainilla y Durazno Medido',
      emoji: '🍑', prepTime: '5 min', calories: 335, protein: 21, carbs: 16, fat: 20, typeA: 76,
      summary: 'Cremosidad natural de castañas de cajú sin lactosa pesada ni azúcar.',
      itemsA: ['150g de ricota magra pasteurizada', '15g de castañas de cajú', '180 ml de agua fresca', 'Vainilla pura'],
      itemsE: ['1/2 durazno fresco'],
      steps: [
        'Licuá las castañas con el agua fresca 30 segundos para formar una leche cremosa.',
        'Sumá la ricota, la vainilla y el medio durazno.',
        'Procesá 35 segundos más y serví frío.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Batido de Yogur Griego, Cacao Puro, Avellanas y Frutillas',
      emoji: '🌰', prepTime: '5 min', calories: 345, protein: 20, carbs: 15, fat: 22, typeA: 77,
      summary: 'Recuerda al sabor clásico de avellana y cacao pero en versión 100% 3x1.',
      itemsA: ['170g de yogur griego pasteurizado', '15g de avellanas tostadas', '1 cda de cacao amargo puro', '150 ml de leche de almendras'],
      itemsE: ['5 frutillas frescas'],
      steps: [
        'Licuá la leche de almendras con las avellanas y el cacao 30 segundos.',
        'Incorporá el yogur griego y las frutillas.',
        'Procesá 35 segundos más hasta integrar.',
        'Serví enseguida.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Batido Proteico de Chía, Espinaca Baby, Limón y Frambuesas',
      emoji: '🥤', prepTime: '5 min', calories: 315, protein: 26, carbs: 14, fat: 16, typeA: 78,
      summary: 'Mezcla antioxidante que oculta el sabor de la espinaca bajo el toque de frambuesa.',
      itemsA: ['1 scoop de proteína isolate sin azúcar', '1 taza de espinaca baby', '1 cda de semillas de chía', '250 ml de agua fría y gotas de limón'],
      itemsE: ['1/3 taza de frambuesas frescas'],
      steps: [
        'Licuá la espinaca con el agua fría 20 segundos.',
        'Sumá la proteína, la chía, el limón y las frambuesas.',
        'Procesá 40 segundos más y serví con hielo.'
      ],
      excited: true, pregnancy: false, liver: true
    },
    {
      title: 'Batido de Queso Cottage, Canela, Nueces y Manzana Verde',
      emoji: '🍏', prepTime: '5 min', calories: 330, protein: 24, carbs: 16, fat: 18, typeA: 76,
      summary: 'Sabor a strudel bebible con 24g de proteína saciante.',
      itemsA: ['160g de queso cottage pasteurizado', '15g de nueces', '180 ml de leche de almendras', 'Canela de Ceilán'],
      itemsE: ['1/2 manzana verde'],
      steps: [
        'Colocá la leche de almendras, las nueces y la canela en la licuadora y procesá 20 segundos.',
        'Sumá el queso cottage y la media manzana verde.',
        'Licuá 40 segundos hasta que quede suave.',
        'Serví frío con una pizca de canela.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Batido de Yogur Griego, Pistachos, Cardamomo Suave y Pera',
      emoji: '🍐', prepTime: '5 min', calories: 330, protein: 20, carbs: 16, fat: 20, typeA: 76,
      summary: 'Aromático y sofisticado, con grasas monoinsaturadas del pistacho.',
      itemsA: ['170g de yogur griego natural pasteurizado', '15g de pistachos pelados sin sal', '150 ml de leche de almendras', 'Pizca de cardamomo o canela'],
      itemsE: ['1/2 pera fresca'],
      steps: [
        'Procesá la leche de almendras con los pistachos 25 segundos.',
        'Agregá el yogur griego, la media pera y la pizca de especia.',
        'Licuá 35 segundos hasta quedar cremoso.',
        'Serví de inmediato.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Batido de Proteína, Leche de Coco, Cúrcuma y Mango Medido',
      emoji: '🥭', prepTime: '5 min', calories: 320, protein: 26, carbs: 16, fat: 16, typeA: 76,
      summary: 'Batido dorado antiinflamatorio con porción medida de mango.',
      itemsA: ['1 scoop de proteína isolate vainilla', '230 ml de leche de coco sin azúcar', '1/4 cdita de cúrcuma y pizca de canela'],
      itemsE: ['1/3 taza de cubitos de mango fresco'],
      steps: [
        'Colocá la leche de coco fría, la proteína y la cúrcuma en la licuadora.',
        'Sumá el tercio de taza de mango y hielo.',
        'Licuá 45 segundos hasta lograr un batido dorado cremoso.',
        'Serví enseguida.'
      ],
      excited: true, pregnancy: false, liver: true
    },
    {
      title: 'Licuado de Yogur Griego, Pasta de Almendras y Arándanos',
      emoji: '🫐', prepTime: '5 min', calories: 340, protein: 20, carbs: 15, fat: 22, typeA: 77,
      summary: 'Doble suavidad de almendras y yogur griego para nutrir cerebro y músculos.',
      itemsA: ['170g de yogur griego pasteurizado', '1 cda de mantequilla de almendras sin azúcar', '150 ml de agua fresca', 'Vainilla'],
      itemsE: ['1/3 taza de arándanos frescos'],
      steps: [
        'Colocá el agua fresca, el yogur griego y la mantequilla de almendras en la licuadora.',
        'Agregá la vainilla y los arándanos.',
        'Licuá 45 segundos hasta que quede sedoso.',
        'Serví frío.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Batido Nocturno/Matutino Calmante de Ricota, Lino, Coco y Banana Verde Medida',
      emoji: '🥤', prepTime: '5 min', calories: 330, protein: 20, carbs: 17, fat: 19, typeA: 76,
      summary: 'Aporta triptófano y magnesio para arrancar la mañana con calma y enfoque.',
      itemsA: ['150g de ricota descremada pasteurizada', '180 ml de leche de coco sin azúcar', '1 cda de lino molido', 'Canela'],
      itemsE: ['1/3 de banana apenas verde'],
      steps: [
        'Colocá todos los ingredientes en la licuadora con 2 cubitos de hielo.',
        'Licuá 45 segundos a velocidad alta hasta integrar bien.',
        'Serví en vaso grande con canela espolvoreada.',
        'Tomalo despacio disfrutando su textura cremosa.'
      ],
      excited: true, pregnancy: true, liver: true
    }
  ];

  return specs.map((s, idx) => ({
    id: slugifyId('des_bat', idx),
    category: 'desayuno',
    subcategory: 'batidos',
    title: s.title,
    emoji: s.emoji,
    prepTime: s.prepTime,
    calories: s.calories,
    protein: s.protein,
    carbs: s.carbs,
    fat: s.fat,
    typeAPercent: s.typeA,
    typeEPercent: 100 - s.typeA,
    summary: s.summary,
    itemsA: s.itemsA,
    itemsE: s.itemsE,
    instructions: s.steps,
    frankTip: FRANK_TIPS.batidos[idx % FRANK_TIPS.batidos.length],
    excitedFriendly: s.excited,
    pregnancySafe: s.pregnancy,
    liverFriendly: s.liver
  }));
}

function buildJugosVerdesRecipes() {
  const specs = [
    {
      title: 'Jugo Verde Clásico de Frank (Pepino, Apio, Espinaca y Limón) + 2 Huevos Duros',
      emoji: '🥬', prepTime: '8 min', calories: 295, protein: 16, carbs: 15, fat: 18, typeA: 78,
      summary: 'La fórmula insignia de Metabolismo TV acompañada de huevos duros para un desayuno 3x1 completo.',
      itemsA: ['1/2 pepino, 2 ramas de apio, 1 taza de espinaca y jugo de 1/2 limón en 200 ml de agua', '2 huevos duros bien cocidos', '10 almendras'],
      itemsE: ['1/2 manzana verde en el jugo'],
      steps: [
        'Lavá muy bien el pepino, el apio, la espinaca y la media manzana verde.',
        'Licuá con el agua fría y el jugo de limón durante 45 segundos (colar opcional).',
        'Serví el jugo verde recién hecho junto a los 2 huevos duros y las almendras.',
        'Tomá el jugo primero y luego comé la proteína para máxima absorción mineral.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Jugo Verde de Pepino, Lechuga Mantecosa, Limón y Pera + Ricota con Sésamo',
      emoji: '🥒', prepTime: '8 min', calories: 300, protein: 18, carbs: 16, fat: 17, typeA: 77,
      summary: 'Súper suave y calmante para el sistema nervioso excitado.',
      itemsA: ['1/2 pepino, 4 hojas de lechuga mantecosa y jugo de limón en agua', '130g de ricota magra pasteurizada con 1 cdita de sésamo y oliva'],
      itemsE: ['1/2 pera fresca licuada en el jugo'],
      steps: [
        'Lavá cuidadosamente la lechuga, el pepino y la pera.',
        'Licuá con 200 ml de agua fresca y el jugo de limón hasta que quede suave.',
        'Prepará el plato con la ricota rociada con oliva, sésamo y sal marina.',
        'Disfrutá el jugo recién preparado junto a la ricota.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Jugo Verde Hepático de Apio, Pepino, Perejil y Jengibre + Omelette',
      emoji: '🌿', prepTime: '11 min', calories: 320, protein: 20, carbs: 14, fat: 20, typeA: 80,
      summary: 'Fórmula potente para depurar el hígado graso (perfil Cristian; no usar perejil/jengibre concentrado en embarazo).',
      itemsA: ['2 ramas de apio, 1/2 pepino, puñado de perejil, 1 cm de jengibre y limón', 'Omelette de 2 huevos con queso port salut'],
      itemsE: ['1/2 manzana verde en el jugo'],
      steps: [
        'Licuá o pasá por extractor el apio, pepino, perejil, jengibre, manzana verde y limón.',
        'Cociná un omelette rápido de 2 huevos con queso en sartén con aceite de oliva.',
        'Tomá el jugo verde de inmediato para aprovechar sus enzimas vivas.',
        'Completá el desayuno con el omelette caliente.'
      ],
      excited: true, pregnancy: false, liver: true
    },
    {
      title: 'Jugo Verde de Espinaca, Pepino, Menta y Kiwi + Yogur Griego con Nueces',
      emoji: '🥝', prepTime: '7 min', calories: 315, protein: 18, carbs: 16, fat: 19, typeA: 76,
      summary: 'Fresco y aromático gracias a la menta, ideal para mañanas de verano.',
      itemsA: ['1 taza de espinaca, 1/2 pepino y 5 hojas de menta en 200 ml de agua', '150g de yogur griego pasteurizado con 15g de nueces'],
      itemsE: ['1 kiwi pelado licuado en el jugo'],
      steps: [
        'Licuá la espinaca, el pepino, la menta y el kiwi con agua bien fría.',
        'Serví el jugo verde en un vaso alto.',
        'Acompañá con el bowl de yogur griego y nueces partidas.',
        'Disfrutá de un desayuno refrescante y saciante.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Jugo Verde de Acelga Baby, Pepino, Limón y Frutillas + Queso Port Salut',
      emoji: '🍓', prepTime: '7 min', calories: 305, protein: 19, carbs: 14, fat: 18, typeA: 78,
      summary: 'Combinación antioxidante de clorofila y frutos rojos con queso proteico.',
      itemsA: ['4 hojas tiernas de acelga, 1/2 pepino y jugo de limón en agua', '70g de queso port salut pasteurizado + 10 almendras'],
      itemsE: ['5 frutillas frescas licuadas'],
      steps: [
        'Licuá la acelga lavada, el pepino, las frutillas y el limón con 200 ml de agua.',
        'Cortá el queso port salut en cubos y servilo con las almendras.',
        'Tomá el licuado enseguida junto a la proteína.',
        'Hidratate con agua extra después de terminar.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Jugo Verde de Rúcula, Pepino, Limón y Manzana Verde + Huevos Revueltos',
      emoji: '🥗', prepTime: '10 min', calories: 315, protein: 18, carbs: 15, fat: 19, typeA: 78,
      summary: 'El toque amargo de la rúcula estimula suavemente la vesícula y la digestión.',
      itemsA: ['1 taza de rúcula, 1/2 pepino y limón en 200 ml de agua', '2 huevos revueltos bien cocidos con 1 cdita de aceite de oliva'],
      itemsE: ['1/2 manzana verde'],
      steps: [
        'Licuá la rúcula, el pepino y la media manzana con agua fría y limón.',
        'Prepará los 2 huevos revueltos en sartén hasta que estén completamente firmes.',
        'Serví el jugo verde recién hecho y los huevos tibios.',
        'Consumí despacio.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Jugo Verde de Apio, Pepino, Espinaca y Agua de Coco + Pollo Desmechado',
      emoji: '🥥', prepTime: '8 min', calories: 325, protein: 27, carbs: 15, fat: 16, typeA: 78,
      summary: 'Doble dosis de electrolitos naturales (potasio y magnesio) más proteína blanca.',
      itemsA: ['2 ramas de apio, 1/2 pepino y 1 taza de espinaca', '100g de pechuga de pollo cocida con 1/4 palta'],
      itemsE: ['150 ml de agua de coco natural sin azúcar (25% Tipo E)'],
      steps: [
        'Licuá los vegetales verdes con el agua de coco y 50 ml de agua fría.',
        'Serví el pollo desmechado con cubitos de palta y sal marina.',
        'Tomá el jugo verde y disfrutá la proteína a continuación.',
        'Ideal para días de calor o fatiga.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Jugo Verde de Kale Tierno, Pepino, Limón y Pera + Huevos Duros y Oliva',
      emoji: '🥬', prepTime: '8 min', calories: 310, protein: 16, carbs: 16, fat: 19, typeA: 77,
      summary: 'El kale (col rizada) es uno de los vegetales más densos en calcio y vitamina K.',
      itemsA: ['2 hojas tiernas de kale sin tallo, 1/2 pepino y limón en agua', '2 huevos duros con 1 cdita de aceite de oliva y 10 nueces'],
      itemsE: ['1/2 pera fresca en el jugo'],
      steps: [
        'Lavá el kale, retirale la nervadura central y licualo con el pepino, la pera, limón y agua.',
        'Cortá los 2 huevos duros al medio y rocialos con oliva y sal marina.',
        'Serví junto a las nueces y el jugo verde recién preparado.',
        'Bebé pausadamente.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Jugo Verde de Zapallito Crudo, Espinaca, Limón y Manzana + Queso Cottage',
      emoji: '🥒', prepTime: '7 min', calories: 295, protein: 21, carbs: 15, fat: 15, typeA: 78,
      summary: 'El zapallito crudo le aporta una suavidad increíble y casi cero calorías al jugo.',
      itemsA: ['1/2 zapallito verde pelado, 1 taza de espinaca y limón en agua', '150g de queso cottage pasteurizado con 1 cda de semillas de zapallo'],
      itemsE: ['1/2 manzana verde'],
      steps: [
        'Licuá el zapallito, la espinaca, la media manzana verde y el limón con 200 ml de agua.',
        'Serví el queso cottage con las semillas de zapallo y una pizca de sal marina.',
        'Disfrutá el jugo fresco acompañado de la proteína láctea.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Jugo Verde de Brócoli Tierno, Pepino, Limón y Jengibre + Pavo en Rollitos',
      emoji: '🥦', prepTime: '8 min', calories: 310, protein: 26, carbs: 14, fat: 16, typeA: 79,
      summary: 'Potente activador enzimático hepático con pavo magro (perfil Cristian).',
      itemsA: ['3 floretes chicos de brócoli crudo, 1/2 pepino, 1 cm de jengibre y limón', '100g de pechuga de pavo con 30g de queso port salut'],
      itemsE: ['1/2 manzana verde'],
      steps: [
        'Licuá el brócoli, el pepino, la manzana, el jengibre y el limón con 220 ml de agua.',
        'Armá rollitos con las fetas de pavo y el queso.',
        'Tomá el jugo recién licuado y comé los rollitos proteicos.'
      ],
      excited: true, pregnancy: false, liver: true
    },
    {
      title: 'Jugo Verde de Pepino, Espinaca, Albahaca y Ananá Medido + Ricota',
      emoji: '🍍', prepTime: '7 min', calories: 305, protein: 19, carbs: 16, fat: 17, typeA: 77,
      summary: 'Toque aromático de albahaca y frescura tropical sin picos de azúcar.',
      itemsA: ['1/2 pepino, 1 taza de espinaca y 5 hojas de albahaca en agua', '140g de ricota magra pasteurizada con 10 almendras'],
      itemsE: ['1 rodaja fina de ananá natural'],
      steps: [
        'Licuá el pepino, la espinaca, la albahaca y la rodaja de ananá con 200 ml de agua.',
        'Serví la ricota con almendras picadas y una pizca de canela.',
        'Disfrutá ambos juntos para lograr un 3x1 impecable.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Jugo Verde de Apio, Lechuga Criolla, Limón y Arándanos + Huevos Revueltos',
      emoji: '🫐', prepTime: '10 min', calories: 315, protein: 18, carbs: 14, fat: 19, typeA: 79,
      summary: 'Rico en antocianinas protectoras del cerebro y minerales relajantes.',
      itemsA: ['2 ramas de apio, 4 hojas de lechuga criolla y limón en agua', '2 huevos revueltos bien cocidos con 1/4 palta'],
      itemsE: ['1/3 taza de arándanos frescos'],
      steps: [
        'Licuá el apio, la lechuga, los arándanos y el limón con 200 ml de agua fría.',
        'Cociná los 2 huevos revueltos bien firmes y servilos con la palta.',
        'Tomá el jugo verde junto al desayuno proteico.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Jugo Verde de Pepino, Cilantro, Apio y Limón + Merluza a la Plancha',
      emoji: '🐟', prepTime: '13 min', calories: 320, protein: 28, carbs: 13, fat: 16, typeA: 80,
      summary: 'El cilantro ayuda a quelar metales pesados en protocolos de limpieza (perfil Cristian).',
      itemsA: ['1/2 pepino, 2 ramas de apio, 1 puñado de cilantro y limón en agua', '120g de filet de merluza a la plancha con aceite de oliva'],
      itemsE: ['1/2 manzana verde'],
      steps: [
        'Licuá el pepino, apio, cilantro, manzana verde y limón con 200 ml de agua.',
        'Cociná la merluza a la plancha 4 minutos por lado con sal marina y oliva.',
        'Tomá el jugo primero y disfrutá la merluza tibia.'
      ],
      excited: true, pregnancy: false, liver: true
    },
    {
      title: 'Jugo Verde de Espinaca, Pepino, Chía y Mandarina + Yogur Griego',
      emoji: '🍊', prepTime: '6 min', calories: 315, protein: 19, carbs: 16, fat: 18, typeA: 76,
      summary: 'Aporta vitamina C cítrica que multiplica la absorción del hierro de la espinaca.',
      itemsA: ['1 taza de espinaca, 1/2 pepino y 1 cdita de chía en 200 ml de agua', '160g de yogur griego pasteurizado con 10 almendras'],
      itemsE: ['1 mandarina chica pelada sin semillas'],
      steps: [
        'Licuá la espinaca, el pepino y la mandarina con agua fresca.',
        'Sumá las semillas de chía y mezclá con cuchara.',
        'Serví junto al bowl de yogur griego y almendras.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Jugo Verde de Pepino, Berro Fresco, Limón y Pera + Omelette de Claras',
      emoji: '🌿', prepTime: '11 min', calories: 300, protein: 23, carbs: 15, fat: 15, typeA: 78,
      summary: 'El berro es una joya nutricional en antioxidantes (lavarlo con sumo cuidado).',
      itemsA: ['1 taza de berro bien lavado, 1/2 pepino y limón en agua', '1 huevo entero + 3 claras en omelette bien cocido con oliva'],
      itemsE: ['1/2 pera fresca'],
      steps: [
        'Licuá el berro lavado, el pepino, la pera y el limón con 200 ml de agua.',
        'Cociná el omelette de huevo y claras en sartén con aceite de oliva.',
        'Serví ambos recién hechos.'
      ],
      excited: true, pregnancy: false, liver: true
    },
    {
      title: 'Jugo Verde de Pepino, Apio, Limón y Frambuesas + Queso Dambo y Nueces',
      emoji: '🧀', prepTime: '6 min', calories: 335, protein: 18, carbs: 14, fat: 22, typeA: 79,
      summary: 'Sin cocción: en 5 minutos tenés minerales, proteína y grasas saludables.',
      itemsA: ['1/2 pepino, 2 ramas de apio y limón en 200 ml de agua', '60g de queso dambo pasteurizado en cubos + 15g de nueces'],
      itemsE: ['1/3 taza de frambuesas frescas'],
      steps: [
        'Licuá el pepino, el apio, las frambuesas y el limón con agua fría.',
        'Serví el queso dambo en cubitos acompañado de las nueces.',
        'Tomá el jugo fresco junto a los bocados proteicos.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Jugo Verde de Espinaca, Palta, Pepino y Limón + 2 Huevos Duros y Tostada',
      emoji: '🥑', prepTime: '8 min', calories: 345, protein: 16, carbs: 16, fat: 23, typeA: 76,
      summary: 'Un punto de palta vuelve al jugo verde súper cremoso y fácil de tomar.',
      itemsA: ['1 taza de espinaca, 1/2 pepino, 1/4 palta y limón en agua', '2 huevos duros bien cocidos'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Licuá la espinaca, el pepino, el cuarto de palta y el limón con 220 ml de agua fría.',
        'Serví los 2 huevos duros con sal marina y aceite de oliva.',
        'Acompañá con 1 sola tostada integral fina.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Jugo Verde de Repollo Verde, Pepino, Limón y Manzana + Pollo a la Plancha',
      emoji: '🥬', prepTime: '12 min', calories: 325, protein: 28, carbs: 15, fat: 15, typeA: 78,
      summary: 'El repollo verde crudo en jugo es famoso por calmar y reparar la mucosa gástrica.',
      itemsA: ['2 hojas de repollo verde, 1/2 pepino y limón en 200 ml de agua', '110g de pechuga de pollo a la plancha con oliva'],
      itemsE: ['1/2 manzana verde'],
      steps: [
        'Licuá el repollo, el pepino y la media manzana verde con agua fría y limón.',
        'Cociná la pechuga en bifes finos a la plancha 4 minutos por lado.',
        'Tomá el jugo recién hecho y disfrutá la pechuga tibia.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Jugo Verde de Acelga, Pepino, Menta y Durazno Medido + Ricota con Chía',
      emoji: '🍑', prepTime: '7 min', calories: 305, protein: 19, carbs: 16, fat: 17, typeA: 77,
      summary: 'Suave, perfumado y muy fácil de incorporar si recién empezás con los jugos verdes.',
      itemsA: ['3 hojas tiernas de acelga, 1/2 pepino y menta fresca en agua', '140g de ricota magra pasteurizada con 1 cda de chía'],
      itemsE: ['1/2 durazno fresco'],
      steps: [
        'Licuá la acelga lavada, el pepino, la menta y el medio durazno con 200 ml de agua.',
        'Serví la ricota con chía y una pizca de canela.',
        'Tomá el jugo fresco acompañando la ricota.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Jugo Verde de Pepino, Espinaca, Cúrcuma y Limón + Omelette de Queso',
      emoji: '✨', prepTime: '11 min', calories: 330, protein: 21, carbs: 14, fat: 20, typeA: 79,
      summary: 'Combinación antiinflamatoria con toque dorado de cúrcuma y proteína completa.',
      itemsA: ['1/2 pepino, 1 taza de espinaca, 1/4 cdita de cúrcuma y limón en agua', 'Omelette de 2 huevos con 30g de mozzarella pasteurizada'],
      itemsE: ['1/2 manzana verde en el jugo'],
      steps: [
        'Licuá el pepino, la espinaca, la manzana, la cúrcuma y el limón con agua fría.',
        'Prepará el omelette bien cuajado en sartén con aceite de oliva.',
        'Serví ambos al momento.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Jugo Verde de Lechuga Romana, Apio, Limón y Kiwi + Pechuga de Pavo',
      emoji: '🦃', prepTime: '7 min', calories: 300, protein: 25, carbs: 15, fat: 14, typeA: 78,
      summary: 'La lechuga romana tiene lactucario natural que favorece la serenidad del sistema nervioso.',
      itemsA: ['4 hojas de lechuga romana, 2 ramas de apio y limón en agua', '100g de pechuga de pavo horneada + 10 almendras'],
      itemsE: ['1 kiwi chico pelado'],
      steps: [
        'Licuá la lechuga romana, el apio, el kiwi y el limón con 200 ml de agua fría.',
        'Serví las fetas de pavo con las almendras tostadas.',
        'Disfrutá un desayuno ultra liviano y rendidor.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Jugo Verde de Pepino, Espinaca, Limón y Pomelo Rosado + Huevos Duros',
      emoji: '🍊', prepTime: '8 min', calories: 300, protein: 16, carbs: 16, fat: 18, typeA: 77,
      summary: 'El pomelo aporta naringenina depurativa (consultar si tomás medicación específica).',
      itemsA: ['1/2 pepino, 1 taza de espinaca y agua fría', '2 huevos duros con 1/4 palta y aceite de oliva'],
      itemsE: ['1/2 pomelo rosado pelado sin semillas'],
      steps: [
        'Licuá la espinaca, el pepino y el medio pomelo con 180 ml de agua fría.',
        'Serví los 2 huevos duros junto a la palta fileteada y sal marina.',
        'Tomá el jugo recién preparado.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Jugo Verde de Pepino, Apio, Espirulina Suave y Limón + Queso Cottage',
      emoji: '🌊', prepTime: '6 min', calories: 295, protein: 22, carbs: 13, fat: 16, typeA: 81,
      summary: 'Plus mineral con microalga espirulina (perfil Cristian; omitir algas en embarazo).',
      itemsA: ['1/2 pepino, 2 ramas de apio, 1/2 cdita de espirulina y limón en agua', '150g de queso cottage con 10 nueces'],
      itemsE: ['1/3 manzana verde'],
      steps: [
        'Licuá el pepino, apio, manzana verde, espirulina y limón con 220 ml de agua.',
        'Serví el queso cottage con las nueces picadas.',
        'Tomá el jugo verde y luego el bowl proteico.'
      ],
      excited: true, pregnancy: false, liver: true
    },
    {
      title: 'Jugo Verde de Hinojo Fresco, Pepino, Limón y Manzana + Yogur Griego',
      emoji: '🌿', prepTime: '7 min', calories: 310, protein: 19, carbs: 16, fat: 18, typeA: 77,
      summary: 'El hinojo alivia gases e hinchazón abdominal desde primera hora.',
      itemsA: ['1/3 bulbo de hinojo fresco, 1/2 pepino y limón en agua', '160g de yogur griego pasteurizado con 15g de semillas de zapallo'],
      itemsE: ['1/2 manzana verde'],
      steps: [
        'Licuá el hinojo lavado, el pepino, la media manzana verde y el limón con agua.',
        'Serví el yogur griego frío con las semillas de zapallo.',
        'Disfrutá un desayuno ultra digestivo.'
      ],
      excited: true, pregnancy: false, liver: true
    },
    {
      title: 'Jugo Verde de Espinaca, Pepino, Semillas de Lino y Frutillas + Huevos Revueltos',
      emoji: '🍓', prepTime: '10 min', calories: 325, protein: 18, carbs: 14, fat: 21, typeA: 79,
      summary: 'Aporta omega-3 vegetal y proteína de alta calidad en 10 minutos.',
      itemsA: ['1 taza de espinaca, 1/2 pepino y 1 cdita de lino molido en agua', '2 huevos revueltos bien cocidos con queso fresco pasteurizado'],
      itemsE: ['5 frutillas frescas'],
      steps: [
        'Licuá la espinaca, el pepino, las frutillas y el lino con 200 ml de agua.',
        'Cociná los 2 huevos revueltos con cubitos de queso hasta cocción total.',
        'Serví el jugo fresco junto a los huevos calientes.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Jugo Verde de Apio, Pepino, Limón y Ciruela + Trucha a la Plancha',
      emoji: '🐟', prepTime: '13 min', calories: 345, protein: 28, carbs: 15, fat: 18, typeA: 78,
      summary: 'Desayuno de alto rendimiento metabólico para el sistema nervioso excitado.',
      itemsA: ['2 ramas de apio, 1/2 pepino y limón en 200 ml de agua', '120g de filet de trucha cocido a la plancha con oliva'],
      itemsE: ['1 ciruela fresca descarozada en el jugo'],
      steps: [
        'Licuá el apio, el pepino, la ciruela y el limón con agua fría.',
        'Cociná la trucha a la plancha 4 minutos por lado hasta cocción completa.',
        'Tomá el jugo recién hecho y disfrutá la trucha con gotas de limón.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Jugo Verde de Acelga, Pepino, Limón y Pera + Muffins de Huevo',
      emoji: '🧁', prepTime: '8 min', calories: 320, protein: 19, carbs: 16, fat: 19, typeA: 77,
      summary: 'Práctico si ya tenés muffins de huevo horneados en la heladera.',
      itemsA: ['3 hojas de acelga tierna, 1/2 pepino y limón en agua', '2 muffins caseros de huevo y espinaca bien cocidos'],
      itemsE: ['1/2 pera fresca licuada'],
      steps: [
        'Licuá la acelga lavada, el pepino, la media pera y el limón con 200 ml de agua.',
        'Entibiá los 2 muffins de huevo caseros.',
        'Serví todo junto para un desayuno exprés 3x1.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Jugo Verde de Pepino, Espinaca, Albahaca y Arándanos + Ricota al Oliva',
      emoji: '🫐', prepTime: '7 min', calories: 310, protein: 19, carbs: 14, fat: 18, typeA: 78,
      summary: 'Fresco y antioxidante, con ricota salada y un hilo de aceite de oliva.',
      itemsA: ['1/2 pepino, 1 taza de espinaca y 4 hojas de albahaca en agua', '140g de ricota magra pasteurizada con aceite de oliva y orégano'],
      itemsE: ['1/3 taza de arándanos frescos en el jugo'],
      steps: [
        'Licuá el pepino, la espinaca, la albahaca y los arándanos con 200 ml de agua.',
        'Condimentá la ricota con aceite de oliva, sal marina y orégano.',
        'Serví el jugo fresco junto a la ricota.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Jugo Verde de Lechuga, Pepino, Limón y Manzana + Pechuga Grillada',
      emoji: '🍗', prepTime: '12 min', calories: 320, protein: 28, carbs: 15, fat: 15, typeA: 78,
      summary: 'Proteína blanca pura + clorofila líquida para bajar inflamación y activar quema de grasa.',
      itemsA: ['4 hojas de lechuga criolla, 1/2 pepino y limón en agua', '115g de pechuga de pollo a la plancha con 1/4 palta'],
      itemsE: ['1/2 manzana verde en el jugo'],
      steps: [
        'Licuá la lechuga lavada, el pepino, la media manzana verde y el limón con agua fría.',
        'Cociná la pechuga a la plancha 4 minutos por lado y acompañala con el cuarto de palta.',
        'Tomá el jugo recién licuado y comé la proteína tibia.'
      ],
      excited: true, pregnancy: true, liver: true
    },
    {
      title: 'Jugo Verde de Pepino, Apio, Menta y Frutillas + Queso Port Salut y Huevo Duro',
      emoji: '🥚', prepTime: '8 min', calories: 325, protein: 21, carbs: 14, fat: 20, typeA: 79,
      summary: 'Equilibrio perfecto entre frescura mineral y proteína completa de absorción sostenida.',
      itemsA: ['1/2 pepino, 2 ramas de apio y menta fresca en agua', '2 huevos duros + 30g de queso port salut pasteurizado'],
      itemsE: ['5 frutillas frescas licuadas'],
      steps: [
        'Licuá el pepino, el apio, la menta y las frutillas con 200 ml de agua fría.',
        'Serví los huevos duros en mitades junto a los cubitos de queso port salut.',
        'Disfrutá de un desayuno fresco y energizante.'
      ],
      excited: true, pregnancy: true, liver: true
    }
  ];

  return specs.map((s, idx) => ({
    id: slugifyId('des_jugo', idx),
    category: 'desayuno',
    subcategory: 'jugos_verdes',
    title: s.title,
    emoji: s.emoji,
    prepTime: s.prepTime,
    calories: s.calories,
    protein: s.protein,
    carbs: s.carbs,
    fat: s.fat,
    typeAPercent: s.typeA,
    typeEPercent: 100 - s.typeA,
    summary: s.summary,
    itemsA: s.itemsA,
    itemsE: s.itemsE,
    instructions: s.steps,
    frankTip: FRANK_TIPS.jugos_verdes[idx % FRANK_TIPS.jugos_verdes.length],
    excitedFriendly: s.excited,
    pregnancySafe: s.pregnancy,
    liverFriendly: s.liver
  }));
}

function buildEmbarazoSuaveRecipes() {
  // TODAS 100% pregnancySafe: true, excitedFriendly: true, liverFriendly: true
  // Cocción completa garantizada, lácteos pasteurizados, sin cafeína fuerte ni hierbas concentradas
  const specs = [
    {
      title: 'Omelette Bien Cocido de Espinaca y Ricota Pasteurizada con Tostada Fina',
      emoji: '🤰', prepTime: '12 min', calories: 355, protein: 24, carbs: 16, fat: 21, typeA: 76,
      summary: 'Ácido fólico natural de la espinaca, calcio y colina con huevos 100% cuajados.',
      itemsA: ['2 huevos de campo 100% cuajados', '1 taza de espinaca cocida bien lavada', '2 cdas de ricota magra pasteurizada', '1 cdita de aceite de oliva'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Salteá la espinaca bien lavada 2 minutos con aceite de oliva.',
        'Volcá los huevos batidos y cociná tapado a fuego suave hasta que claras y yemas estén completamente firmes.',
        'Rellená con la ricota pasteurizada y plegá el omelette.',
        'Serví tibio junto a 1 sola tostada integral fina.'
      ]
    },
    {
      title: 'Tostada Integral Anti-Náuseas con Palta, Limón y Huevo Duro Firme',
      emoji: '🥑', prepTime: '10 min', calories: 350, protein: 17, carbs: 17, fat: 23, typeA: 75,
      summary: 'Suave, seca y fresca: ideal para mañanas sensibles en el embarazo.',
      itemsA: ['1/2 palta pisada con gotas de limón', '2 huevos duros (10 min de hervor, yema firme)', '1 cdita de semillas de sésamo'],
      itemsE: ['1 rebanada fina de pan integral bien tostado'],
      steps: [
        'Tostá la rebanada de pan integral para que sea súper fácil de digerir.',
        'Untá la palta pisada con una pizca de sal marina y limón suave.',
        'Acomodá las rodajas de huevo duro completamente cocido encima.',
        'Espolvoreá el sésamo para sumar calcio natural.'
      ]
    },
    {
      title: 'Bowl Suave de Yogur Griego Pasteurizado, Chía, Almendras y Manzana Tibia',
      emoji: '🍏', prepTime: '8 min', calories: 325, protein: 20, carbs: 16, fat: 19, typeA: 76,
      summary: 'Aporta probióticos, calcio y pectina de manzana que calma la acidez.',
      itemsA: ['170g de yogur griego natural pasteurizado sin azúcar', '1 cda de semillas de chía hidratadas', '12 almendras picadas', 'Pizca de canela suave'],
      itemsE: ['1/2 manzana verde cocida 4 min al vapor'],
      steps: [
        'Cociná la media manzana pelada en cubitos con 3 cdas de agua hasta que esté tierna.',
        'Serví el yogur griego pasteurizado con la chía hidratada.',
        'Colocá la manzana tibia en un costado del bowl y sumá las almendras.',
        'Comé despacio y sin apuro.'
      ]
    },
    {
      title: 'Pechuga de Pollo Tierna al Vapor con Zapallito Suave y Puré de Batata',
      emoji: '🍗', prepTime: '15 min', calories: 360, protein: 31, carbs: 19, fat: 15, typeA: 75,
      summary: 'Ultra digestivo, sin olores fuertes ni frituras, rico en hierro y proteína limpia.',
      itemsA: ['120g de pechuga de pollo bien cocida al vapor o plancha suave', '1 taza de zapallito verde cocido sin cáscara', '1 cdita de aceite de oliva'],
      itemsE: ['3 cdas de puré de batata cocida'],
      steps: [
        'Cociná la pechuga bien hecha (sin partes rosadas) con una pizca de sal marina.',
        'Cociná el zapallito al vapor hasta que quede bien tierno y rocialo con aceite de oliva.',
        'Serví 3/4 del plato con pollo y zapallito, y 1/4 con el puré de batata tibio.',
        'Acompañá con agua fresca.'
      ]
    },
    {
      title: 'Panquequitos Suaves de Ricota Pasteurizada, Huevo y Coco con Pera Tibia',
      emoji: '🥞', prepTime: '11 min', calories: 340, protein: 20, carbs: 16, fat: 21, typeA: 76,
      summary: 'Dulce natural sin azúcar refinada para cuidar la glucosa gestacional.',
      itemsA: ['2 huevos batidos', '3 cdas de ricota magra pasteurizada', '2 cdas de coco rallado fino sin azúcar', 'Esencia de vainilla'],
      itemsE: ['1/2 pera pelada cocida 3 min en sartén con agua'],
      steps: [
        'Mezclá los huevos, la ricota, el coco rallado y la vainilla.',
        'Cociná 3 panquequitos en sartén tapada 3 minutos por lado hasta que estén 100% cocidos.',
        'Servilos tibios acompañados por la media pera tierna.',
        'Disfrutá un desayuno mimoso y equilibrado.'
      ]
    },
    {
      title: 'Revuelto Bien Cocido de Huevos, Zapallito Rallado y Queso Port Salut',
      emoji: '🥚', prepTime: '11 min', calories: 345, protein: 22, carbs: 15, fat: 21, typeA: 77,
      summary: 'Textura húmeda y suave sin condimentos irritantes para evitar acidez.',
      itemsA: ['2 huevos grandes 100% cuajados', '1 zapallito verde chico rallado', '35g de queso port salut pasteurizado', '1 cdita de aceite de oliva'],
      itemsE: ['2 galletas de arroz integral'],
      steps: [
        'Cociná el zapallito rallado 4 minutos en sartén con aceite de oliva.',
        'Agregá los huevos batidos y revolvé hasta que no quede ningún rastro líquido.',
        'Sumá el queso port salut pasteurizado hasta fundir.',
        'Serví con las 2 galletas de arroz.'
      ]
    },
    {
      title: 'Licuado Nutritivo de Yogur Griego Pasteurizado, Palta, Chía y Arándanos',
      emoji: '🫐', prepTime: '5 min', calories: 330, protein: 19, carbs: 15, fat: 21, typeA: 77,
      summary: 'Rico en omega-3 vegetal, calcio y antioxidantes; fácil de tomar si amanecés con poco apetito.',
      itemsA: ['160g de yogur griego natural pasteurizado', '1/4 palta madura', '1 cda de semillas de chía', '150 ml de leche de almendras sin azúcar'],
      itemsE: ['1/3 taza de arándanos bien lavados'],
      steps: [
        'Lavá cuidadosamente los arándanos bajo agua corriente.',
        'Colocá la leche de almendras, el yogur pasteurizado, la palta y la chía en la licuadora.',
        'Sumá los arándanos y licuá 45 segundos hasta quedar súper suave.',
        'Tomá en sorbos pausados.'
      ]
    },
    {
      title: 'Filet de Merluza Bien Cocido al Vapor con Brócoli Tierno y Papa Chica',
      emoji: '🐟', prepTime: '15 min', calories: 345, protein: 30, carbs: 18, fat: 15, typeA: 75,
      summary: 'Pescado blanco bajo en mercurio con folatos del brócoli para el desarrollo del bebé.',
      itemsA: ['135g de filet de merluza 100% cocido', '1 taza de floretes de brócoli bien cocidos al vapor', '1 cdita de aceite de oliva y limón suave'],
      itemsE: ['1/2 papa chica hervida en cubitos'],
      steps: [
        'Cociná la merluza al vapor 10 minutos hasta que esté totalmente blanca y firme.',
        'Cociná el brócoli y los cubitos de papa al vapor hasta que queden suaves.',
        'Rociá el pescado y el brócoli con aceite de oliva y gotas de limón.',
        'Armá el plato respetando 3/4 Tipo A y 1/4 de papa.'
      ]
    },
    {
      title: 'Tostón de Galleta de Arroz con Ricota Pasteurizada, Palta y Semillas de Zapallo',
      emoji: '🥑', prepTime: '7 min', calories: 335, protein: 17, carbs: 16, fat: 22, typeA: 76,
      summary: 'Crujiente, fresco y cargado de magnesio para prevenir calambres en el embarazo.',
      itemsA: ['120g de ricota descremada pasteurizada', '1/3 palta fileteada', '1 cda de semillas de zapallo', '1 cdita de aceite de oliva'],
      itemsE: ['2 galletas de arroz integral'],
      steps: [
        'Mezclá la ricota con 1 cdita de aceite de oliva y una pizca de sal marina.',
        'Untá las 2 galletas de arroz con la ricota cremosa.',
        'Colocá encima la palta fileteada con gotas de limón y las semillas de zapallo.',
        'Serví enseguida.'
      ]
    },
    {
      title: 'Frittata Suave de Zapallito, Espinaca Cocida y Queso Mozzarella Pasteurizado',
      emoji: '🥧', prepTime: '15 min', calories: 350, protein: 23, carbs: 14, fat: 22, typeA: 78,
      summary: 'Porción cálida y firme al horno o sartén tapada, sin acidez.',
      itemsA: ['2 huevos grandes 100% cuajados', '1/2 taza de zapallito picado cocido', '1/2 taza de espinaca cocida', '40g de mozzarella pasteurizada'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Cociná el zapallito y la espinaca 3 minutos con 1 cdita de oliva.',
        'Mezclá con los huevos batidos y la mozzarella en cubitos.',
        'Cociná en sartén chica tapada 6 minutos por lado hasta cocción completa.',
        'Serví con la tostada integral fina.'
      ]
    },
    {
      title: 'Pudín Suave de Chía con Leche de Almendras, Yogur Pasteurizado y Frutillas',
      emoji: '🍓', prepTime: '5 min', calories: 320, protein: 18, carbs: 15, fat: 20, typeA: 77,
      summary: 'Fibra prebiótica ideal para acompañar el tránsito intestinal durante la gestación.',
      itemsA: ['150g de yogur griego natural pasteurizado', '2 cdas de semillas de chía hidratadas en 100 ml de leche de almendras', '10 almendras picadas'],
      itemsE: ['5 frutillas frescas muy bien lavadas'],
      steps: [
        'Hidratá la chía en la leche de almendras sin azúcar al menos 30 minutos.',
        'Mezclá con el yogur griego pasteurizado y unas gotas de vainilla.',
        'Lavá muy bien las frutillas, cortalas y acomodalas en un costado.',
        'Terminá con las almendras picadas.'
      ]
    },
    {
      title: 'Rollitos Tibios de Pechuga de Pavo Bien Cocida con Queso Crema y Zanahoria',
      emoji: '🦃', prepTime: '9 min', calories: 335, protein: 27, carbs: 16, fat: 17, typeA: 76,
      summary: 'Carne blanca 100% cocida y caliente (evitando fiambres fríos sin recalentar).',
      itemsA: ['110g de pechuga de pavo fresca cocida en láminas', '2 cdas de queso crema descremado pasteurizado', '1/2 zanahoria cocida en bastones', '1 cdita de aceite de oliva'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Cociná las láminas de pechuga de pavo a la plancha hasta que estén bien hechas.',
        'Untalas tibias con el queso crema pasteurizado y enrollalas con los bastones de zanahoria cocida.',
        'Serví ocupando 3/4 del plato.',
        'Acompañá con la tostada integral fina.'
      ]
    },
    {
      title: 'Sopa Crema Matutina Suave de Zapallito y Espinaca con Huevo Duro y Tostada',
      emoji: '🥣', prepTime: '14 min', calories: 330, protein: 18, carbs: 17, fat: 20, typeA: 75,
      summary: 'Reconfortante y calentita para mañanas de invierno o estómagos delicados.',
      itemsA: ['1 taza de crema casera de zapallito y espinaca cocida con oliva', '2 huevos duros picados (10 min de hervor)', '20g de queso rallado pasteurizado'],
      itemsE: ['1 rebanada fina de pan integral tostado en cubitos'],
      steps: [
        'Calentá la sopa crema casera de zapallito y espinaca sin cremas pesadas.',
        'Serví en un tazón hondo y sumá los 2 huevos duros picados y el queso pasteurizado.',
        'Agregá los cubitos de la tostada integral por arriba.',
        'Disfrutá tibia a cucharadas lentas.'
      ]
    },
    {
      title: 'Ricota Pasteurizada Batida con Pera Cocida, Nueces y Avena Medida',
      emoji: '🍐', prepTime: '9 min', calories: 345, protein: 21, carbs: 18, fat: 20, typeA: 75,
      summary: 'Desayuno suave con calcio, omega-3 de nueces y fibra soluble.',
      itemsA: ['150g de ricota magra pasteurizada', '15g de nueces partidas', 'Canela suave y vainilla'],
      itemsE: ['1/2 pera cocida + 1 cda de avena cocida'],
      steps: [
        'Cociná la media pera en cubos con la cucharada de avena y agua 5 minutos.',
        'Batí la ricota pasteurizada con vainilla y servila en un bowl.',
        'Colocá la pera tibia con avena en un borde y sumá las nueces.',
        'Serví enseguida.'
      ]
    },
    {
      title: 'Omelette Fino de Claras y Huevo con Brócoli Tierno y Queso Cuartirolo',
      emoji: '🥦', prepTime: '12 min', calories: 340, protein: 26, carbs: 14, fat: 19, typeA: 78,
      summary: 'Rico en proteína y ácido fólico, con cocción pareja y fácil digestión.',
      itemsA: ['2 huevos enteros + 1 clara 100% cuajados', '3/4 taza de brócoli cocido al vapor picado', '35g de queso cuartirolo pasteurizado', '1 cdita de aceite de oliva'],
      itemsE: ['2 galletas de arroz integral'],
      steps: [
        'Mezclá los huevos y la clara con el brócoli tierno picado y sal marina.',
        'Cociná en sartén tapada a fuego mínimo 5 minutos y luego 3 minutos del otro lado.',
        'Colocá el queso cuartirolo hasta fundir.',
        'Serví acompañado por las 2 galletas de arroz.'
      ]
    },
    {
      title: 'Trucha Bien Cocida a la Plancha con Palta y Galletas de Arroz',
      emoji: '🐟', prepTime: '13 min', calories: 375, protein: 28, carbs: 15, fat: 22, typeA: 78,
      summary: 'DHA natural fundamental para el cerebro y la visión del bebé, con bajo mercurio.',
      itemsA: ['125g de trucha fresca 100% cocida a la plancha', '1/3 palta en láminas con limón', '1 taza de hojas de espinaca cocidas al vapor'],
      itemsE: ['2 galletas de arroz integral'],
      steps: [
        'Cociná la trucha a la plancha 4 a 5 minutos por lado hasta cocción completa.',
        'Salteá o cociná al vapor la espinaca bien lavada.',
        'Emplatá la trucha con la espinaca y la palta.',
        'Completá el 25% Tipo E con las 2 galletas de arroz.'
      ]
    },
    {
      title: 'Panqueque de Harina de Almendras y Huevo Bien Cocido con Yogur y Durazno',
      emoji: '🍑', prepTime: '11 min', calories: 350, protein: 19, carbs: 16, fat: 23, typeA: 76,
      summary: 'Dulce natural sin harinas refinadas, suave y muy rendidor.',
      itemsA: ['2 huevos enteros bien cocidos', '3 cdas de harina de almendras', '2 cdas de yogur griego pasteurizado', 'Vainilla'],
      itemsE: ['1/2 durazno pelado en cubitos'],
      steps: [
        'Mezclá los huevos, la harina de almendras, 1 cda de yogur y vainilla.',
        'Cociná en sartén antiadherente tapada 3 minutos por lado hasta estar totalmente firme.',
        'Serví con la otra cucharada de yogur encima y el medio durazno.',
        'Disfrutá tibio.'
      ]
    },
    {
      title: 'Huevos Duros Pisados con Palta y Aceite de Oliva sobre Pan de Centeno',
      emoji: '🥪', prepTime: '9 min', calories: 365, protein: 18, carbs: 17, fat: 24, typeA: 75,
      summary: 'Pasta cremosa 100% segura (sin mayonesa casera con huevo crudo).',
      itemsA: ['2 huevos duros (10 min de hervor) pisados', '1/2 palta pisada', '1 cdita de aceite de oliva y limón suave'],
      itemsE: ['1 rebanada fina de pan de centeno tostado'],
      steps: [
        'Pisá los 2 huevos duros con la palta, el aceite de oliva y una pizca de sal marina.',
        'Untá generosamente sobre la tostada fina de centeno.',
        'Colocá el excedente de la pasta al costado con rodajas de pepino pelado.',
        'Serví fresco.'
      ]
    },
    {
      title: 'Muffins Horneados de Pollo Desmechado, Huevo y Zapallito con Mandarina',
      emoji: '🧁', prepTime: '18 min', calories: 350, protein: 27, carbs: 15, fat: 19, typeA: 77,
      summary: 'Prácticos para tener en la heladera y comer en 1 minuto si aparece hambre repentina.',
      itemsA: ['2 huevos batidos', '70g de pechuga de pollo cocida desmechada', '1/2 taza de zapallito rallado', '25g de mozzarella pasteurizada'],
      itemsE: ['1 mandarina chica en gajos'],
      steps: [
        'Mezclá los huevos con el pollo, el zapallito escurrido y la mozzarella.',
        'Repartí en 3 moldes de silicona y horneá 16 minutos a 180°C hasta cocción interna total.',
        'Dejá entibiar y serví junto a la mandarina fresca.',
        'Excelente balance de proteína y vitamina C.'
      ]
    },
    {
      title: 'Yogur Griego Pasteurizado con Semillas de Sésamo, Pistachos y Kiwi',
      emoji: '🥝', prepTime: '5 min', calories: 325, protein: 20, carbs: 15, fat: 20, typeA: 77,
      summary: 'Alto en calcio, vitamina C y fibra suave para la mañana.',
      itemsA: ['170g de yogur griego natural pasteurizado', '1 cdita de semillas de sésamo integral', '15g de pistachos pelados sin sal'],
      itemsE: ['1 kiwi chico pelado y fileteado'],
      steps: [
        'Serví el yogur griego pasteurizado en un bowl.',
        'Espolvoreá el sésamo y los pistachos picados.',
        'Acomodá las rodajas de kiwi en un cuadrante del bowl.',
        'Consumí fresco.'
      ]
    },
    {
      title: 'Tortilla Tierna de Acelga Cocida, Huevo Firme y Queso Port Salut',
      emoji: '🥬', prepTime: '14 min', calories: 345, protein: 23, carbs: 15, fat: 21, typeA: 77,
      summary: 'Hierro vegetal, folatos y proteína completa con cocción suave.',
      itemsA: ['2 huevos enteros 100% cuajados', '1 taza de hojas de acelga cocidas y picadas', '40g de queso port salut pasteurizado', '1 cdita de aceite de oliva'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Mezclá la acelga bien cocida y escurrida con los huevos batidos y el queso en cubitos.',
        'Cociná en sartén antiadherente tapada 5 minutos de cada lado a fuego bajo.',
        'Verificá que quede bien firme en el centro.',
        'Serví con 1 tostada integral fina.'
      ]
    },
    {
      title: 'Pollo al Limón Suave con Puré de Zapallito y Arroz Yamaní Medido',
      emoji: '🍗', prepTime: '15 min', calories: 365, protein: 31, carbs: 19, fat: 16, typeA: 75,
      summary: 'Plato tibio súper noble para estómagos que rechazan lo frío por la mañana.',
      itemsA: ['120g de pechuga de pollo en tiras bien cocidas', '1 taza de zapallito hervido pisado con aceite de oliva', 'Gotas de limón suave'],
      itemsE: ['3 cdas de arroz yamaní bien cocido'],
      steps: [
        'Cociná las tiras de pechuga a la plancha hasta que estén completamente cocidas.',
        'Pisá el zapallito cocido con aceite de oliva y sal marina.',
        'Emplatá 3/4 con el pollo y el puré verde, y 1/4 con el arroz yamaní.',
        'Serví tibio.'
      ]
    },
    {
      title: 'Queso Cottage Pasteurizado con Nueces, Chía y Frutillas Bien Lavadas',
      emoji: '🍓', prepTime: '5 min', calories: 315, protein: 23, carbs: 14, fat: 18, typeA: 78,
      summary: 'Rápido, liviano y con 23g de proteína para sostener la energía toda la mañana.',
      itemsA: ['160g de queso cottage pasteurizado', '15g de nueces partidas', '1 cdita de semillas de chía'],
      itemsE: ['5 frutillas frescas muy bien lavadas y fileteadas'],
      steps: [
        'Lavá muy bien las frutillas bajo chorro de agua segura y filetealas.',
        'Colocá el queso cottage frío en un bowl.',
        'Sumá las nueces y las semillas de chía.',
        'Acomodá las frutillas en un borde del bowl.'
      ]
    },
    {
      title: 'Batido Suave de Leche de Almendras, Ricota Pasteurizada, Vainilla y Banana Verde',
      emoji: '🥤', prepTime: '5 min', calories: 325, protein: 20, carbs: 17, fat: 18, typeA: 76,
      summary: 'Potasio y calcio en un batido cremoso que calma el estómago al instante.',
      itemsA: ['150g de ricota magra pasteurizada', '180 ml de leche de almendras sin azúcar', '10 almendras y extracto de vainilla'],
      itemsE: ['1/3 de banana apenas verde'],
      steps: [
        'Colocá todos los ingredientes en la licuadora.',
        'Procesá 45 segundos hasta obtener una bebida lisa y sin grumos.',
        'Serví en vaso grande y tomá despacio.'
      ]
    },
    {
      title: 'Budincito Horneado de Huevo, Calabaza Controlada y Ricota Pasteurizada',
      emoji: '🥧', prepTime: '18 min', calories: 335, protein: 22, carbs: 17, fat: 19, typeA: 75,
      summary: 'Suave, naturalmente dulzón y perfecto para el primer o tercer trimestre.',
      itemsA: ['2 huevos grandes', '120g de ricota magra pasteurizada', '1 cdita de aceite de oliva y nuez moscada'],
      itemsE: ['3 cdas de puré de calabaza horneada'],
      steps: [
        'Mezclá los huevos, la ricota, el puré de calabaza y una pizca de nuez moscada.',
        'Volcá en cazuela aceitada y horneá 16 minutos a 180°C hasta que cuaje por completo.',
        'Dejá entibiar 3 minutos y serví.'
      ]
    },
    {
      title: 'Tostada Integral con Queso Port Salut Fundido, Tomate Pelado y Palta',
      emoji: '🧀', prepTime: '9 min', calories: 360, protein: 18, carbs: 17, fat: 23, typeA: 76,
      summary: 'Tomate pelado sin semillas para cero acidez, combinado con calcio y palta.',
      itemsA: ['45g de queso port salut pasteurizado', '1/3 palta fileteada', '1/2 tomate pelado sin semillas en rodajas', '1 huevo duro al costado'],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      steps: [
        'Fundí el queso port salut sobre la tostada integral en horno o sartén tapada.',
        'Agregá el tomate pelado y las láminas de palta con una pizca de sal marina.',
        'Serví acompañado del huevo duro bien cocido para completar la proteína.'
      ]
    },
    {
      title: 'Lenguado Bien Cocido al Limón con Chauchas Tiernas y Batata al Horno',
      emoji: '🐟', prepTime: '15 min', calories: 345, protein: 30, carbs: 18, fat: 15, typeA: 75,
      summary: 'Pescado blanco ultra seguro y tierno con minerales esenciales.',
      itemsA: ['135g de filet de lenguado 100% cocido', '1 taza de chauchas verdes bien cocidas al vapor', '1 cdita de aceite de oliva y limón suave'],
      itemsE: ['3 rodajas finas de batata cocida'],
      steps: [
        'Cociná el lenguado a la plancha tapada 4 minutos por lado hasta cocción total.',
        'Serví junto a las chauchas tiernas con aceite de oliva.',
        'Acompañá en el cuadrante Tipo E con las rodajas de batata.'
      ]
    },
    {
      title: 'Crep Sin Harina de Huevo Bien Cocido Relleno de Yogur Griego y Arándanos',
      emoji: '🌯', prepTime: '9 min', calories: 325, protein: 21, carbs: 14, fat: 19, typeA: 78,
      summary: 'Liviano y dulce sin azúcar agregada, ideal para mantener glucemia estable.',
      itemsA: ['2 huevos batidos con 2 cdas de leche de almendras', '120g de yogur griego pasteurizado', '10 almendras picadas y vainilla'],
      itemsE: ['1/3 taza de arándanos bien lavados'],
      steps: [
        'Cociná 2 creps finitos de huevo en sartén antiadherente 2 minutos por lado hasta cocción completa.',
        'Rellená con el yogur griego pasteurizado y las almendras.',
        'Serví con los arándanos lavados al costado.'
      ]
    },
    {
      title: 'Bowl Calentito de Pollo Desmechado, Espinaca Cocida, Palta y Choclo',
      emoji: '🥗', prepTime: '11 min', calories: 370, protein: 30, carbs: 18, fat: 19, typeA: 76,
      summary: 'Rico en hierro, ácido fólico y potasio en un solo plato colorido.',
      itemsA: ['115g de pechuga de pollo bien cocida desmechada', '1 taza de espinaca cocida', '1/3 palta en cubos', '1 cdita de aceite de oliva'],
      itemsE: ['3 cdas de granos de choclo cocidos'],
      steps: [
        'Calentá el pollo desmechado con la espinaca cocida y 1 cdita de aceite de oliva.',
        'Serví en un bowl y sumá los cubos de palta fresca.',
        'Colocá las 3 cucharadas de choclo en un borde (25% Tipo E).'
      ]
    },
    {
      title: 'Copa Cremosa de Ricota Pasteurizada, Coco, Semillas de Lino y Durazno',
      emoji: '🍑', prepTime: '6 min', calories: 330, protein: 20, carbs: 16, fat: 20, typeA: 76,
      summary: 'Aroma suave y textura sedosa, excelente para empezar el día hidratada y nutrida.',
      itemsA: ['160g de ricota magra pasteurizada', '1 cda de coco rallado sin azúcar', '1 cda de lino molido', '10 almendras picadas'],
      itemsE: ['1/2 durazno pelado en cubitos'],
      steps: [
        'Batí la ricota con 2 cdas de leche de almendras y vainilla hasta que quede cremosa.',
        'Incorporá el lino molido y serví en copa o bowl.',
        'Colocá el medio durazno pelado y coroná con coco rallado y almendras.'
      ]
    }
  ];

  return specs.map((s, idx) => ({
    id: slugifyId('des_emb', idx),
    category: 'desayuno',
    subcategory: 'embarazo_suave',
    title: s.title,
    emoji: s.emoji,
    prepTime: s.prepTime,
    calories: s.calories,
    protein: s.protein,
    carbs: s.carbs,
    fat: s.fat,
    typeAPercent: s.typeA,
    typeEPercent: 100 - s.typeA,
    summary: s.summary,
    itemsA: s.itemsA,
    itemsE: s.itemsE,
    instructions: s.steps,
    frankTip: FRANK_TIPS.embarazo_suave[idx % FRANK_TIPS.embarazo_suave.length],
    excitedFriendly: true,
    pregnancySafe: true,
    liverFriendly: true
  }));
}

function buildOtherMealsRecipes() {
  return [
    // ==========================================
    // ALMUERZOS 3x1 (12 recetas: 4 originales + 8 nuevas Excitado/Embarazo)
    // ==========================================
    {
      id: 'rec_almuerzo_1',
      category: 'almuerzo',
      subcategory: null,
      title: 'Pechuga a las Hierbas con Ensalada César Metabólica y Puré Rústico',
      emoji: '🍗',
      prepTime: '20 min',
      calories: 490,
      protein: 44,
      carbs: 22,
      fat: 24,
      typeAPercent: 75,
      typeEPercent: 25,
      summary: 'Pechuga tierna y jugosa con hojas verdes crujientes y una porción justa de puré de batata o calabaza.',
      itemsA: [
        '180g de pechuga de pollo marinada con orégano y limón',
        '2 tazas de lechuga romana o criolla fresca',
        '30g de queso parmesano pasteurizado en lascas finas',
        'Aderezo a base de yogur griego natural pasteurizado, aceite de oliva y mostaza suave'
      ],
      itemsE: [
        '1/2 taza pequeña de puré de batata o calabaza asada (1/4 del plato)'
      ],
      instructions: [
        'Cociná la pechuga de pollo a la plancha a fuego medio 6 minutos por lado hasta cocción completa.',
        'Lavá y cortá la lechuga romana en trozos grandes y mezclala con el aderezo de yogur, oliva y parmesano.',
        'Herví o asá la batata o calabaza y pisala con una pizca de aceite de oliva y nuez moscada.',
        'Armá el plato: llená 3/4 partes con el pollo en rodajas y la ensalada (Tipo A), y el 1/4 restante con el puré (Tipo E).'
      ],
      frankTip: 'En el almuerzo, masticar despacio y comer primero la proteína y las verduras facilita una digestión ligera y mantiene la insulina baja.',
      excitedFriendly: true,
      pregnancySafe: true,
      liverFriendly: true
    },
    {
      id: 'rec_almuerzo_2',
      category: 'almuerzo',
      subcategory: null,
      title: 'Bife de Lomo con Salteado de Vegetales al Wok y Arroz Integral',
      emoji: '🥩',
      prepTime: '18 min',
      calories: 520,
      protein: 46,
      carbs: 24,
      fat: 26,
      typeAPercent: 75,
      typeEPercent: 25,
      summary: 'Carne vacuna rica en hierro y zinc con brócoli, morrones salteados y una porción medida de arroz.',
      itemsA: [
        '180g de bife de lomo, cuadril o bife angosto bien cocido',
        '1 taza de floretes de brócoli al vapor',
        '1 taza de morrones rojos, cebolla morada y zapallitos salteados al wok',
        '1 cucharada de aceite de oliva virgen extra'
      ],
      itemsE: [
        '3 cucharadas soperas colmadas (1/4 plato) de arroz integral o yamaní'
      ],
      instructions: [
        'Salteá los vegetales en un wok o sartén bien caliente con aceite de oliva y sal hasta que queden al dente.',
        'Cociná el bife a la plancha bien caliente hasta el punto deseado (bien cocido si estás embarazada).',
        'Serví el arroz integral en un solo cuadrante del plato (1/4).',
        'Completá el resto del plato con la carne cortada en tiras y el abundante salteado de vegetales.'
      ],
      frankTip: 'El brócoli contiene sulforafano y clorofila que ayudan al hígado a desintoxicar y mejorar la respuesta metabólica a la insulina.',
      excitedFriendly: false,
      pregnancySafe: true,
      liverFriendly: true
    },
    {
      id: 'rec_almuerzo_3',
      category: 'almuerzo',
      subcategory: null,
      title: 'Filet de Pescado con Espárragos Grillados, Tomates y Papa al Horno',
      emoji: '🐟',
      prepTime: '22 min',
      calories: 460,
      protein: 38,
      carbs: 21,
      fat: 23,
      typeAPercent: 75,
      typeEPercent: 25,
      summary: 'Pescado liviano de rápida asimilación con espárragos depurativos y papines con piel al romero.',
      itemsA: [
        '200g de filet de merluza, lenguado o salmón fresco bien cocido',
        '1 manojo de espárragos verdes grillados con ajo picado suave',
        '1 taza de tomates cherry asados con orégano y aceite de oliva'
      ],
      itemsE: [
        '1 papa chica al horno con piel cortada en gajos y pimentón dulce'
      ],
      instructions: [
        'Horneá la papa chica en gajos con piel rociada con oliva y pimentón a 200°C por 20 minutos.',
        'En una sartén con oliva dorá los espárragos y los tomates cherry por 5 minutos.',
        'Cociná el filet de pescado a la plancha vuelta y vuelta con gotas de limón hasta cocción total.',
        'Distribuí el pescado, los espárragos y los tomates en 3/4 del plato y los gajos de papa en el 1/4 restante.'
      ],
      frankTip: 'Comer la papa con piel conserva su fibra y reduce su índice glucémico. El pescado blanco es la proteína más amigable para el sistema nervioso excitado.',
      excitedFriendly: true,
      pregnancySafe: true,
      liverFriendly: true
    },
    {
      id: 'rec_almuerzo_4',
      category: 'almuerzo',
      subcategory: null,
      title: 'Guisado de Pollo y Vegetales Sin Almidón con Porción de Mandioca o Arroz',
      emoji: '🍲',
      prepTime: '25 min',
      calories: 440,
      protein: 38,
      carbs: 24,
      fat: 18,
      typeAPercent: 75,
      typeEPercent: 25,
      summary: 'Plato tradicional reconfortante donde los vegetales verdes y el pollo forman la base y el almidón se limita.',
      itemsA: [
        '180g de cubos de pechuga o muslo de pollo sin piel',
        '1 taza de zapallitos verdes cortados en cubos',
        '1/2 taza de zanahoria en rodajas finas',
        '1 taza de salsa de tomates naturales triturados con cebolla y apio'
      ],
      itemsE: [
        '1 trozo chico de mandioca hervida o 1/4 taza de arroz cocido'
      ],
      instructions: [
        'Dorá el pollo en cubos con una pizca de pimentón, comino suave y sal marina.',
        'Agregá la cebolla, el apio, los zapallitos y la zanahoria picada.',
        'Incorporá la salsa de tomate natural y cociná tapado a fuego lento durante 15 minutos.',
        'Serví 3/4 del plato con el guisado de pollo y verduras, y 1/4 con la mandioca o el arroz.'
      ],
      frankTip: 'Al reemplazar la mayor parte de la papa y el arroz del guiso por zapallitos y apio, obtenés el mismo sabor con una fracción de la glucosa.',
      excitedFriendly: true,
      pregnancySafe: true,
      liverFriendly: true
    },
    {
      id: 'rec_almuerzo_5',
      category: 'almuerzo',
      subcategory: null,
      title: 'Zapallitos Redondos Rellenos de Pollo, Espinaca y Queso con Arroz Yamaní',
      emoji: '🥒',
      prepTime: '28 min',
      calories: 455,
      protein: 40,
      carbs: 22,
      fat: 20,
      typeAPercent: 76,
      typeEPercent: 24,
      summary: 'Clásico casero argentino en formato 3x1, súper suave para el hígado y el embarazo.',
      itemsA: [
        '2 zapallitos redondos ahuecados y cocidos',
        '170g de pechuga de pollo picada y salteada con cebolla y espinaca',
        '40g de queso port salut pasteurizado gratinado',
        '1 cdita de aceite de oliva'
      ],
      itemsE: ['3 cdas soperas de arroz yamaní cocido'],
      instructions: [
        'Herví los zapallitos enteros 8 minutos, cortalos al medio y ahuecalos.',
        'Salteá el pollo con la pulpa del zapallito, espinaca y cebolla hasta cocción total.',
        'Rellená las mitades, cubrí con queso port salut y gratiná 10 minutos al horno.',
        'Serví acompañado por 3 cucharadas de arroz yamaní en 1/4 del plato.'
      ],
      frankTip: 'Los zapallitos rellenos te permiten comer abundante volumen de alimento Tipo A con muy poca carga glucémica.',
      excitedFriendly: true,
      pregnancySafe: true,
      liverFriendly: true
    },
    {
      id: 'rec_almuerzo_6',
      category: 'almuerzo',
      subcategory: null,
      title: 'Wok de Pechuga de Pavo, Brócoli, Chauchas y Zuchini con Batata al Horno',
      emoji: '🥦',
      prepTime: '20 min',
      calories: 450,
      protein: 42,
      carbs: 23,
      fat: 19,
      typeAPercent: 75,
      typeEPercent: 25,
      summary: 'Salteado verde de alta densidad mineral para calmar el sistema nervioso excitado.',
      itemsA: [
        '180g de pechuga de pavo en tiras',
        '1 taza de brócoli y 1 taza de chauchas verdes y zapallito',
        '1 cda de aceite de oliva y semillas de sésamo'
      ],
      itemsE: ['4 cubos medianos de batata horneada con romero'],
      instructions: [
        'Salteá las tiras de pavo 6 minutos en sartén con aceite de oliva hasta cocción completa.',
        'Agregá el brócoli, las chauchas y el zapallito y cociná 5 minutos al dente.',
        'Espolvoreá semillas de sésamo y sal marina.',
        'Serví junto a los cubos de batata ocupando solo 1/4 del plato.'
      ],
      frankTip: 'El pavo es rico en triptófano y sumamente magro, ideal para evitar pesadez después del mediodía.',
      excitedFriendly: true,
      pregnancySafe: true,
      liverFriendly: true
    },
    {
      id: 'rec_almuerzo_7',
      category: 'almuerzo',
      subcategory: null,
      title: 'Milanesas de Merluza al Horno con Semillas, Ensalada Verde y Puré de Calabaza',
      emoji: '🐟',
      prepTime: '22 min',
      calories: 465,
      protein: 38,
      carbs: 22,
      fat: 22,
      typeAPercent: 75,
      typeEPercent: 25,
      summary: 'Crocantes por fuera con rebozado de avena y sésamo al horno, cero fritura.',
      itemsA: [
        '190g de filet de merluza pasado por huevo y sésamo',
        '2 tazas de ensalada de rúcula, pepino y palta con aceite de oliva y limón'
      ],
      itemsE: ['2 cdas de avena fina en el rebozado + 1/3 taza de puré de calabaza'],
      instructions: [
        'Pasá los filetes de merluza por huevo batido y luego por una mezcla de sésamo y 2 cdas de avena.',
        'Horneá sobre placa aceitada con oliva 15 minutos a 200°C hasta dorar y cocinar bien por dentro.',
        'Armá la ensalada fresca de rúcula, pepino y palta.',
        'Serví con la porción chica de puré de calabaza.'
      ],
      frankTip: 'Evitar aceites refinados y frituras protege al hígado y evita la inflamación celular silenciosa.',
      excitedFriendly: true,
      pregnancySafe: true,
      liverFriendly: true
    },
    {
      id: 'rec_almuerzo_8',
      category: 'almuerzo',
      subcategory: null,
      title: 'Pollo al Horno con Limón, Berenjenas Asadas, Morrón y Quinoa Medida',
      emoji: '🍗',
      prepTime: '30 min',
      calories: 480,
      protein: 43,
      carbs: 23,
      fat: 21,
      typeAPercent: 76,
      typeEPercent: 24,
      summary: 'Bandeja completa al horno: fácil, sabrosa y pensada para cocinar para dos.',
      itemsA: [
        '180g de pechuga o pata-muslo sin piel bien cocida',
        '1.5 tazas de berenjena, morrón y cebolla asados con oliva y orégano',
        'Jugo de limón fresco'
      ],
      itemsE: ['3 cdas colmadas de quinoa bien lavada y cocida'],
      instructions: [
        'Horneá el pollo sin piel junto a los vegetales cortados en cubos con oliva y limón durante 28 minutos.',
        'Verificá que el pollo esté completamente cocido y dorado.',
        'Serví 3/4 del plato con el pollo y los vegetales asados.',
        'Agregá las 3 cucharadas de quinoa en el cuadrante Tipo E.'
      ],
      frankTip: 'La quinoa en porción medida aporta fibra y aminoácidos sin sobrecargar de almidón tu plato 3x1.',
      excitedFriendly: true,
      pregnancySafe: true,
      liverFriendly: true
    },
    {
      id: 'rec_almuerzo_9',
      category: 'almuerzo',
      subcategory: null,
      title: 'Trucha al Papillote con Espinaca, Tomates Cherry y Papa Natural con Piel',
      emoji: '🐟',
      prepTime: '22 min',
      calories: 470,
      protein: 39,
      carbs: 21,
      fat: 23,
      typeAPercent: 76,
      typeEPercent: 24,
      summary: 'Omega-3 intacto y sabor limpio en paquete al horno, ideal para embarazo y excitado.',
      itemsA: [
        '190g de trucha fresca despinada',
        '1.5 tazas de espinaca y tomates cherry con oliva y limón'
      ],
      itemsE: ['3 rodajas de papa hervida con piel y perejil'],
      instructions: [
        'Envolvé la trucha en papel manteca o aluminio con tomates cherry, espinaca, limón y oliva.',
        'Horneá 18 minutos a 190°C hasta que el pescado esté bien cocido.',
        'Serví con sus propios jugos aromáticos.',
        'Acompañá con 3 rodajas de papa con piel como 1/4 del plato.'
      ],
      frankTip: 'Cocinar al papillote evita oxidar las grasas omega-3 del pescado y conserva todos los minerales.',
      excitedFriendly: true,
      pregnancySafe: true,
      liverFriendly: true
    },
    {
      id: 'rec_almuerzo_10',
      category: 'almuerzo',
      subcategory: null,
      title: 'Bowl Completo 3x1 de Pollo Grillado, Palta, Huevo Duro, Rúcula y Choclo',
      emoji: '🥗',
      prepTime: '15 min',
      calories: 485,
      protein: 44,
      carbs: 21,
      fat: 23,
      typeAPercent: 76,
      typeEPercent: 24,
      summary: 'Ensalada tibia completa de alto poder saciante para almuerzos ágiles.',
      itemsA: [
        '160g de pechuga grillada en tiras',
        '1 huevo duro bien cocido',
        '1/2 palta y 2 tazas de rúcula y espinaca',
        '1 cda de aceite de oliva y limón'
      ],
      itemsE: ['4 cdas de granos de choclo amarillo cocidos'],
      instructions: [
        'Cociná la pechuga a la plancha con limón y orégano y cortala en tiras.',
        'Armá la base abundante de hojas verdes con aceite de oliva.',
        'Sumá el pollo tibio, la palta en cubos y el huevo duro en cuartos.',
        'Colocá el choclo en un solo borde respetando el 25% Tipo E.'
      ],
      frankTip: 'Un bowl verde con proteína real y grasas saludables te mantiene enfocado toda la tarde sin sueño pos-almuerzo.',
      excitedFriendly: true,
      pregnancySafe: true,
      liverFriendly: true
    },
    {
      id: 'rec_almuerzo_11',
      category: 'almuerzo',
      subcategory: null,
      title: 'Pastel Liviano de Pollo y Coliflor Gratinado con Ensalada Fresca',
      emoji: '🥧',
      prepTime: '28 min',
      calories: 460,
      protein: 41,
      carbs: 20,
      fat: 22,
      typeAPercent: 78,
      typeEPercent: 22,
      summary: 'Versión 3x1 del pastel de papas usando puré de coliflor + poquito de calabaza.',
      itemsA: [
        '180g de pechuga de pollo picada salteada con morrón y cebolla',
        '1.5 tazas de puré de coliflor con oliva y nuez moscada',
        '30g de queso mozzarella pasteurizado',
        'Ensalada verde de acompañamiento'
      ],
      itemsE: ['1/3 taza de puré de calabaza mezclado en la cubierta'],
      instructions: [
        'Salteá el pollo picado con cebolla y morrón hasta que esté bien cocido y disponelo en una fuente.',
        'Cubrí con el puré mezclado de coliflor (mayoría) y calabaza (1/4), y sumá mozzarella.',
        'Gratiná 12 minutos al horno hasta dorar.',
        'Serví con ensalada verde fresca con oliva y limón.'
      ],
      frankTip: 'Mezclar coliflor con una pequeña parte de calabaza reduce drásticamente el almidón manteniendo una textura cremosa irresistible.',
      excitedFriendly: true,
      pregnancySafe: true,
      liverFriendly: true
    },
    {
      id: 'rec_almuerzo_12',
      category: 'almuerzo',
      subcategory: null,
      title: 'Cazuela Liviana de Brótola, Zapallito, Tomate y Lentejas Medidas',
      emoji: '🍲',
      prepTime: '24 min',
      calories: 455,
      protein: 39,
      carbs: 24,
      fat: 18,
      typeAPercent: 75,
      typeEPercent: 25,
      summary: 'Pescado blanco + vegetales + porción justa de lentejas ricas en hierro y ácido fólico.',
      itemsA: [
        '170g de brótola en trozos grandes',
        '1 taza de zapallito en cubos y 1 taza de tomate natural triturado',
        '1 cda de aceite de oliva y laurel'
      ],
      itemsE: ['3 cdas soperas de lentejas bien cocidas (1/4 plato)'],
      instructions: [
        'Cociná el tomate triturado con zapallito, oliva y laurel 10 minutos a fuego suave.',
        'Sumá los trozos de brótola y cociná tapado 8 minutos sin revolver de más hasta cocción total.',
        'Serví en plato hondo con las 3 cucharadas de lentejas cocidas en un costado.',
        'Rociá con perejil fresco y gotas de limón.'
      ],
      frankTip: 'Las legumbres como las lentejas tienen proteína pero también mucho almidón: en porción de 1/4 del plato son un excelente Tipo E.',
      excitedFriendly: true,
      pregnancySafe: true,
      liverFriendly: true
    },

    // ==========================================
    // CENAS LIGERAS 3x1 (12 recetas: 4 originales + 8 nuevas Excitado/Embarazo)
    // ==========================================
    {
      id: 'rec_cena_1',
      category: 'cena',
      subcategory: null,
      title: 'Ensalada Tibia de Atún, Huevos Duros, Rúcula y Crutones',
      emoji: '🥗',
      prepTime: '10 min',
      calories: 410,
      protein: 38,
      carbs: 15,
      fat: 22,
      typeAPercent: 75,
      typeEPercent: 25,
      summary: 'Cena rápida y ultra liviana. Favorece un sueño profundo al no sobrecargar el hígado por la noche.',
      itemsA: [
        '1 lata (160g) de atún al natural o en aceite de oliva escurrido',
        '2 huevos duros cortados en cuartos',
        '2 tazas de hojas de rúcula y espinaca baby',
        '6 tomates cherry y 4 aceitunas negras',
        '1 cucharada de aceite de oliva virgen extra y sal marina'
      ],
      itemsE: [
        '1 puñadito pequeño (20g) de crutones de pan integral tostados con orégano'
      ],
      instructions: [
        'Disponé la base de hojas verdes en un plato hondo o ensaladera.',
        'Distribuí el atún desmenuzado, los tomates cherry y las aceitunas negras.',
        'Colocá los cuartos de huevo duro.',
        'Condimentá con aceite de oliva y sal marina, y coroná con los crutones integrales.'
      ],
      frankTip: 'Por la noche el metabolismo entra en fase de reparación. Una cena rica en magnesio (hojas verdes) y triptófano induce la producción natural de melatonina.',
      excitedFriendly: true,
      pregnancySafe: false,
      liverFriendly: true
    },
    {
      id: 'rec_cena_2',
      category: 'cena',
      subcategory: null,
      title: 'Medallones de Carne Caseros con Queso, Ensalada y Choclo Asado',
      emoji: '🍔',
      prepTime: '15 min',
      calories: 470,
      protein: 44,
      carbs: 18,
      fat: 24,
      typeAPercent: 75,
      typeEPercent: 25,
      summary: 'Hamburguesa al plato sin pan. Todo el sabor de la carne asada con queso fundido y vegetales frescos.',
      itemsA: [
        '2 medallones caseros de carne vacuna picada magra bien cocidos',
        '2 fetas de queso gouda o mozzarella pasteurizado derretido',
        'Ensalada fresca de lechuga, cebolla morada y pepino con aceite de oliva'
      ],
      itemsE: ['1/3 de choclo asado a la plancha'],
      instructions: [
        'Dorá los medallones de carne en plancha caliente 5 minutos por lado hasta cocción completa.',
        'Colocá el queso encima en el último minuto y tapá para fundir.',
        'Dorá el tercio de choclo en la misma plancha.',
        'Serví 3/4 del plato con los medallones y ensalada fresca, y 1/4 con el choclo.'
      ],
      frankTip: 'Comer la hamburguesa sin el pan tradicional elimina la mayoría de los carbohidratos refinados sin sacrificar el sabor.',
      excitedFriendly: false,
      pregnancySafe: true,
      liverFriendly: true
    },
    {
      id: 'rec_cena_3',
      category: 'cena',
      subcategory: null,
      title: 'Revuelto Gramajo Saludable 3x1 con Papas Rústicas al Horno',
      emoji: '🍳',
      prepTime: '18 min',
      calories: 390,
      protein: 28,
      carbs: 21,
      fat: 20,
      typeAPercent: 75,
      typeEPercent: 25,
      summary: 'Versión adaptada del clásico rioplatense. Papas horneadas controladas al 25% y mucho huevo.',
      itemsA: [
        '3 huevos de campo batidos bien cocidos',
        '80g de pechuga de pavo o jamón cocido natural en tiritas',
        '1/2 taza de arvejas frescas cocidas',
        '1 planta de cebolla de verdeo rehogada con oliva'
      ],
      itemsE: ['1/2 papa chica cortada en cubitos horneada con pimentón (no frita)'],
      instructions: [
        'Horneá los cubitos de papa con una cucharadita de oliva hasta que estén dorados y tiernos.',
        'En sartén antiadherente salteá la cebolla de verdeo y las tiritas de pavo o jamón.',
        'Agregá las arvejas y los cubitos de papa horneados.',
        'Volcá los huevos batidos a fuego mínimo y revolvé hasta que estén bien cocidos.'
      ],
      frankTip: 'Al hornear las papas y mantenerlas en el 25% del plato, transformás un clásico pesado en una cena metabólica liviana.',
      excitedFriendly: false,
      pregnancySafe: false,
      liverFriendly: true
    },
    {
      id: 'rec_cena_4',
      category: 'cena',
      subcategory: null,
      title: 'Tacos en Hoja de Lechuga con Pollo Especiado, Palta y Tortilla de Maíz',
      emoji: '🌮',
      prepTime: '15 min',
      calories: 430,
      protein: 36,
      carbs: 19,
      fat: 23,
      typeAPercent: 75,
      typeEPercent: 25,
      summary: 'Estilo tex-mex saludable. Hojas de lechuga crocantes con guacamole casero suave.',
      itemsA: [
        '180g de pollo desmechado con comino suave y pimentón dulce',
        '4 hojas grandes de lechuga mantecosa como base',
        '1/2 palta pisada con tomate en cubos y cilantro',
        '30g de queso mozzarella pasteurizado rallado'
      ],
      itemsE: ['1 tortilla pequeña de maíz tostada cortada en triángulos'],
      instructions: [
        'Cociná el pollo con las especias suaves hasta que esté bien cocido y sabroso.',
        'Lavá y secá con cuidado las hojas de lechuga para usar como barquitas.',
        'Rellená las hojas con el pollo caliente, guacamole y queso.',
        'Serví los 4 wraps ocupando 3/4 del plato y los triángulos de maíz en el 1/4 restante.'
      ],
      frankTip: 'Usar hojas de lechuga como envoltorio te permite cenar tacos deliciosos sin elevar la glucosa nocturna.',
      excitedFriendly: true,
      pregnancySafe: true,
      liverFriendly: true
    },
    {
      id: 'rec_cena_5',
      category: 'cena',
      subcategory: null,
      title: 'Sopa Crema de Zapallito y Brócoli con Tiritas de Pollo y Tostada Integral',
      emoji: '🥣',
      prepTime: '18 min',
      calories: 380,
      protein: 34,
      carbs: 18,
      fat: 18,
      typeAPercent: 77,
      typeEPercent: 23,
      summary: 'Cena calentita y sedante ideal para dormir profundo y cuidar el embarazo.',
      itemsA: [
        '1.5 tazas de sopa crema casera de zapallito, brócoli y cebolla con aceite de oliva',
        '130g de tiritas de pechuga de pollo salteadas',
        '1 cdita de semillas de zapallo'
      ],
      itemsE: ['1 rebanada fina de pan integral tostado en cubitos'],
      instructions: [
        'Herví zapallito, brócoli y cebolla 12 minutos y procesá con 1 cda de aceite de oliva.',
        'Salteá las tiritas de pechuga hasta que estén bien cocidas.',
        'Serví la crema bien caliente coronada con el pollo y las semillas de zapallo.',
        'Sumá los cubitos de la tostada integral como 25% Tipo E.'
      ],
      frankTip: 'Cenar una crema de vegetales verdes cargada de magnesio relaja el sistema nervioso excitado antes de acostarte.',
      excitedFriendly: true,
      pregnancySafe: true,
      liverFriendly: true
    },
    {
      id: 'rec_cena_6',
      category: 'cena',
      subcategory: null,
      title: 'Tortilla al Horno de Espinaca, Ricota y Queso con Ensalada de Tomate y Batata',
      emoji: '🥘',
      prepTime: '20 min',
      calories: 395,
      protein: 28,
      carbs: 19,
      fat: 22,
      typeAPercent: 76,
      typeEPercent: 24,
      summary: 'Cena vegetariana liviana rica en calcio, hierro vegetal y proteína de huevo.',
      itemsA: [
        '3 huevos de campo 100% cuajados',
        '1.5 tazas de espinaca cocida y 3 cdas de ricota pasteurizada',
        '1 taza de tomate y pepino con oliva'
      ],
      itemsE: ['3 rodajas finas de batata cocida al horno'],
      instructions: [
        'Mezclá los huevos con la espinaca bien escurrida, la ricota y sal marina.',
        'Cociná al horno en fuente aceitada 16 minutos a 180°C hasta cuajar por completo.',
        'Serví con ensalada fresca de tomate y pepino.',
        'Colocá las 3 rodajas de batata en el cuadrante Tipo E.'
      ],
      frankTip: 'Una tortilla al horno evita grasas quemadas y deja el estómago liviano para un sueño reparador.',
      excitedFriendly: true,
      pregnancySafe: true,
      liverFriendly: true
    },
    {
      id: 'rec_cena_7',
      category: 'cena',
      subcategory: null,
      title: 'Filet de Merluza a la Plancha con Coliflor al Vapor, Palta y Galletas de Arroz',
      emoji: '🐟',
      prepTime: '15 min',
      calories: 385,
      protein: 34,
      carbs: 16,
      fat: 20,
      typeAPercent: 78,
      typeEPercent: 22,
      summary: 'La cena nocturna favorita de Frank Suárez para el sistema nervioso excitado.',
      itemsA: [
        '160g de filet de merluza bien cocido con limón',
        '1.5 tazas de coliflor al vapor con aceite de oliva y cúrcuma',
        '1/3 palta fileteada'
      ],
      itemsE: ['2 galletas de arroz integral'],
      instructions: [
        'Cociná el coliflor al vapor 8 minutos hasta que quede tierno y condimentá con oliva y cúrcuma.',
        'Hacé la merluza a la plancha 4 minutos por lado con jugo de limón.',
        'Serví con la palta fileteada ocupando 3/4 del plato.',
        'Acompañá con 2 galletas de arroz.'
      ],
      frankTip: 'Cenar pescado blanco con vegetales al vapor y palta permite que tu cuerpo queme grasa mientras dormís.',
      excitedFriendly: true,
      pregnancySafe: true,
      liverFriendly: true
    },
    {
      id: 'rec_cena_8',
      category: 'cena',
      subcategory: null,
      title: 'Berenjenas a la Napolitana 3x1 con Pechuga a la Plancha y Puré de Calabaza',
      emoji: '🍆',
      prepTime: '22 min',
      calories: 425,
      protein: 38,
      carbs: 19,
      fat: 21,
      typeAPercent: 76,
      typeEPercent: 24,
      summary: 'Rodajas de berenjena gratinadas con tomate natural y mozzarella sin harinas.',
      itemsA: [
        '150g de pechuga de pollo a la plancha',
        '5 rodajas gruesas de berenjena con salsa de tomate natural y 35g de mozzarella pasteurizada',
        'Orégano y aceite de oliva'
      ],
      itemsE: ['1/3 taza de puré de calabaza horneada'],
      instructions: [
        'Dorá las rodajas de berenjena al horno 10 minutos con oliva y sal marina.',
        'Cubrilas con salsa de tomate natural, mozzarella y orégano y gratiná 5 minutos más.',
        'Cociná la pechuga a la plancha hasta cocción completa.',
        'Serví 3/4 de pollo y berenjenas y 1/4 de puré de calabaza.'
      ],
      frankTip: 'Usar berenjena en lugar de masa de pizza te da el mismo gusto napolitano con mínima respuesta de insulina.',
      excitedFriendly: true,
      pregnancySafe: true,
      liverFriendly: true
    },
    {
      id: 'rec_cena_9',
      category: 'cena',
      subcategory: null,
      title: 'Salteado Nocturno de Pechuga de Pavo, Zapallitos, Espárragos y Papa Chica',
      emoji: '🦃',
      prepTime: '16 min',
      calories: 395,
      protein: 36,
      carbs: 19,
      fat: 18,
      typeAPercent: 76,
      typeEPercent: 24,
      summary: 'Cena ágil en una sola sartén con potasio, magnesio y proteína magra.',
      itemsA: [
        '150g de pechuga de pavo en cubos',
        '1 taza de zapallito verde y 6 espárragos troceados',
        '1 cda de aceite de oliva y tomillo'
      ],
      itemsE: ['2 papines chicos hervidos con piel'],
      instructions: [
        'Salteá el pavo en sartén con aceite de oliva 6 minutos hasta cocción completa.',
        'Agregá los zapallitos y los espárragos y cociná 4 minutos más.',
        'Serví caliente con los 2 papines con piel en un costado del plato.'
      ],
      frankTip: 'Evitar comidas pesadas 2 a 3 horas antes de dormir mejora drásticamente la calidad del sueño profundo.',
      excitedFriendly: true,
      pregnancySafe: true,
      liverFriendly: true
    },
    {
      id: 'rec_cena_10',
      category: 'cena',
      subcategory: null,
      title: 'Zapallito Largo Relleno de Ricota, Pollo Desmechado y Semillas con Ensalada',
      emoji: '🥒',
      prepTime: '24 min',
      calories: 405,
      protein: 37,
      carbs: 17,
      fat: 20,
      typeAPercent: 77,
      typeEPercent: 23,
      summary: 'Barquitas tiernas de zapallito largo al horno, suaves y muy saciantes.',
      itemsA: [
        '1 zapallito largo grande ahuecado',
        '140g de pollo desmechado mezclado con 3 cdas de ricota pasteurizada',
        'Ensalada de hojas verdes y 1 cdita de sésamo'
      ],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      instructions: [
        'Ahuecá el zapallito a lo largo y precocinalo 6 minutos al vapor.',
        'Rellenalo con el pollo cocido mezclado con ricota, sal marina y orégano.',
        'Horneá 12 minutos a 190°C hasta dorar.',
        'Serví con ensalada verde y 1 sola tostada integral.'
      ],
      frankTip: 'La ricota horneada aporta calcio y triptófano que ayudan a conciliar el sueño tranquilamente.',
      excitedFriendly: true,
      pregnancySafe: true,
      liverFriendly: true
    },
    {
      id: 'rec_cena_11',
      category: 'cena',
      subcategory: null,
      title: 'Trucha al Limón con Ensalada de Espinaca, Pepino, Palta y Arroz Yamaní',
      emoji: '🐟',
      prepTime: '16 min',
      calories: 430,
      protein: 35,
      carbs: 19,
      fat: 23,
      typeAPercent: 76,
      typeEPercent: 24,
      summary: 'Cena fresca rica en DHA y minerales, perfecta para terminar el día liviano.',
      itemsA: [
        '160g de trucha bien cocida a la plancha',
        '1.5 tazas de espinaca, pepino y 1/3 palta con aceite de oliva'
      ],
      itemsE: ['3 cdas soperas de arroz yamaní cocido'],
      instructions: [
        'Cociná la trucha a la plancha 4 minutos por lado con limón y sal marina.',
        'Prepará la ensalada fresca con aceite de oliva.',
        'Emplatá 3/4 de trucha y ensalada y 1/4 de arroz yamaní.'
      ],
      frankTip: 'Combinar grasas omega-3 con vegetales verdes a la noche reduce los niveles de cortisol nocturno.',
      excitedFriendly: true,
      pregnancySafe: true,
      liverFriendly: true
    },
    {
      id: 'rec_cena_12',
      category: 'cena',
      subcategory: null,
      title: 'Budín de Brócoli, Huevo y Queso Port Salut con Ensalada de Tomate y Tostada',
      emoji: '🥦',
      prepTime: '22 min',
      calories: 385,
      protein: 27,
      carbs: 18,
      fat: 22,
      typeAPercent: 76,
      typeEPercent: 24,
      summary: 'Cena suave al horno ideal para toda la familia, sin carnes pesadas.',
      itemsA: [
        '3 huevos batidos 100% cuajados',
        '1.5 tazas de brócoli cocido picado',
        '40g de queso port salut pasteurizado',
        'Ensalada de tomate pelado y albahaca con oliva'
      ],
      itemsE: ['1 rebanada fina de pan integral tostado'],
      instructions: [
        'Mezclá el brócoli cocido con los huevos batidos, el queso en cubitos y nuez moscada.',
        'Horneá en budinera chica aceitada 18 minutos a 180°C hasta cuajar por completo.',
        'Serví con la ensalada de tomate y la tostada integral.'
      ],
      frankTip: 'El brócoli a la noche aporta fibra prebiótica y minerales que acompañan el descanso reparador.',
      excitedFriendly: true,
      pregnancySafe: true,
      liverFriendly: true
    },

    // ==========================================
    // MERIENDAS / COLACIONES 3x1 (8 recetas: 4 originales + 4 nuevas)
    // ==========================================
    {
      id: 'rec_merienda_1',
      category: 'merienda',
      subcategory: null,
      title: 'Yogur Griego Natural con Nueces, Canela y Arándanos',
      emoji: '🫐',
      prepTime: '3 min',
      calories: 260,
      protein: 19,
      carbs: 14,
      fat: 14,
      typeAPercent: 75,
      typeEPercent: 25,
      summary: 'La colación perfecta para evitar la ansiedad por dulces a media tarde. Fresco, cremoso y saciante.',
      itemsA: [
        '1 pote (150g) de yogur griego natural pasteurizado sin azúcar',
        '1 puñado (20g) de nueces y almendras troceadas',
        '1 pizca abundante de canela de Ceilán en polvo'
      ],
      itemsE: ['1/4 taza de arándanos frescos lavados'],
      instructions: [
        'Serví el yogur griego bien frío en un cuenco.',
        'Espolvoreá la canela de Ceilán sobre el yogur.',
        'Sumá las nueces y almendras crocantes por encima.',
        'Decorá con los arándanos frescos (el componente Tipo E).'
      ],
      frankTip: 'La canela ayuda a que las células absorban la glucosa suavemente sin que el páncreas trabaje de más.',
      excitedFriendly: true,
      pregnancySafe: true,
      liverFriendly: true
    },
    {
      id: 'rec_merienda_2',
      category: 'merienda',
      subcategory: null,
      title: 'Rollitos de Jamón Natural y Queso con Bastones de Pepino y Grisines',
      emoji: '🧀',
      prepTime: '5 min',
      calories: 240,
      protein: 20,
      carbs: 12,
      fat: 13,
      typeAPercent: 75,
      typeEPercent: 25,
      summary: 'Colación salada de digestión rápida, ideal para llevar al trabajo o estudio.',
      itemsA: [
        '3 fetas de jamón cocido natural de primera calidad',
        '3 bastones de queso gouda o dambo pasteurizado',
        '1 taza de bastones de pepino fresco y apio con queso crema'
      ],
      itemsE: ['2 grisines integrales o 2 galletas de arroz'],
      instructions: [
        'Enrollá cada feta de jamón cocido alrededor de un bastón de queso.',
        'Cortá el pepino y el apio en bastones largos.',
        'Serví los rollitos con los bastones frescos (Tipo A).',
        'Acompañá con solo 2 grisines integrales para cumplir el 25% Tipo E.'
      ],
      frankTip: 'Si a media tarde sentís un bajón de energía, tomá un buen vaso de agua con limón 10 minutos antes de merendar.',
      excitedFriendly: false,
      pregnancySafe: false,
      liverFriendly: true
    },
    {
      id: 'rec_merienda_3',
      category: 'merienda',
      subcategory: null,
      title: 'Pudín de Chía con Leche de Coco y Frutas Frescas',
      emoji: '🥥',
      prepTime: '5 min',
      calories: 230,
      protein: 8,
      carbs: 13,
      fat: 16,
      typeAPercent: 75,
      typeEPercent: 25,
      summary: 'Rico en omega-3 y fibra prebiótica. Favorece el tránsito intestinal y la salud digestiva.',
      itemsA: [
        '2 cucharadas soperas de semillas de chía',
        '150 ml de leche de coco sin azúcar',
        '1 cucharadita de extracto de vainilla puro',
        '1 cucharada de nueces pecanas picadas'
      ],
      itemsE: ['1/2 kiwi o 3 frutillas en rodajas finas'],
      instructions: [
        'Mezclá la leche de coco con las semillas de chía y la vainilla y dejá reposar en heladera al menos 30 minutos.',
        'Una vez gelificado, retirá del frío.',
        'Sumá las nueces pecanas por encima.',
        'Completá con las rodajas de kiwi o frutilla en la superficie.'
      ],
      frankTip: 'El mucílago de las semillas de chía protege el estómago e impide la absorción violenta de carbohidratos.',
      excitedFriendly: true,
      pregnancySafe: true,
      liverFriendly: true
    },
    {
      id: 'rec_merienda_4',
      category: 'merienda',
      subcategory: null,
      title: 'Café o Té con Crema, Almendras Tostadas y Chocolate 70%',
      emoji: '☕',
      prepTime: '4 min',
      calories: 210,
      protein: 6,
      carbs: 9,
      fat: 18,
      typeAPercent: 80,
      typeEPercent: 20,
      summary: 'Placer gourmet metabólico (perfil general; evitar cafeína fuerte en embarazo o excitado).',
      itemsA: [
        '1 taza de café o té recién infusionado',
        '2 cucharadas de crema de leche pura',
        '15 almendras tostadas sin sal'
      ],
      itemsE: ['1 cuadrado (15g) de chocolate amargo 70% u 80% cacao'],
      instructions: [
        'Prepará el café o té caliente a gusto.',
        'Agregá la crema de leche y mezclá sin azúcar.',
        'Serví las 15 almendras tostadas.',
        'Disfrutá el cuadrado de chocolate amargo lentamente.'
      ],
      frankTip: 'La crema de leche aporta grasa pura que no estimula la insulina, a diferencia de la leche azucarada.',
      excitedFriendly: false,
      pregnancySafe: false,
      liverFriendly: true
    },
    {
      id: 'rec_merienda_5',
      category: 'merienda',
      subcategory: null,
      title: 'Bastones de Manzana Verde con Pasta de Maní Natural y Semillas de Chía',
      emoji: '🍏',
      prepTime: '4 min',
      calories: 245,
      protein: 9,
      carbs: 15,
      fat: 16,
      typeAPercent: 75,
      typeEPercent: 25,
      summary: 'Colación crocante, dulce natural y ultra práctica para cualquier momento de la tarde.',
      itemsA: [
        '1.5 cucharadas de pasta de maní 100% natural sin azúcar',
        '1 cdita de semillas de chía',
        '10 almendras'
      ],
      itemsE: ['1/2 manzana verde cortada en gajos'],
      instructions: [
        'Cortá la media manzana verde en gajos finos.',
        'Untá cada gajo con pasta de maní natural y espolvoreá semillas de chía.',
        'Acompañá con las 10 almendras y un vaso grande de agua fresca.'
      ],
      frankTip: 'Combinar fruta baja en fructosa con grasa saludable y proteína evita que suba la glucosa de golpe.',
      excitedFriendly: true,
      pregnancySafe: true,
      liverFriendly: true
    },
    {
      id: 'rec_merienda_6',
      category: 'merienda',
      subcategory: null,
      title: 'Cuenco de Ricota Pasteurizada con Coco Rallado, Pistachos y Frutillas',
      emoji: '🍓',
      prepTime: '4 min',
      calories: 255,
      protein: 17,
      carbs: 12,
      fat: 15,
      typeAPercent: 78,
      typeEPercent: 22,
      summary: 'Merienda fresca rica en calcio y proteína, ideal para embarazo y sistema nervioso excitado.',
      itemsA: [
        '120g de ricota descremada pasteurizada',
        '15g de pistachos sin sal',
        '1 cda de coco rallado sin azúcar y vainilla'
      ],
      itemsE: ['4 frutillas frescas lavadas y picadas'],
      instructions: [
        'Mezclá la ricota con unas gotas de vainilla.',
        'Serví en un bowl con el coco rallado y los pistachos.',
        'Coronalo con las frutillas picadas.'
      ],
      frankTip: 'Una colación proteica a las 17 hs evita llegar con hambre voraz a la cena.',
      excitedFriendly: true,
      pregnancySafe: true,
      liverFriendly: true
    },
    {
      id: 'rec_merienda_7',
      category: 'merienda',
      subcategory: null,
      title: 'Dips de Palta y Queso Crema con Pepino, Apio y Galleta de Arroz',
      emoji: '🥑',
      prepTime: '5 min',
      calories: 250,
      protein: 9,
      carbs: 13,
      fat: 18,
      typeAPercent: 77,
      typeEPercent: 23,
      summary: 'Colación salada refrescante repleta de potasio y magnesio.',
      itemsA: [
        '1/3 palta pisada con 2 cdas de queso crema descremado pasteurizado y limón',
        '1 taza de bastones de pepino y apio',
        '1 huevo duro al costado'
      ],
      itemsE: ['1 galleta de arroz integral partida en triángulos'],
      instructions: [
        'Pisá la palta con el queso crema, sal marina y jugo de limón.',
        'Cortá el pepino y el apio en bastones para untar.',
        'Acompañá con 1 huevo duro y los triángulos de 1 galleta de arroz.'
      ],
      frankTip: 'El apio y la palta calman los nervios de la tarde y te hidratan al mismo tiempo.',
      excitedFriendly: true,
      pregnancySafe: true,
      liverFriendly: true
    },
    {
      id: 'rec_merienda_8',
      category: 'merienda',
      subcategory: null,
      title: 'Queso Port Salut en Cubos con Almendras Tostadas y Pera Fresca',
      emoji: '🍐',
      prepTime: '3 min',
      calories: 265,
      protein: 16,
      carbs: 14,
      fat: 16,
      typeAPercent: 76,
      typeEPercent: 24,
      summary: 'Sencilla, rápida y lista en 2 minutos para cortar la tarde sin harinas.',
      itemsA: [
        '60g de queso port salut pasteurizado en cubos',
        '15 almendras tostadas sin sal'
      ],
      itemsE: ['1/2 pera fresca en gajos'],
      instructions: [
        'Cortá el queso port salut en cubitos y la media pera en gajos.',
        'Serví junto a las almendras tostadas.',
        'Acompañá con agua fresca o infusión suave sin azúcar.'
      ],
      frankTip: 'Llevar frutos secos y un buen queso es el truco más fácil para no caer en facturas ni galletitas.',
      excitedFriendly: true,
      pregnancySafe: true,
      liverFriendly: true
    }
  ];
}

function validateCatalog(catalog) {
  const errors = [];
  if (!Array.isArray(catalog.recipes)) {
    throw new Error('catalog.recipes no es un array');
  }

  const seenIds = new Set();
  const seenTitles = new Set();
  const subcatCounts = {};
  const catCounts = {};

  for (const sub of BREAKFAST_SUBCATEGORIES) {
    subcatCounts[sub.id] = 0;
  }

  // Palabras prohibidas en recetas marcadas pregnancySafe: true
  const pregnancyForbiddenRegex = /\b(huevo crudo|huevos crudos|poché|poche|yema líquida|yema liquida|yema jugosa|yema tierna|pasado por agua|pasados por agua|sin pasteurizar|alcohol|vino|cerveza|café|cafe|espresso|atún|atun|panceta|jamón crudo|jamon crudo|detox|espirulina|roquefort|queso azul)\b/i;

  // Modismos de España prohibidos
  const spainSlangRegex = /\b(vosotros|ordenador|fichero|zumos|patata|patatas|calabacín crudo de españa|judías|alubias|fresas)\b/i;

  for (const r of catalog.recipes) {
    if (!r.id || typeof r.id !== 'string') errors.push(`Receta sin id válido: ${JSON.stringify(r)}`);
    if (seenIds.has(r.id)) errors.push(`ID duplicado: ${r.id}`);
    seenIds.add(r.id);

    const normTitle = String(r.title || '').trim().toLowerCase();
    if (!normTitle) errors.push(`Receta ${r.id} sin título`);
    if (seenTitles.has(normTitle)) errors.push(`Título duplicado: ${r.title}`);
    seenTitles.add(normTitle);

    catCounts[r.category] = (catCounts[r.category] || 0) + 1;

    if (r.category === 'desayuno') {
      if (!Object.prototype.hasOwnProperty.call(subcatCounts, r.subcategory)) {
        errors.push(`Subcategoría inválida en ${r.id}: ${r.subcategory}`);
      } else {
        subcatCounts[r.subcategory]++;
      }
    }

    if (typeof r.typeAPercent !== 'number' || r.typeAPercent < 75 || r.typeEPercent > 25 || r.typeAPercent + r.typeEPercent !== 100) {
      errors.push(`Proporción 3x1 inválida en ${r.id}: A=${r.typeAPercent}, E=${r.typeEPercent}`);
    }

    if (!Array.isArray(r.itemsA) || r.itemsA.length < 1) errors.push(`${r.id} sin itemsA`);
    if (!Array.isArray(r.itemsE) || r.itemsE.length < 1) errors.push(`${r.id} sin itemsE`);
    if (!Array.isArray(r.instructions) || r.instructions.length < 3) errors.push(`${r.id} tiene menos de 3 pasos`);
    if (!r.frankTip || r.frankTip.length < 20) errors.push(`${r.id} sin frankTip sólido`);

    const fullText = [r.title, r.summary, ...r.itemsA, ...r.itemsE, ...r.instructions].join(' | ');

    if (r.subcategory === 'embarazo_suave') {
      if (!r.pregnancySafe || !r.excitedFriendly || !r.liverFriendly) {
        errors.push(`Receta de embarazo_suave sin flags completos en ${r.id}`);
      }
    }

    if (r.pregnancySafe) {
      // Quitar negaciones explícitas como "(sin ...)" al auditar, pero igual evitarlas en textos seguros
      const cleanedForCheck = fullText.replace(/sin mayonesa casera con huevo crudo/gi, '').replace(/evitando fiambres fríos/gi, '');
      const match = cleanedForCheck.match(pregnancyForbiddenRegex);
      if (match) {
        errors.push(`Receta marcada pregnancySafe=true pero menciona "${match[0]}" en ${r.id} (${r.title})`);
      }
    }

    const spainMatch = fullText.match(spainSlangRegex);
    if (spainMatch) {
      errors.push(`Modismo de España "${spainMatch[0]}" en ${r.id} (${r.title})`);
    }
  }

  if ((catCounts.desayuno || 0) < 210) {
    errors.push(`Faltan desayunos: hay ${catCounts.desayuno || 0}, se requieren >= 210`);
  }

  for (const sub of BREAKFAST_SUBCATEGORIES) {
    if (subcatCounts[sub.id] !== 30) {
      errors.push(`Subcategoría ${sub.id} tiene ${subcatCounts[sub.id]} recetas (se requieren exactamente 30)`);
    }
  }

  if (errors.length > 0) {
    console.error('❌ ERRORES DE VALIDACIÓN DEL CATÁLOGO:');
    errors.forEach(e => console.error('  -', e));
    process.exit(1);
  }

  return { catCounts, subcatCounts, total: catalog.recipes.length };
}

function main() {
  const recipes = [
    ...buildHuevosRecipes(),
    ...buildPaltaTostonesRecipes(),
    ...buildProteinasBlancasRecipes(),
    ...buildLacteosDulcesRecipes(),
    ...buildBatidosRecipes(),
    ...buildJugosVerdesRecipes(),
    ...buildEmbarazoSuaveRecipes(),
    ...buildOtherMealsRecipes()
  ];

  const catalog = {
    version: '2026.12.17-1',
    updatedAt: '2026-12-17T13:45:00-03:00',
    source: 'Frank Suárez • Dieta 3x1 • Code Ahumada',
    breakfastSubcategories: BREAKFAST_SUBCATEGORIES,
    recipes
  };

  const stats = validateCatalog(catalog);

  const outPath = path.resolve(__dirname, '..', 'data', 'recipes_catalog.json');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const jsonText = JSON.stringify(catalog, null, 2);
  // Validar round-trip con JSON.parse
  const parsed = JSON.parse(jsonText);
  if (parsed.recipes.length !== catalog.recipes.length) {
    throw new Error('Error en verificación JSON.parse');
  }

  fs.writeFileSync(outPath, jsonText, 'utf8');

  console.log('✅ Catálogo generado y validado con éxito:', outPath);
  console.log(`📊 Total de recetas: ${stats.total}`);
  console.log('📂 Por categoría:', stats.catCounts);
  console.log('🌅 Desayunos por subcategoría:', stats.subcatCounts);
}

main();
