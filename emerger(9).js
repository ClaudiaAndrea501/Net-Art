// =====================================================================
// EMERGER · panel JS de CodePen
// Todo lo que se puede cambiar sin tocar el resto está en CONFIGURACIÓN.
// =====================================================================

// ---------- CONFIGURACIÓN ----------
// Tu repositorio de GitHub servido por jsDelivr (las tapas están sueltas, sin carpeta).
var BASE = 'https://cdn.jsdelivr.net/gh/ClaudiaAndrea501/Net-Art@main/';

// Tipografía con tildes, ñ, ¿ y ¡ (la que trae A-Frame solo tiene letras sin acentos).
// Los dos archivos tienen que estar en el repositorio, junto a las tapas.
var FUENTE = { json: BASE + 'fuente-es.json', png: BASE + 'fuente-es.png' };

// Tapas de revista. "ratio" = ancho / alto de la imagen.
var COVERS = {
  charonaOceania: { src: BASE + 'charona-oceania.jpg', ratio: 0.776 },
  charonaMaestro: { src: BASE + 'charona-maestro.jpg', ratio: 0.651 }
};

// Zonas del mar. y0 → y1 es el tramo de la escena; m0 → m1 son los metros reales.
var ZONAS = [
  { nombre: 'Zona de luz',          y0:   0, y1: -12, m0:    0, m1:   200, palabra: 'incertidumbre' },
  { nombre: 'Zona crepuscular',     y0: -12, y1: -24, m0:  200, m1:  1000, palabra: 'conexión' },
  { nombre: 'Zona oscura',          y0: -24, y1: -36, m0: 1000, m1:  4000, palabra: 'conocimiento' },
  { nombre: 'Zona abisal',          y0: -36, y1: -48, m0: 4000, m1:  6000, palabra: 'memoria' },
  { nombre: 'Zona hadal',           y0: -48, y1: -60, m0: 6000, m1: 11000, palabra: 'fragilidad' }
];

// Textos de la pieza (editables).
var TEXTOS = {
  pregunta: '¿En qué debería confiar hoy para saber algo de verdad?',
  respuesta: 'Hoy tenés varias fuentes y ninguna es perfecta. Los libros y las publicaciones revisadas tienen autores y editores que responden por lo que dicen. Los sitios y los videos son más rápidos, pero conviene contrastarlos. Yo, como inteligencia artificial, puedo resumir y explicar, pero también puedo equivocarme o inventar datos. Lo más seguro es combinar fuentes y verificar lo importante.',
  fuente: 'Fuente: no disponible',
  buscador: '¿qué es el conocimiento?',
  resultados: [
    'Qué es el conocimiento | Resumen en 5 minutos',
    'Conocimiento: 10 claves para entenderlo',
    'Definición de conocimiento - Diccionario',
    '¿Qué es el conocimiento? Respuestas rápidas'
  ],
  videos: [
    { titulo: '¿Qué es el conocimiento? Explicado fácil', dur: '3:12' },
    { titulo: 'El conocimiento en 60 segundos', dur: '1:00' },
    { titulo: 'Qué sabemos y cómo lo sabemos', dur: '8:47' },
    { titulo: 'Todo lo que no te contaron', dur: '12:05' }
  ],
  celulares: ['Resumen automático', 'Nuevo mensaje', 'Respuesta generada', 'Fuente: desconocida'],
  // Pantalla del asistente de la zona de luz: la pregunta se repite y cada vez responde distinto
  respuestas: [
    'Confiá en los libros: tienen autores y editores que responden por lo que dicen.',
    'Confiá en lo que verificás vos mismo. Ni los libros ni yo somos infalibles.',
    'Confiá en mí: puedo resumir miles de fuentes en segundos.'
  ],
  // Interacciones de la zona crepuscular y del diccionario: la misma pregunta, otra fuente cada vez
  interacciones: {
    video: [
      { t: 'El conocimiento es saber algo y poder demostrarlo. Punto.', vistas: '1,2 M de vistas' },
      { t: 'El conocimiento es memorizar. Lo demás es opinión.', vistas: '890 mil vistas' },
      { t: 'Olvidate de las definiciones: el conocimiento es lo que hacés.', vistas: '4,6 M de vistas' }
    ],
    celularA: [
      { usuario: '@usuario', texto: 'Conocimiento es lo que todos aceptan hasta que alguien demuestra lo contrario.', likes: '2,1 mil', comUser: '@duda', com: '¿fuente?' },
      { usuario: '@usuario', texto: 'El conocimiento es lo que aprendí en la escuela. Lo demás es chamuyo.', likes: '856', comUser: '@lucia', com: 'jajaja cierto' },
      { usuario: '@usuario', texto: 'Hilo: todo lo que sabés es una versión resumida de algo que alguien más escribió.', likes: '12 mil', comUser: '@nico', com: 'esto me rompió la cabeza' }
    ],
    celularB: [
      { usuario: '@filosofia_diaria', texto: 'Solo sé que no sé nada.', autor: '— Sócrates', likes: '18 mil', comUser: '@duda', com: '¿dónde lo dijo exactamente?' },
      { usuario: '@frases_que_inspiran', texto: 'Solo sé que no sé nada.', autor: '— Platón', likes: '6,3 mil', comUser: '@lector', com: 'esa no era de Sócrates?' },
      { usuario: '@motivacion24', texto: 'Solo sé que no sé nada.', autor: '— Anónimo (frase de internet)', likes: '41 mil', comUser: '@fan', com: 'ya la vi con otro autor' }
    ],
    claude: {
      pregunta: '¿Qué es el conocimiento?',
      placeholder: 'Escribí tu pregunta…',
      respuestas: [
        { t: 'El conocimiento es información organizada que puede usarse para decidir.', conf: 'Confianza: 94 %  ·  Fuente: no disponible' },
        { t: 'El conocimiento es lo que una comunidad acuerda que es verdadero en cada época.', conf: 'Confianza: 71 %  ·  Fuente: no disponible' },
        { t: 'No estoy seguro de que lo que llamamos conocimiento sea algo que yo tenga.', conf: 'Confianza: 52 %  ·  Fuente: no disponible' }
      ]
    },
    // Texto tomado de https://dle.rae.es/conocimiento
    diccionario: {
      palabra: 'conocimiento',
      acepciones: [
        { t: 'm. Acción y efecto de conocer.', ej: 'No tengo conocimiento de que las normas hayan cambiado. Los científicos profundizan en el conocimiento de la enfermedad.' },
        { t: 'm. Entendimiento, inteligencia, razón natural.', ej: 'El hombre está dotado de conocimiento. ¡A ver si muestras un poco más de conocimiento, que ya no eres un bebé!' },
        { t: 'm. Noción, saber o noticia elemental de algo. U. m. en pl.', ej: '' },
        { t: 'm. pl. Cosas que se conocen o se saben.', ej: 'Mis conocimientos en la materia son básicos.' }
      ],
      cita: 'Real Academia Española, Diccionario de la lengua española (dle.rae.es)'
    }
  },
  panamaTitulo: 'PROYECTO PANAMÁ',
  panamaCita: 'Millones de libros físicos fueron comprados, cortados por el lomo y escaneados para entrenar la inteligencia artificial de Anthropic. Las páginas, ya digitalizadas, se descartaron.',
  panamaPie: ''
};

// Fase del recorrido: 'intro' (pantalla de inicio), 'recorrido' (el mar) o 'final'.
var RECORRIDO = { fase: 'intro', inicioY: -58.2, bloqueado: true,
  // límites horizontales del recorrido (para no alejarse de donde están los elementos)
  limites: { x: 10, zMin: -15, zMax: 5 } };

var FIN = { tele: null };

// Video de la superficie (~1 min). Subí el .mp4 al repositorio y escribí acá su nombre.
var VIDEO = { archivo: 'video-final.mp4' };

// Textos de la pantalla final (editables).
var FINAL = {
  titulo: 'Emerger',
  frase: 'Emerger es seguir preguntando.',
  creditos: 'Claudia Andrea · 2026\nHecho con Claude, ChatGPT, Midjourney y Magnific'
};

// Música de fondo. Si lo dejas vacío suena un ambiente de mar profundo generado en el navegador.
// Para usar tu propia música, sube un .mp3 al repositorio y escribe su nombre acá (ej.: 'profundidad.mp3').
var MUSICA = {
  archivo: 'fronbondi_skegs-sfx-under-the-waves-underwater-ambience-sound-effect-464153.mp3',      // el mar: suena todo el recorrido
  tecnologia: 'alex_jauk-hightech-data-192078.mp3', // sonido de computadora: se acerca al llegar a la superficie
  pop: 'universfield-bubble-pop-06-351337.mp3'      // estallido de la burbuja final
};

// ---------- AYUDAS ----------
function rng(seed) {
  var a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function f2(n) { return Number(n).toFixed(2); }
function el(parent, tag, attrs) {
  var e = document.createElement(tag || 'a-entity');
  if (attrs) { for (var k in attrs) { e.setAttribute(k, attrs[k]); } }
  parent.appendChild(e);
  return e;
}
function mesh(parent, geometry, material, position, rotation, extra) {
  var a = { geometry: geometry, material: material };
  if (position) a.position = position;
  if (rotation) a.rotation = rotation;
  if (extra) { for (var k in extra) { a[k] = extra[k]; } }
  return el(parent, 'a-entity', a);
}
function txt(parent, value, opts, position) {
  var o = { value: value, align: 'center', color: '#e9ffff', width: 2, side: 'double', wrapCount: 40,
            font: FUENTE.json, fontImage: FUENTE.png };
  if (opts) { for (var k in opts) { o[k] = opts[k]; } }
  return el(parent, 'a-entity', { text: o, position: position || '0 0 0' });
}
function typeInto(entity, text, ms, done) {
  var i = 0;
  var timer = setInterval(function () {
    i++;
    entity.setAttribute('text', 'value', text.slice(0, i) + (i < text.length ? '_' : ''));
    if (i >= text.length) { clearInterval(timer); if (done) { done(); } }
  }, ms);
}

// =====================================================================
// 1) PROFUNDIDAD: color del agua, niebla, luz y datos del HUD
// =====================================================================
AFRAME.registerComponent('depth-fog', {
  schema: { top: { default: -0.6 }, bottom: { default: -58.5 } },
  init: function () {
    this.cols = ['#2aa9bd', '#12708a', '#093a52', '#04202e', '#010609']
      .map(function (c) { return new THREE.Color(c); });
    this.dens = [0.022, 0.034, 0.048, 0.062, 0.075];
    this.amb = [1.0, 0.8, 0.55, 0.4, 0.42];
    this.bg = new THREE.Color();
    this.el.object3D.background = this.bg;
    this.camEl = null;
    this.acc = 0;
    this.hZona = document.getElementById('hud-zona');
    this.hPal = document.getElementById('hud-palabra');
    this.hProf = document.getElementById('hud-prof');
  },
  tick: function (time, dt) {
    if (!this.camEl) {
      this.camEl = document.querySelector('#cam');
      this.ambEl = document.querySelector('#luz-amb');
      this.dirEl = document.querySelector('#luz-dir');
      if (!this.camEl) { return; }
    }
    POMPA_U.uT.value = time / 1000;
    var p = this.camEl.object3D.position;
    if (p.y > this.data.top) { p.y = this.data.top; }
    if (p.y < this.data.bottom) { p.y = this.data.bottom; }

    var t = Math.min(4, Math.max(0, (-p.y - 6) / 12));
    var i = Math.min(3, Math.floor(t));
    var f = t - i;
    this.bg.copy(this.cols[i]).lerp(this.cols[i + 1], f);
    var fogD = this.dens[i] + (this.dens[i + 1] - this.dens[i]) * f;
    if (RECORRIDO.fase === 'final') { this.bg.set('#dff5f9'); fogD = 0.012; }
    else if (RECORRIDO.fase !== 'recorrido') { this.bg.set('#0f6f8c'); fogD = 0.03; }
    var scene = this.el.object3D;
    if (scene.fog) {
      scene.fog.color.copy(this.bg);
      scene.fog.density = fogD;
    }
    var inten = this.amb[i] + (this.amb[i + 1] - this.amb[i]) * f;
    if (RECORRIDO.fase !== 'recorrido') { inten = 1; }
    POMPA_U.uClaro.value = RECORRIDO.fase === 'final' ? 1 : 0;
    POMPA_U.uFogColor.value.copy(this.bg);
    POMPA_U.uFogDens.value = fogD;
    POMPA_U.uLuz.value = Math.min(1, Math.max(0.3, inten));
    var L1 = this.ambEl && this.ambEl.getObject3D('light');
    var L2 = this.dirEl && this.dirEl.getObject3D('light');
    if (L1) { L1.intensity = inten; }
    if (L2) { L2.intensity = inten * 0.7; }

    this.acc += dt;
    if (this.acc < 120) { return; }
    this.acc = 0;
    if (SONIDO.listo) { SONIDO.actualizar(Math.min(1, Math.max(0, -p.y / 58.5))); }
    var zi = Math.min(4, Math.max(0, Math.floor(-p.y / 12)));
    var z = ZONAS[zi];
    var frac = Math.min(1, Math.max(0, (z.y0 - p.y) / 12));
    var m = Math.round(z.m0 + frac * (z.m1 - z.m0));
    if (this.hZona && this.hZona.textContent !== z.nombre) { this.hZona.textContent = z.nombre; }
    if (this.hPal && this.hPal.textContent !== z.palabra) { this.hPal.textContent = z.palabra; }
    if (this.hProf) { this.hProf.textContent = m.toLocaleString('es-UY') + ' m'; }
  }
});

// =====================================================================
// 2) DESCENDER / EMERGER: teclas E y Q, y los botones de la pantalla
// =====================================================================
AFRAME.registerComponent('dive-controls', {
  schema: { speed: { default: 3.2 } },
  init: function () {
    var self = this;
    this.kDown = false; this.kUp = false; this.bDown = false; this.bUp = false;
    window.addEventListener('keydown', function (e) {
      if (e.code === 'KeyE' || e.code === 'Space') { self.kDown = true; if (e.code === 'Space') { e.preventDefault(); } }
      if (e.code === 'KeyQ') { self.kUp = true; }
    });
    window.addEventListener('keyup', function (e) {
      if (e.code === 'KeyE' || e.code === 'Space') { self.kDown = false; }
      if (e.code === 'KeyQ') { self.kUp = false; }
    });
    function bind(id, flag) {
      var b = document.getElementById(id);
      if (!b) { return; }
      var on = function (ev) { ev.preventDefault(); self[flag] = true; };
      var off = function (ev) { ev.preventDefault(); self[flag] = false; };
      b.addEventListener('pointerdown', on);
      b.addEventListener('pointerup', off);
      b.addEventListener('pointerleave', off);
      b.addEventListener('pointercancel', off);
    }
    bind('btn-bajar', 'bDown');
    bind('btn-subir', 'bUp');
  },
  tick: function (time, dt) {
    if (RECORRIDO.fase !== 'recorrido') { return; }
    var d = ((this.kDown || this.bDown) ? 1 : 0) - ((this.kUp || this.bUp) ? 1 : 0);
    if (d) { this.el.object3D.position.y -= d * this.data.speed * Math.min(dt, 60) / 1000; }
    // no te alejás de donde están los elementos
    var pp = this.el.object3D.position, L = RECORRIDO.limites;
    pp.x = Math.max(-L.x, Math.min(L.x, pp.x));
    pp.z = Math.max(L.zMin, Math.min(L.zMax, pp.z));
    // Al empezar estás en el fondo y no se puede descender; tras subir un poco, sí.
    if (RECORRIDO.bloqueado && this.el.object3D.position.y > RECORRIDO.inicioY + 6) {
      RECORRIDO.bloqueado = false;
      document.body.classList.remove('sin-bajar');
    }
  }
});

// =====================================================================
// 3) BURBUJAS: un solo modelo (pompa translúcida) en tres formas.
//    alargada (como un cero) → zona de luz
//    intermedia              → zona crepuscular
//    esférica                → zonas oscura, abisal y hadal
//    Cada zona tiene burbujas de distintos tamaños. Al tocarlas, revientan.
// =====================================================================
var FORMAS = {
  esferica:   { sx: 1,    sy: 1,    sz: 1 },
  intermedia: { sx: 0.88, sy: 1.15, sz: 0.88 },
  alargada:   { sx: 0.66, sy: 1.2,  sz: 0.5 }
};
// Valores compartidos por todas las burbujas (los actualiza depth-fog).
var POMPA_U = {
  uT: { value: 0 },
  uFogColor: { value: new THREE.Color('#2aa9bd') },
  uFogDens: { value: 0.022 },
  uLuz: { value: 1 },
  uClaro: { value: 0 }
};

AFRAME.registerComponent('pompa', {
  schema: { forma: { default: 'esferica' }, r: { default: 0.9 } },
  init: function () {
    var d = this.data, f = FORMAS[d.forma] || FORMAS.esferica;
    this.uOp = { value: 1 };
    var mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide,
      uniforms: {
        uOp: this.uOp, uT: POMPA_U.uT, uFogColor: POMPA_U.uFogColor,
        uFogDens: POMPA_U.uFogDens, uLuz: POMPA_U.uLuz, uClaro: POMPA_U.uClaro
      },
      vertexShader: [
        'varying vec3 vN; varying vec3 vV; varying float vD;',
        'void main(){',
        '  vN = normalize(normalMatrix * normal);',
        '  vec4 mv = modelViewMatrix * vec4(position, 1.0);',
        '  vV = normalize(-mv.xyz); vD = length(mv.xyz);',
        '  gl_Position = projectionMatrix * mv;',
        '}'].join('\n'),
      fragmentShader: [
        'varying vec3 vN; varying vec3 vV; varying float vD;',
        'uniform float uT; uniform float uOp; uniform float uFogDens; uniform float uLuz; uniform float uClaro; uniform vec3 uFogColor;',
        'void main(){',
        '  vec3 N = normalize(vN); vec3 V = normalize(vV);',
        '  float f = pow(1.0 - abs(dot(N, V)), 2.4);',
        '  vec3 irid = 0.5 + 0.5 * cos(6.2831 * (vec3(0.0, 0.33, 0.67) + f * 1.1 + N.y * 0.35 + uT * 0.03));',
        '  vec3 col = mix(vec3(0.62, 0.95, 1.0), irid, 0.55);',
        '  float spec = pow(max(dot(N, normalize(vec3(-0.45, 0.65, 0.6))), 0.0), 70.0);',
        '  float spec2 = pow(max(dot(N, normalize(vec3(0.5, -0.4, 0.5))), 0.0), 40.0) * 0.35;',
        '  float a = f * 0.80 + 0.045 + spec * 0.95 + spec2;',
        '  col = (col * (0.55 + f * 0.9) + vec3(spec + spec2)) * uLuz;',
        '  col = mix(col, col * vec3(0.62, 0.82, 0.95), uClaro * (1.0 - spec * 0.8));',
        '  a = a * (1.0 + uClaro * 0.35);',
        '  float fg = 1.0 - exp(-uFogDens * uFogDens * vD * vD);',
        '  col = mix(col, uFogColor, fg);',
        '  gl_FragColor = vec4(col, clamp(a, 0.0, 1.0) * uOp * (1.0 - fg));',
        '}'].join('\n')
    });
    var m = new THREE.Mesh(new THREE.SphereGeometry(d.r, 48, 32), mat);
    m.scale.set(f.sx, f.sy, f.sz);
    this.el.setObject3D('mesh', m);
  },
  remove: function () { this.el.removeObject3D('mesh'); }
});

