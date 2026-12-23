/* Banco único del diagnóstico: lo usan la página y 05_CAPTURA/panel/diagnostico_lead.py.
   Límite conocido: Ventas, Entrega y Success no tienen pregunta directa; su puntaje
   se deduce de otras respuestas. */
const nivQuestions = [
  {
    // Seleccion unica (19·12): antes era multiple y sumaba areas de cada caja
    // marcada. Al quedarse con una sola respuesta los puntajes se subieron para
    // que la nota siga en el mismo rango que antes.
    key: 'ia',
    q: '\u00bfCu\u00e1l es el <em>mejor uso</em> que le das a la IA en tu negocio?',
    por: 'El que m\u00e1s arriba llegue. Si todav\u00eda no la usas, tambi\u00e9n sirve saberlo.',
    opts: [
      { text: 'Todav\u00eda no la uso',                    score: 1, areas: { success: 2 } },
      { text: 'Para aprender e investigar',               score: 1, areas: { success: 8 } },
      { text: 'Genero presentaciones y propuestas',       score: 2, areas: { oferta: 16, ventas: 12 } },
      { text: 'Edito y genero contenido',                 score: 2, areas: { contenido: 24 } },
      { text: 'Tengo sistemas para mi negocio/servicios', score: 3, areas: { entrega: 32, success: 20, oferta: 8 } },
      { text: 'Tengo agentes y automatizaciones',         score: 4, areas: { entrega: 42, success: 30, captura: 16 } }
    ]
  },
  {
    key: 'situacion',
    q: '\u00bfQu\u00e9 <em>situaci\u00f3n</em> te identifica?',
    por: 'Define desde d\u00f3nde partimos.',
    opts: [
      { text: 'Empleado pero vendiendo lo m\u00edo', score: 1, areas: { foundations: 8 } },
      { text: 'Freelance para otros',           score: 2, areas: { foundations: 24 } },
      { text: 'Emprendimiento con clientes',    score: 3, areas: { foundations: 40, success: 10 } },
      { text: 'Empresa formalizada',            score: 4, areas: { foundations: 52, success: 18 } }
    ]
  },
  {
    key: 'ingreso',
    q: '\u00bfCu\u00e1l es tu rango de <em>ingresos</em> mensual?',
    por: 'Con esto calculamos tu ruta. No para venderte nada.',
    opts: [
      // Sin facturacion no es diagnostico (22·12·2026): corta el quiz, no es lead.
      { text: 'Todav\u00eda no facturo', score: 0, sinFacturacion: true, areas: {} },
      { text: '$0 \u2013 $1,000 USD',      score: 1, areas: { foundations: 4,  oferta: 4 } },
      { text: '$1,000 \u2013 $2,000 USD',  score: 2, areas: { foundations: 12, oferta: 10, ventas: 6 } },
      { text: '$2,000 \u2013 $5,000 USD',  score: 3, areas: { foundations: 24, oferta: 18, ventas: 16 } },
      { text: '$5,000 \u2013 $10,000 USD', score: 4, areas: { foundations: 36, oferta: 26, ventas: 26 } },
      { text: 'M\u00e1s de $10,000 USD',   score: 5, areas: { foundations: 44, oferta: 32, ventas: 32 } }
    ]
  },
  {
    key: 'clientes',
    q: '\u00bfCu\u00e1ntos <em>clientes</em> tienes hoy?',
    por: 'Dice si aguantas m\u00e1s volumen o ya est\u00e1s al tope.',
    opts: [
      { text: 'Ninguno',                  score: 1, areas: { entrega: 8 } },
      { text: '1 a 3 mensuales',          score: 2, areas: { entrega: 26, success: 14, ventas: 10 } },
      { text: '3 a 6 mensuales',          score: 3, areas: { entrega: 44, success: 26, ventas: 20 } },
      { text: 'M\u00e1s de 6 mensuales',  score: 4, areas: { entrega: 60, success: 38, ventas: 28 } },
      { text: 'M\u00e1s de 10 mensuales', score: 4, areas: { entrega: 74, success: 48, ventas: 34 } }
    ]
  },
  {
    key: 'frecuencia',
    q: '\u00bfCon qu\u00e9 frecuencia subes <em>contenido</em>?',
    por: 'La constancia pesa m\u00e1s que la calidad del video suelto.',
    opts: [
      { text: 'No subo contenido',   score: 1, areas: { contenido: 5 } },
      { text: '1 video o post por semana', score: 2, areas: { contenido: 32 } },
      { text: '2 a 4 por semana',    score: 3, areas: { contenido: 56 } },
      { text: '4 a 8 por semana',    score: 4, areas: { contenido: 72 } }
    ]
  },
  {
    key: 'adquisicion',
    q: '\u00bfPor d\u00f3nde <em>llegan m\u00e1s clientes</em> hoy?',
    por: 'Ac\u00e1 suele estar el cuello que no ves.',
    opts: [
      { text: 'Referidos',             score: 1, areas: { captura: 10, success: 16 } },
      { text: 'Prospecci\u00f3n',      score: 2, areas: { captura: 30, ventas: 18 } },
      { text: 'Contenido viral',       score: 2, areas: { captura: 26, contenido: 12 } },
      { text: 'Contenido para vender', score: 3, areas: { captura: 52, contenido: 16, ventas: 14 } },
      { text: 'Anuncios',              score: 4, areas: { captura: 72, ventas: 12 } },
      { text: 'Marketplaces o portales', score: 2, areas: { captura: 24, ventas: 10 } },
      // Quien no sabe de donde llegan sus clientes tiene el cuello justo ahi.
      { text: 'No lo s\u00e9',           score: 1, areas: { captura: 4 } }
    ]
  },
  {
    key: 'precio',
    q: '\u00bfC\u00f3mo <em>cobras</em> lo que vendes?',
    por: 'Lo que delata si tu oferta est\u00e1 empaquetada o se arma cada vez.',
    opts: [
      { text: 'Por hora o por sesi\u00f3n',       score: 1, areas: { oferta: 8,  ventas: 6 } },
      { text: 'Por proyecto, cotizo cada uno',    score: 2, areas: { oferta: 26, ventas: 18 } },
      { text: 'Tengo un paquete con precio fijo', score: 3, areas: { oferta: 46, ventas: 34 } },
      { text: 'Tengo varios niveles de precio',   score: 4, areas: { oferta: 58, ventas: 48 } }
    ]
  },
  {
    key: 'avatar',
    q: '\u00bfQu\u00e9 tan claro tienes <em>a qui\u00e9n le vendes</em>?',
    por: 'De ac\u00e1 sale todo lo dem\u00e1s.',
    opts: [
      { text: 'Le vendo a quien llegue',               score: 1, areas: { avatar: 10 } },
      { text: 'Tengo una idea, pero var\u00eda',       score: 2, areas: { avatar: 34 } },
      { text: 'S\u00e9 mi nicho y lo puedo describir', score: 3, areas: { avatar: 62 } },
      { text: 'Conozco muy bien al cliente',           score: 4, areas: { avatar: 88 } }
    ]
  },
  {
    // No puntua ninguna area: mide intencion, no estado del negocio. Va
    // ultima a proposito, cuando ya contesto las ocho y esta comprometido.
    key: 'urgencia',
    q: 'Si pudieras hacer un <em>\u00d73</em> en tu negocio con sistemas:',
    por: '\u00daltima. Define a qu\u00e9 velocidad te quieres mover.',
    opts: [
      { text: 'Los implementar\u00eda por mi cuenta',                 score: 2, areas: {} },
      { text: 'Me gustar\u00eda recibir gu\u00eda para hacerlo r\u00e1pido', score: 4, areas: {} },
      { text: 'Puedo esperar y que mi competencia lo haga antes',   score: 1, areas: {} }
    ]
  },
  {
    // No puntua areas: filtra el avatar (menor de 45). Va al final para no
    // frenar el arranque del quiz.
    key: 'edad',
    q: '\u00bfQu\u00e9 <em>edad</em> tienes?',
    por: 'Para mostrarte casos de founders en tu misma etapa.',
    opts: [
      { text: 'Menos de 25',   score: 1, areas: {} },
      { text: '25 a 34',       score: 2, areas: {} },
      { text: '35 a 44',       score: 3, areas: {} },
      { text: '45 o m\u00e1s', score: 4, areas: {} }
    ]
  }
];

