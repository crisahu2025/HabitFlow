/**
 * HabitFlow - Módulo Interactivo "Mi Plan 3x1 (Cristian & Mi Esposa)"
 * Basado 100% en las enseñanzas de Frank Suárez (El Poder del Metabolismo,
 * Metabolismo Ultra Poderoso, MetabolismoTV Ep. #588, #1388 y #1491,
 * y tabla semanal de Jugos Verdes del NotebookLM de Cristian).
 *
 * Code Ahumada • Director Cristian
 */

(function () {
  'use strict';

  const MP_STORAGE = {
    PLAN_MODE: 'habitflow_mealplan_mode_v1',
    PROFILE: 'habitflow_mealplan_profile_v1',
    TIMELINE_DONE: 'habitflow_mealplan_timeline_v1',
    CHECKLIST_DONE: 'habitflow_mealplan_checklist_v1',
    WEIGHT_LOG: 'habitflow_mealplan_weight_log_v1',
    WEIGHT_LOG_PUBLIC: 'habitflow_mealplan_weight_log_public_v1'
  };

  const PLAN_MODES = [
    {
      id: 'familia',
      label: 'Embarazo Saludable (Cristian & Esposa)',
      badge: 'Perfil Activo',
      desc: 'Plan dual de Cristian (Sistema Excitado / Hígado) y cuidado prenatal 3x1.'
    },
    {
      id: 'general',
      label: 'Metabolismo 3x1 General (Bajar de peso)',
      badge: 'Público 3x1',
      desc: 'Plan universal de Frank Suárez para estabilizar insulina, desinflamar y bajar grasa.'
    },
    {
      id: 'deporte',
      label: 'Energía y Deporte',
      badge: 'Rendimiento',
      desc: 'Enfoque 3x1 con proteína magra, hidratación activa y energía limpia para entrenar.'
    }
  ];

  const DAY_META = [
    { key: 'lun', short: 'Lun', name: 'Lunes' },
    { key: 'mar', short: 'Mar', name: 'Martes' },
    { key: 'mie', short: 'Mié', name: 'Miércoles' },
    { key: 'jue', short: 'Jue', name: 'Jueves' },
    { key: 'vie', short: 'Vie', name: 'Viernes' },
    { key: 'sab', short: 'Sáb', name: 'Sábado' },
    { key: 'dom', short: 'Dom', name: 'Domingo' }
  ];

  // =========================================================================
  // TABLA EXACTA DE 7 DÍAS DE JUGOS VERDES (NotebookLM de Cristian)
  // =========================================================================
  const GREEN_JUICES_WEEK = {
    lun: {
      j1: {
        title: 'Jugo Verde #1: Espinaca, Pepino y Manzana Verde',
        prepTime: '5 min',
        calories: 65,
        typeAPercent: 90,
        typeEPercent: 10,
        itemsA: ['1 puñado grande de espinaca fresca bien lavada', '1/2 pepino con cáscara (lavado)', 'Un chorrito de agua pura si hace falta'],
        itemsE: ['1/4 de manzana verde (solo un toque para dar sabor sin disparar insulina)'],
        steps: [
          'Lavá y desinfectá muy bien la espinaca, el pepino y la manzana verde.',
          'Pasá todos los ingredientes por el extractor de jugos (no licuadora, para concentrar potasio y magnesio de rápida absorción).',
          'Serví de inmediato sin colar ni agregar azúcar y tomalo en sorbos tranquilos.'
        ],
        tipCristian: 'Alcaliniza tu cuerpo y calma el sistema nervioso excitado. Recordá: el cuerpo procesa el jugo como alimento, así que NO reemplaza tus 14 vasos de agua pura.',
        tipEsposa: 'Lavá y desinfectá muy bien cada hoja antes de pasar por el extractor. Aporta ácido fólico natural, potasio y magnesio que calman el sistema excitado.'
      },
      j2: {
        title: 'Jugo Verde #2: Zanahoria, Apio y un Toque de Jengibre',
        prepTime: '5 min',
        calories: 70,
        typeAPercent: 85,
        typeEPercent: 15,
        itemsA: ['2 tallos frescos de apio con sus hojas', '1/2 zanahoria chica (poca cantidad)', '1 rodajita muy fina de jengibre fresco'],
        itemsE: ['(Sin frutas dulces — la zanahoria en poca cantidad ya da un toque suave)'],
        steps: [
          'Lavá y cepillá bien la zanahoria y el apio.',
          'Colocá el apio, la media zanahoria y apenas un toque de jengibre en el extractor de jugos.',
          'Tomalo recién hecho junto con tu cena liviana o como complemento temprano.'
        ],
        tipCristian: 'El apio es súper diurético y rico en potasio; combinado con una cena liviana acelera la desinflamación del hígado graso.',
        tipEsposa: 'Usá solo un toque muy suave de jengibre (o omitilo si te da acidez). Siempre vegetales impecablemente lavados.'
      }
    },
    mar: {
      j1: {
        title: 'Jugo Verde #1: Pepino, Apio y Rábano',
        prepTime: '5 min',
        calories: 45,
        typeAPercent: 100,
        typeEPercent: 0,
        itemsA: ['1/2 pepino fresco', '2 tallos de apio', '2 rabanitos (rábanos) frescos bien lavados'],
        itemsE: ['Ninguno — 100% vegetales Tipo A'],
        steps: [
          'Lavá muy bien el pepino, el apio y los rabanitos.',
          'Cortá en trozos cómodos y pasalos por el extractor de jugos.',
          'Tomalo fresco al momento para aprovechar todas las enzimas vivas.'
        ],
        tipCristian: 'Cero fructosa: ideal para bajar la insulina y vaciar grasa hepática. El rábano apoya la función biliar y hepática.',
        tipEsposa: 'Refrescante, alcalino y 100% libre de azúcares. Ayuda a evitar la retención de líquidos sin sobrecargar el estómago.'
      },
      j2: {
        title: 'Jugo Verde #2: Espinaca, Zanahoria y Manzana Verde',
        prepTime: '5 min',
        calories: 75,
        typeAPercent: 85,
        typeEPercent: 15,
        itemsA: ['1 puñado grande de espinaca fresca', '1/2 zanahoria chica'],
        itemsE: ['1/4 de manzana verde (toque suave)'],
        steps: [
          'Desinfectá muy bien las hojas de espinaca, la zanahoria y la manzana.',
          'Pasá todo por el extractor comenzando por la espinaca y terminando con la manzana y zanahoria.',
          'Disfrutalo bien fresco 2 a 3 horas antes de acostarte.'
        ],
        tipCristian: 'Combinación rica en magnesio y clorofila para relajar el sistema nervioso excitado y preparar un sueño profundo.',
        tipEsposa: 'Excelente fuente natural de folato y betacarotenos. Mantiene la glucosa estable y calma el sistema nervioso por la tarde.'
      }
    },
    mie: {
      j1: {
        title: 'Jugo Verde #1: Zanahoria, Pepino y Jengibre',
        prepTime: '5 min',
        calories: 65,
        typeAPercent: 85,
        typeEPercent: 15,
        itemsA: ['1/2 pepino fresco', '1/2 zanahoria chica', '1 lámina fina de jengibre fresco'],
        itemsE: ['(Sin frutas dulces — solo la poca cantidad de zanahoria)'],
        steps: [
          'Lavá y cepillá bien la zanahoria, el pepino y el jengibre.',
          'Extraé el jugo en el extractor para lograr una concentración limpia y fácil de digerir.',
          'Serví inmediatamente y acompañá aparte con tu agua pura diaria.'
        ],
        tipCristian: 'El pepino aporta potasio y calma el sistema excitado mientras el toque de jengibre favorece la digestión sin pesadez.',
        tipEsposa: 'El pepino hidrata y el toque mínimo de jengibre suele aliviar náuseas leves (si te genera acidez, hacelo sin jengibre).'
      },
      j2: {
        title: 'Jugo Verde #2: Apio, Espinaca y Rábano',
        prepTime: '5 min',
        calories: 45,
        typeAPercent: 100,
        typeEPercent: 0,
        itemsA: ['2 tallos de apio con hojas', '1 puñado grande de espinaca', '2 rabanitos frescos'],
        itemsE: ['Ninguno — 100% vegetales Tipo A'],
        steps: [
          'Lavá hoja por hoja la espinaca y el apio; cepillá los rabanitos.',
          'Pasá todo por el extractor de jugos.',
          'Tomalo despacio junto a tu cena liviana o como cena aceleradora.'
        ],
        tipCristian: 'Fórmula nocturna de "aceleración máxima" de Frank Suárez: alta en potasio y magnesio para que el hígado se repare mientras dormís.',
        tipEsposa: 'Rico en minerales alcalinizantes para bajar tensión del sistema nervioso excitado antes del descanso nocturno.'
      }
    },
    jue: {
      j1: {
        title: 'Jugo Verde #1: Espinaca, Rábano y Manzana Verde',
        prepTime: '5 min',
        calories: 65,
        typeAPercent: 90,
        typeEPercent: 10,
        itemsA: ['1 puñado grande de espinaca fresca', '2 rabanitos lavados'],
        itemsE: ['1/4 de manzana verde'],
        steps: [
          'Lavá y desinfectá bien todos los vegetales y la manzana.',
          'Extraé el jugo puro en tu máquina extractora.',
          'Bebelo en el momento sin agregar endulzantes.'
        ],
        tipCristian: 'El rábano y la espinaca aportan antioxidantes que protegen las células hepáticas y ayudan a desinflamar el abdomen.',
        tipEsposa: 'Suave, fresco y balanceado. Acompañalo siempre con tus comidas completas bien cocidas y tu hidratación de agua pura.'
      },
      j2: {
        title: 'Jugo Verde #2: Pepino, Apio y Zanahoria',
        prepTime: '5 min',
        calories: 65,
        typeAPercent: 85,
        typeEPercent: 15,
        itemsA: ['1/2 pepino fresco', '2 tallos de apio', '1/2 zanahoria chica'],
        itemsE: ['(Sin frutas — toque natural de zanahoria en baja cantidad)'],
        steps: [
          'Lavá y cortá el pepino, apio y media zanahoria.',
          'Pasá los tres vegetales por el extractor de jugos.',
          'Tomalo fresco al final de la tarde o con tu cena liviana.'
        ],
        tipCristian: 'Ayuda a eliminar exceso de sodio retenido gracias al potasio del apio y pepino, calmando el sistema nervioso excitado.',
        tipEsposa: 'Muy amable con el estómago para evitar acidez por la tarde/noche. Recordá cenar liviano 2 a 3 horas antes de acostarte.'
      }
    },
    vie: {
      j1: {
        title: 'Jugo Verde #1: Zanahoria, Rábano y Jengibre',
        prepTime: '5 min',
        calories: 60,
        typeAPercent: 85,
        typeEPercent: 15,
        itemsA: ['1/2 zanahoria chica', '2 rabanitos frescos', '1 lámina fina de jengibre'],
        itemsE: ['(Sin frutas — baja carga glucémica)'],
        steps: [
          'Lavá y cepillá cuidadosamente los tres ingredientes.',
          'Pasalos por el extractor de jugos (podés sumar medio pepino si querés más volumen).',
          'Tomalo recién extraído para aprovechar sus fitoquímicos.'
        ],
        tipCristian: 'Súper depurativo para el hígado. Recordá mantener tu ventana de solo agua pura entre desayuno y almuerzo.',
        tipEsposa: 'Usá apenas un toque mínimo de jengibre (o reemplazalo por medio pepino si preferís un sabor más suave).'
      },
      j2: {
        title: 'Jugo Verde #2: Espinaca, Pepino y Apio',
        prepTime: '5 min',
        calories: 45,
        typeAPercent: 100,
        typeEPercent: 0,
        itemsA: ['1 puñado grande de espinaca', '1/2 pepino fresco', '2 tallos de apio'],
        itemsE: ['Ninguno — 100% verde Tipo A'],
        steps: [
          'Lavá y desinfectá muy bien los vegetales verdes.',
          'Extraé el jugo puro en extractor.',
          'Tomalo fresco en la cena para terminar el viernes liviano.'
        ],
        tipCristian: 'El trío estrella de Frank Suárez para el sistema excitado: puro potasio, magnesio y clorofila para desinflamar el cuerpo.',
        tipEsposa: 'Trío verde súper calmante y liviano; ayuda a descansar profundo sin pesadez digestiva.'
      }
    },
    sab: {
      j1: {
        title: 'Jugo Verde #1: Apio, Pepino y Manzana Verde',
        prepTime: '5 min',
        calories: 60,
        typeAPercent: 90,
        typeEPercent: 10,
        itemsA: ['2 tallos de apio frescos', '1/2 pepino lavado'],
        itemsE: ['1/4 de manzana verde'],
        steps: [
          'Lavá bien el apio, el pepino y la manzana verde.',
          'Extraé el jugo en extractor sin añadir azúcar.',
          'Tomalo en el desayuno para arrancar el sábado con energía limpia.'
        ],
        tipCristian: 'Fresco y diurético. Ideal para el fin de semana para mantener el metabolismo activo sin retención de líquidos.',
        tipEsposa: 'Riquísimo y refrescante para la mañana del sábado. Ayuda a mantener estable el azúcar en sangre.'
      },
      j2: {
        title: 'Jugo Verde #2: Zanahoria, Espinaca y Rábano',
        prepTime: '5 min',
        calories: 65,
        typeAPercent: 85,
        typeEPercent: 15,
        itemsA: ['1/2 zanahoria chica', '1 puñado grande de espinaca', '2 rabanitos frescos'],
        itemsE: ['(Solo el toque natural de media zanahoria)'],
        steps: [
          'Desinfectá las hojas de espinaca y cepillá zanahoria y rabanitos.',
          'Pasá todo por el extractor de jugos.',
          'Serví inmediatamente junto a tu cena liviana de sábado.'
        ],
        tipCristian: 'Te protege del antojo nocturno del fin de semana aportando minerales relajantes y evitando picos de cortisol.',
        tipEsposa: 'Aporta minerales clave para el sistema nervioso excitado y mantiene la digestión súper liviana.'
      }
    },
    dom: {
      j1: {
        title: 'Jugo Verde #1: Mezcla Total (Zanahoria, Pepino, Rábano, Apio y Espinaca)',
        prepTime: '6 min',
        calories: 70,
        typeAPercent: 90,
        typeEPercent: 10,
        itemsA: ['1/2 zanahoria chica', '1/2 pepino', '2 rabanitos', '2 tallos de apio', '1 puñado grande de espinaca'],
        itemsE: ['(Sin frutas — mezcla maestra de los 5 vegetales de Frank Suárez)'],
        steps: [
          'Lavá y desinfectá muy bien los 5 vegetales frescos.',
          'Pasalos por el extractor alternando hojas de espinaca con el apio, pepino, rábano y zanahoria.',
          'Tomalo recién hecho para nutrir cada célula con potasio, magnesio y enzimas.'
        ],
        tipCristian: 'La receta clásica completa de "El Poder del Metabolismo" (capítulo Aceleración al Máximo). ¡El cuerpo literalmente se desinfla!',
        tipEsposa: 'Recargá folato, potasio y magnesio de forma natural. Asegurate de lavar y desinfectar muy bien los 5 vegetales.'
      },
      j2: {
        title: 'Jugo Verde #2: Pepino, Manzana Verde y un Toque de Jengibre',
        prepTime: '5 min',
        calories: 60,
        typeAPercent: 90,
        typeEPercent: 10,
        itemsA: ['1/2 pepino fresco', '1 lámina fina de jengibre fresco'],
        itemsE: ['1/4 de manzana verde'],
        steps: [
          'Lavá bien el pepino, la manzana verde y el jengibre.',
          'Extraé el jugo puro en extractor.',
          'Bebelo tranquilo en la tarde/cena para cerrar la semana con el sistema nervioso calmo.'
        ],
        tipCristian: 'Cierre perfecto de domingo: liviano, digestivo y alcalino para arrancar el lunes con el hígado descansado.',
        tipEsposa: 'Suave y refrescante. Si el jengibre te da acidez a la tarde, hacelo solo con pepino y 1/4 de manzana verde.'
      }
    }
  };

  // =========================================================================
  // MENÚS 7 DÍAS — 2 A 3 OPCIONES POR COMIDA (ADAPTADOS A SISTEMA EXCITADO)
  // =========================================================================
  function buildMealsBank() {
    // Desayunos para Cristian (Excitado, bajar hígado graso, sin frituras, proteico liviano)
    const breakfastsCristian = {
      lun: [
        {
          id: 'cr_lun_des_1',
          title: 'Omelette de Claras y Huevo con Espinaca y Queso Magro',
          prepTime: '10 min',
          calories: 320,
          protein: 28,
          carbs: 14,
          fat: 16,
          typeAPercent: 80,
          typeEPercent: 20,
          itemsA: ['2 huevos enteros + 2 claras', '1 taza de espinaca fresca picada', '35g de queso port salut light', '1 cdita de aceite de oliva'],
          itemsE: ['1 rebanada fina de pan integral o masa madre tostada (opcional, podés omitirla para acelerar)'],
          steps: [
            'Batí los huevos y claras con pizca de sal marina y orégano.',
            'Salteá apenas la espinaca en sartén antiadherente con 1 cdita de oliva.',
            'Volcá el huevo, agregá el queso magro en cubitos y cociná tapado a fuego suave hasta cuajar.',
            'Acompañá con tu Jugo Verde #1 y agua pura aparte.'
          ],
          tip: 'Desayuno alto en proteína blanca y bajo en grasa pesada: ideal para tu sistema nervioso excitado y para mantener saciedad hasta las 13:00 sin picotear.'
        },
        {
          id: 'cr_lun_des_2',
          title: 'Yogur Natural Sin Azúcar con Frutillas, Chía y Almendras',
          prepTime: '4 min',
          calories: 290,
          protein: 18,
          carbs: 16,
          fat: 16,
          typeAPercent: 80,
          typeEPercent: 20,
          itemsA: ['200g de yogur natural firme sin azúcar', '10 almendras picadas', '1 cda de semillas de chía', 'Canela en polvo'],
          itemsE: ['5 frutillas frescas cortadas (fruta Tipo A/baja fructosa)'],
          steps: [
            'Colocá el yogur natural bien frío en un bol.',
            'Sumá las semillas de chía, las almendras picadas y una pizca generosa de canela.',
            'Agregá las frutillas cortadas encima y mezclá suavemente.'
          ],
          tip: 'Las frutillas son de las frutas con menos azúcar según Frank Suárez. La canela ayuda a sensibilizar las células a la insulina.'
        }
      ],
      mar: [
        {
          id: 'cr_mar_des_1',
          title: 'Revuelto Liviano de Huevos con Zapallito, Tomate y Palta',
          prepTime: '12 min',
          calories: 340,
          protein: 24,
          carbs: 12,
          fat: 21,
          typeAPercent: 85,
          typeEPercent: 15,
          itemsA: ['3 huevos revueltos sin grasa pesada', '1/2 zapallito verde en cubitos', '1/2 tomate perita picado', '1/4 palta fileteada con limón'],
          itemsE: ['1 galleta de arroz integral o 1/2 tostada integral (opcional)'],
          steps: [
            'Salteá el zapallito con 1 cdita de oliva durante 4 minutos hasta tiernizar.',
            'Sumá el tomate y los huevos batidos a fuego bajo revolviendo suave.',
            'Serví con la palta fileteada y unas gotas de limón.'
          ],
          tip: 'La palta aporta potasio y magnesio que tranquilizan el sistema nervioso excitado desde temprano.'
        },
        {
          id: 'cr_mar_des_2',
          title: 'Rollitos de Pollo Feteado, Queso Magro y Manzana Verde',
          prepTime: '6 min',
          calories: 300,
          protein: 29,
          carbs: 15,
          fat: 13,
          typeAPercent: 80,
          typeEPercent: 20,
          itemsA: ['120g de pechuga de pollo horneada feteada', '40g de queso port salut light en bastones', 'Hojas de rúcula fresca'],
          itemsE: ['1/2 manzana verde en gajos finos'],
          steps: [
            'Armá rollitos con las fetas de pechuga, rúcula y bastones de queso magro.',
            'Acompañá en el plato con los gajos de media manzana verde.',
            'Tomá tu Jugo Verde #1 de pepino, apio y rábano junto al desayuno.'
          ],
          tip: 'Evitá fiambres procesados o embutidos grasos; usar pechuga horneada casera protege tu hígado y digestión.'
        }
      ],
      mie: [
        {
          id: 'cr_mie_des_1',
          title: 'Huevos Duros con Pasta de Palta, Rúcula y 1 Tostada de Semillas',
          prepTime: '10 min',
          calories: 350,
          protein: 22,
          carbs: 16,
          fat: 22,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['3 huevos cocidos (duros o mollet)', '1/3 palta pisada con limón y sal marina', '1 taza de rúcula y tomates cherry'],
          itemsE: ['1 rebanada fina de pan integral con semillas tostada'],
          steps: [
            'Herví los huevos 9 minutos, enfrialos y pelalos.',
            'Pisá la palta con gotas de limón y untala sobre la única tostada.',
            'Armá el plato con 3/4 de huevos y ensalada de rúcula con cherry, y 1/4 la tostada.'
          ],
          tip: 'Al arrancar el día con proteínas y vegetales, apagás la ansiedad por harinas y facturas durante toda la mañana.'
        },
        {
          id: 'cr_mie_des_2',
          title: 'Licuado Proteico de Yogur Natural, Espinaca y Frutillas',
          prepTime: '5 min',
          calories: 280,
          protein: 24,
          carbs: 14,
          fat: 12,
          typeAPercent: 80,
          typeEPercent: 20,
          itemsA: ['180g de yogur natural sin azúcar (o 1 scoop proteína isolate + agua)', '1 puñado de espinaca fresca', '1 cdita de aceite de coco orgánico', '1 cda de semillas de lino/chía'],
          itemsE: ['5 frutillas frescas'],
          steps: [
            'Colocá el yogur (o agua + proteína) con la espinaca y frutillas en la licuadora.',
            'Agregá la cucharadita de aceite de coco orgánico y procesá 40 segundos.',
            'Consumilo al desayuno (recordá no tomarlo entre comidas).'
          ],
          tip: 'En dosis graduales (1 cdita), el aceite de coco orgánico da energía limpia al hígado sin generar picos de insulina.'
        }
      ],
      jue: [
        {
          id: 'cr_jue_des_1',
          title: 'Panqueque Proteico de Huevo, Espinaca y Queso Untable Light',
          prepTime: '10 min',
          calories: 310,
          protein: 26,
          carbs: 13,
          fat: 16,
          typeAPercent: 80,
          typeEPercent: 20,
          itemsA: ['2 huevos + 1 clara', '1 puñado de espinaca cruda', '2 cdas de queso crema light o ricota magra', '1 cdita de semillas de sésamo'],
          itemsE: ['2 cdas soperas de avena fina (solo 1/4 del volumen total)'],
          steps: [
            'Procesá o batí huevos, espinaca y las 2 cucharadas de avena con pizca de sal.',
            'Cociná vuelta y vuelta en sartén antiadherente apenas aceitada.',
            'Rellená con queso crema light y espolvoreá semillas de sésamo.'
          ],
          tip: 'Mucha proteína + mínima avena: te mantiene lleno 4 horas completas para cumplir perfecto la ventana de solo agua.'
        },
        {
          id: 'cr_jue_des_2',
          title: 'Plato Salado Excitado: Ricota Magra, Huevo, Pepino y Tomate',
          prepTime: '8 min',
          calories: 295,
          protein: 27,
          carbs: 10,
          fat: 15,
          typeAPercent: 90,
          typeEPercent: 10,
          itemsA: ['120g de ricota magra condimentada con oliva y orégano', '2 huevos duros', 'Rodajas de pepino y tomate fresco'],
          itemsE: ['1/2 manzana verde (opcional)'],
          steps: [
            'Condimentá la ricota magra con aceite de oliva extra virgen, sal marina y orégano.',
            'Cortá los huevos duros, el pepino y el tomate en rodajas.',
            'Serví todo fresco acompañado de tu Jugo Verde #1.'
          ],
          tip: 'Casi 90% Tipo A: un desayuno súper liviano que descongestiona el hígado y te da claridad mental.'
        }
      ],
      vie: [
        {
          id: 'cr_vie_des_1',
          title: 'Omelette de Champiñones, Cebolla de Verdeo y Queso Magro',
          prepTime: '12 min',
          calories: 330,
          protein: 27,
          carbs: 13,
          fat: 18,
          typeAPercent: 80,
          typeEPercent: 20,
          itemsA: ['2 huevos + 2 claras', '1/2 taza de champiñones fileteados', '1 tallo de cebolla de verdeo', '35g de queso magro'],
          itemsE: ['1 rebanada fina de pan integral tostado'],
          steps: [
            'Salteá champiñones y verdeo con 1 cdita de aceite de oliva por 3 minutos.',
            'Agregá los huevos batidos y el queso magro; cociná tapado a fuego suave.',
            'Serví con la tostada fina y tu Jugo Verde #1 de zanahoria, rábano y jengibre.'
          ],
          tip: 'Cero grasas saturadas pesadas: tu sistema excitado digiere este plato rapidísimo sin sueño ni acidez.'
        },
        {
          id: 'cr_vie_des_2',
          title: 'Bowl de Yogur Natural, Nueces, Semillas y Manzana Verde',
          prepTime: '5 min',
          calories: 300,
          protein: 17,
          carbs: 17,
          fat: 17,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['200g de yogur natural sin azúcar', '4 mariposas de nuez picadas', '1 cda de semillas de girasol/chía', 'Canela'],
          itemsE: ['1/2 manzana verde cortada en cubitos'],
          steps: [
            'Serví el yogur natural sin azúcar en un bowl.',
            'Incorporá los cubitos de manzana verde, las nueces y semillas.',
            'Espolvoreá canela y disfrutá pausadamente.'
          ],
          tip: 'Mucho mejor que cereales comerciales o galletitas, que cargan azúcar y jarabe de maíz directo al hígado.'
        }
      ],
      sab: [
        {
          id: 'cr_sab_des_1',
          title: 'Huevos Poché o Plancha con Espárragos, Tomates Asados y Palta',
          prepTime: '12 min',
          calories: 340,
          protein: 23,
          carbs: 10,
          fat: 22,
          typeAPercent: 90,
          typeEPercent: 10,
          itemsA: ['3 huevos a la plancha (en antiadherente, sin fritura)', '6 espárragos grillados o espinaca salteada', '6 tomates cherry', '1/4 palta'],
          itemsE: ['1/2 tostada integral (opcional)'],
          steps: [
            'Dorá los espárragos y tomates cherry 4 minutos con 1 cdita de aceite de oliva.',
            'Cociná los huevos a la plancha tapados con una gota de agua para que se hagan al vapor sin freír.',
            'Emplatá con la palta fresca y disfrutá con tu Jugo Verde #1.'
          ],
          tip: 'Desayuno de sábado nivel hotel, 100% amigo del hígado y sin harinas pesadas.'
        },
        {
          id: 'cr_sab_des_2',
          title: 'Tostada 3x1 de Pollo Desmenuzado, Queso Crema Light y Tomate',
          prepTime: '8 min',
          calories: 330,
          protein: 30,
          carbs: 16,
          fat: 14,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['110g de pollo cocido desmenuzado', '2 cdas de queso crema light', 'Rodajas de tomate y hojas verdes'],
          itemsE: ['1 rebanada de pan integral tostado'],
          steps: [
            'Mezclá el pollo frío o tibio con el queso crema light, orégano y limón.',
            'Montá sobre la tostada integral y rodeá el resto del plato (3/4) con tomate y hojas verdes.',
            'Acompañá con agua pura y tu Jugo Verde #1.'
          ],
          tip: 'Mucha proteína blanca desde la mañana acelera el metabolismo basal y evita picar en el fin de semana.'
        }
      ],
      dom: [
        {
          id: 'cr_dom_des_1',
          title: 'Omelette Especial de Domingo con Pollo, Palta y Frutillas',
          prepTime: '12 min',
          calories: 360,
          protein: 32,
          carbs: 12,
          fat: 20,
          typeAPercent: 85,
          typeEPercent: 15,
          itemsA: ['2 huevos + 2 claras', '60g de pechuga de pollo en tiritas', '1/4 palta fresca', 'Hojas de rúcula'],
          itemsE: ['4 frutillas frescas al costado'],
          steps: [
            'Cociná el omelette con los huevos batidos y el pollo precocido a fuego bajo.',
            'Serví con rúcula fresca, la palta fileteada y las 4 frutillas.',
            'Acompañá con tu Jugo Verde #1 "Mezcla Total" de los 5 vegetales.'
          ],
          tip: 'Nada de facturas ni medialunas de domingo: este plato te da energía real sin inflamarte ni frenar la semana.'
        },
        {
          id: 'cr_dom_des_2',
          title: 'Yogur Natural Proteico con Frutillas, Almendras y Coco Rallado',
          prepTime: '5 min',
          calories: 300,
          protein: 19,
          carbs: 15,
          fat: 17,
          typeAPercent: 80,
          typeEPercent: 20,
          itemsA: ['200g de yogur natural sin azúcar', '10 almendras tostadas', '1 cda de coco rallado sin azúcar', '1 cda de semillas de chía'],
          itemsE: ['5 frutillas frescas en rodajas'],
          steps: [
            'Colocá el yogur natural en un compotero.',
            'Agregá las semillas de chía, coco sin azúcar y almendras.',
            'Sumá las frutillas frescas y disfrutalo tranquilo.'
          ],
          tip: 'Dulce natural, liviano y sin azúcar agregada: tu páncreas y tu hígado te lo agradecen.'
        }
      ]
    };

    // Almuerzos para Cristian (Excitado + Hígado Graso: pescado blanco #1, pollo, pavo, 3/4 Tipo A + máx 1/4 Tipo E)
    const lunchesCristian = {
      lun: [
        {
          id: 'cr_lun_alm_1',
          title: 'Filet de Merluza al Limón con Brócoli, Ensalada Verde y Batata',
          prepTime: '20 min',
          calories: 440,
          protein: 40,
          carbs: 22,
          fat: 18,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['200g de filet de merluza a la plancha o al horno', '1 taza de brócoli al vapor', 'Ensalada de rúcula, pepino y tomate con 1 cda de oliva y limón'],
          itemsE: ['1/2 batata chica al horno con piel (máx. 1/4 del plato)'],
          steps: [
            'Horneá la media batata en rodajas con piel y romero 18 min.',
            'Cociná la merluza a la plancha o al horno con limón, ajo y perejil (sin empanar ni freír).',
            'Cociná el brócoli al vapor 5 min para que quede crocante y verde brillante.',
            'Armá el plato 3x1: 3/4 con merluza, brócoli y ensalada; 1/4 con la batata.'
          ],
          tip: 'Según Frank Suárez, el pescado blanco (como la merluza) es la proteína #1 para revertir el hígado graso y calmar el sistema nervioso excitado.'
        },
        {
          id: 'cr_lun_alm_2',
          title: 'Pechuga de Pollo a las Hierbas con Zapallitos Grillados y Arroz Integral',
          prepTime: '20 min',
          calories: 460,
          protein: 44,
          carbs: 24,
          fat: 17,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['180g de pechuga de pollo sin piel', '1 zapallito grande y morrón rojo grillados', 'Ensalada de lechuga y rabanito con oliva'],
          itemsE: ['3 cdas soperas colmadas de arroz integral (1/4 del plato)'],
          steps: [
            'Cociná la pechuga a la plancha con orégano, limón y tomillo 6 min por lado.',
            'Grillá las rodajas de zapallito y morrón en la misma plancha.',
            'Serví ocupando 3/4 del plato con pollo y vegetales, y solo 1/4 con el arroz integral.'
          ],
          tip: 'Comé primero los vegetales y el pollo antes del arroz: la fibra frena la absorción de glucosa y cuida tu insulina.'
        }
      ],
      mar: [
        {
          id: 'cr_mar_alm_1',
          title: 'Wok de Pechuga de Pollo con Brócoli, Morrón, Repollo y Calabaza Asada',
          prepTime: '20 min',
          calories: 450,
          protein: 42,
          carbs: 23,
          fat: 17,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['180g de pechuga en tiritas', '1 taza de brócoli y coliflor', '1 taza de repollo morado, morrón y apio', '1 cda de aceite de oliva'],
          itemsE: ['1 porción chica de calabaza asada al horno (1/4 del plato)'],
          steps: [
            'Dorá las tiritas de pollo en wok o sartén con 1 cda de oliva y jengibre rallado.',
            'Sumá los vegetales cortados y salteá a fuego fuerte 5 min para que queden al dente.',
            'Serví acompañado del 1/4 de calabaza asada con orégano.'
          ],
          tip: 'El repollo morado y el brócoli están cargados de polifenoles y sulforafano que ayudan al hígado a desintoxicar.'
        },
        {
          id: 'cr_mar_alm_2',
          title: 'Ensalada Completa de Atún al Agua, Huevo Duro, Palta y Lentejas',
          prepTime: '12 min',
          calories: 430,
          protein: 39,
          carbs: 22,
          fat: 18,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['1 lata de atún al agua bien escurrido', '2 huevos duros', '2 tazas de espinaca, lechuga, tomate y pepino', '1/4 palta + 1 cda de oliva'],
          itemsE: ['3 cdas soperas de lentejas cocidas (1/4 del plato)'],
          steps: [
            'Colocá la base abundante de hojas verdes, pepino y tomate en un plato amplio.',
            'Agregá el atún al agua, los huevos duros en cuartos y la palta.',
            'Sumá las 3 cucharadas de lentejas en un cuadrante y condimentá con oliva y limón.'
          ],
          tip: 'Fresco, rápido y sin carnes rojas. Recordá no volver a comer nada hasta la cena: solo agua pura y caminata.'
        }
      ],
      mie: [
        {
          id: 'cr_mie_alm_1',
          title: 'Merluza o Abadejo al Horno en Papillote con Vegetales y Papa con Piel',
          prepTime: '22 min',
          calories: 445,
          protein: 39,
          carbs: 23,
          fat: 17,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['200g de filet de merluza o abadejo', 'Rodajas de tomate, cebolla, apio y zapallito', '1 cda de oliva y jugo de limón'],
          itemsE: ['1 papa chica hervida o al horno CON piel (1/4 del plato)'],
          steps: [
            'Colocá el pescado sobre papel aluminio o fuente tapada con los vegetales, oliva, limón y hierbas.',
            'Horneá 18 minutos a 190°C hasta que el pescado esté bien jugoso y cocido.',
            'Acompañá en el 1/4 del plato con una papa chica con piel.'
          ],
          tip: 'Cocinar en papillote conserva todos los jugos del pescado sin agregar grasas pesadas que alteren tu sistema excitado.'
        },
        {
          id: 'cr_mie_alm_2',
          title: 'Bifes de Pavo o Pollo a la Plancha con Ensalada Mixta y Quinoa',
          prepTime: '18 min',
          calories: 455,
          protein: 43,
          carbs: 23,
          fat: 16,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['180g de pechuga de pavo o pollo', 'Ensalada abundante de rúcula, lechuga, pepino y palta', '1 cda de aceite de oliva'],
          itemsE: ['3 cdas soperas de quinoa cocida (1/4 del plato)'],
          steps: [
            'Sellá los bifes de pavo o pollo en plancha caliente con limón, ajo y perejil.',
            'Prepará una ensalada bien colorida y abundante ocupando la mitad del plato.',
            'Agregá la porción medida de quinoa en el último cuadrante.'
          ],
          tip: 'El pavo es una carne blanca ultra magra rica en triptófano, perfecta para el sistema nervioso excitado.'
        }
      ],
      jue: [
        {
          id: 'cr_jue_alm_1',
          title: 'Guisado Liviano de Pollo, Zapallitos, Espinaca y Arroz Yamani',
          prepTime: '25 min',
          calories: 450,
          protein: 41,
          carbs: 24,
          fat: 16,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['180g de cubos de pechuga sin piel', '1 taza de zapallito en cubos y 1 taza de espinaca', 'Salsa de tomate natural casera con cebolla y apio'],
          itemsE: ['3 cdas soperas de arroz yamani o integral cocido (1/4 plato)'],
          steps: [
            'Dorá los cubos de pollo con 1 cdita de oliva, pimentón y orégano.',
            'Agregá apio, cebolla, zapallito y tomate natural triturado; cociná tapado 15 min.',
            'Sumá la espinaca los últimos 2 minutos y serví 3/4 de guisado + 1/4 de arroz.'
          ],
          tip: 'Un guiso casero sin chorizo ni papa en exceso te da toda la satisfacción de comida de hogar cuidando el hígado.'
        },
        {
          id: 'cr_jue_alm_2',
          title: 'Filet de Lenguado o Merluza con Espárragos, Ensalada y Batata',
          prepTime: '20 min',
          calories: 435,
          protein: 38,
          carbs: 22,
          fat: 17,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['200g de filet de pescado blanco', 'Espárragos o chauchas salteadas con ajo', 'Ensalada de lechuga, tomate y oliva'],
          itemsE: ['1/2 batata chica al horno (1/4 del plato)'],
          steps: [
            'Cociná las chauchas o espárragos al vapor 5 minutos y pasalos por sartén con oliva y ajo.',
            'Hacé el pescado vuelta y vuelta con limón y perejil.',
            'Completá 1/4 del plato con media batata horneada.'
          ],
          tip: 'Pescado blanco + vegetales verdes = digestión rápida, energía pareja toda la tarde y quema de grasa activa.'
        }
      ],
      vie: [
        {
          id: 'cr_vie_alm_1',
          title: 'Milanesa de Pollo al Horno (Sin Freír) con Ensalada Completa y Calabaza',
          prepTime: '22 min',
          calories: 470,
          protein: 43,
          carbs: 24,
          fat: 16,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['180g de pechuga rebozada fino en avena/semillas al horno (sin fritura)', 'Ensalada grande de rúcula, tomate, pepino y oliva'],
          itemsE: ['El fino rebozado + 2 rodajas chicas de calabaza al horno (respetando máx. 1/4 Tipo E)'],
          steps: [
            'Pasá la pechuga por huevo con ajo y perejil y rebozá con una capa fina de semillas y avena.',
            'Horneá sobre placa apenas aceitada 15 min dando vuelta a la mitad.',
            'Acompañá con abundante ensalada fresca (mitad del plato) y 2 rodajas de calabaza.'
          ],
          tip: 'Cero aceite recalentado ni frituras: el aceite vegetal refinado inflama el hígado y altera el sistema excitado.'
        },
        {
          id: 'cr_vie_alm_2',
          title: 'Salteado de Merluza y Vegetales al Limón con Arroz Integral',
          prepTime: '18 min',
          calories: 440,
          protein: 39,
          carbs: 23,
          fat: 17,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['200g de merluza en cubos', 'Brócoli, morrón, cebolla de verdeo y espinaca', '1 cda de aceite de oliva + limón'],
          itemsE: ['3 cdas de arroz integral cocido'],
          steps: [
            'Salteá el brócoli, morrón y verdeo en sartén con oliva por 5 minutos.',
            'Agregá los cubos de merluza con jugo de limón y cociná suave 5 minutos sin desarmarlos demasiado.',
            'Sumá espinaca fresca y serví con el 1/4 de arroz integral.'
          ],
          tip: 'Ideal para viernes: liviano, nutritivo y con alto poder saciante para aguantar sin picotear hasta la cena.'
        }
      ],
      sab: [
        {
          id: 'cr_sab_alm_1',
          title: 'Pollo al Horno o Parrilla (Sin Piel) con Ensalada Criolla y Batata Asada',
          prepTime: '30 min',
          calories: 465,
          protein: 45,
          carbs: 23,
          fat: 17,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['200g de pechuga o pata-muslo de pollo sin piel a la parrilla/horno', 'Ensalada de lechuga, tomate, cebolla morada y morrón asado', '1 cda de oliva'],
          itemsE: ['1/2 batata asada a las brasas o al horno (1/4 plato)'],
          steps: [
            'Cociná el pollo sin piel con limón, romero y ajo al horno o parrilla.',
            'Asá morrones y prepará una gran ensalada fresca condimentada con oliva y vinagre o limón.',
            'Serví respetando 3/4 de pollo y vegetales y 1/4 de batata asada.'
          ],
          tip: 'En reuniones de fin de semana, elegí siempre pollo o pescado a la parrilla en lugar de asado graso, chorizo o vacío.'
        },
        {
          id: 'cr_sab_alm_2',
          title: 'Tarta Sin Masa (Soufflé) de Espinaca, Pollo y Queso con Ensalada',
          prepTime: '28 min',
          calories: 430,
          protein: 40,
          carbs: 18,
          fat: 18,
          typeAPercent: 80,
          typeEPercent: 20,
          itemsA: ['150g de pollo picado', '2 tazas de espinaca salteada', '2 huevos + 40g de queso port salut light', 'Ensalada de tomate y rúcula'],
          itemsE: ['2 cdas de puré de calabaza al costado (opcional)'],
          steps: [
            'Mezclá el pollo cocido, la espinaca escurrida, los huevos batidos, queso magro y nuez moscada.',
            'Volcá en fuente aceitada (sin tapa de masa) y horneá 22 minutos a 180°C.',
            'Serví con abundante ensalada fresca.'
          ],
          tip: 'Quitar la masa de tarta elimina harinas refinadas y margarinas que bloquean la pérdida de peso.'
        }
      ],
      dom: [
        {
          id: 'cr_dom_alm_1',
          title: 'Pescado Blanco a la Plancha con Ratatouille de Vegetales y Papa Chica',
          prepTime: '25 min',
          calories: 450,
          protein: 40,
          carbs: 23,
          fat: 17,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['200g de merluza, brótola o lenguado', 'Berenjena, zapallito, tomate y morrón horneados con oliva y albahaca'],
          itemsE: ['1 papa chica al horno con piel (1/4 del plato)'],
          steps: [
            'Cortá berenjena, zapallito, tomate y morrón en rodajas; horneá con oliva, ajo y albahaca 20 min.',
            'Cociná el pescado a la plancha con limón 3-4 min por lado.',
            'Armá tu plato 3x1 con 3/4 pescado + vegetales y 1/4 papa chica con piel.'
          ],
          tip: 'Un almuerzo de domingo espectacular, 100% alineado a Frank Suárez, que no te deja pesado ni con sueño.'
        },
        {
          id: 'cr_dom_alm_2',
          title: 'Pollo al Limón con Ensalada de Rúcula, Palta y Porción de Fideos Integrales',
          prepTime: '22 min',
          calories: 470,
          protein: 42,
          carbs: 25,
          fat: 18,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['180g de pechuga al limón y orégano', 'Ensalada grande de rúcula, tomates cherry y 1/4 palta'],
          itemsE: ['1/2 taza chica de fideos integrales con oliva y albahaca (estrictamente 1/4 del plato)'],
          steps: [
            'Herví la porción medida de fideos integrales al dente.',
            'Cociná la pechuga al limón a la plancha y armá la ensalada de rúcula, cherry y palta.',
            'Colocá los fideos en 1 solo cuadrante del plato y llená los otros 3/4 con pollo y ensalada.'
          ],
          tip: 'El sistema 3x1 no prohíbe todo: te permite disfrutar una porción medida (1/4) de pasta integral el domingo al mediodía si 3/4 son Tipo A.'
        }
      ]
    };

    // Cenas Livianas para Cristian (2-3 hs antes de dormir, 90-100% Tipo A, CERO harinas de noche, CERO carne roja)
    const dinnersCristian = {
      lun: [
        {
          id: 'cr_lun_cen_1',
          title: 'Filet de Merluza al Vapor con Ensalada de Espinaca y Pepino',
          prepTime: '15 min',
          calories: 310,
          protein: 36,
          carbs: 6,
          fat: 14,
          typeAPercent: 95,
          typeEPercent: 5,
          itemsA: ['180g de merluza al vapor o plancha con limón', '2 tazas de espinaca baby, pepino y apio', '1 cda de aceite de oliva extra virgen'],
          itemsE: ['Cero harinas ni azúcares de noche'],
          steps: [
            'Cociná la merluza al vapor o a la plancha tapada 6 minutos con limón y perejil.',
            'Armá la ensalada de espinaca, pepino y apio con aceite de oliva y sal marina.',
            'Acompañá con tu Jugo Verde #2 al menos 2 a 3 horas antes de dormir.'
          ],
          tip: 'Cena nocturna ultra liviana: sin carbohidratos refinados, tu insulina baja y quemás grasa del hígado toda la noche.'
        },
        {
          id: 'cr_lun_cen_2',
          title: 'Sopa Crema Casera de Zapallito y Espinaca + Pollo Desmenuzado',
          prepTime: '18 min',
          calories: 290,
          protein: 34,
          carbs: 9,
          fat: 11,
          typeAPercent: 95,
          typeEPercent: 5,
          itemsA: ['150g de pechuga de pollo cocida desmenuzada', '2 zapallitos verdes + 1 taza de espinaca + 1 tallo de apio', '1 cdita de aceite de oliva'],
          itemsE: ['Sin papa, sin crema pesada ni crutones'],
          steps: [
            'Herví los zapallitos, el apio y la espinaca en poca agua con sal marina 10 min y procesá.',
            'Agregá el pollo desmenuzado y el hilito de oliva crudo al servir.',
            'Tomala tibia y tranquila 2 a 3 hs antes de acostarte.'
          ],
          tip: 'Cálida, súper fácil de digerir y relajante para el sistema nervioso excitado.'
        }
      ],
      mar: [
        {
          id: 'cr_mar_cen_1',
          title: 'Ensalada Tibia de Pechuga de Pollo, Brócoli y Palta',
          prepTime: '15 min',
          calories: 340,
          protein: 38,
          carbs: 8,
          fat: 16,
          typeAPercent: 95,
          typeEPercent: 5,
          itemsA: ['160g de pechuga en tiritas a la plancha', '1 taza de brócoli al vapor', '1 taza de hojas verdes + 1/4 palta + 1 cdita oliva'],
          itemsE: ['Sin harinas ni panes de noche'],
          steps: [
            'Grillá la pechuga en tiritas con limón y orégano.',
            'Mezclá con el brócoli tibio, hojas verdes y la palta fileteada.',
            'Acompañá con tu Jugo Verde #2 de espinaca, zanahoria y manzana verde.'
          ],
          tip: 'El brócoli y la palta aportan magnesio natural que mejora la profundidad del sueño.'
        },
        {
          id: 'cr_mar_cen_2',
          title: 'Omelette Nocturno Liviano de 2 Huevos, Claras y Zapallito',
          prepTime: '10 min',
          calories: 280,
          protein: 25,
          carbs: 6,
          fat: 16,
          typeAPercent: 95,
          typeEPercent: 5,
          itemsA: ['2 huevos + 2 claras', '1/2 zapallito rallado o en cubitos finos', 'Hojas de lechuga y tomate con oliva'],
          itemsE: ['Cero carbohidratos refinados'],
          steps: [
            'Salteá apenas el zapallito en antiadherente 3 minutos.',
            'Volcá los huevos y claras batidos y cociná tapado a fuego suave.',
            'Serví con ensalada fresca simple.'
          ],
          tip: 'Los huevos contienen triptófano, precursor de la melatonina para dormir profundo sin pesadez.'
        }
      ],
      mie: [
        {
          id: 'cr_mie_cen_1',
          title: 'Atún al Agua con Ensalada Verde, Tomate y Huevo Duro',
          prepTime: '8 min',
          calories: 320,
          protein: 38,
          carbs: 7,
          fat: 14,
          typeAPercent: 95,
          typeEPercent: 5,
          itemsA: ['1 lata de atún al natural escurrido', '1 huevo duro', '2 tazas de rúcula, lechuga, pepino y tomates cherry', '1 cda de oliva y limón'],
          itemsE: ['Sin crutones ni pan'],
          steps: [
            'Colocá las hojas verdes, pepino y cherry en un plato hondo.',
            'Sumá el atún desmenuzado y el huevo duro en cuartos.',
            'Condimentá con aceite de oliva crudo y limón; acompañá con tu Jugo Verde #2.'
          ],
          tip: 'Cena en 8 minutos: cero excusas para caer en delivery o harinas a la noche.'
        },
        {
          id: 'cr_mie_cen_2',
          title: 'Caldo Depurativo de Vegetales + Jugo Verde #2 + 100g de Pollo',
          prepTime: '15 min',
          calories: 240,
          protein: 28,
          carbs: 7,
          fat: 9,
          typeAPercent: 95,
          typeEPercent: 5,
          itemsA: ['100g de pechuga hervida o plancha', 'Caldo casero de apio, espinaca, zapallito y puerro', 'Jugo Verde #2 de apio, espinaca y rábano'],
          itemsE: ['Cero harinas'],
          steps: [
            'Herví los vegetales en agua con sal marina y hierbas 12 minutos.',
            'Serví el caldo con trocitos de vegetales y la pechuga liviana.',
            'Completá con tu Jugo Verde #2.'
          ],
          tip: 'Opción "aceleración máxima" de Frank Suárez: te levantás al día siguiente súper desinflamado.'
        }
      ],
      jue: [
        {
          id: 'cr_jue_cen_1',
          title: 'Zapallitos Rellenos de Pollo Picado, Tomate y Queso Magro',
          prepTime: '22 min',
          calories: 330,
          protein: 36,
          carbs: 9,
          fat: 15,
          typeAPercent: 95,
          typeEPercent: 5,
          itemsA: ['2 zapallitos verdes ahuecados', '150g de pechuga picada cocida con cebolla y tomate', '30g de queso port salut light para gratinar'],
          itemsE: ['Sin arroz ni pan rallado en el relleno'],
          steps: [
            'Blanqueá los zapallitos cortados al medio 6 minutos y ahuecalos.',
            'Mezclá la pulpa con el pollo picado, cebolla y tomate; rellená las mitades.',
            'Cubrí con queso magro y llevá al horno 12 minutos.'
          ],
          tip: 'Súper sabroso y saciante, con altísimo volumen de vegetales y proteína blanca.'
        },
        {
          id: 'cr_jue_cen_2',
          title: 'Filet de Pescado Blanco a la Plancha con Chauchas y Limón',
          prepTime: '14 min',
          calories: 300,
          protein: 35,
          carbs: 7,
          fat: 13,
          typeAPercent: 95,
          typeEPercent: 5,
          itemsA: ['180g de filet de merluza o brótola', '1 taza y media de chauchas o brócoli al vapor', '1 cda de aceite de oliva y limón'],
          itemsE: ['Cero harinas de noche'],
          steps: [
            'Cociná las chauchas al vapor 6 minutos y rocialas con oliva y ajo.',
            'Hacé el pescado a la plancha 3 minutos por lado con jugo de limón.',
            'Acompañá con tu Jugo Verde #2 de pepino, apio y zanahoria.'
          ],
          tip: 'La digestión liviana nocturna baja el cortisol y evita que el cuerpo acumule grasa abdominal.'
        }
      ],
      vie: [
        {
          id: 'cr_vie_cen_1',
          title: 'Wraps en Hojas de Lechuga con Pollo Especiado y Guacamole',
          prepTime: '15 min',
          calories: 340,
          protein: 36,
          carbs: 8,
          fat: 17,
          typeAPercent: 95,
          typeEPercent: 5,
          itemsA: ['160g de pollo desmenuzado con comino y pimentón', '4 hojas grandes de lechuga mantecosa', '1/3 palta pisada con tomate y limón'],
          itemsE: ['Sin tortillas de harina ni nachos de noche'],
          steps: [
            'Salteá el pollo con especias suaves y un chorrito de agua o caldo.',
            'Rellená las hojas crocantes de lechuga con el pollo tibio y guacamole casero.',
            'Acompañá con tu Jugo Verde #2 de espinaca, pepino y apio.'
          ],
          tip: 'Un viernes a la noche distinto, rico y 100% libre de pizzas o empanadas que arruinan la semana.'
        },
        {
          id: 'cr_vie_cen_2',
          title: 'Revuelto de Espinaca, Champiñones y Claras/Huevos',
          prepTime: '12 min',
          calories: 290,
          protein: 27,
          carbs: 6,
          fat: 16,
          typeAPercent: 95,
          typeEPercent: 5,
          itemsA: ['2 huevos + 2 claras', '1 taza de espinaca + 1/2 taza de champiñones', '1 cdita de aceite de oliva'],
          itemsE: ['Cero carbohidratos refinados'],
          steps: [
            'Salteá los champiñones y espinacas en oliva 3 minutos.',
            'Agregá los huevos batidos y revolvé a fuego suave hasta cuajar.',
            'Serví caliente al menos 2 horas antes de acostarte.'
          ],
          tip: 'Ligero, cálido y repleto de nutrientes amigos del hígado.'
        }
      ],
      sab: [
        {
          id: 'cr_sab_cen_1',
          title: 'Brochettes de Pollo y Vegetales a la Plancha + Ensalada Verde',
          prepTime: '18 min',
          calories: 335,
          protein: 38,
          carbs: 8,
          fat: 15,
          typeAPercent: 95,
          typeEPercent: 5,
          itemsA: ['170g de cubos de pechuga', 'Cubos de morrón, cebolla y zapallito', 'Ensalada de rúcula y pepino con oliva'],
          itemsE: ['Sin pan ni papas fritas'],
          steps: [
            'Armá brochettes intercalando pollo y vegetales, rociados con limón y orégano.',
            'Cociná a la plancha o horno 14 minutos girando para dorar parejo.',
            'Serví con ensalada verde y tu Jugo Verde #2.'
          ],
          tip: 'Sábado nocturno rico y social, manteniendo tu hígado protegido y tu sueño reparador.'
        },
        {
          id: 'cr_sab_cen_2',
          title: 'Merluza a la Provenzal Suave con Tomates Asados y Rúcula',
          prepTime: '16 min',
          calories: 315,
          protein: 36,
          carbs: 7,
          fat: 14,
          typeAPercent: 95,
          typeEPercent: 5,
          itemsA: ['180g de filet de merluza', 'Ajo y perejil fresco picados con 1 cda de oliva', 'Tomates cherry asados y rúcula'],
          itemsE: ['Cero harinas de noche'],
          steps: [
            'Colocá la merluza en fuente con perejil, apenas ajo, oliva y limón.',
            'Horneá 14 minutos junto a los tomates cherry.',
            'Serví sobre colchón de rúcula fresca.'
          ],
          tip: 'Liviana y sabrosa: al despertar el domingo vas a notar más energía y menos hinchazón.'
        }
      ],
      dom: [
        {
          id: 'cr_dom_cen_1',
          title: 'Cena Aceleradora: Jugo Verde #2 + Pechuga a la Plancha y Ensalada',
          prepTime: '12 min',
          calories: 310,
          protein: 36,
          carbs: 7,
          fat: 14,
          typeAPercent: 95,
          typeEPercent: 5,
          itemsA: ['150g de pechuga a la plancha con limón', 'Ensalada de lechuga, apio y pepino con 1 cda oliva', 'Jugo Verde #2 de pepino, manzana verde y jengibre'],
          itemsE: ['Solo el 1/4 de manzana verde del jugo'],
          steps: [
            'Prepará tu Jugo Verde #2 en extractor.',
            'Cociná la pechuga a la plancha 5 minutos por lado y armá la ensalada fresca.',
            'Cená temprano (19:30–20:30) para arrancar el lunes liviano.'
          ],
          tip: 'Excelente cierre de semana: si algún domingo no tenés hambre fuerte, Frank permite cenar solo el Jugo Verde + 1 huevo duro o sopa de vegetales.'
        },
        {
          id: 'cr_dom_cen_2',
          title: 'Berenjenas Grilladas con Queso Magro, Tomate y Huevo Duro',
          prepTime: '16 min',
          calories: 300,
          protein: 24,
          carbs: 10,
          fat: 17,
          typeAPercent: 95,
          typeEPercent: 5,
          itemsA: ['1 berenjena en rodajas grilladas', 'Rodajas de tomate y orégano', '40g de queso port salut light fundido', '2 huevos duros picados'],
          itemsE: ['Sin harinas ni masa de pizza'],
          steps: [
            'Grillá las rodajas de berenjena en sartén o plancha con 1 cdita de oliva.',
            'Colocá encima rodajas de tomate, orégano y el queso magro; tapá 2 min para fundir.',
            'Serví con los huevos duros picados y albahaca.'
          ],
          tip: 'Tipo "pizzetas" de berenjena sin una sola gota de harina refinada: riquísimas y livianas.'
        }
      ]
    };

    // =========================================================================
    // MENÚS 7 DÍAS PARA MI ESPOSA (Sistema Excitado + Embarazo Sano y Feliz)
    // Reglas estrictas: carnes/pescados/huevos SIEMPRE 100% BIEN COCIDOS,
    // lácteos siempre PASTEURIZADOS, vegetales muy bien lavados, SIN restricción
    // agresiva (porción completa y nutritiva 3x1 en todas las comidas).
    // =========================================================================
    const breakfastsEsposa = {
      lun: [
        {
          id: 'es_lun_des_1',
          title: 'Omelette 100% Bien Cocido de Espinaca, Queso Pasteurizado y Tostada',
          prepTime: '10 min',
          calories: 390,
          protein: 24,
          carbs: 22,
          fat: 20,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['2 huevos SIEMPRE bien cocidos (clara y yema firmes)', '1 taza de espinaca muy bien lavada', '40g de queso port salut pasteurizado', '1 cdita de oliva'],
          itemsE: ['1 rebanada de pan integral tostado'],
          steps: [
            'Lavá y desinfectá la espinaca y salteala bien hasta que esté totalmente cocida.',
            'Batí los 2 huevos, volcalos en la sartén y cociná a fuego medio-bajo hasta que no quede ninguna parte líquida.',
            'Sumá el queso pasteurizado, doblá y serví con la tostada integral.'
          ],
          tip: 'En embarazo, los huevos aportan colina esencial para el desarrollo cerebral del bebé. Cocinalos siempre al 100% (yema firme).'
        },
        {
          id: 'es_lun_des_2',
          title: 'Yogur Natural Pasteurizado con Frutillas, Avena y Almendras',
          prepTime: '5 min',
          calories: 360,
          protein: 18,
          carbs: 28,
          fat: 18,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['200g de yogur natural sin azúcar PASTEURIZADO', '10 almendras picadas', '1 cda de semillas de chía hidratadas'],
          itemsE: ['5 frutillas muy bien lavadas + 2 cdas de avena arrollada'],
          steps: [
            'Lavá y desinfectá muy bien las frutillas y cortalas en cuartos.',
            'Serví el yogur pasteurizado en un bowl y sumá la avena, chía y almendras.',
            'Mezclá suave y disfrutá sin azúcar agregada.'
          ],
          tip: 'Estabiliza el azúcar en sangre desde la mañana, aporta calcio seguro y evita bajones de energía.'
        }
      ],
      mar: [
        {
          id: 'es_mar_des_1',
          title: 'Revuelto Bien Cocido de Huevo y Zapallito + Palta y Pan Integral',
          prepTime: '12 min',
          calories: 395,
          protein: 22,
          carbs: 22,
          fat: 23,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['2 huevos revueltos 100% cocidos (sin partes crudas)', '1/2 zapallito cocido', '1/3 palta fresca bien lavada'],
          itemsE: ['1 rebanada de pan integral tostado'],
          steps: [
            'Cociná bien el zapallito con 1 cdita de oliva.',
            'Agregá los huevos batidos y cociná completamente hasta que queden firmes y bien cocidos.',
            'Serví con palta fileteada y la tostada integral.'
          ],
          tip: 'La palta aporta ácido fólico natural y potasio, ideales tanto para el bebé como para calmar el sistema nervioso excitado.'
        },
        {
          id: 'es_mar_des_2',
          title: 'Tostada Integral con Queso Crema Pasteurizado, Pollo y Manzana Verde',
          prepTime: '7 min',
          calories: 370,
          protein: 27,
          carbs: 25,
          fat: 16,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['90g de pechuga de pollo bien cocida desmenuzada', '2 cdas de queso crema pasteurizado', 'Rodajas de tomate bien lavado'],
          itemsE: ['1 rebanada de pan integral + 1/2 manzana verde lavada'],
          steps: [
            'Untá la tostada integral con queso crema pasteurizado.',
            'Agregá el pollo 100% cocido y las rodajas de tomate bien lavado.',
            'Acompañá con media manzana verde en gajos.'
          ],
          tip: 'Desayuno liviano, sin acidez y muy nutritivo. Evitá fiambres crudos o jamones sin cocinar en el embarazo.'
        }
      ],
      mie: [
        {
          id: 'es_mie_des_1',
          title: 'Huevos Duros (10 min) con Palta, Tomate y Tostada de Semillas',
          prepTime: '12 min',
          calories: 390,
          protein: 21,
          carbs: 22,
          fat: 23,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['2 huevos duros hervidos 10 minutos (yema bien firme)', '1/3 palta pisada con limón', 'Tomates cherry muy bien lavados'],
          itemsE: ['1 rebanada de pan integral con semillas tostado'],
          steps: [
            'Herví los huevos 10 minutos completos para asegurar cocción total.',
            'Untá la palta pisada con limón sobre la tostada integral.',
            'Acompañá con los huevos duros y tomates cherry bien lavados.'
          ],
          tip: 'Según Frank Suárez (MetabolismoTV #588 y #1491), la proteína de calidad + grasas buenas en el desayuno evitan picos de glucosa gestacional.'
        },
        {
          id: 'es_mie_des_2',
          title: 'Panqueque Cocido de Avena, Huevo y Ricota Pasteurizada con Frutillas',
          prepTime: '10 min',
          calories: 375,
          protein: 23,
          carbs: 26,
          fat: 18,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['2 huevos bien cocidos en la mezcla', '2 cdas de ricota pasteurizada', '1 pizca de canela'],
          itemsE: ['3 cdas de avena fina + 4 frutillas bien lavadas'],
          steps: [
            'Mezclá los huevos, la avena y canela; cociná vuelta y vuelta a fuego bajo hasta que esté 100% cocido por dentro.',
            'Rellená con la ricota pasteurizada y serví con las frutillas frescas lavadas.'
          ],
          tip: 'Dulce natural sin azúcar refinada: satisface antojos sanamente manteniendo la glucosa estable.'
        }
      ],
      jue: [
        {
          id: 'es_jue_des_1',
          title: 'Bowl Cremoso de Yogur Pasteurizado, Nueces, Chía y Manzana Verde',
          prepTime: '5 min',
          calories: 365,
          protein: 17,
          carbs: 26,
          fat: 20,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['200g de yogur natural sin azúcar pasteurizado', '5 nueces picadas (Omega-3 vegetal)', '1 cda de semillas de chía'],
          itemsE: ['1 manzana verde chica bien lavada en cubitos'],
          steps: [
            'Lavá y pelá o cepillá muy bien la manzana verde.',
            'Serví el yogur pasteurizado con la manzana, nueces y semillas de chía.',
            'Agregá una pizquita de canela suave si te agrada.'
          ],
          tip: 'Las nueces aportan Omega-3 vegetal y el yogur calcio y probióticos seguros para mamá y bebé.'
        },
        {
          id: 'es_jue_des_2',
          title: 'Omelette Bien Cocido de Queso Port Salut Pasteurizado y Tomate',
          prepTime: '10 min',
          calories: 380,
          protein: 24,
          carbs: 20,
          fat: 21,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['2 huevos 100% cocidos', '40g de queso port salut pasteurizado', 'Tomate en cubos cocido dentro del omelette'],
          itemsE: ['1 tostada de pan integral'],
          steps: [
            'Batí los huevos y cocinalos bien en sartén antiadherente con el tomate y el queso pasteurizado.',
            'Asegurate de que el centro esté completamente cocido y serví con la tostada integral.'
          ],
          tip: 'Simple, calentito y muy amable si hay sensibilidad digestiva matutina.'
        }
      ],
      vie: [
        {
          id: 'es_vie_des_1',
          title: 'Huevos Revueltos Firmes con Champiñones Cocidos y Pan Integral',
          prepTime: '12 min',
          calories: 385,
          protein: 23,
          carbs: 21,
          fat: 21,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['2 huevos 100% cocidos', '1/2 taza de champiñones bien lavados y salteados', '30g de queso pasteurizado'],
          itemsE: ['1 rebanada de pan integral tostado'],
          steps: [
            'Lavá y salteá los champiñones 5 minutos hasta que estén completamente cocidos.',
            'Agregá los huevos batidos y el queso pasteurizado; cociná bien hasta que no quede huevo crudo.',
            'Serví con la tostada integral.'
          ],
          tip: 'Nutritivo y bajo en grasas pesadas para mantener calmo el sistema nervioso excitado.'
        },
        {
          id: 'es_vie_des_2',
          title: 'Licuado Nutritivo de Yogur Pasteurizado, Frutillas, Avena y Chía',
          prepTime: '5 min',
          calories: 350,
          protein: 16,
          carbs: 28,
          fat: 16,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['200g de yogur natural pasteurizado', '1 cda de semillas de chía', '10 almendras'],
          itemsE: ['5 frutillas bien lavadas + 2 cdas de avena'],
          steps: [
            'Lavá y desinfectá muy bien las frutillas.',
            'Licuá todos los ingredientes con un chorrito de agua fría hasta lograr textura cremosa.',
            'Tomalo despacio en sorbos tranquilos.'
          ],
          tip: 'Excelente opción para días con poco apetito o náuseas suaves a la mañana.'
        }
      ],
      sab: [
        {
          id: 'es_sab_des_1',
          title: 'Tostada 3x1 con Ricota Pasteurizada, Palta y Huevo Duro Firme',
          prepTime: '12 min',
          calories: 400,
          protein: 23,
          carbs: 22,
          fat: 23,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['2 huevos duros (10 min de cocción)', '2 cdas de ricota pasteurizada', '1/3 palta fresca'],
          itemsE: ['1 rebanada de pan integral tostado'],
          steps: [
            'Herví los huevos 10 minutos completos.',
            'Untá la tostada con ricota pasteurizada y palta pisada con gotitas de limón.',
            'Serví con los huevos duros en rodajas.'
          ],
          tip: 'Desayuno de sábado súper completo en calcio, colina y grasas saludables para el embarazo.'
        },
        {
          id: 'es_sab_des_2',
          title: 'Yogur Natural Pasteurizado con Frutillas, Coco y Almendras',
          prepTime: '5 min',
          calories: 355,
          protein: 16,
          carbs: 24,
          fat: 20,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['200g de yogur natural sin azúcar pasteurizado', '10 almendras', '1 cda de coco rallado sin azúcar'],
          itemsE: ['5 frutillas bien lavadas + 1/2 manzana verde'],
          steps: [
            'Lavá y desinfectá muy bien las frutas.',
            'Combiná con el yogur pasteurizado, las almendras y el coco sin azúcar.'
          ],
          tip: 'Rico, fresco y equilibrado para cuidar la glucosa todo el fin de semana.'
        }
      ],
      dom: [
        {
          id: 'es_dom_des_1',
          title: 'Omelette de Domingo Bien Cocido con Pollo, Espinaca y Tostada',
          prepTime: '12 min',
          calories: 410,
          protein: 30,
          carbs: 21,
          fat: 20,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['2 huevos 100% cocidos', '60g de pollo bien cocido en tiritas', '1 taza de espinaca cocida', '30g de queso pasteurizado'],
          itemsE: ['1 rebanada de pan integral tostado'],
          steps: [
            'Cociná bien la espinaca en sartén con 1 cdita de oliva y sumá el pollo ya cocido.',
            'Agregá los huevos batidos y el queso pasteurizado, cocinando completamente hasta que quede firme.',
            'Serví con la tostada integral y agua pura.'
          ],
          tip: 'Un domingo nutritivo que evita harinas refinadas y mantiene energía estable para mamá y bebé.'
        },
        {
          id: 'es_dom_des_2',
          title: 'Avena Tibia Proteica con Leche Pasteurizada, Nueces y Frutillas',
          prepTime: '8 min',
          calories: 375,
          protein: 17,
          carbs: 32,
          fat: 18,
          typeAPercent: 70,
          typeEPercent: 30,
          itemsA: ['150 ml de leche o yogur pasteurizado', '1 huevo revuelto bien cocido aparte o 2 cdas de ricota', '5 nueces picadas'],
          itemsE: ['3 cdas de avena cocida + 4 frutillas bien lavadas'],
          steps: [
            'Cociná la avena 4 minutos con agua o leche pasteurizada hasta que quede cremosa.',
            'Sumá las nueces, la ricota o acompañá con huevo bien cocido para balancear la proteína.',
            'Coroná con frutillas frescas bien lavadas.'
          ],
          tip: 'Acompañar la avena siempre con proteína y grasa buena (nueces/huevo/ricota) evita subidas rápidas de glucosa.'
        }
      ]
    };

    // Almuerzos para Mi Esposa (100% bien cocidos, pescados bajos en mercurio como merluza/lenguado, vegetales muy bien lavados)
    const lunchesEsposa = {
      lun: [
        {
          id: 'es_lun_alm_1',
          title: 'Filet de Merluza Bien Cocido al Limón con Brócoli y Puré de Batata',
          prepTime: '22 min',
          calories: 480,
          protein: 38,
          carbs: 30,
          fat: 19,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['180g de merluza (pescado blanco bajo en mercurio) 100% bien cocida', '1 taza de brócoli al vapor', 'Ensalada bien lavada con 1 cda de oliva'],
          itemsE: ['1/2 taza de puré de batata casero (1/4 del plato)'],
          steps: [
            'Cociná la merluza al horno o plancha hasta que se desmenuce fácil y esté 100% opaca por dentro.',
            'Cociná el brócoli al vapor y lavá/desinfectá muy bien los vegetales crudos.',
            'Armá el plato 3x1: 3/4 proteína + vegetales, 1/4 puré de batata.'
          ],
          tip: 'La merluza es un pescado blanco de bajo mercurio, muy seguro en el embarazo y excelente para el sistema nervioso excitado.'
        },
        {
          id: 'es_lun_alm_2',
          title: 'Pechuga de Pollo Bien Cocida con Zapallitos y Arroz Integral',
          prepTime: '20 min',
          calories: 490,
          protein: 42,
          carbs: 28,
          fat: 18,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['180g de pechuga de pollo 100% cocida (sin partes rosadas)', 'Zapallito y morrón bien cocidos', 'Tomate bien lavado con oliva'],
          itemsE: ['1/3 taza de arroz integral cocido (1/4 del plato)'],
          steps: [
            'Cociná bien la pechuga a la plancha u horno asegurándote de que el interior esté completamente cocido.',
            'Salteá el zapallito y morrón con aceite de oliva.',
            'Serví 3/4 de pollo y vegetales + 1/4 de arroz integral.'
          ],
          tip: 'Plato completo, nutritivo y súper digerible para el embarazo sin provocar acidez.'
        }
      ],
      mar: [
        {
          id: 'es_mar_alm_1',
          title: 'Wok Bien Cocido de Pollo, Brócoli, Zanahoria y Calabaza Asada',
          prepTime: '22 min',
          calories: 485,
          protein: 40,
          carbs: 29,
          fat: 18,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['180g de pollo en cubos 100% cocido', 'Brócoli, zapallito y zanahoria salteados', '1 cda de aceite de oliva'],
          itemsE: ['1 porción de calabaza asada al horno (1/4 del plato)'],
          steps: [
            'Salteá los cubos de pollo hasta que estén completamente cocidos por dentro.',
            'Sumá los vegetales bien lavados y cociná 6–7 minutos hasta tiernizar.',
            'Acompañá con la calabaza asada (1/4 del plato).'
          ],
          tip: 'Comer los vegetales cocidos suele ser aún más suave para el estómago en el embarazo y reduce riesgo de bacterias.'
        },
        {
          id: 'es_mar_alm_2',
          title: 'Guiso Suave de Lentejas, Pollo Bien Cocido y Vegetales',
          prepTime: '28 min',
          calories: 495,
          protein: 41,
          carbs: 30,
          fat: 18,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['160g de cubos de pechuga bien cocida', 'Zapallito, espinaca, apio y salsa de tomate natural'],
          itemsE: ['4 cdas soperas de lentejas bien cocidas (1/4 del plato)'],
          steps: [
            'Cociná el pollo con tomate natural, cebolla, apio y zapallito 15 minutos.',
            'Sumá las lentejas cocidas y la espinaca; cociná 5 minutos más.',
            'Serví con unas gotas de limón para potenciar la absorción del hierro.'
          ],
          tip: 'Las lentejas + limón aportan hierro y folato naturales, claves en el embarazo, respetando la porción 3x1.'
        }
      ],
      mie: [
        {
          id: 'es_mie_alm_1',
          title: 'Lenguado o Merluza al Horno en Papillote con Vegetales y Papa con Piel',
          prepTime: '22 min',
          calories: 475,
          protein: 37,
          carbs: 28,
          fat: 19,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['180g de pescado blanco bajo mercurio 100% cocido', 'Tomate, zapallito y cebolla horneados con oliva y limón'],
          itemsE: ['1 papa chica bien cocida con piel (1/4 plato)'],
          steps: [
            'Horneá el pescado envuelto en papillote con los vegetales 20 minutos a 190°C hasta cocción total.',
            'Serví con la papa chica con piel y perejil fresco bien lavado.'
          ],
          tip: 'Cero frituras y 100% cocido: excelente aporte de proteína liviana y minerales para el embarazo.'
        },
        {
          id: 'es_mie_alm_2',
          title: 'Pechuga de Pavo o Pollo a la Plancha con Ensalada y Quinoa',
          prepTime: '20 min',
          calories: 480,
          protein: 41,
          carbs: 28,
          fat: 18,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['180g de pavo o pollo 100% bien cocido', 'Ensalada muy bien lavada y desinfectada con palta y oliva'],
          itemsE: ['1/3 taza de quinoa cocida (1/4 del plato)'],
          steps: [
            'Cociná el pavo o pollo completamente a la plancha con limón y orégano.',
            'Lavá y desinfectá muy bien las hojas verdes y el tomate; sumá palta y oliva.',
            'Completá el 1/4 del plato con quinoa cocida.'
          ],
          tip: 'La quinoa aporta proteína vegetal, hierro y fibra que ayudan al tránsito intestinal durante el embarazo.'
        }
      ],
      jue: [
        {
          id: 'es_jue_alm_1',
          title: 'Pollo al Horno con Vegetales Asados y Puré de Calabaza',
          prepTime: '28 min',
          calories: 490,
          protein: 42,
          carbs: 28,
          fat: 18,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['180g de pechuga o muslo sin piel 100% cocido', 'Brócoli, morrón y zapallitos al horno con oliva'],
          itemsE: ['1/2 taza de puré de calabaza con pizca de nuez moscada'],
          steps: [
            'Horneá el pollo y los vegetales a 190°C por 25 minutos verificando cocción completa.',
            'Serví con el puré de calabaza en el cuadrante Tipo E.'
          ],
          tip: 'Plato reconfortante, seguro y balanceado que mantiene estable la energía toda la tarde.'
        },
        {
          id: 'es_jue_alm_2',
          title: 'Tortilla al Horno Bien Cocida de Espinaca, Queso y Pollo + Arroz',
          prepTime: '22 min',
          calories: 475,
          protein: 36,
          carbs: 27,
          fat: 20,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['2 huevos + 100g de pollo cocido + 1 taza de espinaca cocida + 35g de queso pasteurizado'],
          itemsE: ['3 cdas de arroz integral cocido'],
          steps: [
            'Mezclá todos los ingredientes Tipo A y horneá 18 minutos hasta que el huevo esté 100% firme.',
            'Serví acompañado del 1/4 de arroz integral y tomate bien lavado.'
          ],
          tip: 'Súper rica en folato, calcio y proteína completa, con cocción 100% segura.'
        }
      ],
      vie: [
        {
          id: 'es_vie_alm_1',
          title: 'Milanesa de Pollo al Horno Bien Cocida con Ensalada y Batata',
          prepTime: '25 min',
          calories: 500,
          protein: 42,
          carbs: 30,
          fat: 18,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['180g de pechuga al horno rebozada fino en avena/semillas (cocción completa)', 'Ensalada muy bien lavada con oliva y limón'],
          itemsE: ['1/2 batata chica al horno'],
          steps: [
            'Horneá la milanesa de pollo 18 minutos asegurándote de que quede completamente cocida.',
            'Serví con abundante ensalada desinfectada y media batata horneada.'
          ],
          tip: 'Al horno evita frituras que disparan acidez o reflujo durante el embarazo.'
        },
        {
          id: 'es_vie_alm_2',
          title: 'Filet de Merluza al Horno con Salsa de Tomate Natural y Arroz Integral',
          prepTime: '22 min',
          calories: 470,
          protein: 38,
          carbs: 28,
          fat: 17,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['180g de merluza 100% cocida', 'Salsa casera suave de tomate, cebolla y zapallito', '1 cda de aceite de oliva'],
          itemsE: ['1/3 taza de arroz integral cocido'],
          steps: [
            'Cociná la salsa de tomate natural con zapallitos en cubos 12 minutos.',
            'Sumá la merluza y cociná tapado 8 minutos hasta que esté completamente cocida.',
            'Serví con 1/4 de arroz integral.'
          ],
          tip: 'Pescado blanco bajo en mercurio + cocción completa = proteína de oro para el embarazo.'
        }
      ],
      sab: [
        {
          id: 'es_sab_alm_1',
          title: 'Pollo a la Parrilla o Horno Bien Cocido con Vegetales y Batata',
          prepTime: '30 min',
          calories: 490,
          protein: 43,
          carbs: 28,
          fat: 18,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['180g de pollo sin piel 100% bien cocido', 'Morrones y zapallitos asados + ensalada bien lavada con oliva'],
          itemsE: ['1/2 batata asada (1/4 del plato)'],
          steps: [
            'Cociná bien el pollo (sin partes crudas ni rosadas cerca del hueso).',
            'Acompañá con vegetales asados, ensalada lavada y media batata.'
          ],
          tip: 'Ideal para compartir el almuerzo del sábado con Cristian usando exactamente la misma base saludable.'
        },
        {
          id: 'es_sab_alm_2',
          title: 'Soufflé Bien Cocido de Espinaca, Pollo y Queso Pasteurizado + Calabaza',
          prepTime: '28 min',
          calories: 470,
          protein: 38,
          carbs: 26,
          fat: 19,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['150g de pollo cocido', '2 tazas de espinaca cocida', '2 huevos + 40g de queso pasteurizado'],
          itemsE: ['Puré o rodajas de calabaza al horno (1/4 plato)'],
          steps: [
            'Mezclá el pollo, la espinaca, huevos y queso pasteurizado.',
            'Horneá 25 minutos a 180°C hasta que cuaje al 100% y serví con calabaza.'
          ],
          tip: 'Súper nutritivo y suave para el estómago.'
        }
      ],
      dom: [
        {
          id: 'es_dom_alm_1',
          title: 'Pescado Blanco al Horno con Ratatouille de Vegetales y Papa con Piel',
          prepTime: '25 min',
          calories: 480,
          protein: 38,
          carbs: 28,
          fat: 18,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['180g de merluza o brótola 100% cocida', 'Berenjena, zapallito y tomate al horno con oliva'],
          itemsE: ['1 papa chica al horno con piel'],
          steps: [
            'Horneá los vegetales con oliva y albahaca 20 minutos.',
            'Cociná el pescado al horno o plancha hasta cocción completa y serví con la papa.'
          ],
          tip: 'Mismo plato delicioso de domingo para los dos, cuidando a mamá y bebé.'
        },
        {
          id: 'es_dom_alm_2',
          title: 'Pollo al Limón con Vegetales y 1/4 de Fideos Integrales con Oliva',
          prepTime: '22 min',
          calories: 495,
          protein: 40,
          carbs: 31,
          fat: 18,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['180g de pechuga 100% bien cocida', 'Brócoli y tomates cherry bien lavados con oliva y queso pasteurizado'],
          itemsE: ['1/2 taza de fideos integrales (1/4 del plato)'],
          steps: [
            'Cociná los fideos integrales al dente.',
            'Hacé el pollo bien cocido al limón y serví 3/4 de pollo y vegetales + 1/4 de fideos.'
          ],
          tip: 'El 3x1 te permite disfrutar pastas el domingo sin disparar la glucosa ni sentir pesadez.'
        }
      ]
    };

    // Cenas Livianas Tempranas para Mi Esposa (2-3 hs antes de dormir para evitar acidez/reflujo, 100% bien cocidas)
    const dinnersEsposa = {
      lun: [
        {
          id: 'es_lun_cen_1',
          title: 'Sopa Crema Casera de Calabaza y Zapallito + Pollo Desmenuzado',
          prepTime: '18 min',
          calories: 370,
          protein: 32,
          carbs: 22,
          fat: 14,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['150g de pechuga bien cocida desmenuzada', '2 zapallitos + 1 taza de espinaca cocida', '1 cdita de aceite de oliva'],
          itemsE: ['1 trozo chico de calabaza licuada dentro de la sopa (1/4)'],
          steps: [
            'Herví los zapallitos, la calabaza y la espinaca 12 minutos y procesá en sopa crema suave.',
            'Agregá el pollo 100% cocido y 1 cdita de oliva crudo al servir.'
          ],
          tip: 'Cenar liviano y tibio 2–3 hs antes de acostarte previene el reflujo del embarazo y te ayuda a dormir mejor.'
        },
        {
          id: 'es_lun_cen_2',
          title: 'Merluza al Vapor Bien Cocida con Zapallito y Arroz Integral Suave',
          prepTime: '16 min',
          calories: 380,
          protein: 34,
          carbs: 20,
          fat: 15,
          typeAPercent: 80,
          typeEPercent: 20,
          itemsA: ['160g de merluza 100% cocida con limón suave', 'Zapallito y brócoli bien cocidos con 1 cda oliva'],
          itemsE: ['2 cdas de arroz integral cocido'],
          steps: [
            'Cociná la merluza al vapor 8 minutos hasta cocción total.',
            'Serví con vegetales tiernos y 2 cucharadas de arroz integral.'
          ],
          tip: 'Ultra liviana y nutritiva, cero grasas pesadas.'
        }
      ],
      mar: [
        {
          id: 'es_mar_cen_1',
          title: 'Pechuga de Pollo a la Plancha con Brócoli Tierno y Puré de Batata',
          prepTime: '18 min',
          calories: 390,
          protein: 36,
          carbs: 21,
          fat: 15,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['150g de pechuga 100% cocida', '1 taza de brócoli y zapallito al vapor con oliva'],
          itemsE: ['3 cdas de puré de batata (1/4 del plato)'],
          steps: [
            'Cociná la pechuga a la plancha bien hecha y los vegetales al vapor.',
            'Acompañá con una pequeña porción de puré de batata.'
          ],
          tip: 'Mantiene la glucosa estable toda la noche evitando despertarte con hambre o acidez.'
        },
        {
          id: 'es_mar_cen_2',
          title: 'Omelette Bien Cocido de 2 Huevos, Espinaca y Queso Pasteurizado',
          prepTime: '10 min',
          calories: 350,
          protein: 24,
          carbs: 15,
          fat: 20,
          typeAPercent: 80,
          typeEPercent: 20,
          itemsA: ['2 huevos 100% cocidos (yema firme)', '1 taza de espinaca cocida', '35g de queso pasteurizado'],
          itemsE: ['1 tostada integral chica'],
          steps: [
            'Salteá la espinaca y cociná el omelette completamente hasta que no quede huevo líquido.',
            'Serví con una tostada chica y agua moderada.'
          ],
          tip: 'Rápida, tibia y rica en triptófano para un descanso profundo.'
        }
      ],
      mie: [
        {
          id: 'es_mie_cen_1',
          title: 'Zapallitos Rellenos de Pollo Bien Cocido y Queso Pasteurizado',
          prepTime: '22 min',
          calories: 380,
          protein: 35,
          carbs: 18,
          fat: 16,
          typeAPercent: 80,
          typeEPercent: 20,
          itemsA: ['2 zapallitos verdes cocidos', '140g de pollo picado bien cocido con tomate suave', '35g de queso port salut pasteurizado'],
          itemsE: ['2 cdas de arroz integral o quinoa al costado'],
          steps: [
            'Herví los zapallitos al medio, rellenalos con el pollo cocido y gratiná 10 min con queso pasteurizado.',
            'Serví con 2 cucharadas de arroz o quinoa.'
          ],
          tip: 'Misma receta que Cristian, sumando tu pequeña porción de grano saludable para nutrir al bebé.'
        },
        {
          id: 'es_mie_cen_2',
          title: 'Caldo Suave de Vegetales con Pollo y Chauchas Tiernas',
          prepTime: '18 min',
          calories: 340,
          protein: 32,
          carbs: 16,
          fat: 14,
          typeAPercent: 80,
          typeEPercent: 20,
          itemsA: ['140g de pechuga cocida en cubos', 'Chauchas, apio, zapallito y espinaca en caldo suave'],
          itemsE: ['1/2 papa chica hervida en el caldo'],
          steps: [
            'Cociná los vegetales y la media papa en caldo casero suave por 15 minutos.',
            'Agregá el pollo bien cocido y un hilo de aceite de oliva al servir.'
          ],
          tip: 'Ideal para noches en las que buscás algo súper liviano y reconfortante.'
        }
      ],
      jue: [
        {
          id: 'es_jue_cen_1',
          title: 'Merluza al Horno Bien Cocida con Chauchas y Puré de Calabaza',
          prepTime: '18 min',
          calories: 380,
          protein: 34,
          carbs: 20,
          fat: 15,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['160g de merluza 100% cocida', 'Chauchas al vapor con aceite de oliva'],
          itemsE: ['3 cdas de puré de calabaza'],
          steps: [
            'Horneá la merluza 15 minutos con hierbas suaves y oliva.',
            'Serví con chauchas tiernas y puré de calabaza.'
          ],
          tip: 'Cero condimentos irritantes para prevenir reflujo nocturno.'
        },
        {
          id: 'es_jue_cen_2',
          title: 'Revuelto Bien Cocido de Pollo, Zapallito y Huevo Firme',
          prepTime: '14 min',
          calories: 375,
          protein: 35,
          carbs: 16,
          fat: 17,
          typeAPercent: 80,
          typeEPercent: 20,
          itemsA: ['100g de pollo cocido + 2 huevos 100% cocidos', '1 zapallito cocido en cubitos'],
          itemsE: ['1 tostada fina integral'],
          steps: [
            'Salteá el zapallito y el pollo ya cocido en sartén antiadherente.',
            'Agregá los huevos batidos y cociná completamente hasta que queden firmes.'
          ],
          tip: 'Doble proteína de alta calidad y digestión amable.'
        }
      ],
      vie: [
        {
          id: 'es_vie_cen_1',
          title: 'Wraps Suaves con Pollo Bien Cocido, Palta y Lechuga Desinfectada',
          prepTime: '15 min',
          calories: 395,
          protein: 34,
          carbs: 20,
          fat: 18,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['150g de pechuga 100% cocida desmenuzada', 'Hojas de lechuga muy bien lavadas y desinfectadas', '1/3 palta pisada con limón'],
          itemsE: ['1 tortilla integral chica o 2 galletas de arroz'],
          steps: [
            'Armá wraps con lechuga desinfectada, pollo bien cocido y palta.',
            'Acompañá con 1 tortilla integral chica si deseás un poco más de energía.'
          ],
          tip: 'Cena de viernes rica, segura y sin frituras ni harinas pesadas.'
        },
        {
          id: 'es_vie_cen_2',
          title: 'Crema de Brócoli y Espinaca con Queso Pasteurizado y Huevo Duro',
          prepTime: '16 min',
          calories: 355,
          protein: 24,
          carbs: 16,
          fat: 19,
          typeAPercent: 80,
          typeEPercent: 20,
          itemsA: ['Brócoli y espinaca hervidos y procesados con 2 cdas de queso crema pasteurizado', '2 huevos duros (10 min)'],
          itemsE: ['1 tostada integral chica'],
          steps: [
            'Herví brócoli y espinaca 10 minutos, procesá con queso crema pasteurizado y sal suave.',
            'Serví con los huevos duros bien cocidos en rodajas y 1 tostada chica.'
          ],
          tip: 'Riquísima en ácido fólico, calcio y minerales calmantes.'
        }
      ],
      sab: [
        {
          id: 'es_sab_cen_1',
          title: 'Brochettes de Pollo 100% Cocido y Vegetales con Batata Chica',
          prepTime: '20 min',
          calories: 400,
          protein: 36,
          carbs: 22,
          fat: 16,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['160g de cubos de pechuga 100% cocida', 'Zapallito y morrón bien cocidos', '1 cda de aceite de oliva'],
          itemsE: ['1/3 batata horneada'],
          steps: [
            'Cociná las brochettes al horno o plancha 16 minutos asegurando cocción total del pollo.',
            'Serví con un tercio de batata al horno.'
          ],
          tip: 'Práctico para cocinar en pareja el sábado a la noche.'
        },
        {
          id: 'es_sab_cen_2',
          title: 'Berenjenas Grilladas con Queso Pasteurizado, Tomate y Pollo',
          prepTime: '18 min',
          calories: 375,
          protein: 34,
          carbs: 15,
          fat: 18,
          typeAPercent: 85,
          typeEPercent: 15,
          itemsA: ['1 berenjena grillada', '120g de pollo cocido en tiritas', 'Tomate y 40g de queso port salut pasteurizado fundido'],
          itemsE: ['1 tostada chica opcional'],
          steps: [
            'Grillá la berenjena, colocá el pollo ya cocido, rodajas de tomate y queso pasteurizado.',
            'Tapá o llevá al horno 5 min hasta derretir bien el queso.'
          ],
          tip: 'Sabor tipo pizza casera sin harinas refinadas ni acidez nocturna.'
        }
      ],
      dom: [
        {
          id: 'es_dom_cen_1',
          title: 'Pechuga Bien Cocida con Vegetales al Vapor y Sopa Suave de Calabaza',
          prepTime: '18 min',
          calories: 380,
          protein: 35,
          carbs: 21,
          fat: 15,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['150g de pechuga 100% cocida', 'Zapallito y brócoli al vapor con aceite de oliva'],
          itemsE: ['1 taza chica de sopa crema de calabaza (1/4)'],
          steps: [
            'Cociná la pechuga a la plancha bien hecha y los vegetales al vapor.',
            'Serví junto a una taza tibia de sopa de calabaza 2 a 3 hs antes de acostarte.'
          ],
          tip: 'Cierre de domingo calmo, nutritivo y súper amigable con el descanso.'
        },
        {
          id: 'es_dom_cen_2',
          title: 'Filet de Merluza Bien Cocido con Ensalada Lavada y Quinoa',
          prepTime: '16 min',
          calories: 385,
          protein: 34,
          carbs: 21,
          fat: 16,
          typeAPercent: 75,
          typeEPercent: 25,
          itemsA: ['160g de merluza 100% cocida', 'Ensalada muy bien lavada de tomate, pepino y oliva'],
          itemsE: ['3 cdas de quinoa cocida'],
          steps: [
            'Cociná la merluza al horno o plancha hasta que quede completamente blanca y firme.',
            'Serví con vegetales bien lavados y 3 cucharadas de quinoa.'
          ],
          tip: 'Liviana y completa para empezar la nueva semana descansada.'
        }
      ]
    };

    const pregnancySnacks = [
      {
        id: 'es_snack_1',
        title: 'Manzana Verde Bien Lavada + 10 Almendras',
        prepTime: '2 min',
        calories: 160,
        protein: 4,
        carbs: 15,
        fat: 9,
        typeAPercent: 75,
        typeEPercent: 25,
        itemsA: ['10 almendras naturales sin sal'],
        itemsE: ['1 manzana verde chica muy bien lavada'],
        steps: [
          'Lavá y cepillá bien la manzana verde (o pelala si preferís).',
          'Comela despacio junto con las almendras para mantener estable tu glucosa.'
        ],
        tip: 'Combinar fruta baja en azúcar con almendras evita picos de insulina y calma náuseas o hambre entre comidas.'
      },
      {
        id: 'es_snack_2',
        title: 'Yogur Natural Sin Azúcar Pasteurizado con 4 Frutillas',
        prepTime: '3 min',
        calories: 150,
        protein: 9,
        carbs: 12,
        fat: 6,
        typeAPercent: 80,
        typeEPercent: 20,
        itemsA: ['150g de yogur natural sin azúcar PASTEURIZADO'],
        itemsE: ['4 frutillas muy bien lavadas y desinfectadas'],
        steps: [
          'Desinfectá muy bien las frutillas y cortalas en mitades.',
          'Servilas sobre el yogur frío sin agregar azúcar.'
        ],
        tip: 'Fresco, rico en calcio y muy suave cuando hay sensación de acidez.'
      },
      {
        id: 'es_snack_3',
        title: 'Queso Port Salut Light Pasteurizado + Bastones de Pepino',
        prepTime: '3 min',
        calories: 145,
        protein: 11,
        carbs: 4,
        fat: 9,
        typeAPercent: 95,
        typeEPercent: 5,
        itemsA: ['40g de queso magro pasteurizado en cubos', 'Bastones de pepino bien lavado (sin semillas si preferís)'],
        itemsE: ['(Cero harinas — opción súper liviana)'],
        steps: [
          'Lavá y cortá el pepino en bastones crocantes.',
          'Acompañá con cubitos de queso pasteurizado.'
        ],
        tip: 'Aporta proteína y calcio sin mover el azúcar en sangre.'
      },
      {
        id: 'es_snack_4',
        title: 'Jugo Verde Suave (Pepino + Espinaca + 1/4 Manzana Verde)',
        prepTime: '5 min',
        calories: 55,
        protein: 2,
        carbs: 9,
        fat: 0,
        typeAPercent: 90,
        typeEPercent: 10,
        itemsA: ['1/2 pepino bien lavado', '1 puñado de espinaca bien desinfectada'],
        itemsE: ['1/4 de manzana verde'],
        steps: [
          'Lavá y desinfectá rigurosamente todos los vegetales.',
          'Pasá por extractor y tomá de inmediato.'
        ],
        tip: 'Calma el sistema nervioso excitado y aporta minerales alcalinos sin azúcar excesiva.'
      }
    ];

    // Colaciones deportivas opcionales (Energía y Deporte)
    const sportSnacks = [
      {
        id: 'sp_snack_1',
        title: 'Yogur Natural Proteico + 1/2 Banana + Semillas de Chía (Post-Entreno)',
        prepTime: '4 min',
        calories: 240,
        protein: 16,
        carbs: 22,
        fat: 9,
        typeAPercent: 70,
        typeEPercent: 30,
        itemsA: ['200g de yogur natural firme sin azúcar', '1 cda de semillas de chía', 'Canela a gusto'],
        itemsE: ['1/2 banana en rodajas (reposición rápida de glucógeno tras entrenar)'],
        steps: [
          'Serví el yogur natural bien frío en un bol.',
          'Agregá la media banana en rodajas, semillas de chía y canela.',
          'Consumilo dentro de los 45 minutos posteriores al entrenamiento.'
        ],
        tip: 'En días de entrenamiento intenso, ubicar tu porción controlada de Tipo E después de moverte recarga glucógeno muscular sin acumular grasa.'
      },
      {
        id: 'sp_snack_2',
        title: 'Rollitos de Pechuga o Pavo + 1 Manzana Verde + Almendras',
        prepTime: '5 min',
        calories: 260,
        protein: 24,
        carbs: 15,
        fat: 11,
        typeAPercent: 80,
        typeEPercent: 20,
        itemsA: ['90g de pechuga de pollo o pavo cocida', '10 almendras naturales'],
        itemsE: ['1 manzana verde en gajos'],
        steps: [
          'Cortá la manzana verde en gajos crocantes.',
          'Acompañá con la proteína magra y el puñado de almendras.'
        ],
        tip: 'Energía pareja sin picos ni bajones antes de una sesión de fuerza o cardio.'
      },
      {
        id: 'sp_snack_3',
        title: 'Batido Recuperador: Proteína Isolate, Espinaca y Frutillas',
        prepTime: '4 min',
        calories: 230,
        protein: 27,
        carbs: 12,
        fat: 6,
        typeAPercent: 85,
        typeEPercent: 15,
        itemsA: ['1 scoop de proteína whey isolate o vegetal sin azúcar', '250 ml de agua fresca', '1 puñado de espinaca fresca'],
        itemsE: ['5 frutillas frescas'],
        steps: [
          'Licuá el agua fría con la proteína, espinaca y frutillas durante 35 segundos.',
          'Tomalo fresco tras finalizar tu rutina de entrenamiento.'
        ],
        tip: 'Aporta aminoácidos de rápida absorción junto con potasio y magnesio para evitar calambres.'
      },
      {
        id: 'sp_snack_4',
        title: '2 Huevos Duros + Queso Magro + Galleta de Arroz Integral',
        prepTime: '6 min',
        calories: 245,
        protein: 20,
        carbs: 11,
        fat: 13,
        typeAPercent: 80,
        typeEPercent: 20,
        itemsA: ['2 huevos duros con pizca de sal marina', '30g de queso port salut light'],
        itemsE: ['1 galleta de arroz integral'],
        steps: [
          'Pelá los huevos cocidos y condimentá con una pizca de sal marina y orégano.',
          'Acompañá con el queso magro y la galleta de arroz.'
        ],
        tip: 'Práctico para llevar en mochila y sostener masa muscular durante jornadas activas.'
      }
    ];

    return {
      cristian: {
        desayuno: breakfastsCristian,
        almuerzo: lunchesCristian,
        cena: dinnersCristian
      },
      esposa: {
        desayuno: breakfastsEsposa,
        almuerzo: lunchesEsposa,
        cena: dinnersEsposa,
        colaciones: pregnancySnacks
      },
      general: {
        desayuno: breakfastsCristian,
        almuerzo: lunchesCristian,
        cena: dinnersCristian
      },
      deporte: {
        desayuno: breakfastsCristian,
        almuerzo: lunchesCristian,
        cena: dinnersCristian,
        colaciones: sportSnacks
      }
    };
  }

  const MEALS_BANK = buildMealsBank();

  // =========================================================================
  // FRANJAS HORARIAS VIVAS (AGENDA HORA POR HORA)
  // =========================================================================
  const SCHEDULES = {
    cristian: [
      {
        id: 'cr_slot_1',
        start: 7.5,
        end: 8.0,
        range: '07:30 – 08:00',
        emoji: '💧',
        title: 'Al Despertar — Solo Agua Pura',
        desc: 'Tomá 2 vasos de agua pura (500 ml) apenas te levantás para hidratar el hígado, oxigenar las células y activar el metabolismo.',
        hasWaterBtn: true,
        waterSuggested: '2 vasos (500 ml)'
      },
      {
        id: 'cr_slot_2',
        start: 8.0,
        end: 9.0,
        range: '08:00 – 09:00',
        emoji: '🌅',
        title: 'Desayuno 3x1 + Jugo Verde #1',
        desc: 'Proteína blanca liviana + vegetales/grasas buenas + tu Jugo Verde #1 en extractor. Te mantiene saciado toda la mañana.',
        mealSection: 'desayuno',
        juiceKey: 'j1'
      },
      {
        id: 'cr_slot_3',
        start: 9.0,
        end: 13.0,
        range: '09:00 – 13:00',
        emoji: '🚫💧',
        title: 'VENTANA SOLO AGUA PURA (de 09:00 a 13:00)',
        desc: 'Solo podés tomar agua pura (4 vasos = 1 L). Cero picoteo ni frutas entre horas para mantener la insulina baja y activar el glucagón que vacía la grasa del hígado.',
        hasWaterBtn: true,
        waterSuggested: '4 vasos (1 L)'
      },
      {
        id: 'cr_slot_4',
        start: 13.0,
        end: 14.0,
        range: '13:00 – 14:00',
        emoji: '☀️',
        title: 'Almuerzo 3x1 (¾ Tipo A + máx. ¼ Tipo E)',
        desc: 'Pescado blanco (merluza) o pollo + muchos vegetales ricos en polifenoles + máximo ¼ de carbohidrato Tipo E.',
        mealSection: 'almuerzo'
      },
      {
        id: 'cr_slot_5',
        start: 14.0,
        end: 19.5,
        range: '14:00 – 19:30',
        emoji: '🚫💧',
        title: 'VENTANA SOLO AGUA PURA + CAMINATA (de 14:00 a 19:30)',
        desc: 'Solo agua pura (5 vasos = 1,25 L). Incluí 30 a 45 min de caminata moderada para ayudar al hígado a eliminar el cortisol del estrés. Cero meriendas.',
        hasWaterBtn: true,
        waterSuggested: '5 vasos (1,25 L)'
      },
      {
        id: 'cr_slot_6',
        start: 19.5,
        end: 20.5,
        range: '19:30 – 20:30',
        emoji: '🌙',
        title: 'Cena Liviana Temprana + Jugo Verde #2',
        desc: 'Al menos 2 a 3 horas antes de dormir. Solo proteína blanca liviana + vegetales o jugo verde. Nada de carne roja, frituras ni harinas.',
        mealSection: 'cena',
        juiceKey: 'j2'
      },
      {
        id: 'cr_slot_7',
        start: 20.5,
        end: 22.5,
        range: '20:30 – 22:30',
        emoji: '💧🌿',
        title: 'Últimos Vasos + Relajación Nocturna',
        desc: 'Completá tus últimos 3 vasos de agua (sin excederte justo al acostarte). Magnesio si usás, respiración tranquila y buen descanso para que el hígado se repare de noche.',
        hasWaterBtn: true,
        waterSuggested: '3 vasos (750 ml)'
      }
    ],
    esposa: [
      {
        id: 'es_slot_1',
        start: 7.5,
        end: 8.0,
        range: '07:30 – 08:00',
        emoji: '💧',
        title: 'Al Despertar — Agua Pura',
        desc: 'Hidratación suave con 1 a 2 vasos de agua pura para empezar el día oxigenando tu cuerpo y cuidando al bebé.',
        hasWaterBtn: true,
        waterSuggested: '1–2 vasos'
      },
      {
        id: 'es_slot_2',
        start: 8.0,
        end: 9.0,
        range: '08:00 – 09:00',
        emoji: '🌅',
        title: 'Desayuno Nutritivo 3x1',
        desc: 'Huevo siempre 100% bien cocido, yogur natural pasteurizado, frutillas/manzana muy bien lavadas y porción medida de pan integral o avena.',
        mealSection: 'desayuno'
      },
      {
        id: 'es_slot_3',
        start: 10.5,
        end: 11.5,
        range: '10:30 – 11:30',
        emoji: '🍏',
        title: 'Hidratación + Colación Suave (Solo si tenés hambre o náuseas)',
        desc: 'Agua pura + opción liviana si la necesitás: 1 manzana verde bien lavada, frutillas, puñadito de almendras o Jugo Verde #1 bien lavado.',
        hasWaterBtn: true,
        mealSection: 'colaciones',
        juiceKey: 'j1'
      },
      {
        id: 'es_slot_4',
        start: 13.0,
        end: 14.0,
        range: '13:00 – 14:00',
        emoji: '☀️',
        title: 'Almuerzo 3x1 Completo y Bien Cocido',
        desc: 'Pollo, pavo o pescado blanco de bajo mercurio 100% bien cocido + vegetales bien lavados + ¼ Tipo E de calidad (batata, calabaza o arroz integral).',
        mealSection: 'almuerzo'
      },
      {
        id: 'es_slot_5',
        start: 16.5,
        end: 17.5,
        range: '16:30 – 17:30',
        emoji: '🥤',
        title: 'Hidratación + Jugo Verde / Merienda Liviana Opcional',
        desc: 'Agua pura + Jugo Verde suave o yogur natural sin azúcar pasteurizado / queso magro pasteurizado con frutillas, sin azúcar agregada.',
        hasWaterBtn: true,
        mealSection: 'colaciones',
        juiceKey: 'j2'
      },
      {
        id: 'es_slot_6',
        start: 19.5,
        end: 20.5,
        range: '19:30 – 20:30',
        emoji: '🌙',
        title: 'Cena Liviana Temprana (2–3 hs antes de dormir)',
        desc: 'Para evitar acidez/reflujo del embarazo y calmar el sistema excitado: pollo o pescado blanco bien cocido + vegetales cocidos o ensalada bien lavada.',
        mealSection: 'cena'
      },
      {
        id: 'es_slot_7',
        start: 21.0,
        end: 22.5,
        range: '21:00 – 22:30',
        emoji: '😴',
        title: 'Calma del Sistema Nervioso y Descanso',
        desc: 'Agua moderada, desconectar pantallas y descansar profundo. Sin infusiones herbales ni suplementos sin aval de tu obstetra.',
        hasWaterBtn: true,
        waterSuggested: 'Sorbo suave'
      }
    ],
    general: [
      {
        id: 'gen_slot_1',
        start: 7.5,
        end: 8.0,
        range: '07:30 – 08:00',
        emoji: '💧',
        title: 'Al Despertar — Hidratación Inicial',
        desc: 'Arrancá con 1 a 2 vasos de agua pura para activar el metabolismo y oxigenar tu cuerpo antes de desayunar.',
        hasWaterBtn: true,
        waterSuggested: '1–2 vasos'
      },
      {
        id: 'gen_slot_2',
        start: 8.0,
        end: 9.0,
        range: '08:00 – 09:00',
        emoji: '🌅',
        title: 'Desayuno 3x1 + Jugo Verde #1',
        desc: 'Priorizá proteína de calidad + vegetales/grasas saludables (¾ Tipo A) y un toque controlado de carbohidrato (máx. ¼ Tipo E).',
        mealSection: 'desayuno',
        juiceKey: 'j1'
      },
      {
        id: 'gen_slot_3',
        start: 9.0,
        end: 13.0,
        range: '09:00 – 13:00',
        emoji: '🚫💧',
        title: 'Ventana Solo Agua Pura (Mañana)',
        desc: 'Mantené la insulina baja tomando solo agua pura entre desayuno y almuerzo para activar la quema natural de grasa.',
        hasWaterBtn: true,
        waterSuggested: '3–4 vasos'
      },
      {
        id: 'gen_slot_4',
        start: 13.0,
        end: 14.0,
        range: '13:00 – 14:00',
        emoji: '☀️',
        title: 'Almuerzo 3x1 Equilibrado',
        desc: 'Armá tu plato con ¾ de Alimentos Tipo A (proteína magra + ensalada/vegetales) y máximo ¼ de Alimentos Tipo E.',
        mealSection: 'almuerzo'
      },
      {
        id: 'gen_slot_5',
        start: 14.0,
        end: 19.5,
        range: '14:00 – 19:30',
        emoji: '🚶💧',
        title: 'Agua Pura + Movimiento Diario',
        desc: 'Completá tu meta de hidratación y sumá 30 a 45 minutos de caminata para reducir el estrés y mejorar la sensibilidad a la insulina.',
        hasWaterBtn: true,
        waterSuggested: '4–5 vasos'
      },
      {
        id: 'gen_slot_6',
        start: 19.5,
        end: 20.5,
        range: '19:30 – 20:30',
        emoji: '🌙',
        title: 'Cena Liviana 3x1 + Jugo Verde #2',
        desc: 'Cená 2 a 3 horas antes de acostarte con proteína liviana y vegetales para descansar mejor y amanecer desinflamado.',
        mealSection: 'cena',
        juiceKey: 'j2'
      },
      {
        id: 'gen_slot_7',
        start: 20.5,
        end: 22.5,
        range: '20:30 – 22:30',
        emoji: '😴',
        title: 'Cierre de Hidratación y Sueño Reparador',
        desc: 'Últimos sorbos de agua sin sobrecargar antes de dormir y descanso profundo de 7 a 8 horas.',
        hasWaterBtn: true,
        waterSuggested: '1–2 vasos'
      }
    ],
    deporte: [
      {
        id: 'dep_slot_1',
        start: 7.0,
        end: 8.0,
        range: '07:00 – 08:00',
        emoji: '💧⚡',
        title: 'Activación e Hidratación Pre-Jornada',
        desc: 'Tomá 2 vasos de agua pura (podés sumar una pizca de sal marina si entrenás temprano) para lubricar articulaciones y activar energía.',
        hasWaterBtn: true,
        waterSuggested: '2 vasos (500 ml)'
      },
      {
        id: 'dep_slot_2',
        start: 8.0,
        end: 9.0,
        range: '08:00 – 09:00',
        emoji: '🌅',
        title: 'Desayuno Proteico 3x1 + Jugo Verde #1',
        desc: 'Base alta en proteína y minerales (potasio/magnesio del Jugo Verde) para sostener rendimiento sin picos de azúcar.',
        mealSection: 'desayuno',
        juiceKey: 'j1'
      },
      {
        id: 'dep_slot_3',
        start: 10.5,
        end: 12.0,
        range: '10:30 – 12:00',
        emoji: '🏋️💧',
        title: 'Hidratación Activa / Bloque de Entrenamiento',
        desc: 'Si entrenás a la mañana, hidratate cada 15–20 min. Si entrenás a la tarde, mantené agua constante para llegar bien hidratado.',
        hasWaterBtn: true,
        waterSuggested: '3–4 vasos'
      },
      {
        id: 'dep_slot_4',
        start: 13.0,
        end: 14.0,
        range: '13:00 – 14:00',
        emoji: '☀️',
        title: 'Almuerzo 3x1 de Recuperación Muscular',
        desc: 'Porción generosa de proteína magra + vegetales verdes + ¼ de carbohidrato Tipo E limpio (batata, arroz integral o quinoa).',
        mealSection: 'almuerzo'
      },
      {
        id: 'dep_slot_5',
        start: 16.5,
        end: 18.5,
        range: '16:30 – 18:30',
        emoji: '⚡🥤',
        title: 'Entrenamiento o Colación Post-Entreno 3x1',
        desc: 'Hidratación reforzada + opción de colación deportiva (proteína + fruta medida o Jugo Verde #2) si realizaste entrenamiento intenso.',
        hasWaterBtn: true,
        mealSection: 'colaciones',
        juiceKey: 'j2',
        waterSuggested: '3–4 vasos'
      },
      {
        id: 'dep_slot_6',
        start: 20.0,
        end: 21.0,
        range: '20:00 – 21:00',
        emoji: '🌙',
        title: 'Cena Proteica de Reparación Nocturna',
        desc: 'Pescado blanco, pollo o huevos con vegetales para reparar fibras musculares mientras dormís sin digestión pesada.',
        mealSection: 'cena'
      },
      {
        id: 'dep_slot_7',
        start: 21.0,
        end: 22.5,
        range: '21:00 – 22:30',
        emoji: '😴',
        title: 'Relajación Muscular y Descanso Profundo',
        desc: 'Estiramiento suave, hidratación moderada y 7–8 horas de sueño para consolidar fuerza, energía y metabolismo.',
        hasWaterBtn: true,
        waterSuggested: '1–2 vasos'
      }
    ]
  };

  // =========================================================================
  // SEMÁFORO "¿PUEDO COMER?" (55 ALIMENTOS Y BEBIDAS COTIDIANOS DE ARGENTINA)
  // =========================================================================
  const TRAFFIC_FOODS = [
    // --- FRUTAS (18) ---
    {
      name: 'Frutillas (Fresas)',
      emoji: '🍓',
      cat: 'frutas',
      cristian: { status: 'green', badge: '🟢 Tipo A (Aprobada)', note: 'Muy baja en fructosa según Frank Suárez. Podés sumar 4–5 unidades en el desayuno.' },
      esposa: { status: 'green', badge: '🟢 Excelente (Bien lavadas)', note: 'Ricas en vitamina C y bajas en azúcar. Lavar y desinfectar muy bien antes de comer.' }
    },
    {
      name: 'Manzana Verde / Roja',
      emoji: '🍏',
      cat: 'frutas',
      cristian: { status: 'green', badge: '🟢 Tipo A (Medida)', note: 'La manzana verde es de las más bajas en azúcar. Usá 1/4 en jugos verdes o 1/2 en desayuno, nunca entre horas.' },
      esposa: { status: 'green', badge: '🟢 Excelente', note: 'Ideal como colación suave con almendras si hay hambre o náuseas. Siempre bien lavada.' }
    },
    {
      name: 'Pera (Toque en jugo o porción)',
      emoji: '🍐',
      cat: 'frutas',
      cristian: { status: 'amber', badge: '🟠 Con moderación', note: 'Frank permite apenas un toque en jugos verdes para dar sabor; evitar comerla sola entre comidas.' },
      esposa: { status: 'green', badge: '🟢 Aprobada (1 porción)', note: 'Suave para la digestión y con fibra. Acompañala con almendras o yogur para cuidar la glucosa.' }
    },
    {
      name: 'Limón',
      emoji: '🍋',
      cat: 'frutas',
      cristian: { status: 'green', badge: '🟢 Tipo A (Libre)', note: 'Alcalinizante y gran amigo del hígado. Ideal para ensaladas y pescados (aparte de tu agua pura sin sabor).' },
      esposa: { status: 'green', badge: '🟢 Aprobado', note: 'Excelente para aderezar comidas y mejorar absorción de hierro. Si hay acidez, usalo moderado.' }
    },
    {
      name: 'Palta (Aguacate)',
      emoji: '🥑',
      cat: 'frutas',
      cristian: { status: 'green', badge: '🟢 Tipo A (Superalimento)', note: 'Rica en potasio y magnesio que calman el sistema nervioso excitado y no sube la insulina.' },
      esposa: { status: 'green', badge: '🟢 Superalimento Embarazo', note: 'Aporta ácido fólico natural, potasio y grasas saludables clave para el bebé. Lavar la cáscara antes de cortar.' }
    },
    {
      name: 'Banana (Guineo)',
      emoji: '🍌',
      cat: 'frutas',
      cristian: { status: 'red', badge: '🔴 Evitar (Alta Fructosa)', note: 'Alimento Tipo E de alta fructosa: frena la pérdida de grasa del hígado y eleva la insulina.' },
      esposa: { status: 'amber', badge: '🟠 Tipo E (Máx. 1/2)', note: 'Tiene bastante azúcar natural; si la comés, que sea 1/2 unidad junto a proteína/nueces, nunca sola.' }
    },
    {
      name: 'Naranja',
      emoji: '🍊',
      cat: 'frutas',
      cristian: { status: 'amber', badge: '🟠 Tipo E (Limitar)', note: 'Fruta dulce Tipo E. Para bajar grasa hepática preferí frutillas o manzana verde.' },
      esposa: { status: 'amber', badge: '🟠 Tipo E (Entera y medida)', note: 'Si la comés, siempre fruta entera (nunca exprimida) y junto a una comida 3x1.' }
    },
    {
      name: 'Mandarina',
      emoji: '🍊',
      cat: 'frutas',
      cristian: { status: 'amber', badge: '🟠 Tipo E (Limitar)', note: 'Aporta fructosa que suma a la carga glucémica. No picotear mandarinas entre comidas.' },
      esposa: { status: 'amber', badge: '🟠 Tipo E (Medida)', note: '1 mandarina chica con frutos secos es aceptable; evitá comer varias seguidas.' }
    },
    {
      name: 'Pomelo (Toronja)',
      emoji: '🍊',
      cat: 'frutas',
      cristian: { status: 'amber', badge: '🟠 Tipo E (Controlado)', note: 'Clasificado como Tipo E en las guías de Frank Suárez. Usar solo ocasionalmente y dentro de una comida.' },
      esposa: { status: 'amber', badge: '🟠 Tipo E (Moderado)', note: 'Consumir entero en poca porción; si tomás alguna medicación, consultar interacción con obstetra.' }
    },
    {
      name: 'Uvas',
      emoji: '🍇',
      cat: 'frutas',
      cristian: { status: 'red', badge: '🔴 Evitar (Muy Alta Fructosa)', note: 'Concentración muy alta de fructosa y glucosa: impacto directo sobre el hígado graso.' },
      esposa: { status: 'red', badge: '🔴 Tipo E Muy Dulce', note: 'Disparan muy rápido el azúcar en sangre; elegí frutillas, manzana verde o arándanos.' }
    },
    {
      name: 'Mango',
      emoji: '🥭',
      cat: 'frutas',
      cristian: { status: 'amber', badge: '🟠 Tipo E (Evitar en plan)', note: 'Fruta tropical muy dulce: Frank Suárez pide evitarla en jugos y en plan de adelgazamiento.' },
      esposa: { status: 'amber', badge: '🟠 Tipo E (Poca porción)', note: 'Muy alto en azúcar natural; si lo probás, solo un cuarto de taza con proteína.' }
    },
    {
      name: 'Sandía',
      emoji: '🍉',
      cat: 'frutas',
      cristian: { status: 'amber', badge: '🟠 Tipo E (Índice alto)', note: 'Alto índice glucémico: sube rápido la insulina aunque tenga mucha agua.' },
      esposa: { status: 'amber', badge: '🟠 Tipo E (Poca cantidad)', note: 'Disfrutala en porción chica al final de una comida con proteína, no sola.' }
    },
    {
      name: 'Melón',
      emoji: '🍈',
      cat: 'frutas',
      cristian: { status: 'amber', badge: '🟠 Tipo E (Limitar)', note: 'Fruta dulce Tipo E: reservar fuera de tu etapa de limpieza hepática.' },
      esposa: { status: 'amber', badge: '🟠 Tipo E (Moderado)', note: 'Lavá muy bien la cáscara antes de cortar y consumí una porción medida.' }
    },
    {
      name: 'Durazno',
      emoji: '🍑',
      cat: 'frutas',
      cristian: { status: 'amber', badge: '🟠 Tipo E (Limitar)', note: 'Fruta dulce Tipo E. No comer entre comidas ni en almíbar.' },
      esposa: { status: 'amber', badge: '🟠 Tipo E (Bien lavado)', note: '1 durazno chico fresco (nunca en almíbar) junto a yogur o almendras.' }
    },
    {
      name: 'Kiwi',
      emoji: '🥝',
      cat: 'frutas',
      cristian: { status: 'amber', badge: '🟠 Tipo E (Medido)', note: 'Moderado en azúcar; si lo usás, máximo 1/2 unidad dentro del desayuno.' },
      esposa: { status: 'amber', badge: '🟠 Tipo E (Buena fibra)', note: 'Ayuda al tránsito intestinal en el embarazo; 1 unidad acompañada de yogur o almendras.' }
    },
    {
      name: 'Piña (Ananá)',
      emoji: '🍍',
      cat: 'frutas',
      cristian: { status: 'amber', badge: '🟠 Tipo E (Evitar en plan)', note: 'Alto contenido de azúcar natural; evitarla en jugos y colaciones.' },
      esposa: { status: 'amber', badge: '🟠 Tipo E (Poca porción)', note: 'Consumir poca cantidad y evitar si provoca acidez.' }
    },
    {
      name: 'Pasas de Uva, Dátiles e Higos',
      emoji: '🍇',
      cat: 'frutas',
      cristian: { status: 'red', badge: '🔴 Prohibido (Azúcar concentrada)', note: 'Frutas deshidratadas con altísima concentración de fructosa: freno total al metabolismo.' },
      esposa: { status: 'red', badge: '🔴 Evitar (Pico de glucosa)', note: 'Concentran demasiada azúcar por bocado y elevan bruscamente la glucosa.' }
    },
    {
      name: 'Jugo de Naranja o Fruta Exprimido',
      emoji: '🧃',
      cat: 'frutas',
      cristian: { status: 'red', badge: '🔴 Enemigo del Hígado', note: 'Sin fibra, la fructosa líquida va directo al hígado y se convierte en grasa hepática.' },
      esposa: { status: 'red', badge: '🔴 Evitar (Sube glucosa)', note: 'Eleva rápido la glucosa gestacional. Preferí siempre agua pura o Jugo Verde de vegetales.' }
    },

    // --- PROTEÍNAS (9) ---
    {
      name: 'Pechuga de Pollo (Sin piel)',
      emoji: '🍗',
      cat: 'proteinas',
      cristian: { status: 'green', badge: '🟢 Tipo A (Ideal Excitado)', note: 'Proteína blanca magra de fácil digestión. Base clave de tus almuerzos y cenas.' },
      esposa: { status: 'green', badge: '🟢 Ideal (100% Cocida)', note: 'Excelente proteína liviana. Asegurate siempre de que esté totalmente cocida, sin partes rosadas.' }
    },
    {
      name: 'Merluza / Pescado Blanco',
      emoji: '🐟',
      cat: 'proteinas',
      cristian: { status: 'green', badge: '🟢 #1 Hígado Graso', note: 'Proteína número 1 recomendada por Frank Suárez para Sistema Excitado y revertir hígado graso.' },
      esposa: { status: 'green', badge: '🟢 Ideal (Bajo mercurio)', note: 'Merluza, lenguado y brótola son bajos en mercurio. SIEMPRE 100% bien cocidos.' }
    },
    {
      name: 'Pavo (Pechuga magra)',
      emoji: '🦃',
      cat: 'proteinas',
      cristian: { status: 'green', badge: '🟢 Tipo A (Excelente)', note: 'Carne blanca muy magra y rica en triptófano, gran aliada para descansar mejor.' },
      esposa: { status: 'green', badge: '🟢 Excelente (Bien cocido)', note: 'Carne blanca fresca bien cocida (evitar fiambres fríos envasados sin calentar).' }
    },
    {
      name: 'Atún al Agua',
      emoji: '🐟',
      cat: 'proteinas',
      cristian: { status: 'green', badge: '🟢 Tipo A (Práctico)', note: 'Rápido, proteico y sin grasas pesadas. Elegí siempre al agua o natural.' },
      esposa: { status: 'amber', badge: '🟠 Moderar (1–2 veces/sem)', note: 'En embarazo moderar el atún a 1–2 latas por semana por su contenido de mercurio; priorizá merluza.' }
    },
    {
      name: 'Huevos',
      emoji: '🥚',
      cat: 'proteinas',
      cristian: { status: 'green', badge: '🟢 Tipo A (Proteína perfecta)', note: 'Saciantes, económicos y llenos de nutrientes. Preparalos a la plancha, omelette o duros (no fritos).' },
      esposa: { status: 'green', badge: '🟢 Ideal (Yema 100% Firme)', note: 'Aportan colina para el cerebro del bebé. En embarazo SIEMPRE bien cocidos: nunca yema blanda ni cruda.' }
    },
    {
      name: 'Carne Roja / Asado / Vacío',
      emoji: '🥩',
      cat: 'proteinas',
      cristian: { status: 'red', badge: '🔴 Evitar en Excitado', note: 'En Sistema Nervioso Excitado la carne roja grasa cae pesada, tarda horas en digerirse y altera el sueño.' },
      esposa: { status: 'red', badge: '🔴 Evitar / Mínimo en Excitado', note: 'Cae pesada en Sistema Excitado y da reflujo. Si alguna vez comés un corte muy magro, SIEMPRE 100% bien cocido.' }
    },
    {
      name: 'Cerdo / Bondiola / Costilla',
      emoji: '🍖',
      cat: 'proteinas',
      cristian: { status: 'red', badge: '🔴 Evitar (Grasa pesada)', note: 'Prohibido en Sistema Excitado y "Aceleración al Máximo" de Frank Suárez por exceso de grasa saturada.' },
      esposa: { status: 'red', badge: '🔴 Evitar', note: 'Muy pesada para el sistema excitado y propensa a generar acidez en el embarazo.' }
    },
    {
      name: 'Embutidos / Fiambres Grasos / Salchichas',
      emoji: '🌭',
      cat: 'proteinas',
      cristian: { status: 'red', badge: '🔴 Prohibido (Hígado)', note: 'Sodio, nitritos y grasas malas que inflaman el hígado y retienen líquidos.' },
      esposa: { status: 'red', badge: '🔴 Prohibido en Embarazo', note: 'Riesgo microbiológico (listeria/toxoplasmosis en crudos) + aditivos y grasas pesadas.' }
    },
    {
      name: 'Pescado Crudo / Sushi / Ceviche',
      emoji: '🍣',
      cat: 'proteinas',
      cristian: { status: 'amber', badge: '🟠 Ojo con arroz del sushi', note: 'El arroz del sushi tiene azúcar agregada (Tipo E). Mejor pescado cocido con vegetales.' },
      esposa: { status: 'red', badge: '🔴 Prohibido en Embarazo', note: 'Nunca consumir pescados ni mariscos crudos o marinados en limón sin cocción completa.' }
    },

    // --- VEGETALES (9) ---
    {
      name: 'Espinaca',
      emoji: '🥬',
      cat: 'vegetales',
      cristian: { status: 'green', badge: '🟢 Tipo A (Base Jugos)', note: 'Riquísima en magnesio y clorofila: calma el sistema excitado y desinflama.' },
      esposa: { status: 'green', badge: '🟢 Ideal (Bien lavada)', note: 'Fuente estrella de ácido fólico. Lavar y desinfectar muy bien hoja por hoja.' }
    },
    {
      name: 'Pepino',
      emoji: '🥒',
      cat: 'vegetales',
      cristian: { status: 'green', badge: '🟢 Tipo A (Alcalino)', note: 'Fresco, diurético e indispensable en los Jugos Verdes de la semana.' },
      esposa: { status: 'green', badge: '🟢 Excelente (Bien lavado)', note: 'Hidratante y súper suave para el estómago.' }
    },
    {
      name: 'Apio',
      emoji: '🥬',
      cat: 'vegetales',
      cristian: { status: 'green', badge: '🟢 Tipo A (Diurético)', note: 'Alto en potasio: ayuda a eliminar sal retenida y baja la inflamación.' },
      esposa: { status: 'green', badge: '🟢 Excelente (Bien lavado)', note: 'Ayuda contra la retención de líquidos y calma el sistema nervioso.' }
    },
    {
      name: 'Rábano (Rabanito)',
      emoji: '🫜',
      cat: 'vegetales',
      cristian: { status: 'green', badge: '🟢 Tipo A (Amigo Hígado)', note: 'Ingrediente oficial de los Jugos Verdes de Frank Suárez; apoya la salud hepática.' },
      esposa: { status: 'green', badge: '🟢 Aprobado (Bien lavado)', note: 'Cepillar y desinfectar bien. Si da un poco de acidez, usar en menor cantidad.' }
    },
    {
      name: 'Rúcula y Lechuga',
      emoji: '🥗',
      cat: 'vegetales',
      cristian: { status: 'green', badge: '🟢 Tipo A (Libre)', note: 'Llenan medio plato con fibra, agua y antioxidantes casi sin calorías.' },
      esposa: { status: 'green', badge: '🟢 Aprobado (Desinfectar)', note: 'Siempre lavar hoja por hoja y desinfectar muy bien si se comen crudas.' }
    },
    {
      name: 'Brócoli',
      emoji: '🥦',
      cat: 'vegetales',
      cristian: { status: 'green', badge: '🟢 Tipo A (Detox Hígado)', note: 'Su sulforafano ayuda al hígado a limpiar grasa y toxinas.' },
      esposa: { status: 'green', badge: '🟢 Excelente (Al vapor)', note: 'Rico en calcio vegetal y folato; cocinado al vapor es más fácil de digerir.' }
    },
    {
      name: 'Zapallito / Zucchini',
      emoji: '🥒',
      cat: 'vegetales',
      cristian: { status: 'green', badge: '🟢 Tipo A (Súper liviano)', note: 'Versátil, económico y muy amigable para cenas livianas del Sistema Excitado.' },
      esposa: { status: 'green', badge: '🟢 Excelente', note: 'Suave, anti-acidez y perfecto en rellenos, sopas o salteados.' }
    },
    {
      name: 'Tomate',
      emoji: '🍅',
      cat: 'vegetales',
      cristian: { status: 'green', badge: '🟢 Tipo A (Antioxidante)', note: 'Rico en licopeno y potasio. Mejor fresco o en salsa casera sin azúcar.' },
      esposa: { status: 'green', badge: '🟢 Bien lavado', note: 'Muy nutritivo; si por la noche te genera acidez, reservá el tomate para el almuerzo.' }
    },
    {
      name: 'Zanahoria (En poca cantidad)',
      emoji: '🥕',
      cat: 'vegetales',
      cristian: { status: 'green', badge: '🟢 Tipo A (Poca cantidad)', note: 'En poca cantidad (1/2 chica) es perfecta en tus Jugos Verdes. No hacer jugos de pura zanahoria.' },
      esposa: { status: 'green', badge: '🟢 Aprobada (Bien lavada)', note: 'Aporta betacarotenos seguros. Cepillar o pelar muy bien.' }
    },

    // --- HARINAS Y CARBOHIDRATOS (9) ---
    {
      name: 'Pan Blanco / Facturas / Bizcochos',
      emoji: '🥐',
      cat: 'carbos',
      cristian: { status: 'red', badge: '🔴 Agresor #1 Hígado', note: 'Harina refinada + azúcar/grasa trans: dispara insulina y acumula grasa visceral y hepática.' },
      esposa: { status: 'red', badge: '🔴 Evitar (Pico glucosa)', note: 'Generan subidas y bajones bruscos de glucosa y acidez sin aportar nutrientes al bebé.' }
    },
    {
      name: 'Pan Integral / Masa Madre',
      emoji: '🍞',
      cat: 'carbos',
      cristian: { status: 'amber', badge: '🟠 Tipo E (Máx. 1/4, no noche)', note: 'Solo 1 rebanada fina en desayuno o almuerzo. En la cena evitarlo por completo.' },
      esposa: { status: 'amber', badge: '🟠 Tipo E (Máx. 1/4 plato)', note: 'Mejor opción que el pan blanco. 1 rebanada acompañada siempre de huevo/queso/palta.' }
    },
    {
      name: 'Arroz Blanco / Integral',
      emoji: '🍚',
      cat: 'carbos',
      cristian: { status: 'amber', badge: '🟠 Tipo E (Máx. 1/4 plato)', note: 'Preferí integral o yamani, máximo 3 cdas al mediodía. Evitarlo en la cena.' },
      esposa: { status: 'amber', badge: '🟠 Tipo E (Máx. 1/4 plato)', note: 'Acompañado de 3/4 de proteína y vegetales mantiene la glucosa estable.' }
    },
    {
      name: 'Fideos / Pastas',
      emoji: '🍝',
      cat: 'carbos',
      cristian: { status: 'amber', badge: '🟠 Tipo E (Ocasional 1/4)', note: 'Solo al mediodía, preferiblemente integrales y sin pasar del 1/4 del plato.' },
      esposa: { status: 'amber', badge: '🟠 Tipo E (Máx. 1/4 plato)', note: 'Comerlos al dente y siempre con buena porción de pollo o vegetales ocupando 3/4 del plato.' }
    },
    {
      name: 'Papa / Batata / Calabaza',
      emoji: '🍠',
      cat: 'carbos',
      cristian: { status: 'amber', badge: '🟠 Tipo E (Máx. 1/4 plato)', note: 'Batata y calabaza al horno (o papa chica con piel) son tus mejores Tipo E para el almuerzo.' },
      esposa: { status: 'amber', badge: '🟠 Tipo E de Calidad (1/4)', note: 'Excelentes carbohidratos naturales llenos de potasio y fibra para el almuerzo o cena.' }
    },
    {
      name: 'Avena',
      emoji: '🥣',
      cat: 'carbos',
      cristian: { status: 'amber', badge: '🟠 Tipo E (Máx. 2–3 cdas)', note: 'Es carbohidrato Tipo E: nunca como plato único; solo pequeña porción junto a huevo o yogur.' },
      esposa: { status: 'amber', badge: '🟠 Tipo E (Con proteína)', note: 'Buena fibra para el embarazo; combinala siempre con yogur, huevo o frutos secos.' }
    },
    {
      name: 'Choclo (Maíz) y Jarabe de Maíz',
      emoji: '🌽',
      cat: 'carbos',
      cristian: { status: 'red', badge: '🔴 Evitar (Frank Suárez)', note: 'Frank advierte sobre la alta intolerancia al maíz y el daño hepático del jarabe de maíz (JMAF).' },
      esposa: { status: 'red', badge: '🔴 Evitar', note: 'Suele inflamar el intestino y elevar glucosa; evitar también productos con JMAF.' }
    },
    {
      name: 'Azúcar / Dulces / Tortas / Postres',
      emoji: '🍰',
      cat: 'carbos',
      cristian: { status: 'red', badge: '🔴 Enemigo #1 Hígado Graso', note: 'Azúcar + fructosa alimentan directo el hígado graso y disparan la adicción a los carbohidratos.' },
      esposa: { status: 'red', badge: '🔴 Evitar (Glucosa)', note: 'Evitar azúcar refinada para cuidar glucosa gestacional y mantener energía sin picos.' }
    },
    {
      name: 'Lentejas y Legumbres',
      emoji: '🫘',
      cat: 'carbos',
      cristian: { status: 'amber', badge: '🟠 Tipo E (Máx. 1/4)', note: 'Tienen proteína pero también mucho almidón: contarlas dentro del 1/4 Tipo E.' },
      esposa: { status: 'amber', badge: '🟠 Tipo E (Ricas en hierro)', note: 'Gran aporte de hierro y ácido fólico en porción 1/4 junto a vitamina C (limón/tomate).' }
    },

    // --- BEBIDAS (7) ---
    {
      name: 'Agua Pura (Sin sabor)',
      emoji: '💧',
      cat: 'bebidas',
      cristian: { status: 'green', badge: '🟢 Vital (14 vasos / 3,5 L)', note: 'Tu combustible #1 (100 kg ÷ 7 ≈ 14 vasos). Es lo único permitido en tus ventanas entre comidas.' },
      esposa: { status: 'green', badge: '🟢 Vital cada día', note: 'Hidrata tus células, evita retención de líquidos y apoya el líquido amniótico y circulación.' }
    },
    {
      name: 'Jugo Verde en Extractor',
      emoji: '🥬',
      cat: 'bebidas',
      cristian: { status: 'green', badge: '🟢 Aliado (2 por día)', note: 'Calma el Sistema Excitado y acelera el metabolismo. No reemplaza al agua pura.' },
      esposa: { status: 'green', badge: '🟢 Aliado (Bien lavado)', note: 'Aporta potasio, magnesio y folato. Vegetales impecablemente desinfectados; jengibre suave/opcional.' }
    },
    {
      name: 'Café',
      emoji: '☕',
      cat: 'bebidas',
      cristian: { status: 'red', badge: '🔴 Evitar en Excitado', note: 'La cafeína dispara cortisol y adrenalina en Sistema Excitado, frenando la quema de grasa abdominal.' },
      esposa: { status: 'red', badge: '🔴 Evitar / Máx. mínimo', note: 'Estimula el sistema excitado, puede dar acidez y en embarazo la cafeína debe limitarse estrictamente.' }
    },
    {
      name: 'Mate (Sin azúcar)',
      emoji: '🧉',
      cat: 'bebidas',
      cristian: { status: 'amber', badge: '⚠️ Moderar + Compensar agua', note: 'Es estimulante y diurético. Si tomás mate: SIEMPRE amargo, moderado temprano y compensá con +1 vaso de agua pura.' },
      esposa: { status: 'amber', badge: '⚠️ Moderar cafeína', note: 'Contiene cafeína (mateína) y puede causar acidez. Si tomás, que sea poco, lavado/suave, sin azúcar y con aval del obstetra.' }
    },
    {
      name: 'Gaseosas y Jugos en Caja',
      emoji: '🥤',
      cat: 'bebidas',
      cristian: { status: 'red', badge: '🔴 Prohibido (Fructosa)', note: 'Azúcar líquida / jarabe de maíz directo al hígado graso. Ni siquiera las "light" ayudan al metabolismo.' },
      esposa: { status: 'red', badge: '🔴 Prohibido', note: 'Puro azúcar o edulcorantes/ácido fosfórico sin ningún valor nutritivo para el bebé.' }
    },
    {
      name: 'Alcohol (Cerveza / Vino / Tragos)',
      emoji: '🍺',
      cat: 'bebidas',
      cristian: { status: 'red', badge: '🔴 Prohibido (Hígado)', note: 'Bloquea por completo la quema de grasa y agrava el hígado graso.' },
      esposa: { status: 'red', badge: '🔴 100% Prohibido Embarazo', note: 'Cero alcohol durante todo el embarazo (ninguna dosis es segura para el bebé).' }
    },
    {
      name: 'Té Verde / Infusiones Suaves',
      emoji: '🍵',
      cat: 'bebidas',
      cristian: { status: 'amber', badge: '⚠️ Sin azúcar y temprano', note: 'El té verde tiene algo de cafeína; si lo tomás, sin azúcar y antes de las 16:00. No cuenta como agua pura.' },
      esposa: { status: 'amber', badge: '⚠️ Consultar hierbas', note: 'En embarazo NO tomar tés de hierbas/yuyos sin aprobación expresa de tu obstetra.' }
    },

    // --- LÁCTEOS Y GRASAS (8) ---
    {
      name: 'Queso Magro / Port Salut Light',
      emoji: '🧀',
      cat: 'lacteos',
      cristian: { status: 'green', badge: '🟢 Tipo A (Moderado)', note: 'Buen aporte proteico y bajo en grasa pesada para Sistema Excitado.' },
      esposa: { status: 'green', badge: '🟢 Solo Pasteurizado', note: 'Verificar siempre en la etiqueta que sea elaborado con leche pasteurizada.' }
    },
    {
      name: 'Yogur Natural Sin Azúcar',
      emoji: '🥛',
      cat: 'lacteos',
      cristian: { status: 'green', badge: '🟢 Tipo A (Aprobado)', note: 'Elegí siempre natural firme o griego sin azúcar ni frutas en almíbar.' },
      esposa: { status: 'green', badge: '🟢 Excelente (Pasteurizado)', note: 'Calcio y probióticos seguros para el embarazo. Siempre pasteurizado y sin azúcar.' }
    },
    {
      name: 'Aceite de Oliva Extra Virgen (Crudo)',
      emoji: '🫒',
      cat: 'lacteos',
      cristian: { status: 'green', badge: '🟢 Tipo A (Ideal)', note: 'Grasa monoinsaturada antiinflamatoria ideal en ensaladas y vegetales.' },
      esposa: { status: 'green', badge: '🟢 Grasa Estrella', note: 'Protege el corazón y favorece el desarrollo neurológico del bebé.' }
    },
    {
      name: 'Aceite de Coco Orgánico',
      emoji: '🥥',
      cat: 'lacteos',
      cristian: { status: 'green', badge: '🟢 Tipo A (Dosis gradual)', note: 'Arrancá con 1 cdita/día para activar el metabolismo hepático sin sobrecargar el intestino.' },
      esposa: { status: 'amber', badge: '🟠 Solo uso culinario normal', note: 'En embarazo usalo solo en cocina normal en poca cantidad; NO hacer protocolos detox ni dosis altas.' }
    },
    {
      name: 'Leche Común',
      emoji: '🥛',
      cat: 'lacteos',
      cristian: { status: 'amber', badge: '🟠 Tipo E (Por lactosa)', note: 'La leche tiene lactosa (azúcar de la leche) que frena la baja de peso. Preferí yogur natural o queso magro.' },
      esposa: { status: 'amber', badge: '🟠 Tipo E (Pasteurizada)', note: 'Siempre pasteurizada; aporta calcio pero cuenta como parte de tu 1/4 Tipo E por su lactosa.' }
    },
    {
      name: 'Frituras y Aceites Refinados (Maíz/Soya/Girasol)',
      emoji: '🍟',
      cat: 'lacteos',
      cristian: { status: 'red', badge: '🔴 Prohibido (Inflaman)', note: 'Grasas oxidadas que empeoran el hígado graso y sobreestimulan el Sistema Excitado.' },
      esposa: { status: 'red', badge: '🔴 Evitar', note: 'Provocan acidez, digestión pesada e inflamación celular.' }
    },
    {
      name: 'Quesos Sin Pasteurizar (Brie/Azul/Artesanal crudo)',
      emoji: '🧀',
      cat: 'lacteos',
      cristian: { status: 'amber', badge: '🟠 Muy grasos en Excitado', note: 'Los quesos muy estacionados/grasos caen pesados en Sistema Excitado.' },
      esposa: { status: 'red', badge: '🔴 Prohibido en Embarazo', note: 'Riesgo de Listeria en quesos blandos o artesanales sin pasteurizar. Evitar al 100%.' }
    },
    {
      name: 'Almendras y Nueces',
      emoji: '🥜',
      cat: 'lacteos',
      cristian: { status: 'green', badge: '🟢 Tipo A (Puñado chico)', note: '10 almendras o 4 nueces en el desayuno aportan magnesio y saciedad sin subir insulina.' },
      esposa: { status: 'green', badge: '🟢 Excelente colación', note: 'Omega-3 vegetal, magnesio y energía limpia. Siempre en porción moderada y sin sal ni miel.' }
    }
  ];

  // =========================================================================
  // CHECKLIST DIARIO POR PERFIL
  // =========================================================================
  const CHECKLIST_ITEMS = {
    cristian: [
      { id: 'c_water14', label: '💧 Llegar a 14 vasos de agua pura (3,5 L)' },
      { id: 'c_3meals', label: '🍽️ Solo 3 comidas hoy (cero picoteo ni meriendas)' },
      { id: 'c_2juices', label: '🥤 Tomar mis 2 Jugos Verdes hoy' },
      { id: 'c_walk', label: '🚶 Caminata de 30–45 min (bajar cortisol)' },
      { id: 'c_earlydinner', label: '🌙 Cena liviana 2–3 hs antes de dormir' },
      { id: 'c_nosugar', label: '🚫 Cero azúcar, harinas de noche ni gaseosas' }
    ],
    esposa: [
      { id: 'e_water', label: '💧 Hidratación constante con agua pura hoy' },
      { id: 'e_cooked', label: '🍽️ Platos 3x1 con proteínas 100% bien cocidas' },
      { id: 'e_veggies', label: '🥬 Vegetales muy bien lavados / Jugo Verde suave' },
      { id: 'e_earlydinner', label: '🌙 Cena liviana temprana (sin acidez ni reflujo)' },
      { id: 'e_calm', label: '😌 Pausa de calma y descanso para Sistema Excitado' }
    ],
    general: [
      { id: 'g_water', label: '💧 Cumplir mi meta diaria de agua pura' },
      { id: 'g_3meals', label: '🍽️ Respetar proporción 3x1 (¾ Tipo A + máx. ¼ Tipo E)' },
      { id: 'g_greens', label: '🥬 Sumar vegetales frescos o Jugos Verdes hoy' },
      { id: 'g_walk', label: '🚶 Caminata o actividad física de 30–45 min' },
      { id: 'g_earlydinner', label: '🌙 Cenar liviano 2–3 hs antes de dormir' },
      { id: 'g_nosugar', label: '🚫 Evitar azúcares, gaseosas y harinas refinadas' }
    ],
    deporte: [
      { id: 'd_water', label: '💧 Cumplir meta de agua + hidratación durante el entreno' },
      { id: 'd_train', label: '🏋️ Completar mi sesión de entrenamiento / movimiento' },
      { id: 'd_protein', label: '🍗 Proteína de calidad en cada comida principal' },
      { id: 'd_timing', label: '⚡ Ubicar carbohidratos Tipo E limpios cerca del entreno' },
      { id: 'd_minerals', label: '🥬 Vegetales o Jugo Verde para reponer potasio y magnesio' },
      { id: 'd_sleep', label: '😴 Descansar 7–8 horas para recuperar músculos y energía' }
    ]
  };

  // =========================================================================
  // CLASE PRINCIPAL: MealPlanManager
  // =========================================================================
  class MealPlanManager {
    constructor() {
      this.planMode = this.loadPlanMode(); // 'familia' (default) | 'general' | 'deporte'
      this.profile = this.loadProfile(); // 'cristian' | 'esposa' (cuando planMode === 'familia')
      this.activeView = 'schedule'; // 'schedule' | 'menu' | 'traffic' | 'progress'
      this.selectedDay = this.getTodayDayKey();
      this.trafficCategory = 'all';
      this.trafficQuery = '';
      this.openSections = { desayuno: true, j1: false, almuerzo: false, j2: false, cena: false, colaciones: false };
      this.openOptions = {};
      this._initialized = false;
      this._boundClick = null;
      this._boundInput = null;
      this._boundChange = null;
      this._boundSubmit = null;
    }

    init() {
      if (this._initialized) {
        this.render();
        return;
      }
      const root = document.getElementById('diet-view-plan');
      if (!root) return;

      this._initialized = true;
      this.setupDelegatedEvents(root);
      this.render();
    }

    getActiveKey() {
      if (this.planMode === 'general') return 'general';
      if (this.planMode === 'deporte') return 'deporte';
      return this.profile; // 'cristian' | 'esposa'
    }

    getTodayKey() {
      if (window.storageManager && typeof window.storageManager.getTodayString === 'function') {
        return window.storageManager.getTodayString();
      }
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }

    getTodayDayKey() {
      const jsDay = new Date().getDay(); // 0=Dom, 1=Lun, ...
      const map = ['dom', 'lun', 'mar', 'mie', 'jue', 'vie', 'sab'];
      return map[jsDay] || 'lun';
    }

    loadPlanMode() {
      try {
        const saved = localStorage.getItem(MP_STORAGE.PLAN_MODE);
        if (saved === 'general' || saved === 'deporte' || saved === 'familia') {
          return saved;
        }
        return 'familia';
      } catch (e) {
        return 'familia';
      }
    }

    savePlanMode(mode) {
      this.planMode = (mode === 'general' || mode === 'deporte') ? mode : 'familia';
      try {
        localStorage.setItem(MP_STORAGE.PLAN_MODE, this.planMode);
      } catch (e) {}
    }

    loadProfile() {
      try {
        const saved = localStorage.getItem(MP_STORAGE.PROFILE);
        return saved === 'esposa' ? 'esposa' : 'cristian';
      } catch (e) {
        return 'cristian';
      }
    }

    saveProfile(profile) {
      this.profile = profile === 'esposa' ? 'esposa' : 'cristian';
      try {
        localStorage.setItem(MP_STORAGE.PROFILE, this.profile);
      } catch (e) {}
    }

    getDoneMap(storageKey) {
      const today = this.getTodayKey();
      const activeKey = this.getActiveKey();
      try {
        const raw = localStorage.getItem(storageKey);
        if (!raw) return {};
        const parsed = JSON.parse(raw);
        if (!parsed || parsed.date !== today) return {};
        return (parsed.profiles && parsed.profiles[activeKey]) || {};
      } catch (e) {
        return {};
      }
    }

    toggleDoneItem(storageKey, itemId) {
      const today = this.getTodayKey();
      const activeKey = this.getActiveKey();
      let payload = { date: today, profiles: { cristian: {}, esposa: {}, general: {}, deporte: {} } };
      try {
        const raw = localStorage.getItem(storageKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.date === today && parsed.profiles) {
            payload = parsed;
            if (!payload.profiles.cristian) payload.profiles.cristian = {};
            if (!payload.profiles.esposa) payload.profiles.esposa = {};
            if (!payload.profiles.general) payload.profiles.general = {};
            if (!payload.profiles.deporte) payload.profiles.deporte = {};
          }
        }
      } catch (e) {}

      if (!payload.profiles[activeKey]) payload.profiles[activeKey] = {};
      const current = !!payload.profiles[activeKey][itemId];
      payload.profiles[activeKey][itemId] = !current;
      try {
        localStorage.setItem(storageKey, JSON.stringify(payload));
      } catch (e) {}
      return !current;
    }

    getWeightStorageKey() {
      return this.getActiveKey() === 'cristian' ? MP_STORAGE.WEIGHT_LOG : MP_STORAGE.WEIGHT_LOG_PUBLIC;
    }

    getWeightLog() {
      try {
        const raw = localStorage.getItem(this.getWeightStorageKey());
        const list = raw ? JSON.parse(raw) : [];
        return Array.isArray(list) ? list : [];
      } catch (e) {
        return [];
      }
    }

    addWeightEntry(kgValue) {
      const kg = Math.round(Number(kgValue) * 10) / 10;
      if (!Number.isFinite(kg) || kg < 35 || kg > 250) return false;
      const list = this.getWeightLog();
      const d = new Date();
      const dateLabel = `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
      list.unshift({
        id: 'w_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        kg: kg,
        date: dateLabel,
        timestamp: Date.now()
      });
      if (list.length > 52) list.length = 52;
      try {
        localStorage.setItem(this.getWeightStorageKey(), JSON.stringify(list));
      } catch (e) {}
      return true;
    }

    deleteWeightEntry(entryId) {
      const list = this.getWeightLog().filter(item => item.id !== entryId);
      try {
        localStorage.setItem(this.getWeightStorageKey(), JSON.stringify(list));
      } catch (e) {}
    }

    addWaterQuick() {
      if (typeof window.addWater === 'function') {
        window.addWater(250, 'Plan Diario');
      } else if (window.storageManager && typeof window.storageManager.addWaterEntry === 'function') {
        window.storageManager.addWaterEntry(250, 'Plan Diario');
        if (window.app && typeof window.app.renderWaterSection === 'function') {
          window.app.renderWaterSection();
        }
        if (window.soundEngine) window.soundEngine.playDrinkWater();
        if (window.reminderManager) {
          window.reminderManager.showToast('💧 ¡+250 ml sumados desde tu Plan Diario!');
        }
      }
      this.render();
    }

    findRecipeById(recipeId) {
      if (!recipeId) return null;
      // Buscar en Jugos Verdes
      for (const dayKey of Object.keys(GREEN_JUICES_WEEK)) {
        if (`juice_${dayKey}_j1` === recipeId) {
          const j = GREEN_JUICES_WEEK[dayKey].j1;
          return { ...j, mealType: 'desayuno', isJuice: true };
        }
        if (`juice_${dayKey}_j2` === recipeId) {
          const j = GREEN_JUICES_WEEK[dayKey].j2;
          return { ...j, mealType: 'cena', isJuice: true };
        }
      }
      // Buscar en comidas de todos los perfiles
      for (const prof of ['cristian', 'esposa', 'deporte']) {
        const bank = MEALS_BANK[prof];
        if (!bank) continue;
        for (const mealType of ['desayuno', 'almuerzo', 'cena']) {
          const daysObj = bank[mealType];
          if (!daysObj) continue;
          for (const dKey of Object.keys(daysObj)) {
            const found = daysObj[dKey].find(item => item.id === recipeId);
            if (found) return { ...found, mealType };
          }
        }
        if (Array.isArray(bank.colaciones)) {
          const snack = bank.colaciones.find(item => item.id === recipeId);
          if (snack) return { ...snack, mealType: 'merienda' };
        }
      }
      return null;
    }

    registerPlanMeal(recipeId) {
      const recipe = this.findRecipeById(recipeId);
      if (!recipe || !window.storageManager) return;

      const meal = {
        type: recipe.mealType || 'almuerzo',
        title: recipe.title,
        calories: Number(recipe.calories) || 350,
        protein: Number(recipe.protein) || 20,
        carbs: Number(recipe.carbs) || 15,
        fat: Number(recipe.fat) || 12,
        typeAPercent: Number(recipe.typeAPercent !== undefined ? recipe.typeAPercent : 75),
        typeEPercent: Number(recipe.typeEPercent !== undefined ? recipe.typeEPercent : 25),
        itemsA: Array.isArray(recipe.itemsA) ? recipe.itemsA : [],
        itemsE: Array.isArray(recipe.itemsE) ? recipe.itemsE : [],
        photoUrl: null
      };

      window.storageManager.addMealEntry(meal);

      if (window.soundEngine) window.soundEngine.playSuccess();
      if (window.dietManager && typeof window.dietManager.renderDietSection === 'function') {
        window.dietManager.renderDietSection();
      }
      if (window.reminderManager && typeof window.reminderManager.showToast === 'function') {
        window.reminderManager.showToast(`✅ ¡"${recipe.title}" registrado en Mi Día! (+${meal.calories} kcal)`);
      }
    }

    setupDelegatedEvents(root) {
      this._boundClick = (e) => {
        const target = e.target.closest('[data-mp-action]');
        if (!target || !root.contains(target)) return;

        const action = target.getAttribute('data-mp-action');

        if (action === 'set-profile') {
          const prof = target.getAttribute('data-mp-profile');
          if (prof && prof !== this.profile) {
            if (window.soundEngine) window.soundEngine.playTap();
            this.saveProfile(prof);
            this.render();
          }
          return;
        }

        if (action === 'set-view') {
          const view = target.getAttribute('data-mp-view');
          if (view && ['schedule', 'menu', 'traffic', 'progress'].includes(view)) {
            if (window.soundEngine) window.soundEngine.playTap();
            this.activeView = view;
            this.render();
          }
          return;
        }

        if (action === 'toggle-slot') {
          const slotId = target.getAttribute('data-mp-slot');
          if (slotId) {
            const done = this.toggleDoneItem(MP_STORAGE.TIMELINE_DONE, slotId);
            if (window.soundEngine) done ? window.soundEngine.playSuccess() : window.soundEngine.playTap();
            this.render();
          }
          return;
        }

        if (action === 'add-water') {
          this.addWaterQuick();
          return;
        }

        if (action === 'goto-menu-section') {
          const sec = target.getAttribute('data-mp-section') || 'desayuno';
          if (window.soundEngine) window.soundEngine.playTap();
          this.selectedDay = this.getTodayDayKey();
          this.activeView = 'menu';
          this.openSections = { desayuno: false, j1: false, almuerzo: false, j2: false, cena: false, colaciones: false };
          this.openSections[sec] = true;
          this.render();
          return;
        }

        if (action === 'select-day') {
          const dayKey = target.getAttribute('data-mp-day');
          if (dayKey && DAY_META.some(d => d.key === dayKey)) {
            if (window.soundEngine) window.soundEngine.playTap();
            this.selectedDay = dayKey;
            this.render();
          }
          return;
        }

        if (action === 'toggle-meal-section') {
          const secKey = target.getAttribute('data-mp-section');
          if (secKey) {
            if (window.soundEngine) window.soundEngine.playTap();
            this.openSections[secKey] = !this.openSections[secKey];
            const sectionEl = target.closest('.mp-meal-section');
            if (sectionEl) sectionEl.classList.toggle('open', !!this.openSections[secKey]);
          }
          return;
        }

        if (action === 'toggle-option') {
          const optId = target.getAttribute('data-mp-option');
          if (optId) {
            if (window.soundEngine) window.soundEngine.playTap();
            this.openOptions[optId] = !this.openOptions[optId];
            const cardEl = target.closest('.mp-option-card');
            if (cardEl) cardEl.classList.toggle('open', !!this.openOptions[optId]);
          }
          return;
        }

        if (action === 'log-meal') {
          const recipeId = target.getAttribute('data-mp-recipe-id');
          if (recipeId) this.registerPlanMeal(recipeId);
          return;
        }

        if (action === 'set-traffic-cat') {
          const cat = target.getAttribute('data-mp-cat') || 'all';
          if (window.soundEngine) window.soundEngine.playTap();
          this.trafficCategory = cat;
          this.render();
          return;
        }

        if (action === 'toggle-checklist') {
          const itemId = target.getAttribute('data-mp-check-id');
          if (itemId) {
            const done = this.toggleDoneItem(MP_STORAGE.CHECKLIST_DONE, itemId);
            if (window.soundEngine) done ? window.soundEngine.playSuccess() : window.soundEngine.playTap();
            this.render();
          }
          return;
        }

        if (action === 'delete-weight') {
          const wId = target.getAttribute('data-mp-weight-id');
          if (wId) {
            if (window.soundEngine) window.soundEngine.playTap();
            this.deleteWeightEntry(wId);
            this.render();
          }
          return;
        }
      };

      this._boundInput = (e) => {
        if (e.target && e.target.id === 'mp-traffic-search') {
          this.trafficQuery = e.target.value;
          const resultsContainer = document.getElementById('mp-traffic-results');
          if (resultsContainer) {
            resultsContainer.innerHTML = this.renderTrafficCardsHtml();
          }
        }
      };

      this._boundChange = (e) => {
        if (e.target && e.target.id === 'mp-plan-mode-select') {
          const nextMode = e.target.value;
          if (nextMode && nextMode !== this.planMode) {
            if (window.soundEngine) window.soundEngine.playTap();
            this.savePlanMode(nextMode);
            this.render();
          }
        }
      };

      this._boundSubmit = (e) => {
        if (e.target && e.target.id === 'mp-weight-form') {
          e.preventDefault();
          const input = document.getElementById('mp-weight-input');
          if (!input) return;
          const ok = this.addWeightEntry(input.value);
          if (ok) {
            if (window.soundEngine) window.soundEngine.playSuccess();
            if (window.reminderManager) {
              window.reminderManager.showToast('⚖️ ¡Peso semanal registrado con éxito!');
            }
            this.render();
          } else if (window.reminderManager) {
            window.reminderManager.showToast('⚠️ Ingresá un peso válido en kg (ej: 98.5)');
          }
        }
      };

      root.addEventListener('click', this._boundClick);
      root.addEventListener('input', this._boundInput);
      root.addEventListener('change', this._boundChange);
      root.addEventListener('submit', this._boundSubmit);
    }

    // =========================================================================
    // RENDER PRINCIPAL
    // =========================================================================
    render() {
      const root = document.getElementById('diet-view-plan');
      if (!root) return;

      const html = `
        <div class="mp-root">
          ${this.renderPlanModeSelectorHtml()}
          ${this.planMode === 'familia' ? this.renderProfileSelectorHtml() : ''}
          ${this.renderProfileBannerHtml()}
          ${this.renderInternalNavHtml()}
          ${this.renderActiveViewHtml()}
        </div>
      `;

      root.innerHTML = html;
    }

    renderPlanModeSelectorHtml() {
      const currentMeta = PLAN_MODES.find(m => m.id === this.planMode) || PLAN_MODES[0];
      return `
        <div class="mp-mode-card">
          <div class="mp-mode-head">
            <label for="mp-plan-mode-select" class="mp-mode-label">🎯 Perfil del Plan 3x1</label>
            <span class="mp-mode-badge">${this.escapeHtml(currentMeta.badge)}</span>
          </div>
          <select id="mp-plan-mode-select" class="mp-mode-select" aria-label="Seleccionar perfil del Plan 3x1">
            ${PLAN_MODES.map(m => `
              <option value="${this.escapeHtml(m.id)}" ${m.id === this.planMode ? 'selected' : ''}>
                ${this.escapeHtml(m.label)}
              </option>
            `).join('')}
          </select>
          <p class="mp-mode-desc">${this.escapeHtml(currentMeta.desc)}</p>
        </div>
      `;
    }

    renderProfileSelectorHtml() {
      const isCristian = this.profile === 'cristian';
      return `
        <div class="mp-profile-grid">
          <button type="button" data-mp-action="set-profile" data-mp-profile="cristian" class="mp-profile-btn ${isCristian ? 'active-cristian' : ''}">
            <span class="mp-profile-title"><span>👨</span><span>Cristian</span></span>
            <span class="mp-profile-sub">100 kg · 1,75 m · Sistema Excitado · Hígado y Bajar de Peso</span>
          </button>
          <button type="button" data-mp-action="set-profile" data-mp-profile="esposa" class="mp-profile-btn ${!isCristian ? 'active-esposa' : ''}">
            <span class="mp-profile-title"><span>🤰</span><span>Mi Esposa</span></span>
            <span class="mp-profile-sub">Sistema Excitado · Embarazo Sano y Feliz (Frank Suárez)</span>
          </button>
        </div>
      `;
    }

    renderProfileBannerHtml() {
      const activeKey = this.getActiveKey();
      const todayWater = window.storageManager ? window.storageManager.getTodayData() : { totalMl: 0, goalMl: 3500 };
      const currentMl = Number(todayWater.totalMl) || 0;
      const userGoalMl = Math.max(1500, Number(todayWater.goalMl) || 2500);
      const glassesNow = Math.round((currentMl / 250) * 10) / 10;

      if (activeKey === 'general') {
        const goalGlasses = Math.round((userGoalMl / 250) * 10) / 10;
        const pct = Math.min(100, Math.round((currentMl / userGoalMl) * 100));
        return `
          <div class="mp-banner mp-banner-general">
            <div class="mp-banner-head">
              <span class="mp-banner-title">⚖️ Metabolismo 3x1 General — Bajar de Peso</span>
              <span class="mp-banner-tag">Frank Suárez 3x1</span>
            </div>

            <div class="mp-water-meter">
              <div class="mp-water-meter-row">
                <span>💧 Agua Pura Hoy: ${this.escapeHtml(glassesNow)} / ${this.escapeHtml(goalGlasses)} vasos</span>
                <span>${this.escapeHtml(currentMl.toLocaleString('es-AR'))} / ${this.escapeHtml(userGoalMl.toLocaleString('es-AR'))} ml (${pct}%)</span>
              </div>
              <div class="mp-progress-track">
                <div class="mp-progress-fill" style="width: ${pct}%"></div>
              </div>
            </div>

            <div class="mp-rules-grid">
              <div class="mp-rule-chip"><strong>💧 Agua Según tu Peso</strong>Fórmula 1 vaso (250 ml) cada 7 kg de peso corporal.</div>
              <div class="mp-rule-chip"><strong>🍽️ Plato 3x1 Sin Meriendas</strong>¾ Alimentos Tipo A y máximo ¼ Tipo E por comida.</div>
              <div class="mp-rule-chip"><strong>🥬 Vegetales + Jugos Verdes</strong>Calman el sistema nervioso y aportan potasio/magnesio.</div>
              <div class="mp-rule-chip"><strong>🚶 Caminata + Cena Temprana</strong>30–45 min diarios y cena 2–3 hs antes de dormir.</div>
            </div>

            <details class="mp-detox-accordion">
              <summary class="mp-detox-summary">
                <span>🔥 Paso 0: Detox Natural de 48 hs (Opcional al iniciar)</span>
                <span>▾</span>
              </summary>
              <div class="mp-detox-body">
                <p><strong>¿Por qué hacerlo?</strong> En <em>Metabolismo Ultra Poderoso</em>, Frank Suárez propone 48 horas limpias antes de empezar el 3x1 para cortar la adicción al pan, azúcar y harinas y estabilizar rápido la insulina.</p>
                <p><strong>¿Qué comés esos 2 días?</strong> ÚNICAMENTE <strong>Alimentos Tipo A</strong>: pollo, pescado, huevos, quesos magros, vegetales verdes, ensaladas con aceite de oliva, Jugos Verdes y tu meta diaria de agua pura.</p>
                <p><strong>¿Qué evitás por 48 hs?</strong> 0% pan, arroz, papa, fideos, frutas dulces, azúcar, facturas ni gaseosas. Al día 3 arrancás el 3x1 sin ansiedad.</p>
              </div>
            </details>
          </div>
        `;
      }

      if (activeKey === 'deporte') {
        const goalGlasses = Math.round((userGoalMl / 250) * 10) / 10;
        const pct = Math.min(100, Math.round((currentMl / userGoalMl) * 100));
        return `
          <div class="mp-banner mp-banner-deporte">
            <div class="mp-banner-head">
              <span class="mp-banner-title">⚡ Plan 3x1 — Energía y Deporte</span>
              <span class="mp-banner-tag">Rendimiento</span>
            </div>

            <div class="mp-water-meter">
              <div class="mp-water-meter-row">
                <span>💧 Hidratación Hoy: ${this.escapeHtml(glassesNow)} / ${this.escapeHtml(goalGlasses)} vasos</span>
                <span>${this.escapeHtml(currentMl.toLocaleString('es-AR'))} / ${this.escapeHtml(userGoalMl.toLocaleString('es-AR'))} ml (${pct}%)</span>
              </div>
              <div class="mp-progress-track">
                <div class="mp-progress-fill" style="width: ${pct}%"></div>
              </div>
            </div>

            <div class="mp-rules-grid">
              <div class="mp-rule-chip"><strong>💧 Agua + Electrolitos</strong>Sumá 500 ml extra por cada hora de entrenamiento.</div>
              <div class="mp-rule-chip"><strong>🍗 Proteína Prioritaria</strong>Presente en desayuno, almuerzo, post-entreno y cena.</div>
              <div class="mp-rule-chip"><strong>⚡ Tipo E Estratégico</strong>Batata, arroz integral, quinoa o fruta cerca del entreno.</div>
              <div class="mp-rule-chip"><strong>😴 Recuperación Total</strong>Jugo verde (magnesio/potasio) y 7–8 hs de sueño.</div>
            </div>
          </div>
        `;
      }

      if (activeKey === 'cristian') {
        const pct = Math.min(100, Math.round((currentMl / 3500) * 100));
        return `
          <div class="mp-banner mp-banner-cristian">
            <div class="mp-banner-head">
              <span class="mp-banner-title">📋 Reglas del Plan — Cristian</span>
              <span class="mp-banner-tag">Frank Suárez 3x1</span>
            </div>

            <div class="mp-water-meter">
              <div class="mp-water-meter-row">
                <span>💧 Agua Pura Hoy: ${glassesNow} / 14 vasos</span>
                <span>${currentMl.toLocaleString('es-AR')} / 3.500 ml (${pct}%)</span>
              </div>
              <div class="mp-progress-track">
                <div class="mp-progress-fill" style="width: ${pct}%"></div>
              </div>
            </div>

            <div class="mp-rules-grid">
              <div class="mp-rule-chip"><strong>💧 14 Vasos de Agua Pura</strong>3,5 L/día aparte de jugos o mate.</div>
              <div class="mp-rule-chip"><strong>🍽️ 3 Comidas SIN Meriendas</strong>Activa glucagón y vacía el hígado.</div>
              <div class="mp-rule-chip"><strong>🐟 Proteínas Blancas + Verdes</strong>Merluza, pollo, pavo, huevos; 0 carne roja.</div>
              <div class="mp-rule-chip"><strong>🥬 2 Jugos Verdes + Caminata</strong>Extractor + 30–45 min + cena 2–3 hs antes.</div>
            </div>

            <details class="mp-detox-accordion">
              <summary class="mp-detox-summary">
                <span>🔥 Paso 0: Detox Natural de 48 hs (Antes de empezar)</span>
                <span>▾</span>
              </summary>
              <div class="mp-detox-body">
                <p><strong>¿Por qué hacerlo?</strong> En <em>Metabolismo Ultra Poderoso</em>, Frank Suárez propone 48 horas limpias antes de iniciar el 3x1 para cortar la adicción al pan, azúcar y harinas y bajar rápido la insulina.</p>
                <p><strong>¿Qué comés esos 2 días?</strong> ÚNICAMENTE <strong>Alimentos Tipo A</strong> de Sistema Excitado: pechuga de pollo, filet de merluza, pavo, huevos, vegetales verdes, ensaladas con oliva, 2 Jugos Verdes y tus 14 vasos de agua pura.</p>
                <p><strong>¿Qué evitás por 48 hs?</strong> 0% pan, arroz, papa, fideos, frutas dulces, azúcar, facturas, gaseosas, café ni carne roja. Al día 3 ya arrancás tu Plan 3x1 con el paladar reseteado y sin ansiedad.</p>
              </div>
            </details>
          </div>
        `;
      }

      return `
        <div class="mp-banner mp-banner-esposa">
          <div class="mp-banner-head">
            <span class="mp-banner-title">💗 Cuidado Prenatal 3x1 — Mi Esposa</span>
            <span class="mp-banner-tag">Ep. #588 · #1388 · #1491</span>
          </div>
          <p class="mp-timeline-desc">
            Enfoque de Frank Suárez para el embarazo con Sistema Excitado: <strong>estabilizar la glucosa, calmar el sistema nervioso y nutrir al bebé</strong> — <strong>SIN dieta restrictiva para bajar de peso, SIN ayunos prolongados y SIN detox ni hierbas</strong>.
          </p>
          <div class="mp-rules-grid">
            <div class="mp-rule-chip"><strong>🍳 100% Bien Cocido</strong>Carnes, merluza y huevos siempre firmes (nunca crudos ni ceviche).</div>
            <div class="mp-rule-chip"><strong>🧀 Lácteos Pasteurizados</strong>Yogur natural sin azúcar y quesos siempre pasteurizados.</div>
            <div class="mp-rule-chip"><strong>🥬 Vegetales Desinfectados</strong>Lavar muy bien hojas verdes y frutas antes de comer o extraer jugo.</div>
            <div class="mp-rule-chip"><strong>🍏 Colaciones Permitidas</strong>Si hay hambre o náuseas: manzana verde, frutillas, almendras o yogur.</div>
          </div>
          <div class="mp-safety-box">
            <strong>🩺 Recordatorio Prenatal:</strong> Este plan acompaña tu alimentación saludable 3x1. <strong>Seguí siempre las indicaciones, vitaminas y controles de tu obstetra</strong>; no tomes infusiones herbales ni suplementos sin su aprobación.
          </div>
        </div>
      `;
    }

    renderInternalNavHtml() {
      const pills = [
        { id: 'schedule', label: '⏰ Horarios Hoy' },
        { id: 'menu', label: '📆 Menú 7 Días' },
        { id: 'traffic', label: '🚦 ¿Puedo Comer?' },
        { id: 'progress', label: '✅ Mi Progreso' }
      ];
      return `
        <div class="mp-nav-grid">
          ${pills.map(p => `
            <button type="button" data-mp-action="set-view" data-mp-view="${p.id}" class="mp-nav-pill ${this.activeView === p.id ? 'active' : ''}">
              ${p.label}
            </button>
          `).join('')}
        </div>
      `;
    }

    renderActiveViewHtml() {
      if (this.activeView === 'menu') return this.renderMenu7DaysHtml();
      if (this.activeView === 'traffic') return this.renderTrafficLightHtml();
      if (this.activeView === 'progress') return this.renderProgressHtml();
      return this.renderScheduleTodayHtml();
    }

    // =========================================================================
    // VISTA 1: HORARIOS HOY (AGENDA VIVA HORA POR HORA)
    // =========================================================================
    renderScheduleTodayHtml() {
      const activeKey = this.getActiveKey();
      const slots = SCHEDULES[activeKey] || SCHEDULES.cristian;
      const doneMap = this.getDoneMap(MP_STORAGE.TIMELINE_DONE);
      const now = new Date();
      const nowDecimal = now.getHours() + now.getMinutes() / 60;
      const todayDayKey = this.getTodayDayKey();
      const todayDayName = (DAY_META.find(d => d.key === todayDayKey) || DAY_META[0]).name;
      const nowTimeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} hs`;

      let currentSlot = slots.find(s => nowDecimal >= s.start && nowDecimal < s.end) || null;
      let statusMsg = '';
      if (currentSlot) {
        statusMsg = `Ahora toca: ${currentSlot.emoji} ${currentSlot.title}`;
      } else if (nowDecimal < 7.0) {
        statusMsg = 'Aún es temprano 🌅. Apenas te despiertes empezá con agua pura.';
      } else {
        statusMsg = 'Horario de descanso nocturno 😴. Dormir bien repara el metabolismo y la energía.';
      }

      const cardsHtml = slots.map(slot => {
        const isNow = currentSlot && currentSlot.id === slot.id;
        const isDone = !!doneMap[slot.id];

        let previewHtml = '';
        if (slot.mealSection && slot.mealSection !== 'colaciones') {
          const bank = MEALS_BANK[activeKey] || MEALS_BANK.cristian;
          const dayMeals = (bank[slot.mealSection] && bank[slot.mealSection][todayDayKey]) || [];
          const firstMeal = dayMeals[0];
          const juice = slot.juiceKey ? GREEN_JUICES_WEEK[todayDayKey][slot.juiceKey] : null;
          if (firstMeal || juice) {
            previewHtml = `
              <div class="mp-meal-preview">
                ${firstMeal ? `<div><strong>🍽️ Sugerencia de ${this.escapeHtml(todayDayName)}:</strong> ${this.escapeHtml(firstMeal.title)}</div>` : ''}
                ${juice ? `<div style="margin-top:3px;"><strong>🥬 Jugo de hoy:</strong> ${this.escapeHtml(juice.title.replace(/^Jugo Verde #[12]:\s*/, ''))}</div>` : ''}
              </div>
            `;
          }
        } else if (slot.mealSection === 'colaciones') {
          const juice = slot.juiceKey ? GREEN_JUICES_WEEK[todayDayKey][slot.juiceKey] : null;
          const snackHint = activeKey === 'deporte'
            ? 'Yogur proteico con media banana, rollitos de pollo + manzana verde o batido recuperador.'
            : 'Manzana verde con almendras o yogur pasteurizado con frutillas.';
          previewHtml = `
            <div class="mp-meal-preview">
              ${juice ? `<div><strong>🥬 Jugo Verde sugerido:</strong> ${this.escapeHtml(juice.title.replace(/^Jugo Verde #[12]:\s*/, ''))}</div>` : ''}
              <div style="margin-top:2px;"><strong>${activeKey === 'deporte' ? '⚡ Post-entreno opcional:' : '🍓 Colación opcional:'}</strong> ${this.escapeHtml(snackHint)}</div>
            </div>
          `;
        }

        return `
          <div class="mp-timeline-card ${isNow ? 'is-now' : ''} ${isDone ? 'is-done' : ''}">
            <div class="mp-timeline-top">
              <div>
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  <span class="mp-time-chip">🕒 ${this.escapeHtml(slot.range)}</span>
                  ${isNow ? '<span class="mp-now-badge">● AHORA</span>' : ''}
                  ${slot.waterSuggested ? `<span class="mp-time-chip">💧 ${this.escapeHtml(slot.waterSuggested)}</span>` : ''}
                </div>
                <h4 class="mp-timeline-title">${slot.emoji} ${this.escapeHtml(slot.title)}</h4>
              </div>
            </div>
            <p class="mp-timeline-desc">${this.escapeHtml(slot.desc)}</p>
            ${previewHtml}
            <div class="mp-timeline-actions">
              <button type="button" data-mp-action="toggle-slot" data-mp-slot="${slot.id}" class="mp-check-btn ${isDone ? 'checked' : ''}">
                <span>${isDone ? '✓ Cumplido' : '○ Marcar cumplido'}</span>
              </button>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                ${slot.hasWaterBtn ? `<button type="button" data-mp-action="add-water" class="mp-water-quick-btn">+1 Vaso (250 ml)</button>` : ''}
                ${slot.mealSection ? `<button type="button" data-mp-action="goto-menu-section" data-mp-section="${slot.mealSection}" class="mp-goto-menu-btn">Ver receta de hoy →</button>` : ''}
              </div>
            </div>
          </div>
        `;
      }).join('');

      return `
        <div class="mp-now-banner">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span class="mp-now-badge">● AGENDA EN VIVO · ${this.escapeHtml(todayDayName.toUpperCase())}</span>
            <span class="mp-time-chip">${this.escapeHtml(nowTimeStr)}</span>
          </div>
          <div class="mp-timeline-title" style="margin-top:2px;">${this.escapeHtml(statusMsg)}</div>
        </div>
        <div class="mp-timeline-list">${cardsHtml}</div>
      `;
    }

    // =========================================================================
    // VISTA 2: MENÚ 7 DÍAS (ACORDEONES DESPLEGABLES CON RECETAS)
    // =========================================================================
    renderMenu7DaysHtml() {
      const activeKey = this.getActiveKey();
      const todayKey = this.getTodayDayKey();
      const dayObj = DAY_META.find(d => d.key === this.selectedDay) || DAY_META[0];
      const bank = MEALS_BANK[activeKey] || MEALS_BANK.cristian;
      const juices = GREEN_JUICES_WEEK[this.selectedDay];

      const daysBar = `
        <div class="mp-days-row">
          ${DAY_META.map(d => `
            <button type="button" data-mp-action="select-day" data-mp-day="${d.key}" class="mp-day-btn ${this.selectedDay === d.key ? 'active' : ''}">
              <span>${d.short}</span>
              ${d.key === todayKey ? '<span class="mp-day-dot" title="Hoy"></span>' : ''}
            </button>
          `).join('')}
        </div>
      `;

      const juice1Option = {
        ...juices.j1,
        id: `juice_${this.selectedDay}_j1`,
        tip: activeKey === 'esposa'
          ? juices.j1.tipEsposa
          : (activeKey === 'deporte'
              ? 'Aporta potasio, magnesio y clorofila de rápida absorción para prevenir fatiga y calambres musculares.'
              : juices.j1.tipCristian)
      };
      const juice2Option = {
        ...juices.j2,
        id: `juice_${this.selectedDay}_j2`,
        tip: activeKey === 'esposa'
          ? juices.j2.tipEsposa
          : (activeKey === 'deporte'
              ? 'Ideal después de entrenar o con la cena para reponer minerales alcalinos y mejorar la recuperación nocturna.'
              : juices.j2.tipCristian)
      };

      const lunchSub = activeKey === 'deporte'
        ? '2 opciones 3x1 con proteína magra y energía limpia para entrenar'
        : (activeKey === 'general'
            ? '2 opciones 3x1 equilibradas (¾ Tipo A + máx. ¼ Tipo E)'
            : '2 opciones adaptadas a Sistema Excitado (¾ Tipo A + ¼ Tipo E)');

      const dinnerSub = activeKey === 'esposa'
        ? '2–3 hs antes de dormir · 100% bien cocida y anti-acidez'
        : (activeKey === 'deporte'
            ? 'Cena proteica y liviana para reparar fibras musculares al dormir'
            : '2–3 hs antes de dormir · proteína liviana, 0 frituras, 0 harinas');

      const sections = [
        {
          key: 'desayuno',
          emoji: '🌅',
          title: `Desayuno — ${dayObj.name}`,
          sub: 'Tocá para ver 2 opciones 3x1 y elegir la que prefieras',
          options: bank.desayuno[this.selectedDay] || []
        },
        {
          key: 'j1',
          emoji: '🥤',
          title: 'Jugo Verde #1 (Mañana)',
          sub: juices.j1.title.replace(/^Jugo Verde #1:\s*/, ''),
          options: [juice1Option]
        },
        {
          key: 'almuerzo',
          emoji: '☀️',
          title: `Almuerzo 3x1 — ${dayObj.name}`,
          sub: lunchSub,
          options: bank.almuerzo[this.selectedDay] || []
        },
        {
          key: 'j2',
          emoji: '🥤',
          title: 'Jugo Verde #2 (Tarde / Cena)',
          sub: juices.j2.title.replace(/^Jugo Verde #2:\s*/, ''),
          options: [juice2Option]
        },
        {
          key: 'cena',
          emoji: '🌙',
          title: `Cena Liviana — ${dayObj.name}`,
          sub: dinnerSub,
          options: bank.cena[this.selectedDay] || []
        }
      ];

      if ((activeKey === 'esposa' || activeKey === 'deporte') && Array.isArray(bank.colaciones)) {
        sections.push({
          key: 'colaciones',
          emoji: activeKey === 'deporte' ? '⚡' : '🍓',
          title: activeKey === 'deporte'
            ? 'Colaciones Pre / Post-Entreno (Energía y Deporte)'
            : 'Colaciones Seguras Opcionales (Embarazo)',
          sub: activeKey === 'deporte'
            ? '4 opciones rápidas para rendir mejor y recuperar músculo'
            : '4 ideas suaves si sentís hambre o náuseas entre comidas',
          options: bank.colaciones
        });
      }

      const sectionsHtml = sections.map(sec => {
        const isOpen = !!this.openSections[sec.key];
        const optionsHtml = sec.options.map((opt, idx) => {
          const isOptOpen = sec.options.length === 1 ? true : !!this.openOptions[opt.id];
          const optionLabel = sec.options.length > 1 ? `Opción ${idx + 1}: ` : '';
          return `
            <div class="mp-option-card ${isOptOpen ? 'open' : ''}">
              <button type="button" data-mp-action="toggle-option" data-mp-option="${this.escapeHtml(opt.id)}" class="mp-option-head">
                <div>
                  <div class="mp-option-name">${this.escapeHtml(optionLabel + opt.title)}</div>
                  <div class="mp-option-meta">⏱️ ${this.escapeHtml(opt.prepTime)} · 🟢 ${Number(opt.typeAPercent) || 75}% Tipo A / 🟠 ${Number(opt.typeEPercent) || 25}% Tipo E · ${Number(opt.calories) || 0} kcal</div>
                </div>
                <span class="mp-option-chevron">▾</span>
              </button>
              <div class="mp-option-body">
                <div class="mp-ing-box-a">
                  <span class="mp-ing-label-a">🟢 Ingredientes Tipo A (${Number(opt.typeAPercent) || 75}%)</span>
                  <ul class="mp-ing-list">
                    ${(opt.itemsA || []).map(i => `<li>${this.escapeHtml(i)}</li>`).join('')}
                  </ul>
                </div>
                <div class="mp-ing-box-e">
                  <span class="mp-ing-label-e">🟠 Ingredientes Tipo E (${Number(opt.typeEPercent) || 25}%)</span>
                  <ul class="mp-ing-list">
                    ${(opt.itemsE || []).map(i => `<li>${this.escapeHtml(i)}</li>`).join('')}
                  </ul>
                </div>
                <div>
                  <span class="mp-ing-label-a" style="color:inherit;opacity:0.85;">👩‍🍳 Preparación paso a paso</span>
                  <ol class="mp-steps-list">
                    ${(opt.steps || []).map(s => `<li>${this.escapeHtml(s)}</li>`).join('')}
                  </ol>
                </div>
                <div class="mp-frank-tip">
                  <strong>💡 Consejo de Frank Suárez:</strong> ${this.escapeHtml(opt.tip || '')}
                </div>
                <button type="button" data-mp-action="log-meal" data-mp-recipe-id="${this.escapeHtml(opt.id)}" class="mp-log-meal-btn">
                  ✓ Registrar esta comida en Mi Día
                </button>
              </div>
            </div>
          `;
        }).join('');

        return `
          <div class="mp-meal-section ${isOpen ? 'open' : ''}">
            <button type="button" data-mp-action="toggle-meal-section" data-mp-section="${sec.key}" class="mp-meal-section-head">
              <div>
                <div class="mp-meal-section-title"><span>${sec.emoji}</span><span>${this.escapeHtml(sec.title)}</span></div>
                <div class="mp-meal-section-sub">${this.escapeHtml(sec.sub)}</div>
              </div>
              <span class="mp-chevron">▾</span>
            </button>
            <div class="mp-meal-section-body">
              ${optionsHtml}
            </div>
          </div>
        `;
      }).join('');

      return `
        ${daysBar}
        <div class="mp-timeline-list">${sectionsHtml}</div>
      `;
    }

    // =========================================================================
    // VISTA 3: SEMÁFORO "¿PUEDO COMER?" (BUSCADOR + FILTROS)
    // =========================================================================
    renderTrafficLightHtml() {
      const cats = [
        { id: 'all', label: `Todos (${TRAFFIC_FOODS.length})` },
        { id: 'frutas', label: '🍓 Frutas' },
        { id: 'proteinas', label: '🍗 Proteínas' },
        { id: 'vegetales', label: '🥬 Vegetales' },
        { id: 'carbos', label: '🍞 Harinas/Carbos' },
        { id: 'bebidas', label: '🥤 Bebidas' },
        { id: 'lacteos', label: '🧀 Lácteos/Grasas' }
      ];

      return `
        <div style="display:flex;flex-direction:column;gap:10px;">
          <input
            id="mp-traffic-search"
            type="search"
            value="${this.escapeHtml(this.trafficQuery)}"
            placeholder="Ej: banana, frutilla, asado, pan, mate, merluza..."
            class="mp-search-input"
            autocomplete="off"
          >
          <div class="mp-cat-row">
            ${cats.map(c => `
              <button type="button" data-mp-action="set-traffic-cat" data-mp-cat="${c.id}" class="mp-cat-pill ${this.trafficCategory === c.id ? 'active' : ''}">
                ${this.escapeHtml(c.label)}
              </button>
            `).join('')}
          </div>
          <div id="mp-traffic-results" class="mp-traffic-list">
            ${this.renderTrafficCardsHtml()}
          </div>
        </div>
      `;
    }

    getTrafficInfoForProfile(item, activeKey) {
      if (activeKey === 'esposa') return item.esposa || item.cristian;
      if (activeKey === 'deporte') {
        const normName = this.normalizeText(item.name);
        if (normName.includes('banana')) {
          return {
            status: 'amber',
            badge: '⚡ Tipo E Post-Entreno',
            note: 'En días de entrenamiento intenso, 1/2 a 1 banana después de entrenar repone potasio y glucógeno muscular.'
          };
        }
        if (normName.includes('avena') || normName.includes('batata') || normName.includes('arroz integral') || normName.includes('papa')) {
          return {
            status: 'green',
            badge: '⚡ Energía Limpia (1/4 Plato)',
            note: 'Excelente carbohidrato complejo para cargar energía antes o después de entrenar respetando tu proporción 3x1.'
          };
        }
      }
      return item.cristian || item.esposa;
    }

    renderTrafficCardsHtml() {
      const activeKey = this.getActiveKey();
      const q = this.normalizeText(this.trafficQuery);
      const filtered = TRAFFIC_FOODS.filter(item => {
        if (this.trafficCategory !== 'all' && item.cat !== this.trafficCategory) return false;
        if (!q) return true;
        const profInfo = this.getTrafficInfoForProfile(item, activeKey);
        const haystack = this.normalizeText(`${item.name} ${profInfo.badge} ${profInfo.note}`);
        return haystack.includes(q);
      });

      if (filtered.length === 0) {
        return `
          <div class="mp-timeline-card" style="text-align:center;">
            <div class="mp-timeline-title">No encontramos "${this.escapeHtml(this.trafficQuery)}"</div>
            <p class="mp-timeline-desc">Probá buscar otro alimento como frutilla, merluza, batata, mate, yogur o asado.</p>
          </div>
        `;
      }

      return filtered.map(item => {
        const info = this.getTrafficInfoForProfile(item, activeKey);
        const status = ['green', 'amber', 'red'].includes(info.status) ? info.status : 'amber';
        return `
          <div class="mp-traffic-card status-${status}">
            <div class="mp-traffic-top">
              <span class="mp-traffic-name">${item.emoji} ${this.escapeHtml(item.name)}</span>
              <span class="mp-traffic-badge mp-traffic-badge-${status}">${this.escapeHtml(info.badge)}</span>
            </div>
            <p class="mp-traffic-note">${this.escapeHtml(info.note)}</p>
          </div>
        `;
      }).join('');
    }

    // =========================================================================
    // VISTA 4: MI PROGRESO (CHECKLIST DIARIO + CONTROL DE PESO)
    // =========================================================================
    renderProgressHtml() {
      const activeKey = this.getActiveKey();
      const items = CHECKLIST_ITEMS[activeKey] || CHECKLIST_ITEMS.cristian;
      const doneMap = this.getDoneMap(MP_STORAGE.CHECKLIST_DONE);
      const completedCount = items.filter(i => !!doneMap[i.id]).length;
      const pct = Math.round((completedCount / items.length) * 100);

      const checklistHtml = `
        <div class="mp-weight-card">
          <div class="mp-banner-head">
            <span class="mp-banner-title">✅ Checklist de Hábitos de Hoy</span>
            <span class="mp-time-chip">${completedCount}/${items.length} (${pct}%)</span>
          </div>
          <div class="mp-progress-track">
            <div class="mp-progress-fill" style="width:${pct}%"></div>
          </div>
          <div style="display:flex;flex-direction:column;gap:7px;">
            ${items.map(item => {
              const checked = !!doneMap[item.id];
              return `
                <button type="button" data-mp-action="toggle-checklist" data-mp-check-id="${this.escapeHtml(item.id)}" class="mp-checklist-item ${checked ? 'checked' : ''}">
                  <span class="mp-check-box">${checked ? '✓' : ''}</span>
                  <span>${this.escapeHtml(item.label)}</span>
                </button>
              `;
            }).join('')}
          </div>
          ${pct === 100 ? '<div class="mp-safety-box">🏆 <strong>¡Día 100% cumplido!</strong> Excelente constancia cuidando tu metabolismo.</div>' : ''}
        </div>
      `;

      if (activeKey === 'esposa') {
        return `
          ${checklistHtml}
          <div class="mp-weight-card">
            <span class="mp-banner-title">💗 Seguimiento en Embarazo</span>
            <p class="mp-timeline-desc">
              En tu perfil prenatal no medimos baja de peso: tu meta es <strong>sentirte con energía, calmar el sistema nervioso excitado, mantener la glucosa estable y disfrutar un embarazo sano</strong> siguiendo los controles con tu obstetra.
            </p>
          </div>
        `;
      }

      const weights = this.getWeightLog();
      const isCristianPersonal = activeKey === 'cristian';
      const userProfileWeight = (window.storageManager && typeof window.storageManager.getProfile === 'function')
        ? Number((window.storageManager.getProfile() || {}).weight)
        : NaN;
      const fallbackStartKg = Number.isFinite(userProfileWeight) && userProfileWeight >= 35
        ? userProfileWeight
        : (weights.length > 0 ? Number(weights[weights.length - 1].kg) : 75.0);
      const refInitial = isCristianPersonal ? 100.0 : fallbackStartKg;
      const latestKg = weights.length > 0 ? Number(weights[0].kg) : refInitial;
      const diff = Math.round((latestKg - refInitial) * 10) / 10;
      const diffText = diff === 0 ? '0,0 kg' : (diff < 0 ? `${diff.toFixed(1).replace('.', ',')} kg` : `+${diff.toFixed(1).replace('.', ',')} kg`);
      const diffClass = diff <= 0 ? 'mp-weight-diff-good' : 'mp-weight-diff-up';
      const weightTitle = isCristianPersonal
        ? '⚖️ Control de Peso Semanal — Cristian'
        : (activeKey === 'deporte' ? '⚖️ Control Semanal — Energía y Deporte' : '⚖️ Control de Peso Semanal 3x1');
      const weightBadge = isCristianPersonal
        ? 'Meta Hígado Sano'
        : (activeKey === 'deporte' ? 'Rendimiento' : 'Meta 3x1');
      const weightPlaceholder = isCristianPersonal ? 'Ej: 98.5 kg' : 'Ej: 74.5 kg';

      return `
        ${checklistHtml}
        <div class="mp-weight-card">
          <div class="mp-banner-head">
            <span class="mp-banner-title">${this.escapeHtml(weightTitle)}</span>
            <span class="mp-time-chip">${this.escapeHtml(weightBadge)}</span>
          </div>
          <div class="mp-weight-stats">
            <div class="mp-weight-stat-box">
              <span class="mp-weight-stat-label">Inicio Ref.</span>
              <span class="mp-weight-stat-val">${refInitial.toFixed(1).replace('.', ',')} kg</span>
            </div>
            <div class="mp-weight-stat-box">
              <span class="mp-weight-stat-label">Actual</span>
              <span class="mp-weight-stat-val">${latestKg.toFixed(1).replace('.', ',')} kg</span>
            </div>
            <div class="mp-weight-stat-box">
              <span class="mp-weight-stat-label">Cambio</span>
              <span class="mp-weight-stat-val ${diffClass}">${this.escapeHtml(diffText)}</span>
            </div>
          </div>

          <form id="mp-weight-form" class="mp-weight-form">
            <input
              id="mp-weight-input"
              type="number"
              step="0.1"
              min="40"
              max="220"
              required
              placeholder="${this.escapeHtml(weightPlaceholder)}"
              class="mp-search-input"
              style="flex:1;"
            >
            <button type="submit" class="mp-water-quick-btn" style="padding:10px 14px;">+ Guardar</button>
          </form>

          <div style="display:flex;flex-direction:column;gap:6px;">
            ${weights.length === 0
              ? '<p class="mp-timeline-desc" style="text-align:center;">Pesate 1 vez por semana en ayunas (ej: lunes a la mañana) para ver tu evolución real.</p>'
              : weights.slice(0, 12).map(w => {
                  const rowDiff = Math.round((Number(w.kg) - refInitial) * 10) / 10;
                  const rowSign = rowDiff < 0 ? `${rowDiff.toFixed(1).replace('.', ',')} kg` : (rowDiff > 0 ? `+${rowDiff.toFixed(1).replace('.', ',')} kg` : 'Inicio');
                  return `
                    <div class="mp-weight-row">
                      <div>
                        <strong>${Number(w.kg).toFixed(1).replace('.', ',')} kg</strong>
                        <span style="opacity:0.75;margin-left:6px;">(${this.escapeHtml(rowSign)})</span>
                        <div style="font-size:10px;opacity:0.7;">📅 ${this.escapeHtml(w.date)}</div>
                      </div>
                      <button type="button" data-mp-action="delete-weight" data-mp-weight-id="${this.escapeHtml(w.id)}" class="mp-del-btn">Eliminar</button>
                    </div>
                  `;
                }).join('')
            }
          </div>
        </div>
      `;
    }

    normalizeText(str) {
      return String(str || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();
    }

    escapeHtml(str) {
      if (str === null || str === undefined) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }
  }

  window.mealPlanManager = new MealPlanManager();
})();