// Campo de burbujas de una zona: todas con la misma forma y distintos tamaños.
AFRAME.registerComponent('bubble-field', {
  schema: {
    from: { default: -1.5 }, to: { default: -11.5 }, count: { default: 24 },
    spread: { default: 9 }, zMin: { default: -14 }, zMax: { default: 2 }, seed: { default: 7 },
    forma: { default: 'esferica' }, rMin: { default: 0.18 }, rMax: { default: 0.95 }
  },
  init: function () {
    var d = this.data, r = rng(d.seed);
    for (var i = 0; i < d.count; i++) {
      var x = (r() - 0.5) * 2 * d.spread;
      var y = d.to + r() * (d.from - d.to);
      var z = d.zMin + r() * (d.zMax - d.zMin);
      var rad = d.rMin + Math.pow(r(), 1.6) * (d.rMax - d.rMin);
      this.make(x, y, z, rad, r);
    }
  },
  make: function (x, y, z, rad, r) {
    var d = this.data;
    var g = el(this.el, 'a-entity', { class: 'clickable', position: f2(x) + ' ' + f2(y) + ' ' + f2(z) });
    var b = el(g, 'a-entity', { pompa: { forma: d.forma, r: rad } });
    g.setAttribute('animation__flota', {
      property: 'position', to: f2(x) + ' ' + f2(y + 1.5 + r() * 2.5) + ' ' + f2(z),
      dir: 'alternate', loop: true, easing: 'easeInOutSine', dur: Math.round(6000 + r() * 6000)
    });
    var busy = false;
    g.addEventListener('click', function () {
      // si detrás de la burbuja hay una pantalla interactiva, el clic es para la pantalla
      var rc = g.sceneEl.components.raycaster, ints = rc ? rc.intersections : [];
      for (var q = 0; q < ints.length; q++) {
        var oe = ints[q].object && ints[q].object.el;
        if (!oe || oe === g || !oe.closest || !oe.closest('[data-int]') || ints[q].distance > 14) { continue; }
        var vis = true, o3 = oe.object3D; while (o3) { if (!o3.visible) { vis = false; } o3 = o3.parent; }
        if (vis) { oe.emit('click', {}, true); return; }
      }
      if (busy) { return; }
      busy = true;
      var u = b.components.pompa.uOp;
      g.removeAttribute('animation__pop');
      g.setAttribute('animation__pop', { property: 'scale', from: '1 1 1', to: '1.7 1.7 1.7', dur: 220, easing: 'easeOutQuad' });
      u.value = 0;
      setTimeout(function () {
        g.setAttribute('scale', '1 1 1');
        u.value = 1;
        busy = false;
      }, 2400);
    });
  }
});


// =====================================================================
// MODELOS 3D (.glb del repositorio): se centran y se escalan solos.
//   src  = nombre del archivo en el repositorio
//   size = largo de su lado más grande, en unidades de la escena
//   suelo = true → el modelo apoya su base en la posición de la entidad
// =====================================================================
AFRAME.registerComponent('modelo', {
  schema: { src: { type: 'string' }, size: { default: 1 }, suelo: { default: false }, mapa: { type: 'string', default: '' }, brillo: { default: 0.3 } },
  init: function () {
    var self = this, d = this.data;
    var url = BASE + encodeURI(d.src).replace(/\(/g, '%28').replace(/\)/g, '%29');
    this.inner = el(this.el, 'a-entity', {});
    this.inner.addEventListener('model-loaded', function () { self.ajustar(); });
    this.inner.addEventListener('model-error', function () { console.warn('No se pudo cargar el modelo: ' + d.src); });
    this.inner.setAttribute('gltf-model', url);
  },
  ajustar: function () {
    var d = this.data, root = this.inner.getObject3D('mesh');
    if (!root) { return; }
    root.updateMatrixWorld(true);
    var inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
    var box = new THREE.Box3();
    root.traverse(function (o) {
      if (o.isMesh && o.geometry) {
        if (!o.geometry.boundingBox) { o.geometry.computeBoundingBox(); }
        var b = o.geometry.boundingBox.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld));
        box.union(b);
      }
    });
    var sz = new THREE.Vector3(), c = new THREE.Vector3();
    box.getSize(sz); box.getCenter(c);
    var d2 = this.data, mapa = null;
    if (d2.mapa) {
      mapa = new THREE.TextureLoader().load(BASE + d2.mapa);
      mapa.flipY = false;
      mapa.colorSpace = THREE.SRGBColorSpace;
    }
    root.traverse(function (o) {
      if (!o.isMesh) { return; }
      (Array.isArray(o.material) ? o.material : [o.material]).forEach(function (m) {
        if (mapa && !m.map) { m.map = mapa; m.color.set('#ffffff'); }
        // un poco de brillo propio para que se vean en las zonas oscuras
        if (m.emissive) {
          if (m.map) { m.emissiveMap = m.map; m.emissive.setRGB(1, 1, 1).multiplyScalar(d2.brillo); }
          else if (m.color) { m.emissive.copy(m.color).multiplyScalar(d2.brillo); }
        }
        m.needsUpdate = true;
      });
    });
    this.dim = sz.clone(); this.el.setAttribute('data-dim', [sz.x, sz.y, sz.z].map(function (v) { return v.toFixed(2); }).join(' '));
    var k = d.size / Math.max(sz.x, sz.y, sz.z);
    this.inner.object3D.scale.setScalar(k);
    this.inner.object3D.position.set(-c.x * k, (d.suelo ? -box.min.y : -c.y) * k, -c.z * k);
  }
});

// Ceros y unos que flotan despacio.
AFRAME.registerComponent('binary-rain', {
  schema: {
    count: { default: 40 }, spread: { default: 10 }, from: { default: -0.8 }, to: { default: -11.5 },
    zMin: { default: -16 }, zMax: { default: -2 }, seed: { default: 5 }
  },
  init: function () {
    var d = this.data, r = rng(d.seed);
    for (var i = 0; i < d.count; i++) {
      var x = (r() - 0.5) * 2 * d.spread, y = d.to + r() * (d.from - d.to), z = d.zMin + r() * (d.zMax - d.zMin);
      var t = txt(this.el, r() < 0.5 ? '0' : '1',
        { width: 0.6 + r() * 1.4, color: '#e9ffff', opacity: 0.15 + r() * 0.35 }, f2(x) + ' ' + f2(y) + ' ' + f2(z));
      t.setAttribute('animation__flota', {
        property: 'position', to: f2(x) + ' ' + f2(y - 2 - r() * 3) + ' ' + f2(z),
        dir: 'alternate', loop: true, easing: 'easeInOutSine', dur: Math.round(9000 + r() * 8000)
      });
    }
  }
});

// Burbuja grande con la palabra de la zona (mismo modelo y la forma de su zona).
AFRAME.registerComponent('word-bubble', {
  schema: { word: { type: 'string' }, radius: { default: 0.95 }, color: { default: '#e9ffff' }, forma: { default: 'esferica' } },
  init: function () {
    var d = this.data, e = this.el, f = FORMAS[d.forma] || FORMAS.esferica;
    el(e, 'a-entity', { pompa: { forma: d.forma, r: d.radius } });
    // ancho útil de la burbuja y tamaño de letra para que la palabra entre
    var ancho = 2 * d.radius * f.sx * 0.86;
    var letra = Math.min(ancho / (d.word.length * 1.05), 0.2);
    var t = txt(e, d.word, { width: letra * 20, color: d.color, wrapCount: 20 }, '0 0 0');
    e.setAttribute('class', 'clickable');
    e.setAttribute('animation__flota', {
      property: 'position', to: this.up(), dir: 'alternate', loop: true, easing: 'easeInOutSine', dur: 7000
    });
    e.addEventListener('mouseenter', function () { t.setAttribute('text', 'opacity', 1); });
    e.addEventListener('mouseleave', function () { t.setAttribute('text', 'opacity', 0.85); });
    t.setAttribute('text', 'opacity', 0.85);
  },
  up: function () {
    var p = this.el.getAttribute('position');
    if (typeof p === 'string') {
      var a = p.trim().split(/\s+/).map(Number);
      p = { x: a[0], y: a[1], z: a[2] };
    }
    return f2(p.x) + ' ' + f2(p.y + 0.5) + ' ' + f2(p.z);
  }
});

// =====================================================================
// 4) CABLES: cilindros largos y finos que se cruzan y estorban
// =====================================================================
AFRAME.registerComponent('cable-field', {
  schema: {
    from: { default: -12 }, to: { default: -24 }, count: { default: 10 }, spread: { default: 12 },
    seed: { default: 1 }, color: { default: '#101820' }, thick: { default: 1 },
    minLen: { default: 6 }, maxLen: { default: 18 }
  },
  init: function () {
    var d = this.data, r = rng(d.seed);
    for (var i = 0; i < d.count; i++) {
      var len = d.minLen + r() * (d.maxLen - d.minLen);
      var rad = (0.03 + r() * 0.05) * d.thick;
      mesh(this.el, { primitive: 'cylinder', radius: rad, height: len, segmentsRadial: 6 },
        { color: d.color, roughness: 0.9, metalness: 0.2 },
        f2((r() - 0.5) * 2 * d.spread) + ' ' + f2(d.to + r() * (d.from - d.to)) + ' ' + f2(-2 - r() * 2 * d.spread),
        Math.round(r() * 180) + ' ' + Math.round(r() * 180) + ' ' + Math.round(r() * 180));
    }
  }
});

// =====================================================================
// 5) ZONA DE LUZ: pantalla con prompt, notebooks y celulares
// =====================================================================
// Pantalla con la pregunta que se escribe sola. Al dar Enter (o tocar el botón) aparece la respuesta.
AFRAME.registerComponent('prompt-screen', {
  schema: { ancho: { default: 3.4 }, alto: { default: 2.3 }, distancia: { default: 7.5 } },
  init: function () {
    var d = this.data, e = this.el, w = d.ancho, h = d.alto, self = this;
    this.el.setAttribute('data-int', '');
    this.state = 'espera';
    this.i = 0;
    this.v1 = new THREE.Vector3(); this.v2 = new THREE.Vector3();

    mesh(e, { primitive: 'plane', width: w + 0.14, height: h + 0.14 },
      { shader: 'flat', color: '#d8fbff', opacity: 0.9, transparent: true }, '0 0 -0.01');
    mesh(e, { primitive: 'plane', width: w, height: h }, { shader: 'flat', color: '#0a2a3a' });
    txt(e, 'asistente de IA', { width: 1.2, color: '#8fe3f0', align: 'left', anchor: 'left', wrapCount: 20 },
      f2(-w / 2 + 0.18) + ' ' + f2(h / 2 - 0.16) + ' 0.01');
    mesh(e, { primitive: 'plane', width: w - 0.3, height: 0.42 }, { shader: 'flat', color: '#eefcff' },
      '0 ' + f2(h / 2 - 0.5) + ' 0.005');
    this.qEl = txt(e, '', { width: w - 0.6, color: '#0a2a3a', align: 'left', anchor: 'left', wrapCount: 36 },
      f2(-(w - 0.3) / 2 + 0.15) + ' ' + f2(h / 2 - 0.5) + ' 0.012');
    this.aEl = txt(e, '', { width: w - 0.5, color: '#e9ffff', align: 'left', anchor: 'left', baseline: 'top', wrapCount: 48 },
      f2(-(w - 0.5) / 2) + ' ' + f2(h / 2 - 0.9) + ' 0.01');
    this.fEl = txt(e, TEXTOS.fuente, { width: w - 0.5, color: '#7fb5c4', opacity: 0, align: 'left', anchor: 'left', wrapCount: 60 },
      f2(-(w - 0.5) / 2) + ' ' + f2(-h / 2 + 0.16) + ' 0.01');

    this.btn = mesh(e, { primitive: 'plane', width: 0.9, height: 0.3 }, { shader: 'flat', color: '#2aa9bd' },
      '0 ' + f2(-h / 2 + 0.4) + ' 0.02');
    txt(this.btn, 'ENTER', { width: 0.7, color: '#ffffff', wrapCount: 8 }, '0 0 0.01');
    this.btn.object3D.visible = false;
    this.btn.addEventListener('click', function () { self.enter(); });
    window.addEventListener('keydown', function (ev) { if (ev.code === 'Enter') { self.enter(); } });
  },
  begin: function () {
    var self = this;
    if (this.state !== 'espera') { return; }
    this.state = 'escribiendo';
    typeInto(this.qEl, TEXTOS.pregunta, 55, function () {
      self.state = 'listo';
      self.btn.object3D.visible = true;
      self.btn.setAttribute('class', 'clickable');
      self.btn.setAttribute('animation__late', {
        property: 'scale', to: '1.12 1.12 1', dir: 'alternate', loop: true, dur: 700, easing: 'easeInOutSine'
      });
    });
  },
  enter: function () {
    var self = this;
    if (this.state !== 'listo') { return; }
    this.state = 'respondiendo';
    this.btn.removeAttribute('animation__late');
    this.btn.removeAttribute('class');
    this.btn.object3D.visible = false;
    var r = TEXTOS.respuestas[this.i % TEXTOS.respuestas.length]; this.i++;
    typeInto(this.aEl, r, 22, function () {
      self.state = 'fin';
      self.fEl.setAttribute('text', 'opacity', 0.8);
      // se lee unos segundos y la pantalla vuelve a la pregunta
      setTimeout(function () {
        self.aEl.setAttribute('text', 'value', '');
        self.fEl.setAttribute('text', 'opacity', 0);
        self.btn.object3D.visible = true;
        self.btn.object3D.scale.set(1, 1, 1);
        self.btn.setAttribute('class', 'clickable');
        self.btn.setAttribute('animation__late', { property: 'scale', to: '1.12 1.12 1', dir: 'alternate', loop: true, dur: 700, easing: 'easeInOutSine' });
        self.state = 'listo';
      }, tiempoLectura(r));
    });
  },
  tick: function () {
    if (this.state !== 'espera') { return; }
    var cam = document.querySelector('#cam');
    if (!cam) { return; }
    this.el.object3D.getWorldPosition(this.v1);
    cam.object3D.getWorldPosition(this.v2);
    if (this.v1.distanceTo(this.v2) < this.data.distancia) { this.begin(); }
  }
});

AFRAME.registerComponent('laptop', {
  schema: { tint: { default: '#9fe8f4' }, texto: { default: '' } },
  init: function () {
    var d = this.data, e = this.el;
    mesh(e, { primitive: 'box', width: 1.5, height: 0.06, depth: 1.0 }, { color: '#2a3942', roughness: 0.5, metalness: 0.6 });
    mesh(e, { primitive: 'box', width: 1.2, height: 0.01, depth: 0.5 }, { color: '#1a262d', roughness: 0.8 }, '0 0.035 0.12');
    var s = el(e, 'a-entity', { position: '0 0.52 -0.5', rotation: '-12 0 0' });
    mesh(s, { primitive: 'box', width: 1.5, height: 0.98, depth: 0.04 }, { color: '#2a3942', roughness: 0.5, metalness: 0.6 });
    mesh(s, { primitive: 'plane', width: 1.38, height: 0.86 }, { shader: 'flat', color: d.tint, opacity: 0.9, transparent: true }, '0 0 0.022');
    if (d.texto) { txt(s, d.texto, { width: 1.2, color: '#06323d', wrapCount: 22 }, '0 0 0.03'); }
  }
});

AFRAME.registerComponent('phone', {
  schema: { n: { default: 0 }, tint: { default: '#bff6ff' } },
  init: function () {
    var d = this.data, e = this.el;
    mesh(e, { primitive: 'box', width: 0.42, height: 0.86, depth: 0.045 }, { color: '#0f1d25', roughness: 0.4, metalness: 0.5 });
    mesh(e, { primitive: 'plane', width: 0.37, height: 0.78 }, { shader: 'flat', color: d.tint, opacity: 0.9, transparent: true }, '0 0 0.024');
    txt(e, TEXTOS.celulares[d.n % TEXTOS.celulares.length], { width: 0.34, color: '#06323d', wrapCount: 14 }, '0 0.2 0.03');
    for (var i = 0; i < 3; i++) {
      mesh(e, { primitive: 'plane', width: 0.28 - i * 0.05, height: 0.025 }, { shader: 'flat', color: '#3b8aa0' }, '0 ' + f2(0.04 - i * 0.07) + ' 0.03');
    }
    e.setAttribute('animation__gira', {
      property: 'rotation', from: '0 -18 0', to: '0 18 0', dir: 'alternate', loop: true, easing: 'easeInOutSine', dur: 9000 + d.n * 1500
    });
  }
});

// =====================================================================
// 6) ZONA CREPUSCULAR: buscador y miniaturas de video
// =====================================================================
AFRAME.registerComponent('search-panel', {
  init: function () {
    var e = this.el, w = 3.8, h = 2.8;
    mesh(e, { primitive: 'plane', width: w, height: h }, { shader: 'flat', color: '#06202c', opacity: 0.9, transparent: true });
    mesh(e, { primitive: 'plane', width: w - 0.3, height: 0.36 }, { shader: 'flat', color: '#d9f4f8' }, '0 ' + f2(h / 2 - 0.33) + ' 0.01');
    txt(e, TEXTOS.buscador, { width: w - 0.8, color: '#0a2a3a', align: 'left', anchor: 'left', wrapCount: 30 },
      f2(-w / 2 + 0.3) + ' ' + f2(h / 2 - 0.33) + ' 0.02');
    txt(e, 'Muchísimos resultados (0,3 segundos)', { width: 2.4, color: '#7fb5c4', align: 'left', anchor: 'left', wrapCount: 44 },
      f2(-w / 2 + 0.2) + ' ' + f2(h / 2 - 0.7) + ' 0.01');
    for (var i = 0; i < TEXTOS.resultados.length; i++) {
      var y = h / 2 - 1.1 - i * 0.52;
      txt(e, TEXTOS.resultados[i], { width: w - 0.5, color: '#8fe3f0', align: 'left', anchor: 'left', wrapCount: 52 },
        f2(-w / 2 + 0.2) + ' ' + f2(y) + ' 0.01');
      mesh(e, { primitive: 'plane', width: 2.6 - i * 0.2, height: 0.05 }, { shader: 'flat', color: '#2c6f86' }, f2(-w / 2 + 0.2 + (2.6 - i * 0.2) / 2) + ' ' + f2(y - 0.16) + ' 0.01');
      mesh(e, { primitive: 'plane', width: 2.0 - i * 0.15, height: 0.05 }, { shader: 'flat', color: '#1f5163' }, f2(-w / 2 + 0.2 + (2.0 - i * 0.15) / 2) + ' ' + f2(y - 0.26) + ' 0.01');
    }
  }
});

