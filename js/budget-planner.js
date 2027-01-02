/**
 * HabitFlow - Planificador Semanal por Presupuesto en ARS $
 * Inspirado en Recipy, adaptado a Argentina y Dieta 3x1 (Frank Suárez).
 * Code Ahumada • 100% Offline-Ready • Zero-XSS • Modo Nocturno & Soleado
 */

(function () {
  'use strict';

  const BP_STORAGE_KEY = 'habitflow_budget_planner_v1';

  const SUPERMARKETS = [
    {
      id: 'carrefour',
      name: 'Carrefour',
      emoji: '🔵',
      priceFactor: 1.0,
      bankTip: 'Miércoles 15% con Tarjeta Carrefour y jueves promos con MODO / bancos adheridos.'
    },
    {
      id: 'dia',
      name: 'Día',
      emoji: '🔴',
      priceFactor: 0.94,
      bankTip: 'Lunes y jueves hasta 25% con Club Día + Mercado Pago o Cuenta DNI.'
    },
    {
      id: '3m',
      name: '3M Supermercados',
      emoji: '🟢',
      priceFactor: 0.92,
      bankTip: 'Aprovechá bultos económicos en proteínas, huevos y ofertas de fin de semana.'
    },
    {
      id: 'coto',
      name: 'Coto',
      emoji: '🟠',
      priceFactor: 1.02,
      bankTip: 'Viernes a domingo 15% con Comunidad Coto en un pago y cortes seleccionados.'
    },
    {
      id: 'jumbo',
      name: 'Jumbo',
      emoji: '🟩',
      priceFactor: 1.12,
      bankTip: 'Martes y jueves 20% con Jumbo+ / tarjetas bancarias en carnes y frescos.'
    },
    {
      id: 'changomas',
      name: 'Changomas',
      emoji: '🟦',
      priceFactor: 0.96,
      bankTip: 'Miércoles y viernes descuentos con MásClub y billeteras virtuales.'
    },
    {
      id: 'local',
      name: 'Verdulería / Carnicería local',
      emoji: '🥩',
      priceFactor: 0.89,
      bankTip: 'Sábados 35% de descuento con Cuenta DNI en carnicerías de barrio y frescura del día.'
    }
  ];

  const DAYS_CONFIG = [
    { key: 'lun', short: 'Lun', initial: 'L', name: 'Lunes' },
    { key: 'mar', short: 'Mar', initial: 'M', name: 'Martes' },
    { key: 'mie', short: 'Mié', initial: 'X', name: 'Miércoles' },
    { key: 'jue', short: 'Jue', initial: 'J', name: 'Jueves' },
    { key: 'vie', short: 'Vie', initial: 'V', name: 'Viernes' },
    { key: 'sab', short: 'Sáb', initial: 'S', name: 'Sábado' },
    { key: 'dom', short: 'Dom', initial: 'D', name: 'Domingo' }
  ];

  const APPLIANCES = [
    { id: 'hornalla', name: 'Hornalla / Sartén', emoji: '🍳', hint: 'Salteados, bifes, tortillas' },
    { id: 'horno', name: 'Horno', emoji: '🔥', hint: 'Asados, tartas, vegetales' },
    { id: 'freidora', name: 'Freidora de aire', emoji: '💨', hint: 'Crujiente sin aceite extra' },
    { id: 'microondas', name: 'Microondas', emoji: '📡', hint: 'Express en 5 minutos' },
    { id: 'licuadora', name: 'Licuadora', emoji: '🥤', hint: 'Batidos y sopas crema' },
    { id: 'olla_plancha', name: 'Olla eléctrica / Plancha', emoji: '🍲', hint: 'Guisos 3x1 y grillados' }
  ];

  // Base rica incorporada de platos argentinos 3x1 con costo real estimado por porción (ARS)
  // e ingredientes estructurados para consolidación exacta en la Lista de Compras.
  const BUILTIN_RECIPES = [
    // ================= DESAYUNOS =================
    {
      id: 'bp_des_01',
      category: 'desayuno',
      title: 'Huevos revueltos con tomate cherry y 1 tostada integral',
      emoji: '🍳',
      prepTime: '8 min',
      calories: 330,
      protein: 22,
      carbs: 15,
      fat: 20,
      typeAPercent: 75,
      typeEPercent: 25,
      costArs: 1250,
      appliances: ['hornalla', 'olla_plancha'],
      tags: ['Rápido y fácil', 'Económico 3x1', 'Alto en proteína'],
      ingredients: [
        { name: 'Huevos', qty: 3, unit: 'u', aisle: 'carniceria' },
        { name: 'Tomates cherry o perita', qty: 100, unit: 'g', aisle: 'verduleria' },
        { name: 'Pan integral', qty: 1, unit: 'rebanada', aisle: 'almacen' },
        { name: 'Aceite de oliva o girasol alto oleico', qty: 5, unit: 'ml', aisle: 'almacen' }
      ],
      steps: [
        'Salteá los tomates picados 2 minutos en sartén antiadherente.',
        'Agregá los 3 huevos batidos con pizca de sal y cociná a fuego bajo hasta cuajar bien.',
        'Serví con 1 tostada integral (solo 1/4 del plato Tipo E).'
      ]
    },
    {
      id: 'bp_des_02',
      category: 'desayuno',
      title: 'Omelette de queso port salut, espinaca y galleta de arroz',
      emoji: '🥬',
      prepTime: '10 min',
      calories: 360,
      protein: 25,
      carbs: 14,
      fat: 22,
      typeAPercent: 75,
      typeEPercent: 25,
      costArs: 1550,
      appliances: ['hornalla', 'olla_plancha'],
      tags: ['Equilibrado', 'Alto en proteína'],
      ingredients: [
        { name: 'Huevos', qty: 3, unit: 'u', aisle: 'carniceria' },
        { name: 'Espinaca fresca', qty: 60, unit: 'g', aisle: 'verduleria' },
        { name: 'Queso port salut', qty: 40, unit: 'g', aisle: 'almacen' },
        { name: 'Galletas de arroz integral', qty: 2, unit: 'u', aisle: 'almacen' }
      ],
      steps: [
        'Salteá la espinaca lavada 1 minuto para reducir volumen.',
        'Volcá los huevos batidos, sumá el queso port salut y doblá el omelette.',
        'Acompañá con 2 galletas de arroz integral e infusión sin azúcar.'
      ]
    },
    {
      id: 'bp_des_03',
      category: 'desayuno',
      title: 'Tostón integral con palta pisada, huevo duro y semillas',
      emoji: '🥑',
      prepTime: '10 min',
      calories: 380,
      protein: 19,
      carbs: 18,
      fat: 25,
      typeAPercent: 75,
      typeEPercent: 25,
      costArs: 1850,
      appliances: ['hornalla', 'microondas'],
      tags: ['Rápido y fácil', 'Equilibrado'],
      ingredients: [
        { name: 'Palta', qty: 0.5, unit: 'u', aisle: 'verduleria' },
        { name: 'Huevos', qty: 2, unit: 'u', aisle: 'carniceria' },
        { name: 'Queso crema descremado', qty: 30, unit: 'g', aisle: 'almacen' },
        { name: 'Pan integral', qty: 1, unit: 'rebanada', aisle: 'almacen' }
      ],
      steps: [
        'Herví los huevos 10 minutos (o cociná revueltos en microondas en taza aceitada).',
        'Pisá media palta con unas gotas de limón y sal marina.',
        'Untá el queso crema y la palta sobre la tostada y sumá los huevos.'
      ]
    },
    {
      id: 'bp_des_04',
      category: 'desayuno',
      title: 'Licuado proteico 3x1 de yogur natural, frutillas y chía',
      emoji: '🥤',
      prepTime: '5 min',
      calories: 300,
      protein: 20,
      carbs: 20,
      fat: 14,
      typeAPercent: 75,
      typeEPercent: 25,
      costArs: 1700,
      appliances: ['licuadora'],
      tags: ['Rápido y fácil', 'Equilibrado'],
      ingredients: [
        { name: 'Yogur natural sin azúcar', qty: 200, unit: 'g', aisle: 'almacen' },
        { name: 'Frutillas o arándanos', qty: 80, unit: 'g', aisle: 'verduleria' },
        { name: 'Semillas de chía', qty: 15, unit: 'g', aisle: 'almacen' },
        { name: 'Queso ricota magra o proteína', qty: 40, unit: 'g', aisle: 'almacen' }
      ],
      steps: [
        'Colocá en la licuadora el yogur natural, las frutillas lavadas, la ricota y un chorrito de agua.',
        'Licuá 40 segundos hasta obtener textura cremosa.',
        'Serví con las semillas de chía por encima.'
      ]
    },
    {
      id: 'bp_des_05',
      category: 'desayuno',
      title: 'Muffins salados de huevo, jamón cocido natural y brócoli (Airfryer)',
      emoji: '🧁',
      prepTime: '14 min',
      calories: 340,
      protein: 26,
      carbs: 12,
      fat: 20,
      typeAPercent: 80,
      typeEPercent: 20,
      costArs: 1750,
      appliances: ['freidora', 'horno', 'microondas'],
      tags: ['Alto en proteína', 'Equilibrado'],
      ingredients: [
        { name: 'Huevos', qty: 3, unit: 'u', aisle: 'carniceria' },
        { name: 'Brócoli en arbolitos', qty: 70, unit: 'g', aisle: 'verduleria' },
        { name: 'Jamón cocido natural', qty: 40, unit: 'g', aisle: 'carniceria' },
        { name: 'Pan integral', qty: 1, unit: 'rebanada', aisle: 'almacen' }
      ],
      steps: [
        'Picá finito el brócoli y el jamón cocido.',
        'Mezclá con los 3 huevos batidos en moldes aptos para freidora de aire u horno.',
        'Cociná 10-12 minutos a 180°C (o 3 min en microondas) y acompañá con 1 tostada.'
      ]
    },
    {
      id: 'bp_des_06',
      category: 'desayuno',
      title: 'Panqueque rápido de huevo, ricota y manzana verde',
      emoji: '🥞',
      prepTime: '10 min',
      calories: 350,
      protein: 23,
      carbs: 22,
      fat: 18,
      typeAPercent: 75,
      typeEPercent: 25,
      costArs: 1450,
      appliances: ['hornalla', 'licuadora', 'olla_plancha'],
      tags: ['Económico 3x1', 'Rápido y fácil'],
      ingredients: [
        { name: 'Huevos', qty: 2, unit: 'u', aisle: 'carniceria' },
        { name: 'Ricota magra', qty: 70, unit: 'g', aisle: 'almacen' },
        { name: 'Avena tradicional', qty: 25, unit: 'g', aisle: 'almacen' },
        { name: 'Manzana verde', qty: 0.5, unit: 'u', aisle: 'verduleria' }
      ],
      steps: [
        'Mezclá o licuá los huevos con la ricota, la avena y canela.',
        'Cociná vuelta y vuelta en sartén o plancha engrasada.',
        'Serví con gajos finos de media manzana verde.'
      ]
    },

    // ================= ALMUERZOS =================
    {
      id: 'bp_alm_01',
      category: 'almuerzo',
      title: 'Pechuga grillada con ensalada criolla y calabaza asada',
      emoji: '🍗',
      prepTime: '20 min',
      calories: 470,
      protein: 44,
      carbs: 22,
      fat: 20,
      typeAPercent: 75,
      typeEPercent: 25,
      costArs: 2350,
      appliances: ['hornalla', 'horno', 'freidora', 'olla_plancha'],
      tags: ['Alto en proteína', 'Equilibrado'],
      ingredients: [
        { name: 'Pechuga de pollo', qty: 200, unit: 'g', aisle: 'carniceria' },
        { name: 'Calabaza / zapallo anco', qty: 140, unit: 'g', aisle: 'verduleria' },
        { name: 'Tomate redondo', qty: 1, unit: 'u', aisle: 'verduleria' },
        { name: 'Lechuga criolla o mantecosa', qty: 80, unit: 'g', aisle: 'verduleria' },
        { name: 'Aceite de oliva o girasol alto oleico', qty: 10, unit: 'ml', aisle: 'almacen' }
      ],
      steps: [
        'Condimentá la pechuga con limón, orégano y sal; cociná a la plancha o freidora de aire.',
        'Cociná los cubos de calabaza al horno o airfryer hasta dorar.',
        'Armá el plato 3x1: 3/4 pollo + ensalada de tomate y lechuga, 1/4 calabaza.'
      ]
    },
    {
      id: 'bp_alm_02',
      category: 'almuerzo',
      title: 'Pata muslo al horno con brócoli y 1/4 de arroz integral',
      emoji: '🍖',
      prepTime: '28 min',
      calories: 510,
      protein: 38,
      carbs: 24,
      fat: 26,
      typeAPercent: 75,
      typeEPercent: 25,
      costArs: 1950,
      appliances: ['horno', 'freidora', 'olla_plancha'],
      tags: ['Económico 3x1', 'Equilibrado'],
      ingredients: [
        { name: 'Pata muslo de pollo sin piel', qty: 220, unit: 'g', aisle: 'carniceria' },
        { name: 'Brócoli en arbolitos', qty: 150, unit: 'g', aisle: 'verduleria' },
        { name: 'Zanahoria', qty: 80, unit: 'g', aisle: 'verduleria' },
        { name: 'Arroz integral', qty: 50, unit: 'g', aisle: 'almacen' }
      ],
      steps: [
        'Horneá la pata muslo con pimentón, ajo y limón junto con las zanahorias.',
        'Herví o cociná al vapor el brócoli por 5 minutos.',
        'Serví 3/4 del plato con pollo y vegetales, y solo 1/4 con arroz integral.'
      ]
    },
    {
      id: 'bp_alm_03',
      category: 'almuerzo',
      title: 'Bife de cuadril a la plancha con repollo salteado y batata',
      emoji: '🥩',
      prepTime: '18 min',
      calories: 520,
      protein: 42,
      carbs: 23,
      fat: 26,
      typeAPercent: 75,
      typeEPercent: 25,
      costArs: 3400,
      appliances: ['hornalla', 'olla_plancha', 'horno', 'freidora'],
      tags: ['Alto en proteína', 'Equilibrado'],
      ingredients: [
        { name: 'Bife de cuadril o nalga', qty: 200, unit: 'g', aisle: 'carniceria' },
        { name: 'Repollo blanco o morado', qty: 120, unit: 'g', aisle: 'verduleria' },
        { name: 'Batata', qty: 120, unit: 'g', aisle: 'verduleria' },
        { name: 'Morrón rojo', qty: 50, unit: 'g', aisle: 'verduleria' }
      ],
      steps: [
        'Cociná la batata en cubos al horno, freidora de aire o microondas.',
        'Salteá el repollo en juliana con morrón y aceite.',
        'Sellá el bife en plancha bien caliente al punto deseado y armá el plato 3x1.'
      ]
    },
    {
      id: 'bp_alm_04',
      category: 'almuerzo',
      title: 'Hamburguesas caseras de carne con ensalada verde y papa chica',
      emoji: '🍔',
      prepTime: '15 min',
      calories: 495,
      protein: 37,
      carbs: 24,
      fat: 25,
      typeAPercent: 75,
      typeEPercent: 25,
      costArs: 2250,
      appliances: ['hornalla', 'freidora', 'olla_plancha'],
      tags: ['Rápido y fácil', 'Económico 3x1'],
      ingredients: [
        { name: 'Carne picada magra', qty: 180, unit: 'g', aisle: 'carniceria' },
        { name: 'Lechuga y rúcula', qty: 100, unit: 'g', aisle: 'verduleria' },
        { name: 'Tomate redondo', qty: 1, unit: 'u', aisle: 'verduleria' },
        { name: 'Papa chica', qty: 110, unit: 'g', aisle: 'verduleria' }
      ],
      steps: [
        'Armá 2 medallones con la carne picada, perejil, ajo en polvo y sal.',
        'Cocinalos en sartén o freidora de aire hasta cocción completa.',
        'Serví con abundante ensalada fresca (Tipo A) y 1 papa chica en cuñas (Tipo E).'
      ]
    },
    {
      id: 'bp_alm_05',
      category: 'almuerzo',
      title: 'Wok argentino de cerdo, zapallito, morrón y arroz yamaní',
      emoji: '🥢',
      prepTime: '18 min',
      calories: 480,
      protein: 35,
      carbs: 25,
      fat: 24,
      typeAPercent: 75,
      typeEPercent: 25,
      costArs: 2450,
      appliances: ['hornalla', 'olla_plancha'],
      tags: ['Rápido y fácil', 'Equilibrado'],
      ingredients: [
        { name: 'Carré o solomillo de cerdo', qty: 180, unit: 'g', aisle: 'carniceria' },
        { name: 'Zapallito verde', qty: 1, unit: 'u', aisle: 'verduleria' },
        { name: 'Morrón rojo', qty: 70, unit: 'g', aisle: 'verduleria' },
        { name: 'Cebolla', qty: 60, unit: 'g', aisle: 'verduleria' },
        { name: 'Arroz integral', qty: 50, unit: 'g', aisle: 'almacen' }
      ],
      steps: [
        'Cortá el cerdo en tiras finas y doralo en sartén u olla caliente.',
        'Sumá cebolla, morrón y zapallito en cubos; salteá 6 minutos.',
        'Serví ocupando 3/4 del plato y acompañá con 1/4 de arroz cocido.'
      ]
    },
    {
      id: 'bp_alm_06',
      category: 'almuerzo',
      title: 'Filet de merluza a la romana liviano con ensalada y puré mixto',
      emoji: '🐟',
      prepTime: '20 min',
      calories: 440,
      protein: 36,
      carbs: 22,
      fat: 20,
      typeAPercent: 75,
      typeEPercent: 25,
      costArs: 2650,
      appliances: ['horno', 'freidora', 'hornalla'],
      tags: ['Equilibrado', 'Alto en proteína'],
      ingredients: [
        { name: 'Filet de merluza fresco', qty: 200, unit: 'g', aisle: 'carniceria' },
        { name: 'Huevos', qty: 1, unit: 'u', aisle: 'carniceria' },
        { name: 'Zanahoria y hojas verdes', qty: 130, unit: 'g', aisle: 'verduleria' },
        { name: 'Papa chica', qty: 100, unit: 'g', aisle: 'verduleria' }
      ],
      steps: [
        'Pasá el filet por huevo batido con perejil y cociná al horno o freidora de aire con limón.',
        'Acompañá con ensalada fresca rallada y 1/4 de plato de puré.',
        'Ideal para digestión rápida y metabolismo activo.'
      ]
    },
    {
      id: 'bp_alm_07',
      category: 'almuerzo',
      title: 'Tortilla española 3x1 (más zapallito y huevo, poca papa)',
      emoji: '🥘',
      prepTime: '18 min',
      calories: 430,
      protein: 27,
      carbs: 21,
      fat: 25,
      typeAPercent: 75,
      typeEPercent: 25,
      costArs: 1650,
      appliances: ['hornalla', 'horno', 'olla_plancha'],
      tags: ['Económico 3x1', 'Rápido y fácil'],
      ingredients: [
        { name: 'Huevos', qty: 3, unit: 'u', aisle: 'carniceria' },
        { name: 'Zapallito verde', qty: 1.5, unit: 'u', aisle: 'verduleria' },
        { name: 'Cebolla', qty: 60, unit: 'g', aisle: 'verduleria' },
        { name: 'Papa chica', qty: 90, unit: 'g', aisle: 'verduleria' }
      ],
      steps: [
        'Salteá cebolla, zapallitos en láminas y la papa cortada finita hasta tiernizar.',
        'Mezclá con los 3 huevos batidos y cuajá de ambos lados en sartén.',
        'Acompañá con hojas verdes frescas para potenciar el 75% Tipo A.'
      ]
    },
    {
      id: 'bp_alm_08',
      category: 'almuerzo',
      title: 'Salmón o trucha patagónica al horno con espárragos y palta',
      emoji: '🍣',
      prepTime: '20 min',
      calories: 540,
      protein: 40,
      carbs: 14,
      fat: 34,
      typeAPercent: 85,
      typeEPercent: 15,
      costArs: 5200,
      appliances: ['horno', 'freidora', 'hornalla'],
      tags: ['Alto en proteína', 'Equilibrado'],
      ingredients: [
        { name: 'Filet de salmón o trucha', qty: 180, unit: 'g', aisle: 'carniceria' },
        { name: 'Espárragos o chauchas', qty: 150, unit: 'g', aisle: 'verduleria' },
        { name: 'Palta', qty: 0.5, unit: 'u', aisle: 'verduleria' },
        { name: 'Arroz integral', qty: 40, unit: 'g', aisle: 'almacen' }
      ],
      steps: [
        'Cociná el pescado 12 min al horno o freidora de aire con limón y eneldo.',
        'Salteá los espárragos o chauchas 4 minutos.',
        'Serví con media palta y una porción chica de arroz.'
      ]
    },

    // ================= CENAS =================
    {
      id: 'bp_cen_01',
      category: 'cena',
      title: 'Revuelto de zapallitos verdes con queso y huevo + 1 tostada',
      emoji: '🥒',
      prepTime: '12 min',
      calories: 360,
      protein: 24,
      carbs: 16,
      fat: 20,
      typeAPercent: 80,
      typeEPercent: 20,
      costArs: 1450,
      appliances: ['hornalla', 'olla_plancha'],
      tags: ['Económico 3x1', 'Rápido y fácil'],
      ingredients: [
        { name: 'Zapallito verde', qty: 2, unit: 'u', aisle: 'verduleria' },
        { name: 'Huevos', qty: 2, unit: 'u', aisle: 'carniceria' },
        { name: 'Queso port salut', qty: 40, unit: 'g', aisle: 'almacen' },
        { name: 'Cebolla', qty: 50, unit: 'g', aisle: 'verduleria' },
        { name: 'Pan integral', qty: 1, unit: 'rebanada', aisle: 'almacen' }
      ],
      steps: [
        'Rehogá la cebolla picada y los zapallitos en cubos hasta que estén tiernos.',
        'Incorporá los 2 huevos batidos y el queso en cubitos hasta fundir.',
        'Cena súper liviana para descansar mejor e higienizar el hígado.'
      ]
    },
    {
      id: 'bp_cen_02',
      category: 'cena',
      title: 'Sopa crema express de calabaza y pollo desmenuzado',
      emoji: '🥣',
      prepTime: '16 min',
      calories: 380,
      protein: 32,
      carbs: 22,
      fat: 14,
      typeAPercent: 75,
      typeEPercent: 25,
      costArs: 1850,
      appliances: ['licuadora', 'hornalla', 'olla_plancha', 'microondas'],
      tags: ['Rápido y fácil', 'Equilibrado'],
      ingredients: [
        { name: 'Calabaza / zapallo anco', qty: 180, unit: 'g', aisle: 'verduleria' },
        { name: 'Pechuga de pollo', qty: 130, unit: 'g', aisle: 'carniceria' },
        { name: 'Zanahoria', qty: 60, unit: 'g', aisle: 'verduleria' },
        { name: 'Queso crema descremado', qty: 25, unit: 'g', aisle: 'almacen' }
      ],
      steps: [
        'Herví o cociná al microondas la calabaza y zanahoria con el pollo en cubos.',
        'Licuá los vegetales con caldo y una cucharada de queso crema.',
        'Serví con el pollo desmenuzado por encima.'
      ]
    },
    {
      id: 'bp_cen_03',
      category: 'cena',
      title: 'Berenjenas a la napolitana con pollo o mozzarella',
      emoji: '🍆',
      prepTime: '20 min',
      calories: 390,
      protein: 28,
      carbs: 15,
      fat: 22,
      typeAPercent: 85,
      typeEPercent: 15,
      costArs: 1950,
      appliances: ['horno', 'freidora', 'microondas', 'hornalla'],
      tags: ['Equilibrado', 'Alto en proteína'],
      ingredients: [
        { name: 'Berenjena', qty: 1, unit: 'u', aisle: 'verduleria' },
        { name: 'Queso port salut', qty: 60, unit: 'g', aisle: 'almacen' },
        { name: 'Tomate triturado natural', qty: 80, unit: 'g', aisle: 'almacen' },
        { name: 'Jamón cocido natural', qty: 40, unit: 'g', aisle: 'carniceria' },
        { name: 'Galletas de arroz integral', qty: 2, unit: 'u', aisle: 'almacen' }
      ],
      steps: [
        'Cortá la berenjena en rodajas de 1 cm y grillalas o cocinalas en airfryer 8 min.',
        'Cubrí cada rodaja con salsa de tomate, jamón, queso y orégano.',
        'Gratiná 4 minutos y serví con 2 galletas de arroz.'
      ]
    },
    {
      id: 'bp_cen_04',
      category: 'cena',
      title: 'Ensalada tibia de atún, huevo duro, chauchas y crutones integrales',
      emoji: '🥗',
      prepTime: '10 min',
      calories: 395,
      protein: 36,
      carbs: 14,
      fat: 20,
      typeAPercent: 80,
      typeEPercent: 20,
      costArs: 2300,
      appliances: ['hornalla', 'microondas'],
      tags: ['Rápido y fácil', 'Alto en proteína'],
      ingredients: [
        { name: 'Atún al natural en lata', qty: 1, unit: 'lata', aisle: 'almacen' },
        { name: 'Huevos', qty: 2, unit: 'u', aisle: 'carniceria' },
        { name: 'Lechuga y rúcula', qty: 90, unit: 'g', aisle: 'verduleria' },
        { name: 'Chauchas o tomate', qty: 100, unit: 'g', aisle: 'verduleria' },
        { name: 'Pan integral', qty: 1, unit: 'rebanada', aisle: 'almacen' }
      ],
      steps: [
        'Herví los 2 huevos y las chauchas.',
        'Escurrí el atún y mezclalo con hojas verdes, chauchas y aceite de oliva.',
        'Sumá el pan integral tostado en cubitos como crutones.'
      ]
    },
    {
      id: 'bp_cen_05',
      category: 'cena',
      title: 'Tarta rápida sin masa de espinaca, ricota y queso',
      emoji: '🥧',
      prepTime: '22 min',
      calories: 375,
      protein: 27,
      carbs: 16,
      fat: 21,
      typeAPercent: 80,
      typeEPercent: 20,
      costArs: 1750,
      appliances: ['horno', 'freidora', 'microondas'],
      tags: ['Económico 3x1', 'Equilibrado'],
      ingredients: [
        { name: 'Espinaca fresca', qty: 150, unit: 'g', aisle: 'verduleria' },
        { name: 'Ricota magra', qty: 100, unit: 'g', aisle: 'almacen' },
        { name: 'Huevos', qty: 2, unit: 'u', aisle: 'carniceria' },
        { name: 'Queso port salut', qty: 35, unit: 'g', aisle: 'almacen' },
        { name: 'Avena tradicional', qty: 20, unit: 'g', aisle: 'almacen' }
      ],
      steps: [
        'Mezclá la espinaca picada con la ricota, los huevos, la avena y nuez moscada.',
        'Volcá en fuente chica o molde de freidora de aire, cubrí con queso.',
        'Cociná 15 min a 180°C (o 5 min en microondas en recipiente apto).'
      ]
    },
    {
      id: 'bp_cen_06',
      category: 'cena',
      title: 'Omelette express de microondas con tomate, orégano y queso',
      emoji: '⚡',
      prepTime: '5 min',
      calories: 330,
      protein: 23,
      carbs: 13,
      fat: 20,
      typeAPercent: 80,
      typeEPercent: 20,
      costArs: 1350,
      appliances: ['microondas', 'hornalla'],
      tags: ['Rápido y fácil', 'Económico 3x1'],
      ingredients: [
        { name: 'Huevos', qty: 3, unit: 'u', aisle: 'carniceria' },
        { name: 'Tomate redondo', qty: 1, unit: 'u', aisle: 'verduleria' },
        { name: 'Queso port salut', qty: 35, unit: 'g', aisle: 'almacen' },
        { name: 'Galletas de arroz integral', qty: 2, unit: 'u', aisle: 'almacen' }
      ],
      steps: [
        'Batí los huevos en un plato hondo apto para microondas con orégano y sal.',
        'Sumá tomate en cubitos y queso; cociná 2 a 3 minutos revisando a la mitad.',
        'Acompañá con 2 galletas de arroz.'
      ]
    },
    {
      id: 'bp_cen_07',
      category: 'cena',
      title: 'Medallones de pollo a la plancha con ensalada caprese',
      emoji: '🍗',
      prepTime: '14 min',
      calories: 400,
      protein: 38,
      carbs: 12,
      fat: 21,
      typeAPercent: 85,
      typeEPercent: 15,
      costArs: 2150,
      appliances: ['hornalla', 'olla_plancha', 'freidora'],
      tags: ['Alto en proteína', 'Rápido y fácil'],
      ingredients: [
        { name: 'Pechuga de pollo', qty: 170, unit: 'g', aisle: 'carniceria' },
        { name: 'Tomate redondo', qty: 1, unit: 'u', aisle: 'verduleria' },
        { name: 'Queso port salut', qty: 40, unit: 'g', aisle: 'almacen' },
        { name: 'Pan integral', qty: 1, unit: 'rebanada', aisle: 'almacen' }
      ],
      steps: [
        'Cociná los bifecitos o medallones de pollo a la plancha o airfryer con limón.',
        'Cortá el tomate y queso en rodajas con albahaca u orégano.',
        'Serví con 1 tostada fina si deseás tu 1/4 Tipo E.'
      ]
    }
  ];

  // =========================================================================
  // UTILIDADES DE FORMATEO Y SEGURIDAD
  // =========================================================================
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatArs(amount) {
    const val = Math.round(Number(amount) || 0);
    return `$${val.toLocaleString('es-AR')}`;
  }

  function getDefaultState() {
    return {
      wizardCompleted: false,
      wizardStep: 1,
      activePlanView: 'menu',
      selectedDay: 'lun',
      supermarkets: ['carrefour'],
      budgetArs: 60000,
      diners: 2,
      days: ['lun', 'mar', 'mie', 'jue', 'vie'],
      appliances: ['hornalla', 'horno'],
      plan: {},
      checkedShopping: {},
      expandedRecipeKey: null,
      generatedAt: null
    };
  }

  // =========================================================================
  // PARSER Y ADAPTADOR DE RECETAS DEL CATÁLOGO (data/recipes_catalog.json)
  // =========================================================================
  function classifyAisle(text) {
    const t = String(text || '').toLowerCase();
    if (/(pollo|pechuga|pata|muslo|carne|bife|lomo|cerdo|merluza|salm[oó]n|trucha|pescado|huevo|jam[oó]n|pavo|at[uú]n fresco|camar[oó]n)/.test(t)) {
      return 'carniceria';
    }
    if (/(espinaca|r[uú]cula|lechuga|tomate|palta|zapallito|calabaza|zapallo|br[oó]coli|zanahoria|pepino|apio|berenjena|cebolla|morr[oó]n|papa|batata|frutilla|ar[aá]ndano|manzana|banana|lim[oó]n|palmito|champi|rabanito|jengibre|albahaca|perejil|repollo|chaucha|esp[aá]rrago|verdeo|palta)/.test(t)) {
      return 'verduleria';
    }
    return 'almacen';
  }

  function inferAppliancesFromRecipe(raw) {
    const text = `${raw.title || ''} ${(raw.instructions || []).join(' ')} ${raw.summary || ''}`.toLowerCase();
    const found = new Set();
    if (/(sart[eé]n|plancha|salte[aá]|herv[ií]|rehog[aá]|revuelto|omelette|wok)/.test(text)) found.add('hornalla');
    if (/(horno|horne[aá]|gratin[aá]|asada|asado)/.test(text)) found.add('horno');
    if (/(freidora|airfryer|air fryer)/.test(text)) found.add('freidora');
    if (/(microondas)/.test(text)) found.add('microondas');
    if (/(licuad|batido|procesadora)/.test(text)) found.add('licuadora');
    if (/(plancha|olla|grill)/.test(text)) found.add('olla_plancha');
    if (found.size === 0) found.add('hornalla');
    return Array.from(found);
  }

  function estimateRecipeCostArs(raw) {
    const text = `${raw.title || ''} ${(raw.itemsA || []).join(' ')} ${(raw.itemsE || []).join(' ')}`.toLowerCase();
    let base = raw.category === 'desayuno' ? 1350 : raw.category === 'cena' ? 1900 : 2300;
    if (/(salm[oó]n|trucha|lomo|langostino|palmito|nuez|almendra|arándano)/.test(text)) base += 1800;
    if (/(bife|cuadril|peceto|vacuno|carne roja)/.test(text)) base += 850;
    if (/(palta|aguacate)/.test(text)) base += 450;
    if (/(at[uú]n|merluza|pescado)/.test(text)) base += 500;
    if (/(pollo|pechuga|pavo)/.test(text)) base += 250;
    if (/(huevo|zapallito|espinaca|ricota)/.test(text)) base -= 150;
    return Math.max(950, Math.round(base / 50) * 50);
  }

  function parseRawIngredientLine(line) {
    const clean = String(line || '').trim();
    if (!clean || clean.startsWith('(') || clean.toLowerCase().startsWith('ninguno')) return null;

    // Quitar anotaciones entre paréntesis para consolidar mejor el nombre
    const withoutParens = clean.replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
    const aisle = classifyAisle(withoutParens);

    // Intentar extraer cantidad + unidad al inicio (ej: "180g de pechuga de pollo", "3 huevos...", "1/2 palta...")
    const match = withoutParens.match(/^(\d+(?:[.,]\d+)?|\d+\/\d+)\s*(kg|g|gr|ml|l|lata|latas|rebanadas?|tazas?|cdas?|cditas?|unidades?|u)?\s*(?:de\s+)?(.+)$/i);
    if (match) {
      let qtyRaw = match[1];
      let qty = 1;
      if (qtyRaw.includes('/')) {
        const [n, d] = qtyRaw.split('/').map(Number);
        qty = d ? n / d : 1;
      } else {
        qty = parseFloat(qtyRaw.replace(',', '.')) || 1;
      }
      let unit = (match[2] || 'u').toLowerCase();
      if (unit === 'gr') unit = 'g';
      if (unit.startsWith('rebanada')) unit = 'rebanada';
      if (unit.startsWith('lata')) unit = 'lata';
      if (unit.startsWith('taza')) unit = 'taza';
      if (unit.startsWith('cda')) unit = 'cda';
      if (unit.startsWith('cdita')) unit = 'cdita';
      if (unit.startsWith('unidad')) unit = 'u';

      let name = match[3].trim();
      name = name.replace(/,.*$/, '').trim();
      if (name.length > 44) name = name.slice(0, 44).trim();
      return { name: capitalizeFirst(name), qty, unit, aisle };
    }

    return {
      name: capitalizeFirst(withoutParens.replace(/,.*$/, '').slice(0, 44).trim()),
      qty: 1,
      unit: 'porción',
      aisle
    };
  }

  function capitalizeFirst(s) {
    if (!s) return '';
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  function adaptCatalogRecipe(raw) {
    if (!raw || !raw.id || !['desayuno', 'almuerzo', 'cena'].includes(raw.category)) return null;
    const ingList = [];
    (raw.itemsA || []).forEach(line => {
      const parsed = parseRawIngredientLine(line);
      if (parsed) ingList.push(parsed);
    });
    (raw.itemsE || []).forEach(line => {
      const parsed = parseRawIngredientLine(line);
      if (parsed) ingList.push(parsed);
    });

    const tags = [];
    const prepMins = parseInt(String(raw.prepTime || '15'), 10) || 15;
    if (prepMins <= 12) tags.push('Rápido y fácil');
    if (Number(raw.protein) >= 26) tags.push('Alto en proteína');
    if (tags.length === 0 || Number(raw.typeAPercent) >= 75) tags.push('Equilibrado');
    if (raw.pregnancySafe) tags.push('Embarazo OK');

    return {
      id: `cat_${raw.id}`,
      category: raw.category,
      title: raw.title,
      emoji: raw.emoji || '🍽️',
      prepTime: raw.prepTime || '15 min',
      calories: Number(raw.calories) || 380,
      protein: Number(raw.protein) || 24,
      carbs: Number(raw.carbs) || 18,
      fat: Number(raw.fat) || 20,
      typeAPercent: Number(raw.typeAPercent) || 75,
      typeEPercent: Number(raw.typeEPercent) || 25,
      costArs: estimateRecipeCostArs(raw),
      appliances: inferAppliancesFromRecipe(raw),
      tags: tags.slice(0, 3),
      ingredients: ingList.length > 0 ? ingList : [{ name: raw.title, qty: 1, unit: 'porción', aisle: 'almacen' }],
      steps: Array.isArray(raw.instructions) ? raw.instructions : []
    };
  }

  // =========================================================================
  // CLASE PRINCIPAL: BudgetPlannerManager
  // =========================================================================
  class BudgetPlannerManager {
    constructor() {
      this.state = this.loadState();
      this._initialized = false;
      this._eventsBound = false;
    }

    init() {
      if (this._initialized) return;
      this._initialized = true;
      const root = document.getElementById('diet-view-budget');
      if (root) {
        this.setupDelegatedEvents(root);
      }
      this.render();
    }

    loadState() {
      const def = getDefaultState();
      try {
        const raw = localStorage.getItem(BP_STORAGE_KEY);
        if (!raw) return def;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') return def;

        const validDays = DAYS_CONFIG.map(d => d.key);
        const days = Array.isArray(parsed.days)
          ? parsed.days.filter(d => validDays.includes(d))
          : def.days;

        const validMarkets = SUPERMARKETS.map(s => s.id);
        const supermarkets = Array.isArray(parsed.supermarkets)
          ? parsed.supermarkets.filter(s => validMarkets.includes(s))
          : def.supermarkets;

        const validApps = APPLIANCES.map(a => a.id);
        const appliances = Array.isArray(parsed.appliances)
          ? parsed.appliances.filter(a => validApps.includes(a))
          : def.appliances;

        return {
          wizardCompleted: Boolean(parsed.wizardCompleted),
          wizardStep: [1, 2, 3, 4].includes(Number(parsed.wizardStep)) ? Number(parsed.wizardStep) : 1,
          activePlanView: parsed.activePlanView === 'shopping' ? 'shopping' : 'menu',
          selectedDay: validDays.includes(parsed.selectedDay) ? parsed.selectedDay : (days[0] || 'lun'),
          supermarkets: supermarkets.length > 0 ? supermarkets : def.supermarkets,
          budgetArs: Math.min(250000, Math.max(25000, Number(parsed.budgetArs) || 60000)),
          diners: Math.min(6, Math.max(1, Number(parsed.diners) || 2)),
          days: days.length > 0 ? days : def.days,
          appliances: appliances.length > 0 ? appliances : def.appliances,
          plan: (parsed.plan && typeof parsed.plan === 'object') ? parsed.plan : {},
          checkedShopping: (parsed.checkedShopping && typeof parsed.checkedShopping === 'object') ? parsed.checkedShopping : {},
          expandedRecipeKey: null,
          generatedAt: parsed.generatedAt || null
        };
      } catch (e) {
        return def;
      }
    }

    saveState() {
      try {
        localStorage.setItem(BP_STORAGE_KEY, JSON.stringify(this.state));
      } catch (e) {
        console.warn('[BudgetPlanner] No se pudo guardar el estado:', e);
      }
    }

    // =========================================================================
    // POOL DE RECETAS (Built-in + recipes_catalog.json si está cargado)
    // =========================================================================
    getAllRecipes() {
      const pool = [...BUILTIN_RECIPES];
      const seenTitles = new Set(pool.map(r => r.title.toLowerCase()));

      if (window.dietManager && Array.isArray(window.dietManager.recipes)) {
        window.dietManager.recipes.forEach(raw => {
          const adapted = adaptCatalogRecipe(raw);
          if (adapted && !seenTitles.has(adapted.title.toLowerCase())) {
            seenTitles.add(adapted.title.toLowerCase());
            pool.push(adapted);
          }
        });
      }
      return pool;
    }

    getSupermarketPriceFactor() {
      const chosen = SUPERMARKETS.filter(s => this.state.supermarkets.includes(s.id));
      if (chosen.length === 0) return 1.0;
      const sum = chosen.reduce((acc, s) => acc + s.priceFactor, 0);
      return sum / chosen.length;
    }

    getRecipeCostForHousehold(recipe) {
      const factor = this.getSupermarketPriceFactor();
      return Math.round((Number(recipe.costArs) || 1800) * factor * this.state.diners);
    }

    getCompatibleRecipes(category) {
      const all = this.getAllRecipes().filter(r => r.category === category);
      const userApps = this.state.appliances;
      const compatible = all.filter(r =>
        Array.isArray(r.appliances) && r.appliances.some(app => userApps.includes(app))
      );
      return compatible.length > 0 ? compatible : all;
    }

    // =========================================================================
    // GENERACIÓN Y ROTACIÓN INTELIGENTE DEL PLAN SEMANAL
    // =========================================================================
    generateWeeklyPlan({ keepExisting = false } = {}) {
      const activeDays = this.state.days;
      const factor = this.getSupermarketPriceFactor();
      const totalPortions = Math.max(1, activeDays.length * 3 * this.state.diners);
      const targetPerPortion = this.state.budgetArs / totalPortions;

      const newPlan = keepExisting && this.state.plan ? { ...this.state.plan } : {};
      const usedCount = {};

      const pickRecipeForSlot = (category, dayIdx, slotBudgetPortion) => {
        const candidates = this.getCompatibleRecipes(category);
        if (candidates.length === 0) return null;

        // Ordenar por cercanía al presupuesto objetivo por porción, premiando variedad
        const scored = candidates.map((r, idx) => {
          const effCost = (Number(r.costArs) || 1800) * factor;
          const diff = effCost - slotBudgetPortion;
          // Penalizar más si supera el presupuesto objetivo cuando el presupuesto es ajustado
          const budgetPenalty = diff > 0 ? diff * 1.45 : Math.abs(diff) * 0.45;
          const repeatPenalty = (usedCount[r.id] || 0) * 1800;
          // Pequeño sesgo para que las recetas estructuradas built-in salgan primero en listas de compras súper precisas
          const builtinBonus = r.id.startsWith('bp_') ? -180 : 0;
          const jitter = ((dayIdx * 7 + idx * 13) % 100);
          return { recipe: r, score: budgetPenalty + repeatPenalty + builtinBonus + jitter };
        });

        scored.sort((a, b) => a.score - b.score);
        const chosen = scored[0].recipe;
        usedCount[chosen.id] = (usedCount[chosen.id] || 0) + 1;
        return chosen.id;
      };

      activeDays.forEach((dayKey, dayIdx) => {
        if (keepExisting && newPlan[dayKey] && newPlan[dayKey].desayuno && newPlan[dayKey].almuerzo && newPlan[dayKey].cena) {
          return;
        }
        newPlan[dayKey] = {
          desayuno: pickRecipeForSlot('desayuno', dayIdx, targetPerPortion * 0.72),
          almuerzo: pickRecipeForSlot('almuerzo', dayIdx, targetPerPortion * 1.22),
          cena: pickRecipeForSlot('cena', dayIdx, targetPerPortion * 1.06)
        };
      });

      this.state.plan = newPlan;
      if (!activeDays.includes(this.state.selectedDay)) {
        this.state.selectedDay = activeDays[0] || 'lun';
      }
      this.state.wizardCompleted = true;
      this.state.generatedAt = new Date().toISOString();
      this.saveState();
    }

    findRecipeById(recipeId, fallbackCategory) {
      const all = this.getAllRecipes();
      const found = all.find(r => r.id === recipeId);
      if (found) return found;
      const compat = this.getCompatibleRecipes(fallbackCategory || 'almuerzo');
      return compat[0] || all[0] || null;
    }

    calculateTotalEstimatedCost() {
      let total = 0;
      this.state.days.forEach(dayKey => {
        const dayPlan = this.state.plan[dayKey];
        if (!dayPlan) return;
        ['desayuno', 'almuerzo', 'cena'].forEach(mealType => {
          const rec = this.findRecipeById(dayPlan[mealType], mealType);
          if (rec) total += this.getRecipeCostForHousehold(rec);
        });
      });
      return total;
    }

    swapMeal(dayKey, mealType) {
      if (window.soundEngine) window.soundEngine.playTap();
      const dayPlan = this.state.plan[dayKey];
      if (!dayPlan) return;

      const currentId = dayPlan[mealType];
      const currentRec = this.findRecipeById(currentId, mealType);
      const candidates = this.getCompatibleRecipes(mealType).filter(r => r.id !== currentId);
      if (candidates.length === 0) return;

      const currentTotal = this.calculateTotalEstimatedCost();
      const currentCost = currentRec ? this.getRecipeCostForHousehold(currentRec) : 0;
      const remainingHeadroom = this.state.budgetArs - (currentTotal - currentCost);

      // Filtrar alternativas que mantengan el plan dentro del presupuesto (si hay), sino elegir la más económica
      const affordable = candidates.filter(r => this.getRecipeCostForHousehold(r) <= Math.max(remainingHeadroom, currentCost + 400));
      const pool = affordable.length > 0 ? affordable : [...candidates].sort((a, b) => a.costArs - b.costArs);

      // Rotación determinista pero variada respecto a la receta actual
      const currentIdx = pool.findIndex(r => r.id === currentId);
      const nextSeed = (currentIdx >= 0 ? currentIdx + 1 : Math.floor(Math.random() * pool.length)) % pool.length;
      const nextRec = pool[nextSeed];

      this.state.plan[dayKey][mealType] = nextRec.id;
      this.state.expandedRecipeKey = null;
      this.saveState();
      this.render();

      if (window.reminderManager && typeof window.reminderManager.showToast === 'function') {
        window.reminderManager.showToast(`🔄 Plato cambiado a "${nextRec.title}"`);
      }
    }

    // =========================================================================
    // LISTA DE COMPRAS CONSOLIDADA POR RUBRO
    // =========================================================================
    buildConsolidatedShoppingList() {
      const groups = {
        verduleria: new Map(),
        carniceria: new Map(),
        almacen: new Map()
      };

      const diners = this.state.diners;

      this.state.days.forEach(dayKey => {
        const dayPlan = this.state.plan[dayKey];
        if (!dayPlan) return;
        ['desayuno', 'almuerzo', 'cena'].forEach(mealType => {
          const rec = this.findRecipeById(dayPlan[mealType], mealType);
          if (!rec || !Array.isArray(rec.ingredients)) return;

          rec.ingredients.forEach(ing => {
            const aisle = groups[ing.aisle] ? ing.aisle : 'almacen';
            const normName = String(ing.name || '').trim();
            if (!normName) return;
            const unit = String(ing.unit || 'u').toLowerCase();
            const mapKey = `${normName.toLowerCase()}::${unit}`;
            const qtyToAdd = (Number(ing.qty) || 1) * diners;

            if (groups[aisle].has(mapKey)) {
              const existing = groups[aisle].get(mapKey);
              existing.qty += qtyToAdd;
            } else {
              groups[aisle].set(mapKey, {
                id: `${aisle}::${mapKey}`,
                name: normName,
                qty: qtyToAdd,
                unit,
                aisle
              });
            }
          });
        });
      });

      const formatQty = (qty, unit) => {
        if (unit === 'g' && qty >= 1000) {
          const kg = (qty / 1000).toFixed(1).replace('.0', '').replace('.', ',');
          return `${kg} kg`;
        }
        if (unit === 'ml' && qty >= 1000) {
          const lt = (qty / 1000).toFixed(1).replace('.0', '').replace('.', ',');
          return `${lt} L`;
        }
        const rounded = Math.round(qty * 10) / 10;
        const cleanNum = Number.isInteger(rounded) ? String(rounded) : String(rounded).replace('.', ',');
        if (unit === 'u') return `${cleanNum} u.`;
        return `${cleanNum} ${unit}`;
      };

      const sortAndMap = (map) => Array.from(map.values())
        .sort((a, b) => a.name.localeCompare(b.name, 'es'))
        .map(item => ({
          ...item,
          displayQty: formatQty(item.qty, item.unit)
        }));

      return {
        verduleria: sortAndMap(groups.verduleria),
        carniceria: sortAndMap(groups.carniceria),
        almacen: sortAndMap(groups.almacen)
      };
    }

    buildWhatsAppText() {
      const grouped = this.buildConsolidatedShoppingList();
      const totalCost = this.calculateTotalEstimatedCost();
      const marketNames = SUPERMARKETS
        .filter(s => this.state.supermarkets.includes(s.id))
        .map(s => s.name)
        .join(' / ');
      const dayLabels = DAYS_CONFIG
        .filter(d => this.state.days.includes(d.key))
        .map(d => d.short)
        .join(', ');

      const lines = [
        '🛒 *Lista de Compras Semanal 3x1 - HabitFlow*',
        `📅 Días: ${dayLabels} (${this.state.diners} ${this.state.diners === 1 ? 'persona' : 'personas'})`,
        `🏪 Súper: ${marketNames}`,
        `💰 Estimado: ${formatArs(totalCost)} / Presupuesto: ${formatArs(this.state.budgetArs)}`,
        ''
      ];

      const pushGroup = (title, items) => {
        const pending = items.filter(i => !this.state.checkedShopping[i.id]);
        if (pending.length === 0) return;
        lines.push(title);
        pending.forEach(item => {
          lines.push(`• ${item.name} — ${item.displayQty}`);
        });
        lines.push('');
      };

      pushGroup('🥬 *Verdulería*', grouped.verduleria);
      pushGroup('🥩 *Carnicería / Proteínas*', grouped.carniceria);
      pushGroup('🧀 *Almacén / Lácteos*', grouped.almacen);

      if (lines[lines.length - 1] === '' && lines.length <= 5) {
        lines.push('✅ ¡Ya tenés todos los productos tildados!');
      }

      return lines.join('\n');
    }

    // =========================================================================
    // EVENTOS DELEGADOS (Zero-XSS)
    // =========================================================================
    setupDelegatedEvents(root) {
      if (this._eventsBound) return;
      this._eventsBound = true;

      root.addEventListener('click', (e) => {
        const el = e.target.closest('[data-bp-action]');
        if (!el) return;
        const action = el.getAttribute('data-bp-action');

        if (action === 'toggle-market') {
          const id = el.getAttribute('data-bp-value');
          if (!id) return;
          if (window.soundEngine) window.soundEngine.playTap();
          const idx = this.state.supermarkets.indexOf(id);
          if (idx >= 0) {
            if (this.state.supermarkets.length > 1) {
              this.state.supermarkets.splice(idx, 1);
            }
          } else {
            this.state.supermarkets.push(id);
          }
          this.saveState();
          this.render();
        } else if (action === 'set-diners') {
          const val = Number(el.getAttribute('data-bp-value'));
          if (val >= 1 && val <= 6) {
            if (window.soundEngine) window.soundEngine.playTap();
            this.state.diners = val;
            this.saveState();
            this.render();
          }
        } else if (action === 'toggle-day') {
          const key = el.getAttribute('data-bp-value');
          if (!key) return;
          if (window.soundEngine) window.soundEngine.playTap();
          const idx = this.state.days.indexOf(key);
          if (idx >= 0) {
            if (this.state.days.length > 1) {
              this.state.days.splice(idx, 1);
            }
          } else {
            this.state.days.push(key);
            // Mantener orden Lun..Dom
            const order = DAYS_CONFIG.map(d => d.key);
            this.state.days.sort((a, b) => order.indexOf(a) - order.indexOf(b));
          }
          this.saveState();
          this.render();
        } else if (action === 'all-week') {
          if (window.soundEngine) window.soundEngine.playTap();
          const allKeys = DAYS_CONFIG.map(d => d.key);
          const isAll = this.state.days.length === 7;
          this.state.days = isAll ? ['lun', 'mar', 'mie', 'jue', 'vie'] : allKeys;
          this.saveState();
          this.render();
        } else if (action === 'toggle-appliance') {
          const id = el.getAttribute('data-bp-value');
          if (!id) return;
          if (window.soundEngine) window.soundEngine.playTap();
          const idx = this.state.appliances.indexOf(id);
          if (idx >= 0) {
            if (this.state.appliances.length > 1) {
              this.state.appliances.splice(idx, 1);
            }
          } else {
            this.state.appliances.push(id);
          }
          this.saveState();
          this.render();
        } else if (action === 'wizard-step') {
          const step = Number(el.getAttribute('data-bp-value'));
          if ([1, 2, 3, 4].includes(step)) {
            if (window.soundEngine) window.soundEngine.playTap();
            this.state.wizardStep = step;
            this.saveState();
            this.render();
          }
        } else if (action === 'edit-wizard') {
          const step = Number(el.getAttribute('data-bp-value')) || 1;
          if (window.soundEngine) window.soundEngine.playTap();
          this.state.wizardCompleted = false;
          this.state.wizardStep = [1, 2, 3, 4].includes(step) ? step : 1;
          this.saveState();
          this.render();
        } else if (action === 'generate-plan') {
          if (window.soundEngine) window.soundEngine.playSuccess();
          this.generateWeeklyPlan({ keepExisting: false });
          this.state.activePlanView = 'menu';
          this.saveState();
          this.render();
          if (window.reminderManager && typeof window.reminderManager.showToast === 'function') {
            window.reminderManager.showToast('✨ ¡Plan Semanal 3x1 armado a tu presupuesto!');
          }
        } else if (action === 'back-to-plan') {
          if (window.soundEngine) window.soundEngine.playTap();
          this.generateWeeklyPlan({ keepExisting: true });
          this.render();
        } else if (action === 'set-plan-view') {
          const view = el.getAttribute('data-bp-value');
          if (view === 'menu' || view === 'shopping') {
            if (window.soundEngine) window.soundEngine.playTap();
            this.state.activePlanView = view;
            this.saveState();
            this.render();
          }
        } else if (action === 'select-day') {
          const dayKey = el.getAttribute('data-bp-value');
          if (dayKey) {
            if (window.soundEngine) window.soundEngine.playTap();
            this.state.selectedDay = dayKey;
            this.state.expandedRecipeKey = null;
            this.saveState();
            this.render();
          }
        } else if (action === 'activate-day') {
          const dayKey = el.getAttribute('data-bp-value');
          if (dayKey && !this.state.days.includes(dayKey)) {
            if (window.soundEngine) window.soundEngine.playTap();
            this.state.days.push(dayKey);
            const order = DAYS_CONFIG.map(d => d.key);
            this.state.days.sort((a, b) => order.indexOf(a) - order.indexOf(b));
            this.generateWeeklyPlan({ keepExisting: true });
            this.state.selectedDay = dayKey;
            this.saveState();
            this.render();
          }
        } else if (action === 'swap-meal') {
          const dayKey = el.getAttribute('data-bp-day');
          const mealType = el.getAttribute('data-bp-meal');
          if (dayKey && mealType) {
            this.swapMeal(dayKey, mealType);
          }
        } else if (action === 'toggle-details') {
          const key = el.getAttribute('data-bp-value');
          if (window.soundEngine) window.soundEngine.playTap();
          this.state.expandedRecipeKey = this.state.expandedRecipeKey === key ? null : key;
          this.render();
        } else if (action === 'log-meal') {
          const dayKey = el.getAttribute('data-bp-day');
          const mealType = el.getAttribute('data-bp-meal');
          const recId = el.getAttribute('data-bp-recipe');
          const rec = this.findRecipeById(recId, mealType);
          if (rec && window.storageManager) {
            window.storageManager.addMealEntry({
              type: mealType,
              title: rec.title,
              calories: rec.calories,
              protein: rec.protein,
              carbs: rec.carbs,
              fat: rec.fat,
              typeAPercent: rec.typeAPercent,
              typeEPercent: rec.typeEPercent,
              itemsA: rec.ingredients.map(i => `${i.qty} ${i.unit} ${i.name}`),
              itemsE: [],
              photoUrl: null
            });
            if (window.soundEngine) window.soundEngine.playSuccess();
            if (window.dietManager && typeof window.dietManager.renderTodaySummaryCard === 'function') {
              window.dietManager.renderTodaySummaryCard();
              window.dietManager.renderTodayMealLog();
            }
            if (window.reminderManager && typeof window.reminderManager.showToast === 'function') {
              window.reminderManager.showToast(`✅ ¡${rec.title} sumado a Mi Día!`);
            }
          }
        } else if (action === 'toggle-shopping-item') {
          const itemId = el.getAttribute('data-bp-value');
          if (!itemId) return;
          if (window.soundEngine) window.soundEngine.playTap();
          this.state.checkedShopping[itemId] = !this.state.checkedShopping[itemId];
          this.saveState();
          this.render();
        } else if (action === 'clear-shopping-checks') {
          if (window.soundEngine) window.soundEngine.playTap();
          this.state.checkedShopping = {};
          this.saveState();
          this.render();
        } else if (action === 'copy-whatsapp') {
          const text = this.buildWhatsAppText();
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(() => {
              if (window.reminderManager && typeof window.reminderManager.showToast === 'function') {
                window.reminderManager.showToast('📋 ¡Lista copiada al portapapeles!');
              }
            }).catch(() => {});
          }
        } else if (action === 'send-whatsapp') {
          const text = this.buildWhatsAppText();
          const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
          window.open(url, '_blank', 'noopener,noreferrer');
        }
      });

      // Slider de Presupuesto en tiempo real (sin re-renderizar todo el DOM mientras se arrastra)
      root.addEventListener('input', (e) => {
        if (e.target && e.target.id === 'bp-budget-slider') {
          const val = Math.min(250000, Math.max(25000, Number(e.target.value) || 60000));
          this.state.budgetArs = val;
          const label = document.getElementById('bp-budget-live-amount');
          const tierEl = document.getElementById('bp-budget-live-tier');
          const perDayEl = document.getElementById('bp-budget-live-perday');
          if (label) label.textContent = formatArs(val);
          if (tierEl) tierEl.textContent = this.getBudgetTierLabel(val);
          if (perDayEl) {
            const perPersonDay = Math.round(val / Math.max(1, this.state.days.length * this.state.diners));
            perDayEl.textContent = `${formatArs(perPersonDay)} por persona/día`;
          }
        }
      });

      root.addEventListener('change', (e) => {
        if (e.target && e.target.id === 'bp-budget-slider') {
          this.saveState();
        }
      });
    }

    getBudgetTierLabel(budget) {
      const perPerson = budget / Math.max(1, this.state.diners);
      if (perPerson < 22000) return '💡 Modo Ahorro Inteligente 3x1';
      if (perPerson < 40000) return '⚖️ Presupuesto Equilibrado';
      if (perPerson < 65000) return '✨ Confort Familiar 3x1';
      return '🥩 Selección Premium & Pescados';
    }

    // =========================================================================
    // RENDER PRINCIPAL
    // =========================================================================
    render() {
      const root = document.getElementById('diet-view-budget');
      if (!root) return;

      if (!this.state.wizardCompleted || Object.keys(this.state.plan || {}).length === 0) {
        root.innerHTML = this.renderWizardHtml();
      } else {
        root.innerHTML = this.renderPlanDashboardHtml();
      }
    }

    // =========================================================================
    // RENDER DEL ASISTENTE EN 4 PASOS
    // =========================================================================
    renderWizardHtml() {
      const step = this.state.wizardStep || 1;
      const stepLabels = [
        { n: 1, title: 'Súper' },
        { n: 2, title: 'Presupuesto' },
        { n: 3, title: 'Días' },
        { n: 4, title: 'Cocina' }
      ];

      const hasPreviousPlan = Object.keys(this.state.plan || {}).length > 0;

      const stepperHtml = stepLabels.map(s => {
        const isActive = s.n === step;
        const isDone = s.n < step;
        return `
          <button type="button" data-bp-action="wizard-step" data-bp-value="${s.n}" class="bp-step-pill ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}">
            <span class="bp-step-num">${isDone ? '✓' : s.n}</span>
            <span>${escapeHtml(s.title)}</span>
          </button>
        `;
      }).join('');

      let bodyHtml = '';
      if (step === 1) bodyHtml = this.renderStep1Supermarkets();
      if (step === 2) bodyHtml = this.renderStep2Budget();
      if (step === 3) bodyHtml = this.renderStep3Days();
      if (step === 4) bodyHtml = this.renderStep4Appliances();

      const navFooterHtml = `
        <div class="flex items-center justify-between gap-2 pt-2">
          ${step > 1
            ? `<button type="button" data-bp-action="wizard-step" data-bp-value="${step - 1}" class="bp-btn-secondary flex-1">← Anterior</button>`
            : (hasPreviousPlan
                ? `<button type="button" data-bp-action="back-to-plan" class="bp-btn-secondary flex-1">← Ver mi Plan</button>`
                : '<div></div>'
              )
          }
          ${step < 4
            ? `<button type="button" data-bp-action="wizard-step" data-bp-value="${step + 1}" class="bp-btn-primary flex-1">Siguiente →</button>`
            : `<button type="button" data-bp-action="generate-plan" class="bp-btn-generate flex-1">✨ Generar Plan 3x1</button>`
          }
        </div>
      `;

      return `
        <div class="bp-root flex flex-col gap-3.5">
          <!-- Cabecera del Planificador -->
          <div class="bp-hero-card">
            <div class="flex items-center justify-between gap-2">
              <div>
                <span class="bp-badge-ars">🇦🇷 PLANIFICADOR SEMANAL ARS $</span>
                <h3 class="bp-hero-title">Comé 3x1 cuidando tu bolsillo</h3>
                <p class="bp-hero-sub">Configurá en 4 pasos y obtené menú + lista de compras automática.</p>
              </div>
              <span class="text-2xl">🛒</span>
            </div>
            <div class="grid grid-cols-4 gap-1.5 mt-3">
              ${stepperHtml}
            </div>
          </div>

          <!-- Paso Actual -->
          <div class="bp-card">
            ${bodyHtml}
            ${navFooterHtml}
          </div>
        </div>
      `;
    }

    renderStep1Supermarkets() {
      const selected = this.state.supermarkets;
      const cards = SUPERMARKETS.map(s => {
        const isSelected = selected.includes(s.id);
        return `
          <button type="button" data-bp-action="toggle-market" data-bp-value="${escapeHtml(s.id)}" class="bp-market-card ${isSelected ? 'selected' : ''}">
            <div class="flex items-start justify-between gap-2 w-full">
              <div class="flex items-center gap-2 min-w-0">
                <span class="text-xl shrink-0">${s.emoji}</span>
                <span class="bp-market-name truncate">${escapeHtml(s.name)}</span>
              </div>
              <span class="bp-check-circle">${isSelected ? '✓' : ''}</span>
            </div>
            <p class="bp-market-tip">💳 ${escapeHtml(s.bankTip)}</p>
          </button>
        `;
      }).join('');

      return `
        <div class="flex flex-col gap-3">
          <div>
            <span class="bp-step-kicker">Paso 1 de 4</span>
            <h4 class="bp-step-heading">¿Dónde hacés tus compras?</h4>
            <p class="bp-step-desc">Podés elegir uno o combinar varios súper (ajustamos los costos estimados y promos bancarias).</p>
          </div>
          <div class="grid grid-cols-1 gap-2">
            ${cards}
          </div>
        </div>
      `;
    }

    renderStep2Budget() {
      const budget = this.state.budgetArs;
      const diners = this.state.diners;
      const perPersonDay = Math.round(budget / Math.max(1, this.state.days.length * diners));

      const dinerBtns = [1, 2, 3, 4, 5, 6].map(n => `
        <button type="button" data-bp-action="set-diners" data-bp-value="${n}" class="bp-diner-btn ${diners === n ? 'selected' : ''}">
          ${n}
        </button>
      `).join('');

      return `
        <div class="flex flex-col gap-4">
          <div>
            <span class="bp-step-kicker">Paso 2 de 4</span>
            <h4 class="bp-step-heading">Presupuesto semanal y comensales</h4>
            <p class="bp-step-desc">Elegí cuánto querés gastar en ARS $ y para cuántas personas cocinás.</p>
          </div>

          <!-- Display en vivo del presupuesto -->
          <div class="bp-budget-display">
            <span class="bp-budget-caption">Presupuesto Semanal Objetivo</span>
            <div id="bp-budget-live-amount" class="bp-budget-amount">${formatArs(budget)}</div>
            <div class="flex items-center justify-between gap-2 w-full mt-1 flex-wrap">
              <span id="bp-budget-live-tier" class="bp-budget-tier">${escapeHtml(this.getBudgetTierLabel(budget))}</span>
              <span id="bp-budget-live-perday" class="bp-budget-perday">${formatArs(perPersonDay)} por persona/día</span>
            </div>

            <div class="w-full mt-3">
              <input id="bp-budget-slider" type="range" min="25000" max="250000" step="5000" value="${budget}" class="bp-range-slider w-full">
              <div class="flex items-center justify-between text-[10px] font-bold bp-muted-text mt-1">
                <span>$25.000</span>
                <span>$100.000</span>
                <span>$250.000</span>
              </div>
            </div>
          </div>

          <!-- Selector de Comensales -->
          <div class="flex flex-col gap-2">
            <div class="flex items-center justify-between">
              <span class="text-xs font-extrabold bp-label-text">👥 Cantidad de comensales</span>
              <span class="text-xs font-bold bp-accent-text">${diners} ${diners === 1 ? 'persona' : 'personas'}</span>
            </div>
            <div class="grid grid-cols-6 gap-1.5">
              ${dinerBtns}
            </div>
          </div>
        </div>
      `;
    }

    renderStep3Days() {
      const activeDays = this.state.days;
      const balls = DAYS_CONFIG.map(d => {
        const isOn = activeDays.includes(d.key);
        return `
          <button type="button" data-bp-action="toggle-day" data-bp-value="${d.key}" class="bp-day-ball ${isOn ? 'active' : ''}" title="${escapeHtml(d.name)}">
            <span class="bp-day-ball-letter">${d.initial}</span>
            <span class="bp-day-ball-sub">${d.short}</span>
          </button>
        `;
      }).join('');

      const isAllWeek = activeDays.length === 7;

      return `
        <div class="flex flex-col gap-4">
          <div>
            <span class="bp-step-kicker">Paso 3 de 4</span>
            <h4 class="bp-step-heading">¿Qué días vas a cocinar?</h4>
            <p class="bp-step-desc">Tocá las bolitas para activar o desactivar días. Por defecto viene de Lunes a Viernes.</p>
          </div>

          <div class="grid grid-cols-7 gap-1.5 py-2">
            ${balls}
          </div>

          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-bold bp-muted-text">
              ${activeDays.length} ${activeDays.length === 1 ? 'día activo' : 'días activos'} (${activeDays.length * 3} comidas)
            </span>
            <button type="button" data-bp-action="all-week" class="bp-pill-action">
              ${isAllWeek ? '📅 Volver a L–V' : '🗓️ Toda la semana'}
            </button>
          </div>
        </div>
      `;
    }

    renderStep4Appliances() {
      const selected = this.state.appliances;
      const cards = APPLIANCES.map(app => {
        const isSelected = selected.includes(app.id);
        return `
          <button type="button" data-bp-action="toggle-appliance" data-bp-value="${escapeHtml(app.id)}" class="bp-appliance-card ${isSelected ? 'selected' : ''}">
            <span class="text-2xl">${app.emoji}</span>
            <span class="bp-appliance-name">${escapeHtml(app.name)}</span>
            <span class="bp-appliance-hint">${escapeHtml(app.hint)}</span>
          </button>
        `;
      }).join('');

      return `
        <div class="flex flex-col gap-3">
          <div>
            <span class="bp-step-kicker">Paso 4 de 4</span>
            <h4 class="bp-step-heading">Electrodomésticos en tu cocina</h4>
            <p class="bp-step-desc">Filtramos recetas 3x1 compatibles con lo que realmente usás en casa.</p>
          </div>
          <div class="grid grid-cols-2 gap-2">
            ${cards}
          </div>
        </div>
      `;
    }

    // =========================================================================
    // RENDER DE LA PANTALLA DE PLAN GENERADO + LISTA DE COMPRAS
    // =========================================================================
    renderPlanDashboardHtml() {
      const totalCost = this.calculateTotalEstimatedCost();
      const budget = this.state.budgetArs;
      const pct = Math.min(130, Math.round((totalCost / Math.max(1, budget)) * 100));
      const barWidth = Math.min(100, pct);
      const isOver = totalCost > budget;
      const isTight = !isOver && pct >= 88;

      const statusClass = isOver ? 'over' : isTight ? 'tight' : 'ok';
      const statusMsg = isOver
        ? `⚠️ Excede en ${formatArs(totalCost - budget)} — tocá 🔄 Cambiar o ajustá presupuesto`
        : `✅ Ahorrás ${formatArs(budget - totalCost)} respecto a tu tope semanal`;

      const marketsSelected = SUPERMARKETS.filter(s => this.state.supermarkets.includes(s.id));
      const marketTitle = marketsSelected.map(s => `${s.emoji} ${s.name}`).join(' + ');
      const topTip = marketsSelected[0] ? marketsSelected[0].bankTip : '';

      const quickEditChips = `
        <div class="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          <button type="button" data-bp-action="edit-wizard" data-bp-value="1" class="bp-edit-chip">🏪 ${escapeHtml(marketsSelected.map(m => m.name).join(', '))}</button>
          <button type="button" data-bp-action="edit-wizard" data-bp-value="2" class="bp-edit-chip">👥 ${this.state.diners} pers.</button>
          <button type="button" data-bp-action="edit-wizard" data-bp-value="3" class="bp-edit-chip">📅 ${this.state.days.length} días</button>
          <button type="button" data-bp-action="edit-wizard" data-bp-value="4" class="bp-edit-chip">🍳 ${this.state.appliances.length} equipos</button>
          <button type="button" data-bp-action="generate-plan" class="bp-edit-chip bp-edit-chip-regen">✨ Rearmar</button>
        </div>
      `;

      // Conteo para badge de Lista de Compras
      const shoppingGroups = this.buildConsolidatedShoppingList();
      const allShopItems = [
        ...shoppingGroups.verduleria,
        ...shoppingGroups.carniceria,
        ...shoppingGroups.almacen
      ];
      const pendingCount = allShopItems.filter(i => !this.state.checkedShopping[i.id]).length;

      const viewSwitcher = `
        <div class="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bp-view-switcher">
          <button type="button" data-bp-action="set-plan-view" data-bp-value="menu" class="bp-view-btn ${this.state.activePlanView === 'menu' ? 'active' : ''}">
            🍽️ Menú Semanal
          </button>
          <button type="button" data-bp-action="set-plan-view" data-bp-value="shopping" class="bp-view-btn ${this.state.activePlanView === 'shopping' ? 'active' : ''}">
            🛒 Lista de Compras (${pendingCount})
          </button>
        </div>
      `;

      const innerContent = this.state.activePlanView === 'shopping'
        ? this.renderShoppingListHtml(shoppingGroups, allShopItems)
        : this.renderWeeklyMenuHtml();

      return `
        <div class="bp-root flex flex-col gap-3.5">
          <!-- Resumen Costo vs Presupuesto -->
          <div class="bp-summary-card">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <span class="bp-step-kicker">Costo estimado del plan</span>
                <div class="flex items-baseline gap-1.5 flex-wrap mt-0.5">
                  <span class="bp-cost-big">${formatArs(totalCost)}</span>
                  <span class="bp-cost-budget">/ ${formatArs(budget)}</span>
                </div>
              </div>
              <button type="button" data-bp-action="edit-wizard" data-bp-value="2" class="bp-pill-action shrink-0">
                ✏️ Editar
              </button>
            </div>

            <!-- Barra de progreso -->
            <div class="bp-budget-bar-track mt-2.5">
              <div class="bp-budget-bar-fill ${statusClass}" style="width: ${barWidth}%"></div>
            </div>
            <p class="bp-budget-status ${statusClass} mt-1.5">${escapeHtml(statusMsg)}</p>

            <!-- Súper elegido + tip bancario -->
            <div class="bp-market-banner mt-2.5">
              <div class="text-[11px] font-extrabold bp-label-text">${escapeHtml(marketTitle)}</div>
              <div class="text-[10px] bp-muted-text mt-0.5">💳 ${escapeHtml(topTip)}</div>
            </div>

            <div class="mt-2.5">
              ${quickEditChips}
            </div>
          </div>

          ${viewSwitcher}
          ${innerContent}
        </div>
      `;
    }

    renderWeeklyMenuHtml() {
      const activeDays = this.state.days;
      const selectedDay = this.state.selectedDay;
      const isSelectedActive = activeDays.includes(selectedDay);

      const calendarStrip = DAYS_CONFIG.map(d => {
        const isActiveDay = activeDays.includes(d.key);
        const isCurrent = selectedDay === d.key;
        return `
          <button type="button" data-bp-action="select-day" data-bp-value="${d.key}" class="bp-cal-day ${isCurrent ? 'selected' : ''} ${!isActiveDay ? 'off' : ''}">
            <span class="bp-cal-short">${d.short}</span>
            <span class="bp-cal-dot">${isActiveDay ? '●' : '○'}</span>
          </button>
        `;
      }).join('');

      if (!isSelectedActive) {
        const dayMeta = DAYS_CONFIG.find(d => d.key === selectedDay) || { name: 'Este día' };
        return `
          <div class="flex flex-col gap-3">
            <div class="grid grid-cols-7 gap-1">${calendarStrip}</div>
            <div class="bp-card text-center py-6 flex flex-col items-center gap-3">
              <span class="text-3xl">😌</span>
              <div>
                <h4 class="text-sm font-extrabold bp-label-text">${escapeHtml(dayMeta.name)}: Día libre de cocina</h4>
                <p class="text-xs bp-muted-text mt-1">Podés aprovechar sobras del día anterior o sumarlo ahora mismo.</p>
              </div>
              <button type="button" data-bp-action="activate-day" data-bp-value="${escapeHtml(selectedDay)}" class="bp-btn-primary px-4">
                + Activar ${escapeHtml(dayMeta.name)} en el plan
              </button>
            </div>
          </div>
        `;
      }

      const dayPlan = this.state.plan[selectedDay] || {};
      const dayMeta = DAYS_CONFIG.find(d => d.key === selectedDay) || { name: 'Hoy' };

      const slots = [
        { key: 'desayuno', label: 'Desayuno', icon: '🌅' },
        { key: 'almuerzo', label: 'Almuerzo', icon: '☀️' },
        { key: 'cena', label: 'Cena', icon: '🌙' }
      ];

      let daySubtotal = 0;
      const cardsHtml = slots.map(slot => {
        const rec = this.findRecipeById(dayPlan[slot.key], slot.key);
        if (!rec) return '';
        const slotCost = this.getRecipeCostForHousehold(rec);
        daySubtotal += slotCost;
        const expandKey = `${selectedDay}_${slot.key}`;
        const isExpanded = this.state.expandedRecipeKey === expandKey;

        const tagsHtml = (rec.tags || []).map(tag => `<span class="bp-recipe-tag">${escapeHtml(tag)}</span>`).join('');
        const ingHtml = (rec.ingredients || []).map(ing => {
          const totalQty = Math.round(ing.qty * this.state.diners * 10) / 10;
          const cleanQty = Number.isInteger(totalQty) ? totalQty : String(totalQty).replace('.', ',');
          return `<li>• ${escapeHtml(ing.name)} (${cleanQty} ${escapeHtml(ing.unit)})</li>`;
        }).join('');
        const stepsHtml = (rec.steps || []).map((st, idx) => `<li><strong>${idx + 1}.</strong> ${escapeHtml(st)}</li>`).join('');

        return `
          <div class="bp-meal-card">
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="bp-meal-slot-badge">${slot.icon} ${slot.label}</span>
              <div class="flex items-center gap-2">
                <span class="bp-meal-cost">${formatArs(slotCost)} <small>(${this.state.diners}p)</small></span>
                <button type="button" data-bp-action="swap-meal" data-bp-day="${escapeHtml(selectedDay)}" data-bp-meal="${slot.key}" class="bp-swap-btn" title="Cambiar por otra receta compatible">
                  🔄 Cambiar
                </button>
              </div>
            </div>

            <div class="flex items-start gap-2.5">
              <span class="bp-meal-emoji">${escapeHtml(rec.emoji)}</span>
              <div class="min-w-0 flex-1">
                <h4 class="bp-meal-title">${escapeHtml(rec.title)}</h4>
                <div class="flex items-center gap-2 text-[10px] bp-muted-text mt-1 flex-wrap">
                  <span>⏱️ ${escapeHtml(rec.prepTime)}</span>
                  <span>•</span>
                  <span class="font-bold bp-emerald-text">${Number(rec.calories)} kcal</span>
                  <span>•</span>
                  <span>${Number(rec.typeAPercent)}% A / ${Number(rec.typeEPercent)}% E</span>
                </div>
                <div class="flex items-center gap-1 flex-wrap mt-2">
                  ${tagsHtml}
                </div>
              </div>
            </div>

            <div class="flex items-center justify-between gap-2 mt-3 pt-2.5 bp-meal-actions-bar">
              <button type="button" data-bp-action="toggle-details" data-bp-value="${escapeHtml(expandKey)}" class="bp-detail-toggle-btn">
                ${isExpanded ? '▲ Ocultar ingredientes' : '📋 Ingredientes y pasos'}
              </button>
              <button type="button" data-bp-action="log-meal" data-bp-day="${escapeHtml(selectedDay)}" data-bp-meal="${slot.key}" data-bp-recipe="${escapeHtml(rec.id)}" class="bp-log-today-btn">
                + Sumar a Mi Día
              </button>
            </div>

            ${isExpanded ? `
              <div class="bp-recipe-drawer mt-2.5">
                <div class="mb-2">
                  <span class="text-[10px] font-extrabold uppercase tracking-wider bp-accent-text">Ingredientes (para ${this.state.diners} ${this.state.diners === 1 ? 'persona' : 'personas'})</span>
                  <ul class="bp-drawer-list mt-1">${ingHtml}</ul>
                </div>
                ${stepsHtml ? `
                  <div class="pt-2 bp-drawer-sep">
                    <span class="text-[10px] font-extrabold uppercase tracking-wider bp-emerald-text">Preparación rápida</span>
                    <ol class="bp-drawer-list mt-1">${stepsHtml}</ol>
                  </div>
                ` : ''}
              </div>
            ` : ''}
          </div>
        `;
      }).join('');

      return `
        <div class="flex flex-col gap-3">
          <div class="grid grid-cols-7 gap-1">${calendarStrip}</div>
          <div class="flex items-center justify-between px-1">
            <span class="text-xs font-extrabold bp-label-text">📅 Menú del ${escapeHtml(dayMeta.name)}</span>
            <span class="text-xs font-bold bp-accent-text">Subtotal día: ${formatArs(daySubtotal)}</span>
          </div>
          <div class="flex flex-col gap-2.5">
            ${cardsHtml}
          </div>
        </div>
      `;
    }

    renderShoppingListHtml(grouped, allItems) {
      const totalItems = allItems.length;
      const doneItems = allItems.filter(i => this.state.checkedShopping[i.id]).length;
      const progressPct = totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0;

      const sections = [
        { key: 'verduleria', title: '🥬 Verdulería', items: grouped.verduleria },
        { key: 'carniceria', title: '🥩 Carnicería / Proteínas', items: grouped.carniceria },
        { key: 'almacen', title: '🧀 Almacén / Lácteos', items: grouped.almacen }
      ];

      const sectionsHtml = sections.map(sec => {
        if (sec.items.length === 0) return '';
        const rows = sec.items.map(item => {
          const checked = Boolean(this.state.checkedShopping[item.id]);
          return `
            <button type="button" data-bp-action="toggle-shopping-item" data-bp-value="${escapeHtml(item.id)}" class="bp-shop-row ${checked ? 'checked' : ''}">
              <span class="bp-shop-checkbox">${checked ? '✓' : ''}</span>
              <span class="bp-shop-name">${escapeHtml(item.name)}</span>
              <span class="bp-shop-qty">${escapeHtml(item.displayQty)}</span>
            </button>
          `;
        }).join('');

        return `
          <div class="bp-shop-group">
            <div class="flex items-center justify-between mb-2">
              <h4 class="text-xs font-extrabold bp-label-text">${sec.title}</h4>
              <span class="text-[10px] font-bold bp-muted-text">${sec.items.length} ítems</span>
            </div>
            <div class="flex flex-col gap-1.5">
              ${rows}
            </div>
          </div>
        `;
      }).join('');

      return `
        <div class="flex flex-col gap-3">
          <!-- Progreso + Acciones WhatsApp -->
          <div class="bp-card">
            <div class="flex items-center justify-between gap-2">
              <div>
                <h4 class="text-xs font-extrabold bp-label-text">🛒 Lista consolidada (${this.state.days.length} días • ${this.state.diners} pers.)</h4>
                <p class="text-[11px] bp-muted-text mt-0.5">${doneItems} de ${totalItems} productos en el carrito (${progressPct}%)</p>
              </div>
              ${doneItems > 0 ? `
                <button type="button" data-bp-action="clear-shopping-checks" class="bp-pill-action">Desmarcar</button>
              ` : ''}
            </div>

            <div class="bp-budget-bar-track mt-2">
              <div class="bp-budget-bar-fill ok" style="width: ${progressPct}%"></div>
            </div>

            <div class="grid grid-cols-2 gap-2 mt-3">
              <button type="button" data-bp-action="copy-whatsapp" class="bp-btn-secondary">
                📋 Copiar lista
              </button>
              <button type="button" data-bp-action="send-whatsapp" class="bp-btn-whatsapp">
                📲 Enviar por WhatsApp
              </button>
            </div>
          </div>

          <!-- Rubros -->
          ${sectionsHtml || '<div class="bp-card text-center text-xs bp-muted-text">No hay ingredientes consolidados todavía.</div>'}
        </div>
      `;
    }
  }

  window.budgetPlannerManager = new BudgetPlannerManager();
})();