const nivAreaOrden = ['foundations','oferta','avatar','contenido','captura','ventas','entrega','success'];

function nivCalcAreas() {
  var tot = {};
  nivAreaOrden.forEach(function(k) { tot[k] = 0; });
  nivAreaPicks.forEach(function(ar) {
    for (var k in ar) { if (tot[k] !== undefined) tot[k] += ar[k]; }
  });
  for (var k in tot) tot[k] = Math.max(0, Math.min(100, Math.round(tot[k])));
  return tot;
}

function nivNota(areas) {
  var t = 0;
  for (var i = 0; i < nivAreaOrden.length; i++) t += areas[nivAreaOrden[i]];
  return Math.round(t / nivAreaOrden.length);
}

function nivEnRojo(areas) {
  return nivAreaOrden.filter(function(k) { return areas[k] < 40; })
    .sort(function(a, b) { return areas[a] - areas[b]; });
}

function nivEtapaDe(avg) {
  if (avg <= 1.6) return 'skiller';
  if (avg <= 2.4) return 'operator';
  if (avg <= 3.2) return 'builder';
  return 'founder';
}

// Para el uso a mano (Node). sel: una lista de índices (base 0) por pregunta.
if (typeof module !== 'undefined') {
  var nivAreaPicks = [];
  module.exports = {
    preguntas: nivQuestions,
    puntuar: function (sel) {
      var scores = [];
      nivAreaPicks = sel.map(function (marcadas, i) {
        var areas = {}, max = 1;
        marcadas.forEach(function (j) {
          var o = nivQuestions[i].opts[j];
          if (o.score > max) max = o.score;
          for (var k in (o.areas || {})) areas[k] = (areas[k] || 0) + o.areas[k];
        });
        scores.push(max);
        return areas;
      });
      var areas = nivCalcAreas();
      return {
        etapa: nivEtapaDe(scores.reduce(function (a, b) { return a + b; }, 0) / scores.length),
        nota: nivNota(areas), areas: areas, rojo: nivEnRojo(areas)
      };
    }
  };
}