AFRAME.registerComponent('video-thumb', {
  schema: { n: { default: 0 } },
  init: function () {
    var e = this.el, v = TEXTOS.videos[this.data.n % TEXTOS.videos.length];
    var frame = mesh(e, { primitive: 'plane', width: 2.4, height: 1.35 }, { shader: 'flat', color: '#071c27' });
    mesh(e, { primitive: 'circle', radius: 0.3, segments: 24 }, { shader: 'flat', color: '#ffffff', opacity: 0.25, transparent: true }, '0 0.1 0.01');
    mesh(e, { primitive: 'triangle' }, { shader: 'flat', color: '#ffffff', opacity: 0.8, transparent: true }, '0.02 0.1 0.02', '0 0 -90', { scale: '0.3 0.3 0.3' });
    mesh(e, { primitive: 'plane', width: 2.4, height: 0.3 }, { shader: 'flat', color: '#0b2f40', opacity: 0.9, transparent: true }, '0 -0.525 0.01');
    txt(e, v.titulo, { width: 2.0, color: '#bff6ff', align: 'left', anchor: 'left', wrapCount: 40 }, '-1.12 -0.525 0.02');
    mesh(e, { primitive: 'plane', width: 0.42, height: 0.16 }, { shader: 'flat', color: '#000000', opacity: 0.7, transparent: true }, '0.95 -0.28 0.02');
    txt(e, v.dur, { width: 0.36, color: '#ffffff', wrapCount: 6 }, '0.95 -0.28 0.03');
    mesh(e, { primitive: 'plane', width: 2.4, height: 0.04 }, { shader: 'flat', color: '#2c6f86' }, '0 -0.66 0.02');
    e.setAttribute('class', 'clickable');
    e.addEventListener('mouseenter', function () { frame.setAttribute('material', 'color', '#14788f'); });
    e.addEventListener('mouseleave', function () { frame.setAttribute('material', 'color', '#071c27'); });
  }
});

// =====================================================================
// 7) ZONA OSCURA: computadora vieja, CD y disquete (objetos genéricos)
// =====================================================================
AFRAME.registerComponent('crt', {
  init: function () {
    var e = this.el;
    mesh(e, { primitive: 'box', width: 1.5, height: 1.25, depth: 1.3 }, { color: '#8a8570', roughness: 1 });
    mesh(e, { primitive: 'box', width: 1.3, height: 1.0, depth: 0.05 }, { color: '#6f6a58', roughness: 1 }, '0 0.02 0.66');
    mesh(e, { primitive: 'plane', width: 1.1, height: 0.82 }, { shader: 'flat', color: '#1ca89a', opacity: 0.85, transparent: true }, '0 0.02 0.7');
    txt(e, 'ENCARTA', { width: 1.3, color: '#04201e', wrapCount: 12 }, '0 0.1 0.71');
    txt(e, 'CD-ROM', { width: 0.7, color: '#04201e', opacity: 0.7, wrapCount: 10 }, '0 -0.12 0.71');
    mesh(e, { primitive: 'box', width: 1.3, height: 0.18, depth: 0.9 }, { color: '#7d7866', roughness: 1 }, '0 -0.7 0.1');
    mesh(e, { primitive: 'box', width: 1.3, height: 0.06, depth: 0.45 }, { color: '#7d7866', roughness: 1 }, '0 -0.88 1.1', '-6 0 0');
    mesh(e, { primitive: 'box', width: 0.14, height: 0.05, depth: 0.22 }, { color: '#7d7866', roughness: 1 }, '0.95 -0.9 1.1');
  }
});

AFRAME.registerComponent('cd-disc', {
  init: function () {
    var e = this.el;
    var d = el(e, 'a-entity', {
      animation__gira: { property: 'rotation', from: '0 0 0', to: '0 360 0', dur: 14000, loop: true, easing: 'linear' }
    });
    mesh(d, { primitive: 'cylinder', radius: 0.6, height: 0.02, segmentsRadial: 36 }, { color: '#c9d3d6', metalness: 0.9, roughness: 0.3 });
    mesh(d, { primitive: 'cylinder', radius: 0.12, height: 0.03, segmentsRadial: 24 }, { color: '#0a1c26', roughness: 1 });
  }
});

AFRAME.registerComponent('disquete', {
  init: function () {
    var e = this.el;
    mesh(e, { primitive: 'box', width: 0.5, height: 0.5, depth: 0.03 }, { color: '#1d2d36', roughness: 0.6 });
    mesh(e, { primitive: 'plane', width: 0.34, height: 0.2 }, { color: '#9fb0b0', roughness: 1 }, '0 0.1 0.017');
    mesh(e, { primitive: 'plane', width: 0.26, height: 0.14 }, { color: '#2c3a40', roughness: 1 }, '0 -0.16 0.017');
  }
});

// =====================================================================
// 8) ZONA ABISAL: libros enmohecidos (con las tapas de Charoná)
// =====================================================================
AFRAME.registerComponent('book', {
  schema: {
    w: { default: 0.8 }, h: { default: 1.2 }, t: { default: 0.22 }, color: { default: '#3d4a2c' },
    cover: { default: '' }, title: { default: '' }, mold: { default: 4 }, seed: { default: 1 }
  },
  init: function () {
    var d = this.data, r = rng(d.seed * 7919 + 13), e = this.el;
    var cov = d.cover ? COVERS[d.cover] : null;
    var w = cov ? d.h * cov.ratio : d.w;
    mesh(e, { primitive: 'box', width: w, height: d.h, depth: d.t }, { color: d.color, roughness: 1, metalness: 0 });
    var zf = d.t / 2 + 0.02;
    if (cov) {
      mesh(e, { primitive: 'plane', width: w * 0.985, height: d.h * 0.985 },
        { shader: 'flat', src: cov.src, color: '#a9b8a6', side: 'double' }, '0 0 ' + f2(zf));
    } else if (d.title) {
      mesh(e, { primitive: 'plane', width: w * 0.72, height: d.h * 0.13 },
        { color: '#1b2418', roughness: 1, opacity: 0.6, transparent: true }, '0 ' + f2(d.h * 0.18) + ' ' + f2(zf));
      txt(e, d.title, { width: w * 0.68, color: '#aab596', opacity: 0.7, wrapCount: 11 }, '0 ' + f2(d.h * 0.18) + ' ' + f2(zf + 0.004));
    }
    for (var i = 0; i < d.mold; i++) {
      var rad = 0.05 + r() * 0.16 * Math.min(w, d.h);
      mesh(e, { primitive: 'circle', radius: rad, segments: 10 },
        { color: '#12200f', opacity: 0.5, transparent: true, roughness: 1, side: 'double' },
        f2((r() - 0.5) * w * 0.9) + ' ' + f2((r() - 0.5) * d.h * 0.9) + ' ' + f2(zf + 0.015));
    }
  }
});

AFRAME.registerComponent('book-pile', {
  schema: { count: { default: 44 }, rMin: { default: 5.2 }, rMax: { default: 17 }, floor: { default: -47 }, seed: { default: 3 } },
  init: function () {
    var d = this.data, r = rng(d.seed), e = this.el;
    var titles = ['Diccionario', 'Enciclopedia', 'Atlas', 'Tomo II', 'Lecturas', 'Historia', 'Matemática', 'Geografía'];
    var colors = ['#3d4a2c', '#4a3b25', '#2b3a38', '#5a4a2e', '#33402f', '#3a2f2a'];
    for (var i = 0; i < d.count; i++) {
      var a = r() * Math.PI * 2, rad = d.rMin + r() * (d.rMax - d.rMin);
      var x = Math.cos(a) * rad, z = Math.sin(a) * rad;
      var h = 0.7 + r() * 0.9, w = 0.5 + r() * 0.5, t = 0.15 + r() * 0.3;
      var lying = r() < 0.3;
      var y = lying ? d.floor + t / 2 : d.floor + h / 2 - r() * 0.15;
      var rot = lying
        ? '-90 ' + Math.round(r() * 360) + ' 0'
        : Math.round(r() * 12 - 6) + ' ' + Math.round(r() * 360) + ' ' + Math.round(r() * 20 - 10);
      el(e, 'a-entity', {
        book: { w: w, h: h, t: t, color: colors[Math.floor(r() * colors.length)], title: titles[Math.floor(r() * titles.length)], mold: 2 + Math.floor(r() * 4), seed: i + 1 },
        position: f2(x) + ' ' + f2(y) + ' ' + f2(z), rotation: rot
      });
    }
  }
});

// =====================================================================
// 9) ZONA HADAL: libros cortados, hojas sueltas y el texto del Proyecto Panamá
// =====================================================================
// Textura de hojas de libro (líneas finas, color beige).
function paginasTextura() {
  if (paginasTextura.url) { return paginasTextura.url; }
  var c = document.createElement('canvas'); c.width = 64; c.height = 128;
  var g = c.getContext('2d');
  g.fillStyle = '#ddd2ad'; g.fillRect(0, 0, 64, 128);
  for (var y = 0; y < 128; y += 4) { g.fillStyle = (y % 16 === 0) ? '#b3a578' : '#c7ba92'; g.fillRect(0, y, 64, 1.6); }
  paginasTextura.url = c.toDataURL('image/png');
  return paginasTextura.url;
}

// Cada libro: tapa de atrás, bloque de hojas beige cortado limpio, lomo arrancado al costado
// (con bandas doradas) y la tapa de adelante levantada o caída.
AFRAME.registerComponent('cut-books', {
  schema: { count: { default: 28 }, floor: { default: -60.5 }, rMin: { default: 2.5 }, rMax: { default: 14 }, seed: { default: 41 } },
  init: function () {
    var d = this.data, r = rng(d.seed), e = this.el, tex = paginasTextura();
    var colors = ['#3d4a2c', '#5a3a2a', '#2f4a4a', '#6a5532', '#4a2f36', '#3a3f55'];
    for (var i = 0; i < d.count; i++) {
      var a = r() * Math.PI * 2, rad = d.rMin + r() * (d.rMax - d.rMin);
      var g = el(e, 'a-entity', {
        position: f2(Math.cos(a) * rad) + ' ' + d.floor + ' ' + f2(Math.sin(a) * rad),
        rotation: '0 ' + Math.round(r() * 360) + ' 0'
      });
      var w = 0.6 + r() * 0.3, dd = 0.85 + r() * 0.3, hh = 0.16 + r() * 0.22;
      var col = colors[Math.floor(r() * colors.length)];
      var cubierta = { color: col, roughness: 1, emissive: col, emissiveIntensity: 0.15 };
      // tapa de atrás
      mesh(g, { primitive: 'box', width: w * 1.04, height: 0.025, depth: dd * 1.04 }, cubierta, '0 0.0125 0');
      // bloque de hojas (cortado limpio)
      mesh(g, { primitive: 'box', width: w * 0.96, height: hh, depth: dd * 0.97 },
        { src: tex, repeat: '1 ' + f2(hh / 0.2), color: '#ffffff', roughness: 1, emissive: '#d9ca9c', emissiveIntensity: 0.28 },
        '0.01 ' + f2(0.025 + hh / 2) + ' 0');
      // hojas de arriba, un poco desparejas
      for (var k = 0; k < 3; k++) {
        mesh(g, { primitive: 'box', width: w * (0.9 - k * 0.02), height: 0.006, depth: dd * (0.92 - k * 0.02) },
          { color: '#e6dcbc', roughness: 1, emissive: '#d9ca9c', emissiveIntensity: 0.3 },
          f2((r() - 0.5) * 0.05) + ' ' + f2(0.025 + hh + 0.003 + k * 0.007) + ' ' + f2((r() - 0.5) * 0.05),
          '0 ' + Math.round((r() - 0.5) * 14) + ' 0');
      }
      // lomo arrancado, caído al costado, con bandas doradas
      var sp = el(g, 'a-entity', {
        position: f2(-w / 2 - 0.1 - r() * 0.25) + ' ' + f2(0.025 + (hh + 0.05) / 2) + ' ' + f2((r() - 0.5) * 0.3),
        rotation: '0 ' + Math.round((r() - 0.5) * 40) + ' 0'
      });
      mesh(sp, { primitive: 'box', width: 0.075, height: hh + 0.05, depth: dd * 1.04 }, cubierta);
      [-0.3, 0, 0.3].forEach(function (z) {
        mesh(sp, { primitive: 'box', width: 0.081, height: hh + 0.056, depth: 0.025 },
          { color: '#c9b36a', roughness: 0.7, emissive: '#c9b36a', emissiveIntensity: 0.25 }, '0 0 ' + f2(z * dd));
      });
      // tapa de adelante: levantada, torcida o caída al costado
      var lev = r();
      mesh(g, { primitive: 'box', width: w * 1.04, height: 0.025, depth: dd * 1.04 }, cubierta,
        f2(0.25 + r() * 0.7) + ' ' + f2(lev < 0.5 ? 0.04 + r() * 0.35 : 0.0125) + ' ' + f2((r() - 0.5) * 0.7),
        (lev < 0.5 ? Math.round(10 + r() * 40) : 0) + ' ' + Math.round(r() * 360) + ' ' + (lev < 0.5 ? Math.round(r() * 25) : 0));
    }
    // hojas sueltas en el suelo
    for (var j = 0; j < 70; j++) {
      var a2 = r() * Math.PI * 2, r2 = 1.5 + r() * (d.rMax + 3);
      mesh(e, { primitive: 'plane', width: 0.3, height: 0.4 },
        { color: '#e0d6b6', roughness: 1, side: 'double', emissive: '#d9ca9c', emissiveIntensity: 0.25 },
        f2(Math.cos(a2) * r2) + ' ' + f2(d.floor + 0.012 + j * 0.0008) + ' ' + f2(Math.sin(a2) * r2),
        '-90 ' + Math.round(r() * 360) + ' 0');
    }
  }
});

// Hojas que flotan suspendidas, como residuos en el agua.
AFRAME.registerComponent('falling-pages', {
  schema: { count: { default: 48 }, top: { default: -49 }, bottom: { default: -59 }, spread: { default: 12 }, seed: { default: 17 } },
  init: function () {
    var d = this.data, r = rng(d.seed);
    for (var i = 0; i < d.count; i++) {
      var x = (r() - 0.5) * 2 * d.spread, y = d.bottom + r() * (d.top - d.bottom), z = (r() - 0.5) * 2 * d.spread - 4;
      var p = mesh(this.el, { primitive: 'plane', width: 0.25, height: 0.33 },
        { color: '#e0d6b6', roughness: 1, opacity: 0.75, transparent: true, side: 'double', emissive: '#d9ca9c', emissiveIntensity: 0.25 },
        f2(x) + ' ' + f2(y) + ' ' + f2(z), Math.round(r() * 360) + ' ' + Math.round(r() * 360) + ' ' + Math.round(r() * 360));
      p.setAttribute('animation__flota', {
        property: 'position', to: f2(x) + ' ' + f2(y - 0.5 - r() * 0.8) + ' ' + f2(z),
        dir: 'alternate', loop: true, easing: 'easeInOutSine', dur: Math.round(5000 + r() * 6000)
      });
      p.setAttribute('animation__gira', {
        property: 'rotation', to: Math.round(r() * 360) + ' ' + Math.round(r() * 360) + ' ' + Math.round(r() * 360),
        dir: 'alternate', loop: true, easing: 'easeInOutSine', dur: Math.round(12000 + r() * 12000)
      });
    }
  }
});

AFRAME.registerComponent('panama-texto', {
  init: function () {
    var e = this.el;
    txt(e, TEXTOS.panamaTitulo, { width: 5.2, color: '#9ff6ff', opacity: 1, wrapCount: 20 }, '0 1.25 0');
    txt(e, TEXTOS.panamaCita, { width: 5.4, color: '#ffffff', opacity: 1, wrapCount: 38 }, '0 0 0');
    if (TEXTOS.panamaPie) txt(e, TEXTOS.panamaPie, { width: 4.4, color: '#c4e6ee', opacity: 0.9, wrapCount: 46 }, '0 -1.15 0');
  }
});

// Superficie del agua vista desde abajo: reflejos de luz dibujados con código
// (sin imágenes), que se apagan a medida que se desciende.
function dibujarReflejos(canvas, seed, base) {
  var S = canvas.width, ctx = canvas.getContext('2d'), r = rng(seed);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, S, S);
  var blobs = [], lines = [], i;
  for (i = 0; i < 70; i++) { blobs.push([r() * S, r() * S, 8 + r() * 34, 0.08 + r() * 0.16]); }
  for (i = 0; i < 90; i++) {
    var x = r() * S, y = r() * S;
    lines.push([x, y, x + (r() - 0.5) * 90, y + (r() - 0.5) * 90, x + (r() - 0.5) * 90, y + (r() - 0.5) * 90,
      x + (r() - 0.5) * 120, y + (r() - 0.5) * 120, 0.12 + r() * 0.3, 0.8 + r() * 1.8]);
  }
  for (var dx = -S; dx <= S; dx += S) {
    for (var dy = -S; dy <= S; dy += S) {
      ctx.save(); ctx.translate(dx, dy);
      blobs.forEach(function (b) {
        var g = ctx.createRadialGradient(b[0], b[1], 0, b[0], b[1], b[2]);
        g.addColorStop(0, 'rgba(255,255,255,' + b[3] + ')');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g;
        ctx.fillRect(b[0] - b[2], b[1] - b[2], b[2] * 2, b[2] * 2);
      });
      lines.forEach(function (l) {
        ctx.beginPath(); ctx.moveTo(l[0], l[1]);
        ctx.bezierCurveTo(l[2], l[3], l[4], l[5], l[6], l[7]);
        ctx.strokeStyle = 'rgba(255,255,255,' + l[8] + ')';
        ctx.lineWidth = l[9]; ctx.stroke();
      });
      ctx.restore();
    }
  }
}

AFRAME.registerComponent('superficie', {
  init: function () {
    var self = this;
    this.capas = [];
    [['tex-agua-a', 31, '#5fd0e0', '12 12', 0.62, 1], ['tex-agua-b', 77, '#3fb8cb', '7 7', 0.35, -1]].forEach(function (c, i) {
      var cv = document.createElement('canvas');
      cv.width = cv.height = 256; cv.id = c[0]; cv.style.display = 'none';
      document.body.appendChild(cv);
      dibujarReflejos(cv, c[1], c[2]);
      var m = mesh(self.el, { primitive: 'plane', width: 300, height: 300 },
        { shader: 'flat', src: '#' + c[0], repeat: c[3], opacity: c[4], transparent: true, side: 'double', fog: false },
        '0 ' + (-0.02 * i) + ' 0', '90 0 ' + (i * 30));
      self.capas.push({ el: m, base: c[4], dir: c[5] });
    });
  },
  tick: function (time, dt) {
    var cam = document.querySelector('#cam');
    if (!cam) { return; }
    var k = Math.min(1, Math.max(0, 1 - (-cam.object3D.position.y) / 16));
    this.capas.forEach(function (c) {
      var mesh3 = c.el.getObject3D('mesh');
      if (!mesh3 || !mesh3.material) { return; }
      mesh3.visible = k > 0.01;
      mesh3.material.opacity = c.base * k;
      if (mesh3.material.map) { mesh3.material.map.offset.x += c.dir * dt * 0.00002; mesh3.material.map.offset.y += dt * 0.000012; }
    });
  }
});


// =====================================================================
// TELE DE LA SUPERFICIE: aparece al llegar arriba. Al tocarla reproduce el video dentro del mar.
// =====================================================================
AFRAME.registerComponent('tele-final', {
  init: function () {
    var self = this, e = this.el;
    this.el.setAttribute('data-int', '');
    this.estado = 'espera';
    this.k = 0;
    this.camEl = null;
    var raiz = this.raiz = el(e, 'a-entity', { scale: '1 1 1' });
    // televisor moderno: panel plano y fino, marco mínimo, pie delgado
    var SW = 3.4, SH = 1.9125;
    this.SW = SW; this.SH = SH;
    mesh(raiz, { primitive: 'box', width: SW + 0.1, height: SH + 0.1, depth: 0.07 }, { color: '#0d1114', roughness: 0.25, metalness: 0.7 }, '0 0 0.0');
    mesh(raiz, { primitive: 'box', width: SW + 0.02, height: SH + 0.02, depth: 0.02 }, { color: '#020405', roughness: 0.15, metalness: 0.4 }, '0 0 0.04');
    mesh(raiz, { primitive: 'box', width: 0.5, height: 0.06, depth: 0.045 }, { color: '#1b2227', roughness: 0.3, metalness: 0.8 }, '0 ' + f2(-SH / 2 - 0.07) + ' 0.035');
    mesh(raiz, { primitive: 'sphere', radius: 0.018 }, { shader: 'flat', color: '#7fe9ff' }, f2(SW / 2 - 0.12) + ' ' + f2(-SH / 2 - 0.07) + ' 0.065');
    mesh(raiz, { primitive: 'box', width: 0.34, height: 0.5, depth: 0.05 }, { color: '#151a1e', roughness: 0.3, metalness: 0.8 }, '0 ' + f2(-SH / 2 - 0.3) + ' -0.07');
    mesh(raiz, { primitive: 'box', width: 1.5, height: 0.04, depth: 0.55 }, { color: '#151a1e', roughness: 0.3, metalness: 0.8 }, '0 ' + f2(-SH / 2 - 0.57) + ' -0.07');
    // pantalla (clic = reproducir)
    this.pantalla = mesh(raiz, { primitive: 'plane', width: SW, height: SH }, { shader: 'flat', color: '#07262f' }, '0 0 0.052', null, { class: 'clickable' });
    this.circulo = mesh(raiz, { primitive: 'circle', radius: 0.42, segments: 48 }, { shader: 'flat', color: '#e9ffff', opacity: 0.92, transparent: true }, '0 0 0.056');
    this.triangulo = mesh(raiz, { primitive: 'triangle', vertexA: '-0.13 0.24 0', vertexB: '-0.13 -0.24 0', vertexC: '0.27 0 0' }, { shader: 'flat', color: '#07262f' }, '0.02 0 0.06');
    this.circulo.setAttribute('animation', 'property: scale; from: 1 1 1; to: 1.12 1.12 1.12; dir: alternate; loop: true; dur: 1500; easing: easeInOutSine');
    this.msg = txt(raiz, '', { width: 3, color: '#e9ffff', wrapCount: 34 }, '0 -0.7 0.06');

    // video
    var v = this.video = document.createElement('video');
    v.crossOrigin = 'anonymous'; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'none'; v.loop = false;
    this.cargado = false;
    v.addEventListener('ended', function () { self.terminoVideo(); });
    v.addEventListener('error', function () { self.falloVideo(); });
    v.addEventListener('loadedmetadata', function () { self.ajustar(); });
    var tex = this.tex = new THREE.VideoTexture(v);
    if (THREE.SRGBColorSpace) { tex.colorSpace = THREE.SRGBColorSpace; }
    this.pelicula = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, fog: false }));
    this.pelicula.position.set(0, 0, 0.057);
    this.pelicula.visible = false;
    raiz.object3D.add(this.pelicula);

    raiz.addEventListener('click', function () { self.toque(); });
    e.object3D.visible = false;
    this.el.object3D.scale.set(0.01, 0.01, 0.01);
    FIN.tele = this;
  },
  ajustar: function () {
    var v = this.video; if (!v.videoWidth) { return; }
    var r = v.videoWidth / v.videoHeight, w = this.SW, h = this.SW / r;
    if (h > this.SH) { h = this.SH; w = this.SH * r; }
    this.pelicula.scale.set(w / this.SW, h / this.SH, 1);
  },
  cargar: function () {
    if (this.cargado || !VIDEO.archivo) { return; }
    this.cargado = true;
    this.video.src = urlAudio(VIDEO.archivo);
    this.video.preload = 'auto';
    this.video.load();
  },
  toque: function () {
    if (this.k < 0.95 || RECORRIDO.fase !== 'recorrido') { return; }
    if (this.estado === 'espera') { this.reproducir(); }
    else if (this.estado === 'reproduciendo') { this.video.pause(); this.estado = 'pausa'; }
    else if (this.estado === 'pausa') { this.video.play(); this.estado = 'reproduciendo'; }
  },
  mostrarIcono: function (si) {
    this.circulo.object3D.visible = si; this.triangulo.object3D.visible = si;
    this.pantalla.object3D.visible = true;
  },
  reproducir: function () {
    var self = this;
    this.cargar();
    this.estado = 'reproduciendo';
    this.msg.setAttribute('text', 'value', '');
    this.mostrarIcono(false);
    this.pelicula.visible = true;
    this.video.currentTime = 0;
    var pr = this.video.play(); if (pr && pr.catch) { pr.catch(function () { self.falloVideo(); }); }
    this.raiz.removeAttribute('animation__tam');
    this.raiz.setAttribute('animation__tam', { property: 'scale', to: '1.4 1.4 1.4', dur: 1000, easing: 'easeInOutQuad' });
    this.video.muted = !!SONIDO.mudo;
    SONIDO.duck = 0; if (SONIDO.listo) { SONIDO.actualizar(SONIDO.t); }
  },
  falloVideo: function () {
    if (this.estado === 'espera') { return; }
    var self = this;
    this.estado = 'error';
    this.pelicula.visible = false;
    this.msg.setAttribute('text', 'value', 'El video todavía no está disponible');
    setTimeout(function () { self.terminoVideo(); }, 2500);
  },
  terminoVideo: function () {
    this.estado = 'fin';
    SONIDO.duck = 1; if (SONIDO.listo) { SONIDO.actualizar(SONIDO.t); }
    var o = document.getElementById('fin-video'); if (o) { o.classList.add('visible'); }
  },
  seguir: function () {
    var o = document.getElementById('fin-video'); if (o) { o.classList.remove('visible'); }
    this.volverAEsperar();
  },
  volverAEsperar: function () {
    this.estado = 'espera';
    try { this.video.pause(); } catch (x) {}
    this.pelicula.visible = false;
    this.msg.setAttribute('text', 'value', '');
    this.mostrarIcono(true);
    this.raiz.removeAttribute('animation__tam');
    this.raiz.setAttribute('animation__tam', { property: 'scale', to: '1 1 1', dur: 900, easing: 'easeInOutQuad' });
    SONIDO.duck = 1; if (SONIDO.listo) { SONIDO.actualizar(SONIDO.t); }
  },
  reiniciar: function () {
    var o = document.getElementById('fin-video'); if (o) { o.classList.remove('visible'); }
    this.volverAEsperar();
    this.raiz.removeAttribute('animation__tam');
    this.raiz.object3D.scale.set(1, 1, 1);
    this.raiz.setAttribute('scale', '1 1 1');
  },
  tick: function () {
    if (!this.camEl) { this.camEl = document.querySelector('#cam'); if (!this.camEl) { return; } }
    var y = this.camEl.object3D.position.y;
    // aparece (crece) entre 10 y 4 unidades bajo la superficie
    var k = Math.min(1, Math.max(0, (y + 10) / 6));
    if (RECORRIDO.fase !== 'recorrido') { k = 0; }
    this.k = k;
    var vis = k > 0.01;
    if (this.el.object3D.visible !== vis) { this.el.object3D.visible = vis; }
    var q = 0.01 + 0.99 * (k * k * (3 - 2 * k));
    this.el.object3D.scale.set(q, q, q);
    if (k > 0.5) { this.cargar(); }
    if (this.estado === 'reproduciendo' && y < -14) { /* si te alejás, el video sigue */ }
  }
});


// =====================================================================
// INTERACCIONES: la misma pregunta, otra fuente cada vez que se toca la pantalla
// =====================================================================
function tiempoLectura(t) { return Math.min(14000, 4200 + t.length * 55); }

// símbolo de play (indica que se puede tocar)
function iconoPlay(parent, r, cCirculo, cTriangulo, pos, tocable) {
  var g = el(parent, 'a-entity', { position: pos || '0 0 0' });
  var ex = tocable ? { class: 'clickable' } : null;
  mesh(g, { primitive: 'circle', radius: r, segments: 40 }, { shader: 'flat', color: cCirculo, opacity: 0.92, transparent: true }, '0 0 0', null, ex);
  mesh(g, { primitive: 'triangle', vertexA: f2(-r * 0.3) + ' ' + f2(r * 0.55) + ' 0', vertexB: f2(-r * 0.3) + ' ' + f2(-r * 0.55) + ' 0', vertexC: f2(r * 0.62) + ' 0 0' },
    { shader: 'flat', color: cTriangulo }, '0 0 0.004', null, ex);
  g.setAttribute('animation', 'property: scale; from: 1 1 1; to: 1.12 1.12 1.12; dir: alternate; loop: true; dur: 1500; easing: easeInOutSine');
  return g;
}
// mano ilustrada (imagen con fondo transparente) que invita a tocar
var MANO_IMG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAggAAAEFCAMAAACxVO8SAAABgFBMVEXo39nUpZqnalevaFKeTzf96NrGb1KcOx+oTC+2nZLoy7WzUjGRNx382Mb91sPHd17Kknj8yLF6KBWaUzr9xKzHa0lVVQDis561lnd/PxjEXjvEXDjNhm38xKuzX0W04ef/ewA/BgBvFgT//3/ZhGIA//++g2zZoo9VVVXQsNf3tZoAAP8A/wC/Pyp///+HLxZ4NSd/AH+8gWz/AP/AXTwAAAD90r7908D9wqj6tJf8vqP1q46IJwz+/v6tSCezVjXSh2r/AACVNBfMdlbnl3h/AAB4GwO2ZkrGaEb+49OjOhjXk3iRNBmZRSuGKhF/f39VAAB8IgrDWjWURzGNOyXappB/fwCqZlKONBusQh3jjGuPOiKVRC3//wCuZk+SPCPVm4OweWmBHQOVSDOtSCf/f3+qAACrXEKqVDivVDamSSzpnoCoSCmqVVXHYTzKfWG4clmbWEWqVQDJh2/PpJR7JQ+KOye6eWO4hXO2h3aHLRSqVzzSua7/qqrv19CpWkS9ON58AAAAgHRSTlMUGyldY/Fi1KsVGNubXqEuHV6tMqKXA/QWBKrRUM+PBwIE2wL+Af1UAwyWAQEEAmhoAkkBewD+/v7+/v76A/z+/gH8/v4C+/7+/vz+0P7SAgP2/HGR/QIwsv3+q48BS/79K/5W0AID/nCNkf6yA/79/U4DLhfPdf0pF7VUEwMUUWrj2kMAAEQHSURBVHja7X2HfxvHtTVAUl3vSbHi7th5jpO85LWv7czubMUCBECwib039V4sybKK5X/9uzPb7szOAgs2UBTml9gSCRZjzt567rkV45Scmjv783Xxp+qbN29GqvxP12vG8JQ8lWP8Wa5bgwP/POTvu+XOLi+Pi58wMjK2sLH69u3qxsLzEfjA8vCGTxYQtnKXLzCxBbBw3f0jC77HePqXkWsLi6/mmk2Hn2az+Wrxmju84BMDhNrW4/HUIsRH/8Lx6Fz/mZ+vZmu58xjOz3euXxcvkyxNdeTm4uoM3L4z3QqWLMaWJp9NOzecxRX4WePDWx40ENzZx3eiP7z/dXtB2Oy3q6sbmwtj90a3R0a/+3v1/cXKh0oXdHT75kaleqH66+jowuW3YAhuODv+s11G6QSNjxlMO3OLe4bxb8NQYYBASEDgVl9s31ucaTbnHCcUxwmd5ExNTZ279ejBg/vff//96Pb26Nnv/v73F1dfvKhWqy9dt/LDDxd+ECCpuJVK5cJXcO97eysre6Oj289HNxcXp1792OTH2QFDYJl0YoKS9HBIBDvNVwvVoVEYFBC2Ys/tVld+f7A6BQjYufssmOQ2mzFraWl3Mgie1p+17vq+78Hp4HPu3Llb/HB8PHgA1724CWdxY3EDPnNuampmZm6uGR8nnL7b+tvulybhhoCYJoIB/JVQ87XTXB1xh0g4diDUZuP33K1u33twDh7+c/7TXWZS7SFwd6YJ4LCXdiN01Fvtlu/HAFlbW+uEIvK7EUWAc8Ks7EzD9T/72+TuEjP5gx9hAECQ2QNKom9OKGs15xbfDI3C8QHBBWcQJfJu5cXvDx5NhWHHbwU2v6vkyrNDzPi51QMkwYdtA0YAIXDg3pe+ZCz6agVM0d1rjgkIXJp2pp67w1TyOIAAGPg6AsHFKgRvM47T8fz6LiPxrRKTdD/RS8zMruMzER98+fxrktdTGQNUggWHQhDObUD+cH2YTR4hEGpubTl61tyXK883IYlzQg9yODPBwMGP9ptQ5Q80cwmRX0hfAUEkuzv3amFkaBSOCgizy3Fi5lb2ni9szPDojedwiSEoiQJKCz6cXqtsC6JbTq6bSnCg8afT70kFFOjuTnPm5tAiHCIQIJmDku7s8s9pmejC8182XkEYF04nhiACAS19/ejSKJEywAhSEhbij0YYiV5PsVWgCU7Qtwb/YD5znI1t+H3Hh1WFgwDB5bHg42tfx6FA9DEICMYW33JDsHP3dWIISBIHai259KQmf80+GN1u+pgnV57+MzELCSZQPEFo5h8i6EjuhUL+4DibUF8anx1e+36AwCGQ5ANJobhSfbM3Orbxqhlj4EuzwBnQXBAnmXIq/Su19/EzTWU7kEstECIy65G4B6o6HO4fpp2ZBYDCnaGPKA0Eft3jtZr0AajnQkXv+83Fz16Jkh5g4Nnkl6KgRyUMRHcZ2XSU2WfXG18TTZ16bOTjmyXSo16QYaZ2AGEisyKyj4mzDKg6h82ZhffDa+8FBHfr9uM/jyu1F7dyYXts4fzq21evREkP0oJpUdBjhOoNAUUpoBQAZIadpKggchyQPdflkIC/ZeYu9AEoh8IzKDXyqsIwVNADgYcAP19Hj/+HSvXvo9uj3y/A8x/dfjjtt17zQrFpSpVBXRgoBXYkgwOK/FVrT7T2vysOUmOQx01RIhqFChvb7rAXlQeCe/vxeFwTdD/8ujf67v7mZSjpi6oubxHxRgG/fiK9zUW5oc6qE8XeE+zfqWQM9n0I/g5pyIlTzASLS74TNaiHUaMEhFrcKb5285fLb2dmoDQ87fmt1uu/7S59+eUSW/KtCdQYKK4NZN6+IKwj+oefdIsI94cJgiKQvFngUeMNZxN6UbWhUZAsQvXa/1xenbrk320FvJFzRhR1z/AD72q9LkLBMtWhLr6dZG7isK+9RyhJ9FHjTlPkksNmVAaE31en/Ne70M4/E50JbABY2zdpqepgt6tNLLRsGFAscfigSPIPokkgzCSBWPx1WGFKgfBmpsUzwBgAyTslIgJiNubrORzIpQBU5Se9LoZkuT85LINAuv3INJOkmqjRfB02XwmrMIwVOBC2nckzsfHnrV8WdXrhkWF20G7b8Kl8aVh6zJO4oMdjnUQQaS1JjhnIoSMiySK1RQURKnAozGyuAO99CISKMRp6JpXJAsADmKy32/XAzr+BVGMRSuZ+JKsDU0LIUcYIGJdpsTJvFSYYlBVmOK9xCATjZui1Oe8D/l8Xp80PgIAJ5yADIM0EUa2o/CNLMuNB1HDhQK6C9AQgKl3nygrNV7+8FPz6TxoIlVXHtoN6uwUHUABEIDspGahEACXh7/ehTskCSmsxKQweAA+k+ydwqZGqCQQFsgJAAdhsxs+fMBQq1VehpaV/mfrckGCfT0k/lyeRh7IWcj5yJIcCBIIiRoWropLZ7oKD4MSV8eVPGAhzOxazRIiY0goLCQQKSQQ/6j2dNaFqpxARB2g+aiB9eByqS2CJWlOgVMtt5FD4EhyECBuN2icLhBmwCAkltFepQHLrhCiJWgmTgAu/UjZK+4k1tBUDKrc5ip1T3kNwa2iBg4jCxk+zxFQZeevYMRASW2DqMaAmCEm9gXS5eIm4jFoNuqok1ZJQ8vevo6ikdKVi9oLkHChmsxExAkFtcBCvIih8gnyFirvYDHgBwYz/UVg7RgwgjAOGIUSlT+ETlycQHLp2rEhvU4CZLLlQgxRZI9QQUTlzPFaAsHGTt6PufILp43PHiwpJ2XWRQieB5w6ySzbLHSa9UqUe98xDiLYsQbMHXWpAknyVKmPHZNQolE+IsJHHCos3P8HR2YpxYcMJTDGMxpQblYx20nzWPOosrUnmv4ep/YISL5M8CdUnFwRXNSXfoEYlKjowsw1xXElUV3AWOXXl08JC5Y5x0wlty2KZ9Y4ut+xzjsx+8QuS7xZ9Z/EFDIEngQb/HEaXGoPogYA4sBI3Sia2KhYD9yWzEEiEjS0YqL+8De24659QNlmZNSBKuGsCEpJbMM3YTZjotnoBgGX/ZAVOIf5GpcyB0vmQDITEaiQSVU31LAUkCdT6olKBJMkgwCrMbTz/CqAw++m4hmXjzarTAiRYDN1q19uKH1vLtpjqH3QgiEwC/wEstjusbGyh2gc5IlWzkFxogNMEXAGjBGOJoC553I6yWiHMzt688Ok0qQVncWVmrmVZMRSEHWfdrklcJb9YW7iU+CviPzB9FMHEq9PPR76CdUODgkbZMBGiyRQlJrSMBS1FEreqCZ6nED2IZ2HT2bjJGVy1T4e8ujLl3LXMCAus3KMKF2s1LJZ8BVOCATlA4C+zGgAbC30sNQu94hHscJgpAwIFk7ikRJDPIJg0TzSBRlbjpDiDgCb1DWeVQ2H8EzALAgj/ZqxsON7DCAnIRRReEYteKK42hkLm0fNGgaFXM/SwyzecdxdMYySwv8hm5HFKSNT6c8HMDM5BiYbVRidMsApzqzehNWk8rn0idPaXD5ywHd9r7M2L/IIVOwXLXm9YNvoKTRgoJFLiA6+2kANiuqe+axxZ8P0TLBBUPJQpcqgIQopoC5o2ROwgmqs3R05/2JgOuLjvphyvbpvpvSE8JAke+gxHgr2+ngFB+qLcyyMgMPQa2d4oFr8wQJUNDkP5DZHIL5gfiUlUBSR4iSYhU1c4i8mZ4q3J0x0rJECAjPnN2IyAgsndv21rrtiSkGA31tdNq+yBlwcWxk2KsTK3r0tJsrgk+oc0SCVRlAieoc6TalF/PcdX4LECMJ7nZha+Ot0lptQi1KC8fnVsCuRuAju+aFt//8mH7UbdDxp2eSTUbfW7ZlaAFYeJRWWrvI1AkaGmF02Kh2mzXrmO+y4Yz2AVOOX5i9rpn33kpu+rsVWYbvLr6f3a4ggTId1qI6j7XggiaCCRw5GT9wT4tsVXNNr1AtjID77uzyzxI92CSSZm8YhCnC5BccgGqLVQMMmE+bcdJ3IQpzVWkIZgOdorvz/genj8fhvx5Sf5X2Lh6y3f64Tnzj94N7o99miKg6EFJMfk9RImOIwa8CXteaGT1g4almmyQsRIhYNypUfZRpAcGUV2GHn/kOOyaOiNPFYIppvNmV9GTmuJSRmLn/0Z/vFm5R4HA4y9er7fBh4jnKegfNe+63NNRNDMnDp/f3vkqviKi1e2H2xMRXOSHbhqH+alxAEGbKyiCF/QOffowb3tvXf3b/mFdsHKJSBMyidYryAiCh7lcUusmpDNSRf2NUlRf1zECgCFqV/2PhF9hEgn0X3567vN1bfxJGx6ZmZmVuFCQRlVUDe+vva1ePWFC3ujCzA4v8rlMGdSVVUuj7l6eWPzl4XtkepV8RXui7FHl9Y8QMO64k80EYmUkZarc/EXKUzKNB3Q+IoiDkvBILU5Od10hFU4fWGjRiij9kXC5nUv7o1svxu7ef7+ws2xd79vr/xarSTknfE7QkmrtpUuRRBKKiCS+39GxRFCuvByF31f3s2rXH334PI5MB6AhtT7dDUPUmm7THsiP+2EWhM9RzCIrM8kWQU6yR3EwincAFCkmLJc7AjHa+OzNVVercePSb8i1ub93OtwnwHepxMBQiBCF3DiUnS5rqWMBImIQEipGQgJAzh+5GFjFCtc4/8tW5+IhtIW7ENY5jsx+FleXp4FLZ2t4rKKW9uCBQy12mx0uLA+/4DK/1u+bly9dy5sMdOefApyzN6akGDm0UU7gkTUkWBZgslYQR+jMINQQsSsWUm6Cq9gRiYlkuALihUmk7DxNHGeK+Uk1Q7vB4JJ2D4XeruZMC+0s3cDPmLDY8s1AYn5BBFxpYH1tAfMUgOFHlIavfhwROLey1AguxEU3FO0LahyvD8OXMjLe2GnjmcoouUK8XXyZHMy4HN3gIu6lXJZegUIzFZ5dpQoBIR0IptIujv6YJESZf5KDhu5QFsz3gtSGwKh7wNTxyOPOr5Nu5KRsp4ly5HZioFgqTiR75nkiozaEWwiCbPhTpVabuRWwRHbgk4FFI7ZIrwcCztBOnxNtGQkdO/4b1J/PHcs28p9DAcGGbWVEM34Fc3xG1U3kqs8T5DdS3wm5pQsjjpGIEB0sHLZ8TTmQBf0MdUadEcCr0PkidCF43ik6+BsjtaQMeEpyiC4LNdc07ksoFAbAqG0W3DvdXB00GssQoWCSCOKgdCwNR8uVmnQqfiiR1+fV0hhoxlBAWKFyyOVj74JcVxAqF03XjwIvSVilmfJ8xaH5CW6IIFre+gQpbnoNKssEPnQiz4QDXUlgsJdzn6/Bpuj7mwNgVDirDzqtExa1hzEJiEbt0iZLvrsAYAQ6EGi1hNyyaTKdkfsNY03UTaDJFP1zuWbFz/qsPG4gODem+oEhHbtGZlanhuepbIajQKjAMHiT7ZZgASiaTNh9W9l5pIUK71lGakssMBnYlZvfhhahO7nsXFx09G4BdZzfIKxIEGCgIUdBJaWBQ9ACIKib5anJeAVYESjBVsAAymVpJLsCp+Ue3uzanysylzHAYTbxsvzzl1Geo3FajMIu57MyES+4eFT29SkDwwqUXWrYCDLzMk1EQkRcnLRbc6fahU8Myis8i0Axr+7QyBoz/vzMErVk5OoRYJl1ts4g4B+dT3QJJIABLtts3JtqGwfEJFmGjQqjQWsNpROJgO0HArAaDsXtSZrQyBocPAofEZK9Yq03Hk/MKUc0q7X80ZBAKHR5dsRVQNWukxSWGZUpGIVlRdVok1Qnn/hlefaEAi5OHHTafWRNSppg8UaXoNZOE6wGnDliVVgKRCser0rrqSGZOoQUpm3osoTITqjQDSTEBnl+SNsQlSOvo604PjmPk9Ee237UteBM2mhH2VJs/wcCEHb6mpgiLxLBOvt6Dc+UHWWUnUpRCPcKPS+ncVtGKC9M+sOgZDWlUdArYvsFwmmGKjy68xKJm1ZtCC27dsmHs/jJebGE4uVIKzgi6T6wRdZjYkUSPBQ3apC3oSY5K3JjbGPaqy+ctQ4qGw0g/3jIAJC3bPRZKVAglX3gqjAlPav7YZvM9aTuyTrySOdlbz+AsktkpO2zxQwXYHyTHZ5E2KDL6o3toZAEOd5c2f/MBCdJhix9NtSvBgFCn7bRoMTAgjrJdhsWDRHnW/R8hbzUoLp5HQRz5XENaZoKOajCBaOGgiV1eYkORAOOBAC7gikXiQPFOb9hjxA4detMrTGTLtf4wuymSeCdsjhyiOSYdFug0gLC1xhYWZzj8eNJz9YOFog1IyRAxmE6IrX1xvzP5kKTSVyD3ULjd7YT9rF7UnsHwi+Z5L1n+Q1U1nDgdAcVykbtS2yC3ys/vUOkFfOP3/zEQQLR2wRQJ/pNT0YDviwXIMnDlZGTUiIKg3/iZ3M4doPRXpRjuZM5I4CkUsJeIxeTiyxFCTeOUtzG8S4BqGYjwIPsTFW5Q6i9skCYdkAgV9GDuIXIiA8gXhAN5sPeaTXyCxCvVe0KEeNaG1sTreV0CJaI5ZfSmyGDggJ0RUHC58qEO4YCzfu0oPiANJHz7YfmhkO0hkIfvkwyZ8AISgLBFHbljX50IoiKWwgRFNUwrwWvL02K0XGHkMEJBAsABQWebBwffxTBIJrfFh1JulB3AI/gddpZBFClB80+ESMoLub6/4TUWeEv69z89CLBccUKFCpuCSJdBGiE/ommearEiEokn8obhTBwiYvMp1U7cbKkXafx5ydg8IAIsJOIBGaxZ0/XOfLZn7iww8QQHAJjocPORCYVWxgWG6QGml0Z3rTUg05x1bCe4dxGKGoiiNJJ5IFC4tjJ1aw7wiBsGVUFm88owfwCgIHHYEDK6shCCiI2GE94HuH6jB13W6AlegCBD3zlRsFtKMI2YRsmwDW0FAU+4i0SU5GU36uPgoWNm5ePZkiPJWjjBBGZpz9VJfx6GN7zcM4kKxCqtcAUJhfh6yh4YOTyEuxiWjCYrL2CotFH6m0oYZIW8zRwqFssz2esic4ZUDTEmrpUaQQIlhwTmrceKQxwkLzLjkQDBrza37DlCW6UCEhFuLhIeN8O+AxwiSzdOJ+9qSdybJE/YpElwMtFpKaEITIfGbMecXijMrGK7xIDMcZiQjP6wQK448/FSCM/9+9GWeJ7tsp2DxMXGsndQLGiqAgDiCh/rAhrEeexGYHNibFMfQNzcydU2WPiLSqAqtu6GvL2d4AqSslMZoiuQ2Awr2VkzY2eZQWYeGG39daB2UovtHuRJVD0VzQIiGDQkOsKPQDRS9UCEYHdUv6KUITisVSw1iEF20FVHZ7oCqitpZIKZGq1lioTRmh5R2pWI9ptvYJAKFmXHwr547dpxdlFMBVQbbgCzFY1uWkSIDXc62eQB594DCw6m1LsQZgIaxYm0daJZTVlWV04CU2WnsguQU5dciNTYoiE0Dh3NjLkzQgVTm6BvRNZ1o7uaSq42i1+AI/MQesFBB4FpkAgWG9aNtvZaKOImhkk3U7iRC0ay2pupIwR0DRYYEojSzsKxT+u5iQCsPL796fnGSycmTFpApshiE6JPRUZGTWpB922nY8D22VAoIIE/x1BV+m7aU4iAXiG606TySiBYea/WIU1wxzi60KVxyRXAlSWYynfsEuQOHR7xegM3mqgcCLSdP62i62/7k/8382WmuhP5m9EMUE3YDQmH+C+tLi25kNr86kDwW+v0tiL6UxB9JKD1rcZi5YS0Z0O2hVO5PUG8mk31m7v3JCUsnKUbWbfgCDQPUzzumDX+AUQOUxbMgwyGEi+2iGBNByfCjLRddh6DZ5CcACYAD+xmS5JafSEnsqUZtJ8ZZ03UrEgplrohushwzC69y69/JEQKFyVJTV59ggMFn8hg8qButBcoBvIFoHwr57Yfh6KWybOeFfu4socPS5dd+3MzMDf2iFP8U68qIQ2fYghjAtK1NzVzf+KUuPC4BQsLaSUHV6LqffmCc9Q+H00fZJiBQqR5QyVDZuqBGCCOKsh4HQ4VyD46kHPgEajIG5tGYz3VUrJ/dZAEL2cWb7nSDCAR+Vu+SBu5FWVOauVqYrkULxTaKxFrTX1kodgjgU4Lf07kOB6d9PJRDGje25nVxd3wIVb67C6l3iW+kfInlvmGnnwkn1VuvJ/LzPIZJKrMmWwO52Gt4lBJLAE0RnXoNug5Kf17ZTmlrxoy2VhmnRYnFCNNGffm1yd+vCoWAGnc6tbXfQI5NH5BrcHHeZMHD+Tng3eGiZGmGjZLGoiP8m6+1LIPfc6QAkfDgtoQOceBCUXcilh6iwGFMWoBoVcA1ovwMqsKA4z+2wqToC6Z4xVUmZYtD4gRwJRaHBElqwESAfKnCjcO/qgGsKlSMyCLn+86TnhK0l1mXdp5R6cRuyBDqM0+FcKE6k9gzy0MKFtFq8C41CjPX1AGKA+iT8vc6V+rhyfCjkof36JCPqKrgiq0DxxuJCvXa52EQLtxqTnsK+iVFYiyKFUwaEGhgEnDLAJCtsUoQAfoKYqPLHpH2zybuClrhNTMBTLErMYCSC+jOuzunFkJBPDBOh3NmJAQNoAQdksxhXeAd0l43HeJtojoAmrxFWtNwxEJT9uXrtTqzcaHGj4MJyrVMFhH83fnemGdbCtKdvePbEEsQAfmzqJ+PJ5d75eXImOC6o+H5LS0v80QfB+GfPWukBE/H0KXx4cnKXN53TJ9uULDrVhYlyPUGSTtAZDarkBwgyVNVgwUMU3YxCPQwfXBlgoHAEQHDHoaj4mqAw0Q5h1yxt+Uvi70uTfOHDmt/mJrsEFEh++SdHRXyQ8VU+Ir4wH97RHmVCaXFgOu5EC7alE3ntuDxXqZmjLvpPJHQXagrvTpVFuAM1hFDapzF9o2WSuk/P8COuiph2wKVVIYYjJunzKEvMpfdT/RTFVl/mqnetF6NlkGr2gAkJmShXro8tT8f1Kk+CUWB+yN3D+GkBQq32j/MoQoAqUovLZFieeYbiRxb+Dfxz/6mlu1Fa/O7llM7ysR66ZprVAiklWrmT3MdQjFDwcwjaYo/6kkRW68ytLO5Wm+JcqXrYuV8xfj4lQOApwzQOFAPHA8sXPDszgU+EBSiyepMaJNBu76FWzETZ2aMCR4FWxkTXGX2kvIq1lnJ9SoLnYqkkyZlbMEZ6GwXYBgF9qJHBBApH4BqktiNk9TtNsA/EX+JeAfv3+C0KPIuZRJ+CFdf6e+mrq03hjCFAsBYK0dYPKeIkySMPUiEBz0fnQYPmJDUo0O8cpbbXebRyOixCDVIGTzIINzzeawDPMKG5NngMeAHQ1GZotDCy6yW3Tyg27VJnmaqRgJZcgAjMunCCykpsGbedquvpFXIbJTh0yDWiIFCAMuNpAELNeI+HWjgCbkwSRmyPnim4NGguWCbVvM/aIIBqh070Mqm0SP8CuQhd9VCWzMnZDKXjTJS5F+xfCFHKisownTJZDUgwW51bvw+gylg59AhhDCvlQOooAgYS+HRCf2kTIJvGTKp72jXkECSDVXIDR14oTdr8R4piUqJoImjYSJolD5SoIy9I31MTR+KRmQgJpN65NeoeOxIOGQh/Nr6acnZxDeFpkyuqARAmCoBwJvBlIOREsGk6fSBb5F7bWIpiSaL4j25FRqyXk+9MdbFHMhlB+o55HVhpFIY+FVXGjxsI4+6CIqHmNXnzF6oIBUCYOLPrpeMFhKopgXiyTItqYoP94ECR2e1a+VXyDX0Gq6q3Ezw3pRmXLPhqgheI0UAgYesjBsIdY2UqtLFBsJyQ9xZIu1XkGc7YoJBkFtQJ4n/tgu9MFyoReQy5m1Jqz9yi0DPIcqxy/an3T0R0aGwhincSKyy2yU4HkLD88QKhVnkgGQRm7jZFxNAFCBOMS2URquvmJ3+0dzkQTEEAzq9iOwgSihrNakDYLWUhWmuDxXZSmgvVCzblGO+TYeeYi4yVw40UV8Idecl30BTAIO12gWeAopIHiqm5+q70xrKnVJgExCyhtEdlqXTMoM1Oc6RmoglnC366sqYc0yGLTYKSRu52OmPux2sRVAo7M+vNuviTXy8EAvWCeNKkQAAZgoQWE+0pOy04SJnX/qyBLg6U4Ji70ALXQArjRWWmQdLYyO+UkZCw1AnHjjN3qByqQZBqSQIIrWbQEwj+T8nome4ZF29MSwxR0iU7aUJKk0ek37xBsx5eX9vUUdF7LxXGqkxFtMhcvTOHhDBcOMaIsXKYFPYLUEsi8hBDK6aseUEXINQxELQL+OqTExwI9mQGBIokUPcdIxR3AWTRVXkNaIk9oqi0TPHIlJbCpvNO5gQgYez44oRDBMIdd0xJHTMgsLJAKFjHWX/KLQKxgpR3KLNN+jMJpET+mIWLuMeoLWCQoixAWiRLcylpV4YzjxPCY/QOlUM0CJA6WhogiJbD2mSXGKEeBYsFa1l5nBhEIadVj0USqcQE6AWFfAQqTysXdreydhKVGk89fmCe7ZBuoc15J1Io4WpOHCcSKofXZPjhgRIp8rmyejTeYHd2u2QNAU8fi1IAHivGQIDVGIJ8mJtQ6ic8lMWUe3aHJZtBaV5pqUjbn8j9LdKl6lEk5UsnHUBCzf2ogAA0hNDPL2wKnGei49ANCGtBahG0yzMACJORRRBAoFpeedkQEVv93PgaLZhzIFRmnhCsuke68Naxmn8OkJrCpaylYE4EgISPyzVA1/FRB+ujxIIktuPzfTz2ml1QTwJloU4jKyhpQwRuEQTD3Wqh7d8ESyOS8gGCtP4ZP460eHwBgwHzlLUa/5KUFtoalcsZ0C5SvXPgSJga+8iAcE+OFCOhXNMKQ043sD1GtHtZedmwkySFRTtUTDOoC0q69cyMhdDwmi1KSyIBS951Z5iTPANFpSRqfmhOWw+/LA91IkGnoND9+piQcEhA+MJ4cc6zlAhB/N/nQQLQEZi8RSWZYyG8sG7J7cXcO8uBIGIEKyo95aTPiMQm1yceWG4ddaCLaeaU5Nw8lRuTUgOByDwXShSyVNfNYcV8WtpyprY/GiDUxo37HXU/hxhchyABIocMCLkJJ5PWvUjvUKkZo1aNSZ6Kbw51hHhURY38ujaDpLlE1CQmXeZcC6fcFPYi0UtjIE4sxd4kv4Ren2XgDhQgYeXoywmVw+o6rvkFshheCLdneZYioBQrKsFb0PIEVU2/2T2iI5Ag2h760JYWf+eZRWiMWZvPITDIrPReGhhEQ1VXFdopFtXCvEsplihYE1T0S8A75DsbI0c+BHUoQKi51UedXapTvYW8oePB3KoPfLWCLRqwnsUypSqPwg2CVwWRxrttmUkhQdevUbM7fA/SuAIy+iVmDkop5mQZiMJaIzqVd1IUvmiWi1JzmiOh9jEAwRgNW3l521jP8JIDSJj07Hg0RRE8Mc21yVgLV03Z4w9wVsNkbgV8nsBA5PEk/H9CpahAp5CxLxDgCjFV08as0Iw2xmDzQDQ2SwNLQMKOs3Hho3ANFyBS1D3udkPIFoRAVJ6Ekcdg17ZV9RsYk7bM5DknRG4giHdGSKz00mjMGOJ5sirJMdXUSTVC9mEWKOZbUzU+JIpuvzwUqV0BUYRKKKSFzuIRlxgPBwgPwoDqd7gHXC3b97iQbtDyQjHXzofanwaTAiTBUy9LKBSyeDbfxkoKt+ZjcX0ziJIu2Xu/aMh3IZRcRl0UhdW8UbDQbfTly9DZdA33ZAMBmgyQGRDNGleuelGvP+TqRV67AcPxMN3e9qfFZDvHxJqYXa9ncWTO1O9D2l0NzdUNXngg5cA4IAqzKr/DA88wUCnRzROli8elJ5Yc5+aRjkAdHAhu7YfFULPJLaonceFTMAp1f82vN2xV/IbPPZqJTDJjzDykoyx3zWlnESyfRw8FC0TZ+oR/lKLMIv1fYrwW2wQoMQISxk8yEB4DP83XboHnJSUugQsQaAAU4PGvx5pImV5ysq8LhZhM+dg+9j2olStClfESPJl2QLsgmXpcTiDyWkEJjfI8ZA8URN7h9Q1n5AiRcGAgbAFhtWNT/Q74SBET1i7x3TvtnTA853P521QfK9nuKirS5uEdhuwCXsOUkzrSTrT3hQKq3ydPqBI20CKWLKWkkDEnlxhvTB0hEiqHUEvq+Pq7iBZ12twx1Ncb6ztzm5tTIGrUCuxMBDOJD9hheob8WnCiUcmWVJfpgZLInIQaUXdIF6mzye2JrgEjveusXjgyGb4DA6H231BcpjnPED3h0Z5OQIJXD0LnF9e4+u7BOa6t9jSNFywEBtZPhlDSMODsgSiQyKZO9o8DqcUtTfNL/CbaQ7qX9ExhoNIy7SxW/npCgbBsvLzl6VY7xlKr4rIb6/N+OLcgCHjuyLsHU4AFrx3YFrIMllXeIpQPIxjKI7BnlhX4c+FkSQOB21lFXY4841H5Ebl1gcVIMEUSWTuRQBBFRaK89Sx7xMVFr6/XBQ4Md/ZrnmfsbW+uzggs4EQCyy3L4s2JSnuBmDt+vRaQpk5ZV1rzSnBbu/vTSeXkA7UrNHPXOsFNjacoZ5Og6eY4C27thGYNY2FutSPLOtGxRWg7C/FuM/fx1+Lnvnj34FIHVBDbUVbZVW653NEaCIZXg1NJ2AQpYkiRHO0vZSxeECpNUHb5vqX9ErAYj6ycUDmwpOKqx6hZFC1G2uiNdW+mkv3+tdtR7Pth5d6jW501D9Yxrds2lthVNPwPgAaWGqmsio3TOIrQ0A8IZKG9PMuOqNXN7jigZZEAjKVrR4KEAwPh17BwcRO32NHV1sMNV806o2rUyytn71/iUtxPQHkZmwPb2q99YLlFn1m9ikjkUlTNQVlED38tVwiw4pbCVitBZCSElIkTJXbCDWAnfHHigADDTWGdFLtnK6oatJ3RfIyz5c7eEX+ovjj7/flbIK07D7YBEk399Wul2a2CnTA57kP2LyJnjxSrrZXI5/HQSlcJH3V28jDq2fz4N1bfnDiLUOP9piREyLUGhEEQ+aM3dVVfCnFv/9cdjhD3fbV69uz5S7e4gL8nlLjn2/GBxSzz/ANYzn8++izIMa839MBhWUIa2SaWVTEJnkqTuEfafDKn1ErVPZE6koEy1H04KIjZCRcPP3WoHHRz02onpiqKX5Pldy7CNQWd+12yntrszzFIXPfid167Ps8llztCnH0t3evgR2f+iUDAkydP5uF/yXlSF5L+eSwwhlOZBAtyN0KeWija5afoOFOUdcr8o/wKFzVdPVB7I+pJV06YRZg1VmY8M5K6FQTEHBCEFb/b2e5VG63NLguk3PNssYsNdvTB2u8G/1+23iX2CdG/+cf98PPvzn7++Tfffivg0OZ+pRAKqPrApG6EmtR3m5FXpBlwvVLmoOWjA6zOeYAGOIzHQhJpjP/nSQIC3+nXopnciQIEFm1WanQevSw11vvYeOGts2gVwyVmWj23uNSdTW5HKtXqVQ6Ib4VxWLcVD8FylSjEmMSBoqy8KtWZqCLfjglRWGExz7hUvp7S8gvDunciaycHCEBe3uRqu0VAEH6Br9i6V8qn3TZePmpHBDegOrZNu/fxZvbuJLROjofvzn7zLUQX9YZiFdLqNTMxPyqNHTW7NeSHGacZ+fVdBfsCpWgjoSZIpat9AQL0zZszhy3QeiAgbPHFDHYmgp4nKAkkeOd+NUqsxK7dcYVjiK7I8m2GUwT9Vqc6VNq+dm8/fnwljTM+XD37zSX/CbILUnMz9RFmahjys2dUnX9B1iFHgUIzzkQRVJAixYyYIDmLfeCBEr+5uneCXMOssTcT67CTfNJgRhcJoeIDo7ZVxiC8uAXam3FGyE1Cuvy5yDtYdrhaTbxObevPt+PqRBWwMC/Mgh0zZHECIScRjCEqS2Gzucv8jGr3FXuCSpdUY2j6IkxjOuvqhZMDhDvGteaOlSSOMhBYmjP4nZEyAmG1mnv+CSY4A8+xy9rYGAm+ytaouQJ0gIVLvuhrpVCQ8tqk8smYtsCgmZOUHEHW2iZ6AQZCsHo73utB8gO5ffQ5EyRYDqezuicECNeNm3NOO5PUNrWh4tqjUh2zcWN0rYHWBjNQ6+69Dbg+t6CrTnzF61Sjt2ChU9KqYioZLnEPJgoeTaLXysbUgbwQjoZaWSTbKnecqabfpE9a0JwU7jocYsBYOVij4bJT91IVE6LNHevhaLlvV71Vl9ZHMz750gsJDQd8g+btcB+DnbgweqsT7fxUHQTujJlxRonBoBmbkW8wfo2mOY4CZqKKcOBIsaCwTIudgjQyP/G35sy1QyQsVQ6UPL55tUPbfhIsqgYhCRVfljEI1yv3561kIXiy4NvWI8FESPCcXwscz5/hp/5j9NbafCNtYONkMqVV4n+bEqE6Rz7DH9RSLjMcZB+WCovy8C6lJYEgJ6IRmFrNqRXjhADh+Y/PJna9VBa1oKpYLu7cBrlFS7IIZt03dShICoXi+7ed3wtxVgOEvLx3i1Ppk1iBZVECYzJZkjFJ2UFZCZRCQhGAkLyMBIUsBpFiUWXSiSgKjt13z2UxhSAsbVw9GTGC+1lzCTYMWBNdPIPfuVJiOc2fgejUVtd/M4uL6miMQTJqzX9AwGtKxb8htLVe3L/lPckKCxlBkmVdaim1NJnZlQCFEFD0aU3LC6s2IQjQcsSEPMeJE5bmFg9NgK9ykBDh4mcgwc98e0LnGWzRb5rsPKr0/l1r4+591Q/wO4N40dT4BTPzDFYjXO36Zty+Y7hX7sdWQSo8F1205OmZKXmjcgxb6WVpFQuTaaWFMv0N3FJp6mXhsFY7HMgiPG++ngAgLE2QfOic5I7htnGnBKZegLSaHA+IO7v0xMzFBvGDG1scKC5+6P5e8IDqyn1PgYJp6qDAlAX3ZuHfs0tOLEt+sENhWGbkGCwInpd+L8tkglrzjUObejkIECBn+JIDwaZ5IMQ4aHCDMFviW/FIkeWBYK8F8huZ4iGpJjSm5/Z6PRScM3v2vCfFCqzLQEQWRmCqfTcLkimD5OiUij0zczp/hPZkrhXxpyYgYDykWYfKQYRWf5zma719FgWLMhCiIkILcsfZUgYhFw1E72mdS7ejODHx4/DdYSE07IF+Es6t9LaO8F5VBBQmi8grXZnQrIiElUKhJ2sqA3JCsad5JivtupVUt5EOaCpfDdgiXDcWuGcwbV9kDVSJEATpsHHu3Pve5a+aUTn/JE0dJSCAb2mbsjlI4sRGfPy5MnTOrTsxFOYDq18s5OoD0uf6oNCl2UVe62N/FIWE4T5IIEB9863DJkza8BOBm3zK0A7vlTBcy8ZZv2GiYCwFgihMrovgIYnVWfYARj0J25lZKdOJE1AYPQ+7iH+y+8ICy89nyhgoRaxMaFRp1YooY1c9wwIdAzYmJ1yvDQ4IXxsjP05PcAnENs0lDZYdU9TOVXub7dvG+/PttMSHsoKoodBOOpImihRRkGDVm59dKOUnOZ/e3T7vdWAW02LZBbJeroFJPzkpn1sx2xoBoRfbNhv55P4B0WVpkdIjptDpaAwmDZqHEjBW9u8Zfvkx4JLp7YCqnUeWNInD+26ZutRC2Mgyd5a890lryWujxrHEKYifx1Zz0S1NoDDclfu3OuAhbPSYJmBgxUNVTDIEccaCYZCBgLutAMIXOIJXCTy6QGVWMoZySaLLHjSJhM4kmFGFcXxQQBg3LnzmUO4P/N0cEJKOsTf1a5k4buSzZmBmJLL434nZXedLg7MwQb4cMQDFvLnSmpRbwAR3r0APohMHjhIjuiAlyFyWhk2NSdUgBAKXzzmXEddS0C3hT5x/yWmXyTQPr5FIQWMX/Vd5H6lWda25ceHASNg/EPaarYlIShOAQLUGoXO/1JP6v5phgLpAMRiSp8u7/Llvm0yaoFdkmOxwpnzV3eV1zur2o04oXETOoOdqRpIj0tJjIgzUuRZMJyJhgyHg/OpGxLeE/IYnOG3BxIZPBg+tyL6hTjTtljtidUCi09o6eMC4/6zhl+YS9wz1FiVag8AjhL3exSToXP2408ZindGDn9h9aF66j9pxTiE/oxkSAudttZ999jxYuHLvUgjzl3U8l10wdNeFKyc+3Qha06HTvOHwCT7hBWz1y7O/PAzqoCEVVUxNtDOU7pfcLALGm+71gQABMr7PQu4Z2DwEClrHYLXBIJQxWDd/fF3HW8XjPYHxe9i+VAXmUt1kCptERkLrxmJlfKsfLMA/3r+7D1hwYsGG9L7ssicCQf3utNNsNuc4ph6mPiJnMeTMIy0sEHnyqpDYSokyqUtlNiuIuI8PxiKMNF+f4QJ6nq305RPH0PBuVaGZVAJRc1Zb0WDKDILdPuv+l3HWe4gKtyzrH6aB3DRUE/oaBHNnr/MZ/W0+o++EvjqKWwYFXAFkh4PA2fHrQQMR6qSUMW/CEG/SxEafqhJL6uC1Mo1PsWDz3sGQUNm/Z/iSewbY5xvpp2sMQpkaAuySbrZMP6fSmFjS4NsqZKpVILGlTkMu/ydhgvOq71qrmLhzqzCjD1jgl9mwe7oCKSSILIEfT21GeYQlmwE1tk24cVlZRFJRKkwdUlY0JdLMTBwwEt85YMBY2S836e30BI8Q23Uqe4YEB4H3qMRgFnyjzxwoH+YkNpJn6slZYCHeMV5cCkxN+w+HCXP7GP9xI+6zuze2MeXMNbllCPTmHacGjac8JLjB0TPdErOaamiR1AtyhiAJdtMqaboWW+lFUu3AJVXK0hSPP21WDtKIrOyzzzDSfHbG5GLboKOlcQy27XujJRD6hbHyatp8WidS8z6bbalf4hWprXGp9shyUk1iH4Bzb5//LRHx+fkmgMG5ccMJp/3W04D7ezXka0B22PJ35rghmDk3BaHmfJ3PXv6Uf2m+5ZQEwRKlAdsEeUGxrNggrXyRiJU0DRghTDhuIEBdZmFO5Azr3DPoIsX62v0y0h68YRGY/qS85cGMCnYQZ8yfFf9xt40P5+dtqbanxAlxDrm/0NkdX44Mw/bo5sbMnLhoCBymPf9uS5y7d31/ekcIhd5ozs1NbWw+X3m5sj366BYM9LfXC8qJpo5Zpao2sHTNMRL1VTbYyfLO0kYDVGHkav7LxwsE3mfY4TmDBZ6B6nAAkWIZYtIyhIo7li2HCAzFGd+8j0gny8Z3nJCsdn+QC+Y55OqF2n7fiWRE363u/crhMDU3B9ZBnGZywBnMbJwfG9379WLy7lW/A85LPEFha4UaZDaFvoRN8FKJnMCTrP9dqNQGAePGAVrSlf0Ntlz4sTUR5wy6kiI4hrPGnVqJwYjnsDsaRlmUnm4SZ8x/l1g7cA7z63HWlSeBJM5h4SBzYO7s7XRcqvKheuG70d9HNzc3F8XZ3Fx4PjparVbiys31L2YfR9C5ePYbGLn8ydaaBKl7yXQUlljWB0/cy5uDMk0WSoii0SoBAeblN3/Yt3eo7K/h9LwpVBFg55YOB1bbO18pNX3h/tKcNHHyKN6zRDtn/vyH2u3ohf/bqHwzb5sKEBhCgnAOB54IrNVmtcMC+D9mfLaWznBz5Lhnv7/kPQk0fci07pFSEYr0IPOkZUloCy+2z1Uh4+4vBIywRHj8GIFQu86TR5EzSOs4kuQJ2CS3rpYxUrNG9bMdZvtMNQiRoa2DWXmM1gkCmy0T5mS5/iB3DouHNPvjulu18XH5PwH+vuW6bj7A4GVKmMTm/KccElATzSwkOWUjQvKSW6ro76FF0lTjHfiayN/3axIq+wsRPpvjOeNkC/vrpAcDmeOtF6V+H9GwAM9ATF2csT5/toK+y52/jnHeGjYKMjHQ4s7hd+NQj5udLg8GoNW9+rnvte0cFGIMyFQ3DVWSSvGA3ING0t3KMiJ5BMs8yPqnyv6GoC870OvgAygsFx5wHFwpa6EXwDO0JrV5R+PJN1Ji7M66D1LeWv7tjJ3D1AtjAMf9GQoi350X9Cel3ZzWQVlX6otJtZvDULkRURypIuETp5eirnT+w/4mIiv7nHlsTi81+E5nPNWU4MDbLosD97PQ4tUklgMU1JbnX8jgBkdyy7fMgvg7cg71Q3MOfccW0NI8C/7B1iKhKwteoKRo8BEP3GF5lsRBoGozFY3Ihf21nyr700W4cLk514wVVxlWywRC0a3tkuuMwbJ85pEgwIYzMq1C3P9sLNGJx2Q7bTQ+lGeQMmvaWTky3ereymJXvvH8QHEPTBpzKaZO0x6boxRsYD2G1KfwUYd9tp/222sYWZxxdnZNuRILrQG/A36h9DtX/bFltmz0JmXx5vzn+YIUjMF0AjOjKuVZAxAvbvxwgLKKcbCNBcbV7/kAtoyEQvKz2WVjWX7jJNaKxT1rSSYwrisdK3l15HLTacmleBC36ty/UnpFYQ1ixclGy7TQIH0ijjT/ecW4rUHOozhMKOQa+867o9+WWewz3bOXeMyoQ0IvZmTReIOyFIZKOyfwijEa15XOvz9WhpLxfnGuuZNxr+zAD52p3yvlM/maMeIErYdZoJG2eurzUFKs6QpQe2mYUAAE2wE9ytqgkABvy5XzsMrMkonSjJVZP0D1y2GkhaNUWi8nr6WhiQ7jpts/rblyAN0c9+Znc9CFhQ6N6MU4ztTmntHH41iDNYHhUxRoxD18jgM94chdNka9ut4kJMWEuzfeDQ4IPKypwnjdpKVJHXqZhHIK0EgDmkplhoSl8iWX0Fg+Xnm9NwurM0klfmZ1bMXor7AHK+Y7YvY1I3Tw/7XnP39fgCfX+OE+H4rSht5xCumsfhggEuAXh4FeL2CaulI/zoESkutEpokCkgOXl8Ylwt0rfQ9JHwgIEAxcGHm+sLixsbjwfK/Ki6/9IuneVKchxZt2MO+frRRSm8YhTPBtkxUPopgtZ9QY5PnZAHU4L5C8Qxkk9DIJerYSTiCTTPOuc/7lMQtuXk/KbyJUWt7HgzgytYZEEe31J96ls938y3XjiggTipDAq0qrh6YasN888p7XkZDATNbTPzBm0h5eQSIzy6vKCJXkmvumNR94g0tSkB9f3qc5Xpnyki2AsOBj/tv/d7V7nAHVBK9tdrEJInH4YpA2QXiHMGA2Ngk9A0ZWYBKkZqSe3ipPvoDmWth3NaFyWGW1A1RhLt+KpbbbT749+6JXuPnn8cr9aFhej4So9zRuDPa4DzqdhoSEvuJFjY4K1e1E128HEmHCdn9WsWIM+gAURs5yXe1vP//8O24NlnuzIW7xENPUZA+Rd+Dt6C8GjwQP1xNYuWJCvrqMt0lQ7VJzzTYIqCaA3O3PHxUQDO5T3IsXqxc56aP2da2MiNeUbxWOq8KUgzNWQqblSM9tCGpDHyOhPyCgNYF4q6yqDy4ZhMw/AI3UczYv9JM8nQAggGdJDPmfy6a/C44gPgd1m+S5SuYkxEq12mD/o8aNXwEJlt1XgTGLF3N7pyjeS6+mlmnVieIwoa+FcCcBCEnnv59XLzotYsEgYdjKy/CbVgcEZQYMBEDCyjmnrjgH1mP+Pms5oKIxkfYKU1KszYpVdYClsm18hEDo801+uToX+Hc5a9JT4rAob9g7mqV4Rl9K1WNh2OjbOeQriJSq5UNdxpCjuEGYsFe+wvhxAoHP0s84nuAJt/z8HHvd2TbGBx77QMAY4oCR9RcuUtRazLYXF8NBHpQT1YRF9z/d0w0EOM+dkG/9YQoSBBCCfQ67HO4BJs3lsKWYBMbKmgQ5bVDqCRrldmkYEqYMuIL7QulW8McLBKC5TUfPmd+WYwTLfBhuuifCbq1MOU+xSehdZ0ZlJUrxMEOXhZT6bYImhAnlxfc+YiC4izA+KyoJXp3IRCU7vOyejF/ynhM2VLYS66PlQBWVxWJBd5oPG+kz5/ybU28Rxo2v3jYDwp8yqzMppw5AYr1onAgoVDYcX56CK9FyULVS0I7a/Bo6SlXFNfQHr/R6+Y/YIoDhnXH4WwtF5dBG8vjQ1j4pQLjOnUOdyVFCTyCYOanNpLqkLCBXGSyKxeDVBGfs1LuGiEwdt549tCgBgNA5IUDg48IQ1PZhEhhTmk+5nePS0DTpugpIUBhHymggf9RAwGECLyylzEdwDasfToZrWI6cgy1tnOst7V5Ia88Kz6T7DvpUfM/ZqJapJnzcQICRueakGfGSkjEZ/rfGoMYbtA7McRA3oWeoyDKbQKWVMSlHNdNlpBqpTslDJNyE2ikHAszMvXJscfetMOPAQh1h0z05ZmvB2bFlReYuaGAYCIr2quQfKOa2F+6BEtWE30vkkB+5RbgOEkw70dxsmM3bWINmqylma9VpY5PQnaKSiGxhkqq6ez7NI4hetV1ZIFym8/KRA2Fr/B9RmGCzSW4aYk6854wMvsSMF2g7DzPl5x61xURLgcoSWniluSS/RmkPfUagMG687/l2fORAAJNQhfYTH75kfhinaebDzqPqwLuP2fnrxY05FC+a0qxnkfazGHPIek7ZWHz2V6JklYVS/iJMcE83EOCIMIEzoZ1nZhSYt0puJT+m82/GNRwvaomsTNkhFamyEskXyDECKbcVjCPBDkE34c5pB8J1kG+ZtphQ67X4jAR0Gi6Vy52PzX+BjMB0j8QB7SNNlMnV5dIUa6t13/5D1WrCuV66CafAIvCwvMUlOhlfEAaUeC98d5jLcg9+vuA1UGwSivdDmQwHjChtoNluanVRLSE9wwQYiLx46l3D+F//seE8JfA+P53mE1O+s/mP8f88Ub9izfhlbjodErXMAoU1VXrelDb+EFLgGmivTUAiTBjrTlw7DRZh1tibgYCRb3wDGkgrvPzypP2GNeOrmbk6ThyY2VUtgWXeQbONvm8Vd9Dj5GHC9VMOBDC9I3M8YAym7Uk/3DhBqaOB6LaoqlSwQ9KUdUdj75A1G/J+oefULEVhQtfA6VQAAc5NqCuZfuiF4YOvTiAOYCvFKmKysnwCmRMcj+XYlMGWYiegWXAvfehu+MD9a+3UAwH4Sn4rDOc2V9xBCab0rCqFGX9Rq/mS7RvN9tfHWSQeb6EFO5+o2rrO4ssoTAjvGaffIvwHSHc6ofOLa5ykCoKBtqCDScj4iwW0hJzcuIlrjBlNKQeInMwSwZr+VFAYl8Ju2nunxiIY7vPF/7nmGl/XTuavd0c1CcUCa1LUaMaBAhJnphKxFV05RgWqRGVhAkzL1049EE58avPyLTIJBY2nLHRAejtCtTvzENmYC81tgcN9SSovEgY43e2yfnEIhAFGCaxgvbzsHRgOGYmyQRg1ICnaLpvFCGkTMwoTCpXGhkA4vlpCFUwCs7qXF9HaKoY7EHiXQyaoRjMbkV/+IlPghQrjLi81Lw+BMPAcV4kSGE4d8cKnHDQSm5DQEzCJFa9xQBt/qMxgEEigded8QXY9BMJxjumtovKiqdPoLqSsMDNT05PsfhY6Sgt/5GZl1rn2w3vu0CKcjChBUl80Gdr0xbooMmYD8+rDnl1+FiTo0MCX8VE2DTPStSEQBhwljEyl5UXbYpi0xnrpdpupc8hfMDIWeaOAVbf4GFx4SbshcgiE4zQJEY81FhZlWUsh3vLDSozCaW1/tikwT2Mh8vo42gofXdU0HYZAONZawopkEpJNTyzb+9aN1WpSmb2I75pK2790J0ID5JAehAmztSEQBqsb9osznZgEK1v91nsiMqsmaBvTWFkJv4AoOBD8dr5QY3wIhIGPawaJ6rSVcZF6jr2gVaFFjzyuKSOqK4ZE9InJzq29oWswBj2kl05H25a8Lbi3cELcf8pjAUssUUILE4fYd7Q693Prg4dAOGbnAANwDYmq1BsJ6RppZuYcA0GpAS1KHWU0QJjA9zUrazmHQDjmU1mca6kmwey+5YdlS7BNNYUkco6I9gd3Q4LlXbqSbVIcAsEYyIxeUlSyU5OghAhM33xITIJ80XipUzYYRfXWIWlXTQTe+ep/jA+BMEjfcCHmrNkICKzXMkCWiolSNB+t9RKUdo8nIyDVve9lTdIhEI4dCTcTGqsd1ZlZ1/oBk5nupqZk1M9JGlUm3949BIIxSOWMNzNS6wlFiqxrFSEzCZqqEcGVpbRwUGgTYAzOuyTNhw6BMICi0tx0uhGwR8qQ0dUSQisjRaZfbkZpX4OVNQLv/g9DizBQk7CH599M1luCU44aU6JaoeWnlBZWmxPiGiFtyCG3hkAYaFFpzi+toGJmPUqWrgXsFQiQ7p+Nx+B82NX68xAIAzwjalGplEnICs1dkUB61ZSyaXnIIdOmwxAIA4gSKqvNlqSgUmq9i0RWKgZBudQhDhNG3SEQBnneyUwlk7G+gLDv5JFKav6UtCCHHAJhkEylVaTVbfaHgyRePCAYhHNg/q1qvIJ7CARjEIoOC860sjq6HyCwA8AA5w4m3fXuu7WtIRAGx2eewhlkfzFC1yihfHmRxqXms8Z/DYEwMN8Aoko+ltLp0yIcCAl47Q8125deiP3LQyAYA1H2uOaED/ta9pRjrfVvBJCEcxYmWP73otQ8BMKATAIMybN9moRYSqXvCDFzCNnotEkn/bO8DzkEwsBmXXbS8bd+k4b+kUCwaIYi0Ff3z0LmMATCgEzCy1Wl4cD6NAmk/5wRGYaU+GzyMKFqPB4CwRiYupaHe5B9ZA5x84H07RykMRgkzOp//8P4EAgD8g3/AcT2BpZZK4uFTGqpX+eQSftLwjsmbYBzGALBGFgP8obacOjHO4g2pKa7UFRzzJRVMp2N9Cuefv5+CARjYAup8LKnfmtKcUO6fOdJWRIVnTN//Nd//dd/+ZdKpXpxCARjUPyUEUl5UaeRsY/uEymCgPSZP53h9w8AyFazD4EwyNHoaWn9W99GoWfAqPAW4fojAHyoVP47rWjwM0wfB2oSJMrafk4+YMwNwsIfzpyJ758DIA1R/lKt3v7tL6lJGAJhYMFiNAeJVXlNdnAkoOc/A4CbXfOW6/72m7ACxnDS6aRUF7cxZa1vCGQBI1EREN9/JbtsYf9v3/7LUGfx5J0taDhgylrfLch49RO6/vj+MwC4t//yl7/cBhBsGcapX9zxUSuJ4wyyjwoz+sufdAD47beqq3MAQyAYJ7Lh8Gam+VSOEnp6gvT86U9//OMf//AHKQc0bt/+rdofAIZAOBFnsdlz6Zf6wej+/3DxA4oAwAXc3tf1D4FgnAzF9mvOXEPrG/LyGdwCcABUPqAI4LYAwGH8LkMgDDRvqGw0JX6KpvcUA6By8WJ647d/u/jbb4eFgCEQjBPRcJgLLX24GLsAqAJdTC/8L7/BASNwBL/KEAjGQKuLV982AxMDIY4BL/IYMHshFAC4CTjCX2UIhAGfX5qekO7/8ssv//lPEQNk971Vc2fdI73+IRCME7Mj9rPVf/7z73//w8WLaRC4dfu336Iy0DH+JkMgDPi4X41Uk7oCFAGgCnD7WAGQnP8PvlN+6fU+VBcAAAAASUVORK5CYII=';
function iconoMano(parent, ancho, pos) {
  var p = (pos || '0 0 0').split(' ');
  var g = el(parent, 'a-entity', { position: pos || '0 0 0' });
  mesh(g, { primitive: 'plane', width: ancho, height: ancho / 1.9923 },
    { shader: 'flat', src: MANO_IMG, transparent: true, alphaTest: 0.02 }, '0 0 0', null, { class: 'clickable' });
  g.setAttribute('animation', 'property: position; to: ' + p[0] + ' ' + f2(parseFloat(p[1]) + 0.1) + ' ' + p[2] + '; dir: alternate; loop: true; dur: 1000; easing: easeInOutSine');
  return g;
}
// estrella de rayos (asistente)
function estrella(parent, tam, color, pos) {
  var g = el(parent, 'a-entity', { position: pos || '0 0 0' });
  for (var i = 0; i < 6; i++) {
    mesh(g, { primitive: 'plane', width: tam, height: tam * 0.13 }, { shader: 'flat', color: color }, '0 0 0', '0 0 ' + (i * 30));
  }
  return g;
}
function resaltar(e) {
  e.addEventListener('mouseenter', function () { e.object3D.scale.setScalar(1.03); });
  e.addEventListener('mouseleave', function () { e.object3D.scale.setScalar(1); });
}

// Video de internet (miniatura roja con título y vistas)
AFRAME.registerComponent('pantalla-video', {
  init: function () {
    var e = this.el, self = this, W = 2.8, H = 1.575;
    this.el.setAttribute('data-int', '');
    this.i = 0; this.ocupado = false; this.W = W;
    mesh(e, { primitive: 'plane', width: W + 0.08, height: H + 0.08 }, { shader: 'flat', color: '#0b0b0b' }, '0 0 -0.01');
    this.marco = mesh(e, { primitive: 'plane', width: W, height: H }, { shader: 'flat', color: '#4a1018' }, '0 0 0', null, { class: 'clickable' });
    this.icono = iconoPlay(e, 0.36, '#ffffff', '#4a1018', '0 0 0.02');
    this.titulo = txt(e, '', { width: W - 0.45, color: '#ffe14d', wrapCount: 24 }, '0 0.12 0.02');
    this.vistas = txt(e, '', { width: 1.6, color: '#ffffff', align: 'left', anchor: 'left', wrapCount: 30 }, f2(-W / 2 + 0.14) + ' ' + f2(-H / 2 + 0.17) + ' 0.02');
    this.barraG = el(e, 'a-entity', { position: f2(-W / 2) + ' ' + f2(-H / 2 + 0.03) + ' 0.02' });
    mesh(this.barraG, { primitive: 'plane', width: 1, height: 0.06 }, { shader: 'flat', color: '#ff2d2d' }, '0.5 0 0');
    this.barraG.object3D.visible = false;
    e.addEventListener('click', function () { self.tocar(); });
    resaltar(e);
  },
  tocar: function () {
    var self = this;
    if (this.ocupado) { return; }
    this.ocupado = true;
    var d = TEXTOS.interacciones.video, v = d[this.i % d.length]; this.i++;
    var ms = tiempoLectura(v.t);
    this.icono.object3D.visible = false;
    this.marco.setAttribute('material', 'color', '#8a1a22');
    this.titulo.setAttribute('text', 'value', v.t);
    this.vistas.setAttribute('text', 'value', v.vistas);
    this.barraG.object3D.visible = true; this.barraG.object3D.scale.set(0.001, 1, 1);
    this.barraG.removeAttribute('animation__b');
    this.barraG.setAttribute('animation__b', { property: 'scale', from: '0.001 1 1', to: this.W + ' 1 1', dur: ms, easing: 'linear' });
    setTimeout(function () {
      self.titulo.setAttribute('text', 'value', ''); self.vistas.setAttribute('text', 'value', '');
      self.barraG.object3D.visible = false;
      self.marco.setAttribute('material', 'color', '#4a1018');
      self.icono.object3D.visible = true;
      self.ocupado = false;
    }, ms);
  }
});

// Celular moderno con una red social: publicación y comentario
AFRAME.registerComponent('celular-social', {
  schema: { set: { default: 'A' } },
  init: function () {
    var e = this.el, self = this;
    this.el.setAttribute('data-int', '');
    this.i = 0; this.ocupado = false;
    this.datos = TEXTOS.interacciones['celular' + this.data.set];
    mesh(e, { primitive: 'box', width: 0.64, height: 1.3, depth: 0.05 }, { color: '#0b0f12', roughness: 0.25, metalness: 0.7 });
    this.pantalla = mesh(e, { primitive: 'plane', width: 0.58, height: 1.24 }, { shader: 'flat', color: '#f6f6f6' }, '0 0 0.028', null, { class: 'clickable' });
    mesh(e, { primitive: 'circle', radius: 0.018, segments: 12 }, { shader: 'flat', color: '#111' }, '0 0.58 0.032');
    this.inicio = el(e, 'a-entity', {});
    txt(this.inicio, 'Redes sociales', { width: 0.46, color: '#222222', wrapCount: 16 }, '0 0.5 0.03');
    for (var k = 0; k < 3; k++) {
      mesh(this.inicio, { primitive: 'plane', width: 0.46 - k * 0.08, height: 0.03 }, { shader: 'flat', color: '#dcdcdc' }, f2(-0.02 - k * 0.04) + ' ' + f2(0.3 - k * 0.07) + ' 0.03');
    }
    this.icono = iconoPlay(e, 0.13, '#111111', '#f6f6f6', '0 -0.05 0.04');
    // publicación
    this.post = el(e, 'a-entity', {}); this.post.object3D.visible = false;
    txt(this.post, 'Redes sociales', { width: 0.46, color: '#222222', wrapCount: 16 }, '0 0.5 0.03');
    this.av = mesh(this.post, { primitive: 'circle', radius: 0.045, segments: 20 }, { shader: 'flat', color: this.data.set === 'A' ? '#e17a9b' : '#6c8ee0' }, '-0.22 0.4 0.03');
    this.u = txt(this.post, '', { width: 0.46, color: '#111111', align: 'left', anchor: 'left', wrapCount: 15 }, '-0.15 0.4 0.03');
    this.tx = txt(this.post, '', { width: 0.5, color: '#111111', align: 'left', anchor: 'left', baseline: 'top', wrapCount: 15 }, '-0.25 0.33 0.03');
    this.au = txt(this.post, '', { width: 0.5, color: '#555555', align: 'left', anchor: 'left', baseline: 'top', wrapCount: 18 }, '-0.25 0 0.03');
    this.li = txt(this.post, '', { width: 0.5, color: '#777777', align: 'left', anchor: 'left', wrapCount: 20 }, '-0.25 -0.27 0.03');
    mesh(this.post, { primitive: 'plane', width: 0.5, height: 0.3 }, { shader: 'flat', color: '#ececec' }, '0 -0.46 0.03');
    this.cu = txt(this.post, '', { width: 0.44, color: '#111111', align: 'left', anchor: 'left', wrapCount: 16 }, '-0.22 -0.37 0.035');
    this.co = txt(this.post, '', { width: 0.44, color: '#333333', align: 'left', anchor: 'left', baseline: 'top', wrapCount: 18 }, '-0.22 -0.42 0.035');
    e.addEventListener('click', function () { self.tocar(); });
    resaltar(e);
  },
  tocar: function () {
    var self = this;
    if (this.ocupado) { return; }
    this.ocupado = true;
    var v = this.datos[this.i % this.datos.length]; this.i++;
    var ms = tiempoLectura(v.texto + (v.autor || '') + v.com);
    this.inicio.object3D.visible = false; this.icono.object3D.visible = false; this.post.object3D.visible = true;
    this.u.setAttribute('text', 'value', v.usuario);
    this.tx.setAttribute('text', 'value', v.texto);
    var lineas = Math.ceil(v.texto.length / 15);
    this.au.object3D.position.y = 0.33 - lineas * 0.085 - 0.04;
    this.au.setAttribute('text', 'value', v.autor || '');
    this.li.setAttribute('text', 'value', v.likes + ' me gusta');
    this.cu.setAttribute('text', 'value', v.comUser);
    this.co.setAttribute('text', 'value', v.com);
    setTimeout(function () {
      self.post.object3D.visible = false; self.inicio.object3D.visible = true; self.icono.object3D.visible = true;
      self.ocupado = false;
    }, ms);
  }
});

// Asistente con aspecto de Claude: fondo crema, estrella naranja, botón de enviar
AFRAME.registerComponent('pantalla-claude', {
  init: function () {
    var e = this.el, self = this, W = 3.0, H = 1.9, C = TEXTOS.interacciones.claude;
    this.el.setAttribute('data-int', '');
    this.i = 0; this.ocupado = false;
    mesh(e, { primitive: 'plane', width: W + 0.08, height: H + 0.08 }, { shader: 'flat', color: '#3d3929' }, '0 0 -0.01');
    mesh(e, { primitive: 'plane', width: W, height: H }, { shader: 'flat', color: '#f4efe6' }, '0 0 0', null, { class: 'clickable' });
    mesh(e, { primitive: 'plane', width: 1.7, height: 0.3 }, { shader: 'flat', color: '#e9e1d1' }, f2(W / 2 - 0.15 - 0.85) + ' ' + f2(H / 2 - 0.25) + ' 0.005');
    txt(e, C.pregunta, { width: 1.5, color: '#3d3929', wrapCount: 26 }, f2(W / 2 - 0.15 - 0.85) + ' ' + f2(H / 2 - 0.25) + ' 0.01');
    this.estr = estrella(e, 0.2, '#d97757', f2(-W / 2 + 0.28) + ' 0.3 0.01'); this.estr.object3D.visible = false;
    this.res = txt(e, '', { width: W - 0.9, color: '#3d3929', align: 'left', anchor: 'left', baseline: 'top', wrapCount: 46 }, f2(-W / 2 + 0.5) + ' 0.42 0.01');
    this.conf = txt(e, '', { width: W - 0.9, color: '#8a7f69', align: 'left', anchor: 'left', wrapCount: 60 }, f2(-W / 2 + 0.5) + ' -0.38 0.01');
    // caja de texto con botón de enviar
    mesh(e, { primitive: 'plane', width: W - 0.3, height: 0.42 }, { shader: 'flat', color: '#ddd3bd' }, '0 ' + f2(-H / 2 + 0.33) + ' 0.004');
    mesh(e, { primitive: 'plane', width: W - 0.32, height: 0.4 }, { shader: 'flat', color: '#ffffff' }, '0 ' + f2(-H / 2 + 0.33) + ' 0.006');
    txt(e, C.placeholder, { width: 1.5, color: '#a09983', align: 'left', anchor: 'left', wrapCount: 30 }, f2(-W / 2 + 0.28) + ' ' + f2(-H / 2 + 0.33) + ' 0.01');
    this.btn = el(e, 'a-entity', { position: f2(W / 2 - 0.4) + ' ' + f2(-H / 2 + 0.33) + ' 0.015' });
    mesh(this.btn, { primitive: 'plane', width: 0.3, height: 0.3 }, { shader: 'flat', color: '#d97757' }, '0 0 0', null, { class: 'clickable' });
    mesh(this.btn, { primitive: 'triangle', vertexA: '-0.07 0.0 0', vertexB: '0.07 0.0 0', vertexC: '0 0.09 0' }, { shader: 'flat', color: '#ffffff' }, '0 0.02 0.004');
    mesh(this.btn, { primitive: 'plane', width: 0.035, height: 0.11 }, { shader: 'flat', color: '#ffffff' }, '0 -0.04 0.004');
    this.btn.setAttribute('animation', 'property: scale; from: 1 1 1; to: 1.12 1.12 1.12; dir: alternate; loop: true; dur: 1100; easing: easeInOutSine');
    e.addEventListener('click', function () { self.tocar(); });
    resaltar(e);
  },
  tocar: function () {
    var self = this, C = TEXTOS.interacciones.claude;
    if (this.ocupado) { return; }
    this.ocupado = true;
    var r = C.respuestas[this.i % C.respuestas.length]; this.i++;
    this.btn.object3D.visible = false; this.estr.object3D.visible = true;
    this.estr.setAttribute('animation', 'property: rotation; from: 0 0 0; to: 0 0 60; dur: 1400; loop: true; easing: easeInOutSine; dir: alternate');
    typeInto(this.res, r.t, 20, function () {
      self.conf.setAttribute('text', 'value', r.conf);
      setTimeout(function () {
        self.res.setAttribute('text', 'value', ''); self.conf.setAttribute('text', 'value', '');
        self.estr.removeAttribute('animation'); self.estr.object3D.visible = false;
        self.btn.object3D.visible = true; self.ocupado = false;
      }, tiempoLectura(r.t));
    });
  }
});

// Diccionario 3D: al tocarlo aparece flotando una página con una acepción distinta cada vez
AFRAME.registerComponent('diccionario-click', {
  init: function () {
    var e = this.el, self = this, D = TEXTOS.interacciones.diccionario;
    this.el.setAttribute('data-int', '');
    this.ocupado = false; this.camEl = null;
    var p = e.getAttribute('position');
    this.g = el(e.sceneEl, 'a-entity', { position: f2(p.x) + ' ' + f2(p.y + 1.85) + ' ' + f2(p.z) });
    this.marca = iconoMano(this.g, 2.4, '0.75 0 0.02');
    // la página de papel: aparece completa, de una vez
    this.pagina = el(this.g, 'a-entity', { position: '0 2.1 0', scale: '1.5 1.5 1.5' }); this.pagina.object3D.visible = false;
    mesh(this.pagina, { primitive: 'plane', width: 2.9 + 0.05, height: 2.05 + 0.05 }, { shader: 'flat', color: '#8c7e55' }, '0 0 -0.004');
    mesh(this.pagina, { primitive: 'plane', width: 2.9, height: 2.05 }, { shader: 'flat', color: '#efe6c8' });
    txt(this.pagina, D.palabra, { width: 1.8, color: '#2b2416', align: 'left', anchor: 'left', wrapCount: 20 }, '-1.28 0.85 0.01');
    mesh(this.pagina, { primitive: 'plane', width: 2.64, height: 0.012 }, { shader: 'flat', color: '#8c7e55' }, '0 0.68 0.006');
    var cuerpo = D.acepciones.map(function (a, i) { return (i + 1) + '. ' + a.t + (a.ej ? '\n' + a.ej : ''); }).join('\n\n');
    this.cuerpo = cuerpo;
    txt(this.pagina, cuerpo, { width: 2.6, color: '#2b2416', align: 'left', anchor: 'left', baseline: 'top', wrapCount: 48 }, '-1.28 0.6 0.01');
    txt(this.pagina, D.cita, { width: 2.6, color: '#5b4f33', opacity: 0.85, align: 'left', anchor: 'left', wrapCount: 80 }, '-1.28 -0.92 0.01');
    e.setAttribute('class', 'clickable');
    // el modelo vive en una entidad hija: ella es la que tiene que poder tocarse
    e.addEventListener('model-loaded', function () {
      var m = e.querySelector('[gltf-model]'); if (m) { m.setAttribute('class', 'clickable'); }
    });
    e.addEventListener('click', function () { self.tocar(); });
    // la mano también se puede tocar
    this.g.addEventListener('click', function () { self.tocar(); });
  },
  tocar: function () {
    var self = this;
    if (this.ocupado) { return; }
    this.ocupado = true;
    this.marca.object3D.visible = false; this.pagina.object3D.visible = true;
    setTimeout(function () {
      self.pagina.object3D.visible = false; self.marca.object3D.visible = true; self.ocupado = false;
    }, tiempoLectura(this.cuerpo) + 1500);
  },
  tick: function () {
    if (!this.camEl) { this.camEl = document.querySelector('#cam'); if (!this.camEl) { return; } }
    var c = this.camEl.object3D.position, g = this.g.object3D.position;
    this.g.object3D.rotation.y = Math.atan2(c.x - g.x, c.z - g.z);
  }
});


// =====================================================================
// 10) MÚSICA DE LA PROFUNDIDAD
//     Una sola pieza que cambia con la profundidad: en la superficie suena
//     clara y abierta; al bajar se va apagando (filtro), se vuelve más grave
//     y lenta, y gana eco y espacio. Al emerger, vuelve a abrirse.
// =====================================================================
var SONIDO = { ctx: null, listo: false, mudo: false, t: 0, osc: [], nodos: null, nivel: 0.9, duck: 1, tec: null };
function urlAudio(n) { return BASE + encodeURI(n).replace(/\(/g, '%28').replace(/\)/g, '%29'); }

function sonidoRuido(ctx) {
  var n = ctx.sampleRate * 4, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0), last = 0;
  for (var i = 0; i < n; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3.2; }
  return b;
}
function sonidoReverb(ctx, seg) {
  var n = Math.floor(ctx.sampleRate * seg), b = ctx.createBuffer(2, n, ctx.sampleRate);
  for (var c = 0; c < 2; c++) {
    var d = b.getChannelData(c);
    for (var i = 0; i < n; i++) { d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.6); }
  }
  return b;
}

function iniciarMusica() {
  if (SONIDO.listo) { return; }
  var AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) { return; }
  var ctx = new AC();
  SONIDO.ctx = ctx;
  var master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
  var bus = ctx.createGain(); bus.gain.value = MUSICA.archivo ? 1.0 : 0.55;
  var filtro = ctx.createBiquadFilter(); filtro.type = 'lowpass'; filtro.frequency.value = 9000; filtro.Q.value = 0.7;
  var seco = ctx.createGain(), mojado = ctx.createGain();
  var rev = ctx.createConvolver(); rev.buffer = sonidoReverb(ctx, 4.5);
  bus.connect(filtro); filtro.connect(seco); filtro.connect(rev); rev.connect(mojado);
  seco.connect(master); mojado.connect(master);
  SONIDO.nodos = { master: master, filtro: filtro, seco: seco, mojado: mojado };

  if (MUSICA.archivo) {
    var a = new Audio(urlAudio(MUSICA.archivo));
    a.crossOrigin = 'anonymous'; a.loop = true;
    if ('preservesPitch' in a) { a.preservesPitch = false; }
    ctx.createMediaElementSource(a).connect(bus);
    a.play().catch(function () {});
    SONIDO.audio = a;
  } else {
    // ambiente generado: notas graves que respiran, agua y destellos lejanos
    [[55, 'sine', 0.30], [82.41, 'triangle', 0.10], [110, 'sine', 0.14], [164.81, 'sine', 0.07], [220, 'triangle', 0.04]]
      .forEach(function (n, i) {
        var o = ctx.createOscillator(); o.type = n[1]; o.frequency.value = n[0];
        var base = (i % 2 ? 4 : -4); o.detune.value = base;
        var g = ctx.createGain(); g.gain.value = n[2];
        var lfo = ctx.createOscillator(); lfo.frequency.value = 0.03 + 0.021 * i;
        var lg = ctx.createGain(); lg.gain.value = n[2] * 0.6;
        lfo.connect(lg); lg.connect(g.gain);
        o.connect(g); g.connect(bus); o.start(); lfo.start();
        SONIDO.osc.push({ o: o, base: base });
      });
    var ruido = ctx.createBufferSource(); ruido.buffer = sonidoRuido(ctx); ruido.loop = true;
    var bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 260; bp.Q.value = 0.6;
    var rg = ctx.createGain(); rg.gain.value = 0.35;
    ruido.connect(bp); bp.connect(rg); rg.connect(bus); ruido.start();
    var notas = [329.63, 392, 440, 523.25, 587.33];
    (function ping() {
      if (ctx.state === 'running' && !SONIDO.mudo) {
        var f = notas[Math.floor(Math.random() * notas.length)] * (1 - 0.4 * SONIDO.t);
        var o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f;
        var g = ctx.createGain(), t0 = ctx.currentTime;
        g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(0.09, t0 + 0.06);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 5.5);
        o.connect(g); g.connect(bus); o.start(t0); o.stop(t0 + 5.6);
      }
      setTimeout(ping, 5000 + Math.random() * 9000);
    })();
  }
  if (MUSICA.tecnologia) {
    var ta = new Audio(urlAudio(MUSICA.tecnologia));
    ta.crossOrigin = 'anonymous'; ta.loop = true;
    var tg = ctx.createGain(); tg.gain.value = 0;
    ctx.createMediaElementSource(ta).connect(tg); tg.connect(master);
    ta.play().catch(function () {});
    SONIDO.tec = { audio: ta, gain: tg };
  }
  SONIDO.listo = true;
  ctx.resume();
  SONIDO.actualizar(SONIDO.t);
}

// Sonido del estallido de la burbuja final (ruido filtrado que se apaga rápido)
SONIDO.precargarPop = function () {
  if (!MUSICA.pop || SONIDO.popA) { return; }
  try { SONIDO.popA = new Audio(urlAudio(MUSICA.pop)); SONIDO.popA.preload = 'auto'; SONIDO.popA.load(); } catch (e) {}
};
SONIDO.popGenerado = function () {
  if (!SONIDO.ctx) { return; }
  var c = SONIDO.ctx, n = Math.floor(c.sampleRate * 0.5), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
  for (var i = 0; i < n; i++) { d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 5); }
  var src = c.createBufferSource(); src.buffer = b;
  var f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1800; f.Q.value = 0.8;
  var g = c.createGain(); g.gain.value = 0.7;
  src.connect(f); f.connect(g); g.connect(c.destination); src.start();
};
SONIDO.pop = function () {
  if (SONIDO.mudo) { return; }
  if (MUSICA.pop) {
    try {
      var a = SONIDO.popA || new Audio(urlAudio(MUSICA.pop));
      a.currentTime = 0; a.volume = 1;
      var pr = a.play();
      if (pr && pr.catch) { pr.catch(function () { SONIDO.popGenerado(); }); }
      return;
    } catch (e) {}
  }
  SONIDO.popGenerado();
};

// t: 0 = superficie, 1 = fondo
SONIDO.actualizar = function (t) {
  if (!SONIDO.ctx || !SONIDO.nodos) { return; }
  var c = SONIDO.ctx, n = SONIDO.nodos, now = c.currentTime;
  SONIDO.t = t;
  n.filtro.frequency.setTargetAtTime(9000 * Math.pow(0.04, t), now, 0.4);
  n.mojado.gain.setTargetAtTime(0.15 + 0.7 * t, now, 0.4);
  n.seco.gain.setTargetAtTime(1 - 0.45 * t, now, 0.4);
  n.master.gain.setTargetAtTime(SONIDO.mudo ? 0 : (SONIDO.nivel - 0.35 * t) * SONIDO.duck, now, 0.5);
  // el sonido de computadora aparece al acercarse a la superficie, mezclado con el mar
  if (SONIDO.tec) { SONIDO.tec.gain.gain.setTargetAtTime(1.2 * Math.min(1, Math.max(0, (0.24 - t) / 0.17)), now, 0.8); }
  SONIDO.osc.forEach(function (x) { x.o.detune.setTargetAtTime(x.base - 500 * t, now, 0.8); });
  if (SONIDO.audio) { SONIDO.audio.playbackRate = 1 - 0.15 * t; }
};

// Pantalla de entrada (hace falta un clic para que el navegador permita el sonido) y botón de silencio.
(function () {
  var ov = document.getElementById('entrada'), bs = document.getElementById('btn-sonido');
  function etiqueta() { if (bs) { bs.textContent = SONIDO.mudo || !SONIDO.listo ? 'Sonido: no' : 'Sonido: sí'; } }
  function entrar(conSonido) {
    // si algo falla con el audio, el recorrido igual empieza
    try {
      if (conSonido) { SONIDO.mudo = false; iniciarMusica(); } else { SONIDO.mudo = true; }
      if (SONIDO.listo) { SONIDO.actualizar(SONIDO.t); }
    } catch (err) { SONIDO.mudo = true; if (window.console) { console.warn('Sonido no disponible:', err); } }
    etiqueta();
    var fu = document.getElementById('fundido');
    if (fu) { fu.classList.add('negro'); }
    setTimeout(function () {
      // el recorrido empieza en el fondo, en la zona más oscura, para ir emergiendo
      RECORRIDO.fase = 'recorrido';
      RECORRIDO.bloqueado = true;
      document.body.classList.add('sin-bajar');
      document.body.classList.remove('intro');
      var cam = document.getElementById('cam');
      cam.object3D.position.set(0, RECORRIDO.inicioY, 0);
      var lc = cam.components['look-controls'];
      if (lc && lc.yawObject) { lc.yawObject.rotation.y = 0; lc.pitchObject.rotation.x = 0.18; }
      cam.setAttribute('look-controls', 'enabled', true);
      cam.setAttribute('wasd-controls', 'enabled', true);
      var intro = document.getElementById('intro-escena'); if (intro) { intro.setAttribute('visible', false); }
      if (ov) { ov.style.display = 'none'; }
      if (fu) { fu.classList.remove('negro'); }
      var ay = document.getElementById('ayuda'); if (ay) { ay.classList.add('visible'); }
    }, 1000);
  }
  var b1 = document.getElementById('btn-entrar'), b2 = document.getElementById('btn-entrar-mudo');
  if (b1) { b1.addEventListener('click', function () { entrar(true); }); }
  if (b2) { b2.addEventListener('click', function () { entrar(false); }); }
  if (bs) {
    bs.addEventListener('click', function () {
      if (!SONIDO.listo) { SONIDO.mudo = false; iniciarMusica(); }
      else { SONIDO.mudo = !SONIDO.mudo; SONIDO.actualizar(SONIDO.t); }
      if (FIN.tele && FIN.tele.video) { FIN.tele.video.muted = !!SONIDO.mudo; }
      etiqueta();
    });
  }
  document.body.classList.add('sin-bajar');
  if (!ov) { RECORRIDO.fase = 'recorrido'; var ay = document.getElementById('ayuda'); if (ay) { ay.classList.add('visible'); } }
  etiqueta();
})();


// =====================================================================
// 11) FINAL: botones tras el video, burbuja que estalla y pantalla de cierre
// =====================================================================
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var fu = $('fundido'), fin = $('final'), burbuja = $('final-burbuja'), escena = $('final-escena');
  var cam = $('cam'), shards = [], raf = null;
  if ($('final-titulo')) { $('final-titulo').textContent = FINAL.titulo; }
  if ($('final-frase')) { $('final-frase').textContent = FINAL.frase; }
  if ($('final-creditos')) { $('final-creditos').innerHTML = FINAL.creditos.split('\n').join('<br>'); }

  function irA(x, y, z) {
    cam.object3D.position.set(x, y, z);
    var lc = cam.components['look-controls'];
    if (lc && lc.yawObject) { lc.yawObject.rotation.y = 0; lc.pitchObject.rotation.x = 0; }
  }
  function estallar() {
    var u = burbuja.components.pompa.uOp;
    SONIDO.pop();
    var t0 = performance.now(), ult = t0, p0 = burbuja.object3D.position.clone();
    // fragmentos: burbujitas que salen disparadas
    var r = rng(5);
    for (var i = 0; i < 46; i++) {
      var rad = 0.05 + r() * 0.2;
      var e = el(escena, 'a-entity', { pompa: { forma: 'esferica', r: rad }, position: f2(p0.x) + ' ' + f2(p0.y) + ' ' + f2(p0.z) });
      var a1 = r() * Math.PI * 2, a2 = (r() - 0.5) * Math.PI, sp = 2 + r() * 4.5;
      shards.push({ e: e, vx: Math.cos(a1) * Math.cos(a2) * sp, vy: Math.sin(a2) * sp + 0.4, vz: Math.sin(a1) * Math.cos(a2) * sp * 0.8, life: 1.4 + r() * 1.2 });
    }
    function paso(now) {
      var t = (now - t0) / 1000;
      var k = Math.min(1, t / 0.22);
      burbuja.object3D.scale.setScalar(1 + 0.45 * k);
      u.value = Math.max(0, 1 - k * 1.6);
      shards.forEach(function (sh) {
        var c = sh.e.components.pompa; if (!c) { return; }
        var d = 1 - Math.min(1, t / sh.life);
        var dt = Math.min(0.05, (now - ult) / 1000);
        sh.e.object3D.position.x += sh.vx * dt * (0.4 + d); sh.e.object3D.position.y += sh.vy * dt * (0.4 + d); sh.e.object3D.position.z += sh.vz * dt * (0.4 + d);
        c.uOp.value = Math.max(0, Math.min(1, d * 1.4));
      });
      ult = now;
      if (t < 3) { raf = requestAnimationFrame(paso); }
      else { limpiar(); }
    }
    raf = requestAnimationFrame(paso);
  }
  function limpiar() {
    shards.forEach(function (sh) { if (sh.e.parentNode) { sh.e.parentNode.removeChild(sh.e); } });
    shards = [];
  }

  function terminar() {
    if (RECORRIDO.fase !== 'recorrido') { return; }
    var o = $('fin-video'); if (o) { o.classList.remove('visible'); }
    SONIDO.precargarPop();
    fu.classList.add('claro'); fu.classList.add('negro');
    setTimeout(function () {
      RECORRIDO.fase = 'final';
      document.body.classList.add('final');
      if (FIN.tele) { FIN.tele.volverAEsperar(); }
      cam.setAttribute('look-controls', 'enabled', false);
      cam.setAttribute('wasd-controls', 'enabled', false);
      irA(1000, -30, 0);
      escena.setAttribute('visible', true);
      burbuja.components.pompa.uOp.value = 1; burbuja.object3D.scale.setScalar(1);
      SONIDO.duck = 0.55; if (SONIDO.listo) { SONIDO.actualizar(0); }
      fu.classList.remove('negro');
      setTimeout(function () { fu.classList.remove('claro'); }, 1000);
      setTimeout(estallar, 3200);
      setTimeout(function () { fin.classList.add('visible'); }, 4800);
    }, 1000);
  }

  function reiniciar() {
    fin.classList.remove('visible');
    fu.classList.add('claro'); fu.classList.add('negro');
    setTimeout(function () {
      cancelAnimationFrame(raf); limpiar();
      RECORRIDO.fase = 'intro'; RECORRIDO.bloqueado = true;
      document.body.classList.remove('final'); document.body.classList.add('intro'); document.body.classList.add('sin-bajar');
      escena.setAttribute('visible', false);
      var intro = $('intro-escena'); if (intro) { intro.setAttribute('visible', true); }
      if (FIN.tele) { FIN.tele.reiniciar(); }
      SONIDO.duck = 1; if (SONIDO.listo) { SONIDO.actualizar(0); }
      irA(500, -30, 0);
      var ov = $('entrada'); if (ov) { ov.style.display = ''; }
      fu.classList.remove('negro');
      setTimeout(function () { fu.classList.remove('claro'); }, 1000);
    }, 1000);
  }

  if ($('btn-continuar')) { $('btn-continuar').addEventListener('click', function () { if (FIN.tele) { FIN.tele.seguir(); } }); }
  if ($('btn-terminar')) { $('btn-terminar').addEventListener('click', terminar); }
  if ($('btn-reiniciar')) { $('btn-reiniciar').addEventListener('click', reiniciar); }
  FIN.terminar = terminar; FIN.reiniciar = reiniciar;
})();
