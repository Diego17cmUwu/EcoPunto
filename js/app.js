(() => {
  'use strict';

  const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const A = window.anime || null;

  const CAT = {
    blanco: {
      n: 'Caneca blanca',
      chip: 'BLANCO',
      s: 'Aprovechables',
      c: '#ffffff',
      binColor: '#e9ecea',
      desc: 'Aquí van los residuos reciclables limpios y secos como plástico, vidrio, cartón, papel y metales.',
      yes: [
        'Botellas plásticas, envases de yogur y detergente enjuagados',
        'Cajas de cartón desarmadas, papel y revistas secas',
        'Frascos y botellas de vidrio enteros',
        'Latas de gaseosa, latas de atún y cajas Tetra Pak limpias'
      ],
      no: [
        'Cartón o papel untado de grasa o comida',
        'Papel higiénico, servilletas sucias o pañales',
        'Pilas, bombillos o restos de comida'
      ],
      tip: 'Regla clave: vacía, enjuaga rápido si contenía alimentos y deja secar antes de depositar.'
    },
    verde: {
      n: 'Caneca verde',
      chip: 'VERDE',
      s: 'Orgánicos aprovechables',
      c: '#2d6a4f',
      binColor: '#2d6a4f',
      desc: 'Recibe restos de comida cruda o cocida sin exceso de líquido y residuos vegetales de jardín.',
      yes: [
        'Cáscaras de frutas, verduras, plátano y yuca',
        'Borra de café, cáscaras de huevo y semillas',
        'Hojas secas, flores marchitas y pasto cortado'
      ],
      no: [
        'Bolsas plásticas convencionales ni empaques de mecato',
        'Aceite de cocina usado o líquidos en exceso',
        'Colillas de cigarrillo o pañales'
      ],
      tip: 'Regla clave: escurre los líquidos para evitar malos olores y usa estos restos para compost si tienes patio.'
    },
    negro: {
      n: 'Caneca negra',
      chip: 'NEGRO',
      s: 'No aprovechables',
      c: '#1f2321',
      binColor: '#1f2321',
      desc: 'Destinada a residuos que ya no pueden reciclarse ni compostarse por estar contaminados o ser multicapa.',
      yes: [
        'Papel higiénico usado, servilletas sucias y tapabocas',
        'Pañales desechables y toallas higiénicas bien envueltos',
        'Empaques metalizados de mecato, icopor sucio y cajas con grasa'
      ],
      no: [
        'Botellas, latas o cartón limpios y secos',
        'Pilas, medicamentos vencidos, bombillos o celulares',
        'Aceite de cocina usado'
      ],
      tip: 'Regla clave: si un material reciclable está manchado con grasa o comida que no sale fácil, va en la negra.'
    },
    rojo: {
      n: 'Caneca roja',
      chip: 'ROJO',
      s: 'Peligrosos y riesgo biológico',
      c: '#c62828',
      binColor: '#c62828',
      desc: 'Para residuos cortopunzantes, con sangre o tóxicos que pueden lastimar o enfermar a quien los recoge.',
      yes: [
        'Jeringas y agujas dentro de un guardián (recipiente rígido rojo)',
        'Agujas de insulina y lancetas de glucómetro',
        'Gasas o algodones con sangre',
        'Envases de insecticidas, venenos y termómetros de mercurio rotos'
      ],
      no: [
        'Agujas sueltas en bolsas de basura común',
        'Botellas, cartón o restos de comida',
        'Pilas, celulares o bombillos (van a recolección especial)'
      ],
      tip: 'Regla clave: no vuelvas a tapar la aguja; échala en un recipiente rígido bien cerrado, márcalo como peligroso y entrégalo en un centro de salud o punto autorizado.'
    },
    especial: {
      n: 'Recolección especial',
      chip: 'POSCONSUMO',
      s: 'No va en ninguna caneca',
      c: '#9c7432',
      binColor: '#9c7432',
      desc: 'Residuos peligrosos o posconsumo que requieren entrega segura en puntos autorizados.',
      yes: [
        'Pilas y baterías usadas (puntos en supermercados o centros comerciales)',
        'Medicamentos vencidos (Puntos Azules en droguerías)',
        'Bombillos ahorradores, tubos fluorescentes, celulares y cargadores',
        'Aceite de cocina usado en botella plástica bien tapada'
      ],
      no: [
        'Mezclarlos con la basura común de la caneca negra',
        'Verter aceite usado por el lavaplatos o alcantarilla',
        'Romper bombillos o abrir pilas'
      ],
      tip: 'Regla clave: guárdalos aparte en casa en un recipiente seguro y entrégalos cuando vayas a un punto posconsumo.'
    }
  };

  /* 53 residuos: 35 originales + 13 cotidianos + 5 peligrosos nuevos */
  const D = [
    ['Botella de plástico', 'blanco', 'Vacíala y aplástala para que ocupe menos espacio.', ['Vacía', 'Aplastada', 'Con tapa'], 'pet agua gaseosa envase'],
    ['Lata de gaseosa', 'blanco', 'Enjuágala y déjala secar antes de depositarla.', ['Enjuagada', 'Seca'], 'aluminio bebida cerveza'],
    ['Periódico', 'blanco', 'Debe estar seco y sin restos de comida.', ['Seco', 'Limpio'], 'papel prensa diario'],
    ['Caja de cartón', 'blanco', 'Desármala y aplánala.', ['Desarmada', 'Seca'], 'embalaje domicilio'],
    ['Caja de cereal', 'blanco', 'Retira la bolsa interna si tiene restos.', ['Limpia', 'Aplanada'], 'carton plegadiza'],
    ['Frasco de vidrio', 'blanco', 'Vacío y limpio; la tapa metálica también va en blanca.', ['Vacío', 'Limpio'], 'mermelada compota conserva'],
    ['Botella de vidrio', 'blanco', 'Entrégala entera y vacía.', ['Entera', 'Vacía'], 'jugo vino cerveza'],
    ['Hojas de cuaderno', 'blanco', 'Papel seco y sin grasa.', ['Seco', 'Sin comida'], 'cuaderno apuntes oficina'],
    ['Revista', 'blanco', 'Seca y sin plástico encima.', ['Seca', 'Sin envoltura'], 'catalogo papel'],
    ['Caja de leche (Tetra Pak)', 'blanco', 'Enjuágala, ábrela y aplánala.', ['Enjuagada', 'Aplanada'], 'tetrapak jugo crema'],
    ['Envase de yogur', 'blanco', 'Lávalo para que no contamine el resto.', ['Enjuagado', 'Seco'], 'kumis plastico lacteo'],
    ['Bolsa plástica limpia', 'blanco', 'Junta varias dentro de una sola.', ['Limpia', 'Seca'], 'mercado empaque'],
    ['Cáscara de banano', 'verde', 'Los restos de frutas son orgánicos aprovechables.', ['Escurrida'], 'fruta platano organico'],
    ['Restos de comida', 'verde', 'Escúrrelos bien antes de depositarlos.', ['Sin exceso de líquido'], 'sobras almuerzo cocina'],
    ['Cáscara de huevo', 'verde', 'Puedes triturarla para compost.', ['Orgánico'], 'cocina compost'],
    ['Borra de café', 'verde', 'Sirve como abono para plantas.', ['Escurrida'], 'cafe tinto cuncho'],
    ['Hojas secas', 'verde', 'Residuo de jardín: va en la verde.', ['Jardín'], 'arbol patio poda'],
    ['Pasto cortado', 'verde', 'Residuo de jardín: va en la verde.', ['Jardín'], 'cesped poda'],
    ['Cáscaras de verduras', 'verde', 'Ideal para hacer compost en casa.', ['Orgánico'], 'papa tomate cebolla zanahoria'],
    ['Flores marchitas', 'verde', 'Residuo vegetal aprovechable.', ['Vegetal'], 'ramo jardin'],
    ['Papel higiénico usado', 'negro', 'Está contaminado: no se puede aprovechar.', ['No reciclable'], 'bano sanitario'],
    ['Servilleta sucia', 'negro', 'Con grasa o comida ya no es aprovechable.', ['Con grasa'], 'papel cocina mesa'],
    ['Pañal desechable', 'negro', 'Envuélvelo bien antes de depositarlo.', ['Bien cerrado'], 'bebe sanitario'],
    ['Toalla higiénica', 'negro', 'Envuélvela en papel antes de botarla.', ['Envuelta'], 'sanitario bano'],
    ['Tapabocas usado', 'negro', 'Córtale las tiras antes de botarlo.', ['Cortar tiras'], 'mascarilla bioseguridad'],
    ['Caja de pizza con grasa', 'negro', 'La grasa impide reciclar el cartón; la parte limpia sí va en blanca.', ['Solo parte sucia'], 'carton aceite'],
    ['Colilla de cigarrillo', 'negro', 'Nunca la botes en la calle.', ['Apagada'], 'tabaco filtro'],
    ['Chicle', 'negro', 'Envuélvelo en un papel.', ['Envuelto'], 'goma mascar'],
    ['Empaque metalizado de mecato', 'negro', 'Bolsas de papas y similares no son aprovechables.', ['Multicapa'], 'papitas galletas dulces'],
    ['Icopor sucio', 'negro', 'Con restos de comida no es aprovechable.', ['Contaminado'], 'portacomida poliestireno'],
    ['Pilas', 'especial', 'Llévalas a un punto de recolección de pilas.', ['Punto posconsumo'], 'baterias control'],
    ['Medicamentos vencidos', 'especial', 'Entrégalos en puntos de recolección de medicamentos.', ['Punto Azul'], 'pastillas jarabe farmacia'],
    ['Bombillo', 'especial', 'Requieren recolección especial; no los rompas.', ['Sin romper'], 'foco iluminacion led'],
    ['Celular viejo', 'especial', 'Es un aparato electrónico: recolección especial.', ['RAEE'], 'telefono bateria'],
    ['Cargador o cables', 'especial', 'Residuo electrónico: recolección especial.', ['RAEE'], 'usb adaptador electronico'],
    ['Aceite de cocina usado', 'especial', 'Déjalo enfriar, envásalo en botella plástica tapada y llévalo a un punto especial.', ['En botella tapada'], 'fritura grasa sarten'],
    ['Lata de atún enjuagada', 'blanco', 'Enjuágala bien para retirar el aceite y dobla la tapa hacia adentro.', ['Limpia', 'Sin olor'], 'conserva metal'],
    ['Tapa plástica', 'blanco', 'Puedes dejarla enroscada en la botella o reunirla para tapitas solidarias.', ['Limpia'], 'tapa botella gaseosa'],
    ['Envase de detergente', 'blanco', 'Escúrrelo o enjuágalo brevemente y déjalo con su tapa.', ['Vacío', 'Limpio'], 'suavizante jabon aseo'],
    ['Botella de aceite limpia', 'blanco', 'Si estaba nueva o bien limpia sin exceso de residuo, va en blanca; si contiene aceite usado, es especial.', ['Escurrida'], 'plastico cocina'],
    ['Papel aluminio limpio', 'blanco', 'Si está libre de comida y grasa, haz una bola compacta y llévalo a la blanca.', ['Limpio', 'Compactado'], 'aluminio cocina'],
    ['Papel aluminio con grasa', 'negro', 'Cuando tiene salsa o comida adherida no se aprovecha y va en la negra.', ['Con grasa'], 'aluminio sucio'],
    ['Vaso de cartón encerado usado', 'negro', 'Los vasos desechables de café o jugo con recubrimiento plástico van en la negra.', ['Desechable'], 'cafe tinto plastificado'],
    ['Vidrio roto envuelto en cartón', 'negro', 'Envuélvelo en cartón o periódico grueso y márcalo para proteger a quien recolecta.', ['Envuelto y marcado'], 'espejo vaso roto'],
    ['Cáscara de plátano y yuca', 'verde', 'Residuos vegetales muy comunes en casa; ideales para abono o compostaje.', ['Orgánico'], 'cocina patacon yuca'],
    ['Semillas y pepas de fruta', 'verde', 'Mango, aguacate o cítricos van en la caneca verde.', ['Orgánico'], 'aguacate mango limon'],
    ['Tubo fluorescente', 'especial', 'Contiene sustancias peligrosas; guárdalo sin romper para entrega posconsumo.', ['Sin romper', 'Peligroso'], 'lampara luz'],
    ['Jeringas o agujas domésticas', 'rojo', 'Sin volver a tapar la aguja, échalas en un guardián o recipiente rígido cerrado y entrégalo en un centro de salud.', ['Recipiente rígido', 'Peligroso'], 'medico cortopunzante jeringa aguja'],
    ['Aguja de insulina', 'rojo', 'Va en un guardián o envase rígido bien cerrado, nunca suelta en la basura.', ['Recipiente rígido'], 'diabetes cortopunzante pluma'],
    ['Lanceta de glucómetro', 'rojo', 'Es cortopunzante: guárdala en un recipiente rígido junto con las agujas.', ['Recipiente rígido'], 'diabetes azucar glucosa'],
    ['Gasa con sangre', 'rojo', 'Tiene riesgo biológico: ciérrala en una bolsa roja o recipiente marcado.', ['Riesgo biológico'], 'algodon curacion herida'],
    ['Envase de insecticida', 'rojo', 'Es tóxico: no lo laves ni lo reutilices; entrégalo a un programa de recolección.', ['Tóxico', 'No reutilizar'], 'veneno plaguicida raid fumigar'],
    ['Termómetro de mercurio roto', 'rojo', 'El mercurio es tóxico: recógelo con guantes, ciérralo en un frasco y no lo toques.', ['Tóxico', 'Frasco cerrado'], 'mercurio vidrio fiebre']
  ];

  const TIPS = [
    {
      tag: 'En el mercado',
      t: 'Lleva tu bolsa de tela',
      d: 'Úsala en la tienda y el mercado para no recibir bolsas plásticas.',
      svg: '<path d="M7 9h10l1 11H6L7 9z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M9.5 9V6.5a2.5 2.5 0 0 1 5 0V9" stroke="currentColor" stroke-width="2" fill="none"/>'
    },
    {
      tag: 'Hidratación',
      t: 'Usa un termo',
      d: 'Rellenar una botella reutilizable evita comprar envases de un solo uso.',
      svg: '<rect x="8" y="6" width="8" height="14" rx="2.5" stroke="currentColor" stroke-width="2" fill="none"/><path d="M9.5 6V4h5v2M8 11h8" stroke="currentColor" stroke-width="2"/>'
    },
    {
      tag: 'En la cocina',
      t: 'Reutiliza frascos',
      d: 'Los frascos de vidrio sirven para guardar granos, especias o lápices.',
      svg: '<rect x="7" y="7" width="10" height="13" rx="2" stroke="currentColor" stroke-width="2" fill="none"/><path d="M8 7V4.5h8V7M7 12h10" stroke="currentColor" stroke-width="2"/>'
    },
    {
      tag: 'Jardín y abono',
      t: 'Haz compost',
      d: 'Con los residuos de la caneca verde puedes abonar tus plantas.',
      svg: '<path d="M12 20V10M12 14c-4 0-6-3-6-6 3 0 6 2 6 6zM12 12c4 0 6-3 6-6-3 0-6 2-6 6z" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>'
    },
    {
      tag: 'Estudio y oficina',
      t: 'Usa ambas caras',
      d: 'Imprime y escribe por los dos lados de la hoja.',
      svg: '<rect x="6" y="4" width="12" height="16" rx="2" stroke="currentColor" stroke-width="2" fill="none"/><path d="M9 9h6M9 13h6M9 17h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
    },
    {
      tag: 'Economía circular',
      t: 'Repara antes de botar',
      d: 'Ropa, zapatos y aparatos pueden tener una segunda vida.',
      svg: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.1-2.1 2.6-2.4z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>'
    },
    {
      tag: 'Consumo consciente',
      t: 'Compra lo necesario',
      d: 'Planear las compras reduce empaques y comida desperdiciada.',
      svg: '<circle cx="9" cy="19" r="1.5" fill="currentColor"/><circle cx="17" cy="19" r="1.5" fill="currentColor"/><path d="M3 5h2l2.5 10h10.5l2-7H6.5" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
    },
    {
      tag: 'Comunidad',
      t: 'Dona lo que no usas',
      d: 'Ropa, juguetes y libros pueden servirle a alguien más.',
      svg: '<path d="M12 20s-7-4.5-7-9.5A4 4 0 0 1 12 8a4 4 0 0 1 7 2.5C19 15.5 12 20 12 20z" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/>'
    }
  ];

  const norm = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  /* ------------------------------------------------------------------
     1. Tema Claro / Oscuro
     ------------------------------------------------------------------ */
  const rootEl = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  const applyTheme = (theme, animateIcon = false) => {
    rootEl.setAttribute('data-bs-theme', theme);
    themeBtn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    try { localStorage.setItem('ecopunto_theme', theme); } catch (_) {}
    if (animateIcon && A && !RM) {
      A({ targets: themeBtn, rotate: [0, 360], duration: 480, easing: 'easeOutBack' });
    }
  };
  let savedTheme = null;
  try { savedTheme = localStorage.getItem('ecopunto_theme'); } catch (_) {}
  const initialTheme = savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  applyTheme(initialTheme, false);

  themeBtn.addEventListener('click', () => {
    const next = rootEl.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next, true);
  });

  /* ------------------------------------------------------------------
     2. Barra de progreso de scroll & Offcanvas móvil
     ------------------------------------------------------------------ */
  const progressBar = document.getElementById('scrollProgress');
  const updateScrollProgress = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const pct = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
    progressBar.style.width = pct + '%';
  };
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  const drawerEl = document.getElementById('mobileDrawer');
  document.querySelectorAll('.drawer-link').forEach((link) => {
    link.addEventListener('click', () => {
      const instance = bootstrap.Offcanvas.getInstance(drawerEl);
      if (instance) instance.hide();
    });
  });

  /* Toast helper */
  const toastEl = document.getElementById('ecoToast');
  const toastBody = document.getElementById('ecoToastBody');
  const toastInstance = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2600 });
  const showToast = (msg) => {
    toastBody.textContent = msg;
    toastInstance.show();
  };

  /* ------------------------------------------------------------------
     3. Hero Interactivo + Anime.js
     ------------------------------------------------------------------ */
  const drops = document.querySelectorAll('.drop');
  const lids = document.querySelectorAll('.lid');
  const heroBins = document.querySelectorAll('.hero-bin');
  const heroCapTitle = document.getElementById('heroCapTitle');
  const heroCapDesc = document.getElementById('heroCapDesc');
  const heroCapAction = document.getElementById('heroCapAction');
  const heroMotionToggle = document.getElementById('heroMotionToggle');
  const heroMotionText = document.getElementById('heroMotionText');

  let heroTl = null;
  let heroPaused = false;
  let activeHeroBin = 'blanco';

  if (A && !RM) {
    heroTl = A.timeline({ loop: true, easing: 'easeInQuad' });
    drops.forEach((g, i) => {
      const lid = lids[i];
      const bin = heroBins[i];
      heroTl
        .add({ targets: lid, translateY: [0, -34], duration: 260, easing: 'easeOutBack' })
        .add({ targets: g, translateY: [0, 185], opacity: [1, 1], rotate: [0, i === 2 ? 36 : -22], duration: 620 }, '-=80')
        .add({ targets: g, opacity: [1, 0], duration: 120 })
        .add({ targets: bin, scale: [1, 1.04, 1], duration: 280, easing: 'easeOutQuad' }, '-=100')
        .add({ targets: lid, translateY: 0, duration: 400, easing: 'easeOutBounce' })
        .add({ targets: g, translateY: 0, rotate: 0, opacity: [0, 0], duration: 10 });
    });
    heroTl.add({
      targets: '.drop',
      opacity: [0, 1],
      translateY: [-18, 0],
      duration: 460,
      delay: A.stagger(110),
      easing: 'easeOutQuad'
    });
  }

  heroMotionToggle.addEventListener('click', () => {
    if (!heroTl) return;
    heroPaused = !heroPaused;
    if (heroPaused) heroTl.pause();
    else heroTl.play();
    heroMotionToggle.setAttribute('aria-pressed', heroPaused ? 'true' : 'false');
    heroMotionText.textContent = heroPaused ? 'Reanudar escena' : 'Pausar escena';
  });

  const selectHeroBin = (binKey) => {
    activeHeroBin = binKey;
    const info = CAT[binKey];
    heroCapTitle.textContent = `${info.n} · ${info.s}`;
    heroCapDesc.textContent = info.desc;
    heroCapAction.classList.remove('d-none');

    if (A && !RM) {
      const targetBin = document.querySelector(`.hero-bin[data-bin="${binKey}"]`);
      if (targetBin) {
        A({ targets: targetBin, scale: [1, 1.07, 1], duration: 480, easing: 'easeOutElastic(1, .6)' });
      }
    }
  };

  heroBins.forEach((bin) => {
    bin.addEventListener('click', () => selectHeroBin(bin.dataset.bin));
    bin.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectHeroBin(bin.dataset.bin);
      }
    });
  });

  heroCapAction.addEventListener('click', () => {
    applyCategoryFilter(activeHeroBin);
    document.getElementById('buscador').scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
  });

  /* Contadores KPI Hero */
  document.querySelectorAll('.metric-val').forEach((el) => {
    const target = Number(el.dataset.count) || 0;
    if (A && !RM) {
      const obj = { v: 0 };
      A({
        targets: obj,
        v: target,
        round: 1,
        duration: 1300,
        easing: 'easeOutExpo',
        update: () => { el.textContent = obj.v; }
      });
    } else {
      el.textContent = target;
    }
  });

  /* ------------------------------------------------------------------
     4. Scroll Reveal + Trazado conector
     ------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      revealObserver.unobserve(entry.target);
      if (A && !RM) {
        A({
          targets: entry.target,
          opacity: [0, 1],
          translateY: [24, 0],
          duration: 650,
          easing: 'easeOutCubic'
        });
      } else {
        entry.target.style.opacity = '1';
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.rv').forEach((el) => revealObserver.observe(el));

  const stepPath = document.getElementById('stepPath');
  if (stepPath && A && !RM) {
    const pathObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        pathObs.unobserve(entry.target);
        A({
          targets: stepPath,
          strokeDashoffset: [A.setDashoffset, 0],
          duration: 1100,
          easing: 'easeInOutSine'
        });
      });
    }, { threshold: 0.3 });
    pathObs.observe(stepPath);
  }

  /* Animación sutil del logo en Navbar */
  const brandLogoLink = document.getElementById('brandLogoLink');
  const navLogoMark = document.getElementById('navLogoMark');
  if (brandLogoLink && navLogoMark && A && !RM) {
    brandLogoLink.addEventListener('mouseenter', () => {
      A({ targets: navLogoMark, scale: [1, 1.08, 1], rotate: [0, -6, 0], duration: 520, easing: 'easeOutBack' });
    });
  }

  /* ------------------------------------------------------------------
     5. Carrusel Bootstrap "¿Por qué separar?"
     ------------------------------------------------------------------ */
  const carWhyEl = document.getElementById('carWhy');
  const whyCurrent = document.getElementById('whyCurrent');
  const whyPlayToggle = document.getElementById('whyPlayToggle');
  const whyPlayLabel = document.getElementById('whyPlayLabel');
  const whyCarousel = bootstrap.Carousel.getOrCreateInstance(carWhyEl, {
    interval: RM ? false : 6500,
    ride: RM ? false : 'carousel'
  });
  let whyPaused = RM;

  carWhyEl.addEventListener('slid.bs.carousel', (e) => {
    whyCurrent.textContent = String(e.to + 1).padStart(2, '0');
    if (A && !RM) {
      const activeSlide = e.relatedTarget;
      const art = activeSlide.querySelector('.why-photo');
      const copy = activeSlide.querySelector('.why-copy');
      A({ targets: art, scale: [0.94, 1], opacity: [0.5, 1], duration: 500, easing: 'easeOutCubic' });
      A({ targets: copy, translateY: [14, 0], opacity: [0, 1], duration: 480, easing: 'easeOutQuad' });
    }
  });

  whyPlayToggle.addEventListener('click', () => {
    whyPaused = !whyPaused;
    if (whyPaused) whyCarousel.pause();
    else whyCarousel.cycle();
    whyPlayToggle.setAttribute('aria-pressed', whyPaused ? 'true' : 'false');
    whyPlayLabel.textContent = whyPaused ? 'Reanudar' : 'Pausar';
  });

  /* ------------------------------------------------------------------
     6. Modal Código de Colores
     ------------------------------------------------------------------ */
  const binModalEl = document.getElementById('binModal');
  const binModal = bootstrap.Modal.getOrCreateInstance(binModalEl);
  const binModalChip = document.getElementById('binModalChip');
  const binModalTitle = document.getElementById('binModalTitle');
  const binModalSubtitle = document.getElementById('binModalSubtitle');
  const binModalYes = document.getElementById('binModalYes');
  const binModalNo = document.getElementById('binModalNo');
  const binModalTip = document.getElementById('binModalTip');
  const binModalSearch = document.getElementById('binModalSearch');
  let modalBinKey = 'blanco';

  const openBinModal = (key) => {
    const info = CAT[key];
    if (!info) return;
    modalBinKey = key;
    binModalChip.textContent = info.chip;
    binModalChip.style.background = key === 'blanco' ? '#143325' : info.binColor;
    binModalTitle.textContent = info.n;
    binModalSubtitle.textContent = `${info.s} — ${info.desc}`;
    binModalYes.innerHTML = info.yes.map((item) => `<li>${esc(item)}</li>`).join('');
    binModalNo.innerHTML = info.no.map((item) => `<li>${esc(item)}</li>`).join('');
    binModalTip.innerHTML = `<strong>Consejo práctico:</strong> ${esc(info.tip)}`;
    binModal.show();
  };

  document.querySelectorAll('[data-open-bin]').forEach((btn) => {
    btn.addEventListener('click', () => openBinModal(btn.dataset.openBin));
  });

  binModalSearch.addEventListener('click', () => {
    binModal.hide();
    applyCategoryFilter(modalBinKey);
    document.getElementById('buscador').scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
  });

  /* ------------------------------------------------------------------
     7. Buscador Inteligente de Residuos
     ------------------------------------------------------------------ */
  const q = document.getElementById('q');
  const clearSearchBtn = document.getElementById('clearSearch');
  const res = document.getElementById('res');
  const resCount = document.getElementById('resCount');
  const emptyHelper = document.getElementById('emptyHelper');
  const emptyTerm = document.getElementById('emptyTerm');
  const miniBin = document.getElementById('miniBin');
  const miniBinUse = document.getElementById('miniBinUse');
  const ansCat = document.getElementById('ansCat');
  const ansT = document.getElementById('ansT');
  const ansItem = document.getElementById('ansItem');
  const ansPrep = document.getElementById('ansPrep');
  const ansD = document.getElementById('ansD');
  const copyAdviceBtn = document.getElementById('copyAdvice');
  const ansModalBtn = document.getElementById('ansModalBtn');

  let activeCat = 'all';
  let selectedIdx = 0;

  document.getElementById('quick').innerHTML = ['Botella', 'Pilas', 'Cáscara', 'Servilleta', 'Jeringa', 'Cartón', 'Aceite', 'Tetra Pak']
    .map((t) => `<button type="button">${t}</button>`)
    .join('');

  document.getElementById('quick').addEventListener('click', (e) => {
    if (e.target.tagName !== 'BUTTON') return;
    q.value = e.target.textContent;
    activeCat = 'all';
    syncFilterPills();
    renderList();
  });

  const syncFilterPills = () => {
    document.querySelectorAll('#catFilters .nav-link').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.cat === activeCat);
    });
  };

  function applyCategoryFilter(cat) {
    activeCat = cat;
    syncFilterPills();
    renderList(true);
  }

  document.getElementById('catFilters').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-cat]');
    if (!btn) return;
    applyCategoryFilter(btn.dataset.cat);
  });

  const ansEl = document.getElementById('ans');

  const showAnswer = (i, shouldAnimate = true) => {
    const d = D[i];
    if (!d) return;
    selectedIdx = i;
    const c = CAT[d[1]];

    res.querySelectorAll('li').forEach((li) => li.classList.toggle('on', Number(li.dataset.i) === i));
    ansCat.textContent = c.s;
    ansT.textContent = c.n;
    ansItem.textContent = d[0];
    ansPrep.innerHTML = d[3].map((tag) => `<span>${esc(tag)}</span>`).join('');
    ansD.textContent = d[2];
    miniBinUse.setAttribute('color', c.binColor);
    if (ansEl) {
      const isDark = rootEl.getAttribute('data-bs-theme') === 'dark';
      const topColor = d[1] === 'blanco' ? '#c5ccc7' : (d[1] === 'negro' && isDark ? '#6b726e' : c.binColor);
      ansEl.style.borderTopColor = topColor;
    }

    if (shouldAnimate && A && !RM) {
      A({ targets: miniBin, scale: [0.75, 1], rotate: [-10, 0], duration: 700, easing: 'easeOutElastic(1, .55)' });
      A({ targets: [ansT, ansItem], opacity: [0, 1], translateY: [10, 0], duration: 360, easing: 'easeOutQuad' });
    }
  };

  function renderList(autoSelectFirst = false) {
    const raw = q.value.trim();
    clearSearchBtn.classList.toggle('d-none', raw.length === 0);
    const v = norm(raw);

    const matches = D.map((d, i) => [d, i]).filter(([d]) => {
      const catOk = activeCat === 'all' || d[1] === activeCat;
      if (!catOk) return false;
      if (!v) return true;
      return norm(d[0]).includes(v) || norm(d[4]).includes(v) || norm(CAT[d[1]].n).includes(v);
    });

    resCount.textContent = `${matches.length} ${matches.length === 1 ? 'residuo' : 'residuos'}`;

    if (matches.length === 0) {
      res.innerHTML = '';
      emptyTerm.textContent = raw || 'esta categoría';
      emptyHelper.classList.remove('d-none');
      return;
    }

    emptyHelper.classList.add('d-none');
    res.innerHTML = matches.map(([d, i]) => `
      <li data-i="${i}" tabindex="0" class="${i === selectedIdx ? 'on' : ''}">
        <span class="dot" style="background:${CAT[d[1]].c}"></span>
        <span class="flex-grow-1 fw-semibold">${esc(d[0])}</span>
        <small class="text-nowrap" style="color:var(--soft)">${esc(CAT[d[1]].n)}</small>
      </li>
    `).join('');

    if (autoSelectFirst || !matches.some(([, i]) => i === selectedIdx)) {
      showAnswer(matches[0][1], false);
    }

    if (A && !RM) {
      A({
        targets: '#res li',
        opacity: [0, 1],
        translateX: [-8, 0],
        delay: A.stagger(18, { to: 10 }),
        duration: 240,
        easing: 'easeOutQuad'
      });
    }
  }

  q.addEventListener('input', () => renderList(true));
  clearSearchBtn.addEventListener('click', () => {
    q.value = '';
    renderList(true);
    q.focus();
  });

  res.addEventListener('click', (e) => {
    const li = e.target.closest('li[data-i]');
    if (li) showAnswer(Number(li.dataset.i));
  });

  res.addEventListener('keydown', (e) => {
    const li = e.target.closest('li[data-i]');
    if (!li) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      showAnswer(Number(li.dataset.i));
    } else if (e.key === 'ArrowDown' && li.nextElementSibling) {
      e.preventDefault();
      li.nextElementSibling.focus();
    } else if (e.key === 'ArrowUp' && li.previousElementSibling) {
      e.preventDefault();
      li.previousElementSibling.focus();
    }
  });

  document.querySelectorAll('.helper-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.helper;
      const c = CAT[cat];
      ansCat.textContent = c.s;
      ansT.textContent = c.n;
      ansItem.textContent = q.value.trim() || 'Residuo consultado';
      ansPrep.innerHTML = '<span>Orientación rápida</span>';
      ansD.textContent = `${c.desc} ${c.tip}`;
      miniBinUse.setAttribute('color', c.binColor);
      if (A && !RM) {
        A({ targets: miniBin, scale: [0.75, 1], duration: 600, easing: 'easeOutElastic(1, .6)' });
      }
      showToast(`Orientado a ${c.n}`);
    });
  });

  copyAdviceBtn.addEventListener('click', async () => {
    const d = D[selectedIdx] || D[0];
    const c = CAT[d[1]];
    const text = `EcoPunto · ${d[0]} -> ${c.n} (${c.s}). Consejo: ${d[2]}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast('Consejo copiado al portapapeles.');
    } catch (_) {
      showToast('Listo para compartir: ' + c.n);
    }
  });

  ansModalBtn.addEventListener('click', () => {
    const d = D[selectedIdx] || D[0];
    openBinModal(d[1]);
  });

  renderList(true);
  showAnswer(0, false);

  /* ------------------------------------------------------------------
     8. Reto EcoPunto (Bootstrap Carousel + Anillo SVG + Partículas)
     ------------------------------------------------------------------ */
  const CLASSIC_QS = [0, 12, 20, 30, 15, 47, 25, 32];
  const OPT = ['blanco', 'verde', 'negro', 'rojo', 'especial'];
  const qinner = document.getElementById('qinner');
  const qbar = document.getElementById('qbar');
  const quizStreakEl = document.getElementById('quizStreak');
  const quizConfetti = document.getElementById('quizConfetti');
  const carQuiz = bootstrap.Carousel.getOrCreateInstance('#carQuiz', {
    interval: false,
    touch: false,
    keyboard: false
  });

  let quizMode = 'classic';
  let activeQuestions = [];
  let score = 0;
  let done = 0;
  let streak = 0;
  let mistakes = [];

  const pickRandomQuestions = () => {
    const byCat = { blanco: [], verde: [], negro: [], rojo: [], especial: [] };
    D.forEach((item) => byCat[item[1]].push(item));
    const shuffle = (arr) => arr.slice().sort(() => Math.random() - 0.5);
    const chosen = [
      ...shuffle(byCat.blanco).slice(0, 2),
      ...shuffle(byCat.verde).slice(0, 2),
      ...shuffle(byCat.negro).slice(0, 2),
      ...shuffle(byCat.rojo).slice(0, 1),
      ...shuffle(byCat.especial).slice(0, 1)
    ];
    return shuffle(chosen);
  };

  const burstConfetti = () => {
    if (!A || RM) return;
    quizConfetti.innerHTML = '';
    const colors = ['#cde0d4', '#ffffff', '#85b89c', '#d8c59e'];
    const dots = [];
    for (let i = 0; i < 16; i++) {
      const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('cx', '200');
      c.setAttribute('cy', '110');
      c.setAttribute('r', String(4 + (i % 3) * 2));
      c.setAttribute('fill', colors[i % colors.length]);
      quizConfetti.appendChild(c);
      dots.push(c);
    }
    A({
      targets: dots,
      translateX: () => A.random(-150, 150),
      translateY: () => A.random(-95, 70),
      scale: [0.4, 1.2, 0],
      opacity: [1, 1, 0],
      duration: 750,
      easing: 'easeOutCubic',
      complete: () => { quizConfetti.innerHTML = ''; }
    });
  };

  const buildQuiz = () => {
    score = 0;
    done = 0;
    streak = 0;
    mistakes = [];
    qbar.style.width = '0%';
    quizStreakEl.textContent = 'Racha: 0';
    activeQuestions = quizMode === 'classic'
      ? CLASSIC_QS.map((idx) => D[idx])
      : pickRandomQuestions();

    const slidesHtml = activeQuestions.map((d, k) => `
      <div class="carousel-item${k === 0 ? ' active' : ''}" data-k="${k}">
        <div class="small" style="color:#cfe5d4">Pregunta ${k + 1} de ${activeQuestions.length}</div>
        <div class="qitem">${esc(d[0])}</div>
        <div class="opts">
          ${OPT.map((o) => `
            <button type="button" class="opt" data-o="${o}">
              <span class="dot" style="background:${CAT[o].c};border-color:#fff"></span>
              <span>${esc(CAT[o].n)}</span>
            </button>
          `).join('')}
        </div>
        <div class="fb"></div>
      </div>
    `).join('');

    const resultSlide = `
      <div class="carousel-item" data-result="1">
        <div class="small" style="color:#cfe5d4">Tu resultado</div>
        <div class="score-ring-wrap">
          <svg class="score-ring" viewBox="0 0 120 120" aria-hidden="true">
            <circle class="score-ring-bg" cx="60" cy="60" r="50"/>
            <circle class="score-ring-fill" id="scoreRingFill" cx="60" cy="60" r="50" stroke-dasharray="314.16" stroke-dashoffset="314.16"/>
          </svg>
          <div class="score-ring-text" id="score">0/8</div>
        </div>
        <h3 class="text-white mb-1" id="scoreMedal">¡Reto completado!</h3>
        <p id="msg" class="mb-2" style="color:#d9ecdd"></p>
        <div id="reviewBox" class="review-list d-none"></div>
        <div class="d-flex flex-wrap justify-content-center gap-2 mt-3">
          <button type="button" class="btn btn-mint" id="again">Intentar de nuevo</button>
          <button type="button" class="btn btn-ghost" id="newRandom">Nuevo reto aleatorio</button>
        </div>
      </div>
    `;

    qinner.innerHTML = slidesHtml + resultSlide;
    carQuiz.to(0);
  };

  document.querySelectorAll('[data-quiz-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      quizMode = btn.dataset.quizMode;
      document.querySelectorAll('[data-quiz-mode]').forEach((b) => b.classList.toggle('active', b === btn));
      buildQuiz();
      showToast(quizMode === 'classic' ? 'Modo clásico activado' : 'Reto aleatorio generado');
    });
  });

  qinner.addEventListener('click', (e) => {
    const b = e.target.closest('.opt');
    if (b) {
      const it = b.closest('.carousel-item');
      if (it.dataset.ans) return;
      it.dataset.ans = '1';

      const d = activeQuestions[Number(it.dataset.k)];
      const ok = b.dataset.o === d[1];
      done++;

      if (ok) {
        score++;
        streak++;
        burstConfetti();
      } else {
        streak = 0;
        mistakes.push(d);
      }

      quizStreakEl.textContent = `Racha: ${streak}`;
      it.querySelectorAll('.opt').forEach((x) => {
        x.disabled = true;
        if (x.dataset.o === d[1]) x.classList.add('ok');
      });
      if (!ok) b.classList.add('bad');

      const isLast = done === activeQuestions.length;
      it.querySelector('.fb').innerHTML = `
        <span>${ok ? '¡Correcto!' : `Va en <strong>${esc(CAT[d[1]].n)}</strong>.`} ${esc(d[2])}</span>
        <button type="button" class="btn btn-mint btn-sm ms-2 mt-2 mt-sm-0 nx">${isLast ? 'Ver resultado' : 'Siguiente'}</button>
      `;
      qbar.style.width = `${(done / activeQuestions.length) * 100}%`;

      if (A && !RM) {
        A(ok
          ? { targets: b, scale: [1, 1.07, 1], duration: 420, easing: 'easeOutQuad' }
          : { targets: b, translateX: [0, -9, 9, -5, 5, 0], duration: 450, easing: 'easeInOutSine' });
      }
      return;
    }

    if (e.target.classList.contains('nx')) {
      carQuiz.next();
      if (done === activeQuestions.length) {
        const s = document.getElementById('score');
        const ring = document.getElementById('scoreRingFill');
        const medal = document.getElementById('scoreMedal');
        const msg = document.getElementById('msg');
        const reviewBox = document.getElementById('reviewBox');

        if (score === 8) {
          medal.textContent = 'Nivel: Guardián EcoPunto';
          msg.textContent = '¡Puntaje perfecto! Ya dominas la separación en la fuente.';
        } else if (score >= 6) {
          medal.textContent = 'Nivel: Separador Experto';
          msg.textContent = '¡Excelente resultado! Solo unos detalles por afinar.';
        } else if (score >= 4) {
          medal.textContent = 'Nivel: En progreso';
          msg.textContent = '¡Vas bien! Repasa el código de colores para llegar a 8/8.';
        } else {
          medal.textContent = 'Nivel: Aprendiz';
          msg.textContent = 'Repasa la guía de colores y vuelve a intentarlo.';
        }

        if (mistakes.length > 0) {
          reviewBox.classList.remove('d-none');
          reviewBox.innerHTML = `<strong>Repasa los residuos que fallaste:</strong><ul>${mistakes.map((m) => `<li><strong>${esc(m[0])}:</strong> ${esc(CAT[m[1]].n)} — ${esc(m[2])}</li>`).join('')}</ul>`;
        } else {
          reviewBox.classList.add('d-none');
        }

        const circumference = 314.16;
        const targetOffset = circumference * (1 - score / activeQuestions.length);

        if (A && !RM) {
          const obj = { v: 0 };
          A({
            targets: obj,
            v: score,
            round: 1,
            duration: 1000,
            easing: 'easeOutExpo',
            update: () => { s.textContent = `${obj.v}/${activeQuestions.length}`; }
          });
          A({
            targets: ring,
            strokeDashoffset: [circumference, targetOffset],
            duration: 1100,
            easing: 'easeOutExpo'
          });
        } else {
          s.textContent = `${score}/${activeQuestions.length}`;
          ring.style.strokeDashoffset = String(targetOffset);
        }
      }
      return;
    }

    if (e.target.id === 'again') {
      buildQuiz();
      return;
    }

    if (e.target.id === 'newRandom') {
      quizMode = 'random';
      document.querySelectorAll('[data-quiz-mode]').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.quizMode === 'random');
      });
      buildQuiz();
    }
  });

  buildQuiz();

  /* ------------------------------------------------------------------
     9. Carrusel Nativo de Consejos + Indicadores
     ------------------------------------------------------------------ */
  const tr = document.getElementById('track');
  const tipsDots = document.getElementById('tipsDots');

  tr.innerHTML = TIPS.map((t, idx) => `
    <article class="tip">
      <div class="tip-top">
        <div class="ic" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 24 24">${t.svg}</svg>
        </div>
        <span class="tip-num">0${idx + 1}</span>
      </div>
      <span class="tip-tag">${esc(t.tag)}</span>
      <h3 class="mb-0">${esc(t.t)}</h3>
      <p>${esc(t.d)}</p>
    </article>
  `).join('');

  tipsDots.innerHTML = TIPS.map((_, idx) => `
    <button type="button" data-tip-dot="${idx}" class="${idx === 0 ? 'active' : ''}" aria-label="Ir al consejo ${idx + 1}"></button>
  `).join('');

  const getStepWidth = () => {
    const card = tr.querySelector('.tip');
    return card ? card.offsetWidth + 20 : 320;
  };

  const stepTips = (dir) => {
    tr.scrollBy({ left: dir * getStepWidth(), behavior: RM ? 'auto' : 'smooth' });
  };

  document.getElementById('tPrev').addEventListener('click', () => stepTips(-1));
  document.getElementById('tNext').addEventListener('click', () => stepTips(1));

  tr.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepTips(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepTips(-1);
    }
  });

  tipsDots.addEventListener('click', (e) => {
    const dot = e.target.closest('button[data-tip-dot]');
    if (!dot) return;
    const idx = Number(dot.dataset.tipDot);
    tr.scrollTo({ left: idx * getStepWidth(), behavior: RM ? 'auto' : 'smooth' });
  });

  tr.addEventListener('scroll', () => {
    const w = getStepWidth();
    const activeIdx = Math.min(TIPS.length - 1, Math.max(0, Math.round(tr.scrollLeft / w)));
    tipsDots.querySelectorAll('button').forEach((b, i) => b.classList.toggle('active', i === activeIdx));
  }, { passive: true });

  /* Botón imprimir guía */
  document.getElementById('printGuide').addEventListener('click', () => window.print());

  /* ------------------------------------------------------------------
     10. Videoteca Educativa y Galería Fotográfica
     ------------------------------------------------------------------ */
  const VIDEOS = [
    {
      type: 'youtube',
      id: 'BGg007R6jGo',
      title: 'Código de colores para reciclar en el País',
      source: 'CODECHOCÓ · Colombia',
      desc: 'Explicación oficial sobre las bolsas blanca, verde y negra según la Resolución 2184 de 2019.',
      poster: 'assets/img/vid-codechoco-colores.jpg',
      extUrl: 'https://www.youtube.com/watch?v=BGg007R6jGo',
      tag: 'Normativa 2184'
    },
    {
      type: 'youtube',
      id: 'hFyBpbKWF98',
      title: 'Separación en la fuente con Marce La Recicladora',
      source: 'Vamos a Hacerlo, Colombia',
      desc: 'Consejos prácticos y cercanos para separar desde casa y apoyar la labor de los recicladores.',
      poster: 'assets/img/vid-marce.jpg',
      extUrl: 'https://www.youtube.com/watch?v=hFyBpbKWF98',
      tag: 'Guía práctica'
    },
    {
      type: 'youtube',
      id: 'r5LxLY4veZY',
      title: 'Separación de residuos en la fuente',
      source: 'CODECHOCÓ · Educación Ambiental',
      desc: 'Cómo identificar cada material en el hogar y evitar la contaminación de los aprovechables.',
      poster: 'assets/img/vid-separacion.jpg',
      extUrl: 'https://www.youtube.com/watch?v=r5LxLY4veZY',
      tag: 'En el hogar'
    },
    {
      type: 'youtube',
      id: 'AWSWicLj0Ns',
      title: 'Separación de residuos en un campus sostenible',
      source: 'Universidad Autónoma de Occidente',
      desc: 'Ejemplo aplicado de puntos ecológicos educativos en instituciones colombianas.',
      poster: 'assets/img/vid-campus.jpg',
      extUrl: 'https://www.youtube.com/watch?v=AWSWicLj0Ns',
      tag: 'Colegios y U'
    },
    {
      type: 'html5',
      src: 'https://upload.wikimedia.org/wikipedia/commons/9/92/The_possibility_of_automated_waste_sorting_%E2%80%93_Selective_collection_waste_sorting_line_%28SIGMA_S.A.%29.webm',
      title: 'Línea real de clasificación de residuos',
      source: 'Wikimedia Commons · CC BY 3.0',
      desc: 'Clip real que muestra cómo se clasifican los residuos cuando llegan separados a una planta.',
      poster: 'assets/img/bins-sorting.jpg',
      extUrl: 'https://commons.wikimedia.org/wiki/File:The_possibility_of_automated_waste_sorting_%E2%80%93_Selective_collection_waste_sorting_line_(SIGMA_S.A.).webm',
      tag: 'Video directo'
    }
  ];

  const GALLERY_ITEMS = [
    {
      img: 'assets/img/aguachica.jpg',
      title: 'Aguachica, Cesar',
      desc: 'Entorno urbano donde la educación ambiental escolar y comunitaria impulsa barrios más limpios.'
    },
    {
      img: 'assets/img/glass-plastic.jpg',
      title: 'Caneca blanca: vidrio y plástico limpio',
      desc: 'Los envases vacíos, enjuagados y secos conservan su valor para el aprovechamiento.'
    },
    {
      img: 'assets/img/compost-garden.jpg',
      title: 'Caneca verde: abono y compostaje',
      desc: 'Las cáscaras de frutas, verduras y hojas del jardín se transforman en tierra fértil.'
    },
    {
      img: 'assets/img/plastic-bottles.jpg',
      title: 'Recuperación de botellas PET',
      desc: 'Aplastar las botellas ahorra espacio en casa y facilita su transporte hacia el reciclaje.'
    },
    {
      img: 'assets/img/ewaste-point.jpg',
      title: 'Puntos posconsumo y recolección especial',
      desc: 'Pilas, luminarias, medicamentos vencidos y aparatos electrónicos requieren entrega separada.'
    },
    {
      img: 'assets/img/community-garden.jpg',
      title: 'Huertas comunitarias y economía circular',
      desc: 'El abono orgánico obtenido de residuos de cocina nutre cultivos urbanos y jardines escolares.'
    }
  ];

  const videoStage = document.getElementById('videoStage');
  const videoList = document.getElementById('videoList');
  const videoSource = document.getElementById('videoSource');
  const videoTitle = document.getElementById('videoTitle');
  const videoDesc = document.getElementById('videoDesc');
  const videoExternalLink = document.getElementById('videoExternalLink');
  let currentVideoIdx = 0;

  const renderVideoStage = (idx, autoPlay = false) => {
    currentVideoIdx = idx;
    const v = VIDEOS[idx];
    if (!v) return;

    videoSource.textContent = v.source;
    videoTitle.textContent = v.title;
    videoDesc.textContent = v.desc;
    videoExternalLink.href = v.extUrl;

    videoList.querySelectorAll('.video-item').forEach((btn, i) => {
      btn.classList.toggle('active', i === idx);
    });

    if (!autoPlay) {
      videoStage.innerHTML = `
        <button type="button" class="video-poster-btn" id="playCurrentVideo" aria-label="Reproducir video: ${esc(v.title)}">
          <img src="${esc(v.poster)}" alt="${esc(v.title)}">
          <span class="video-play-badge" aria-hidden="true">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </span>
          <span class="video-poster-pill">${esc(v.tag)} · Reproducir aquí</span>
        </button>
      `;
      document.getElementById('playCurrentVideo').addEventListener('click', () => renderVideoStage(idx, true));
    } else if (v.type === 'youtube') {
      videoStage.innerHTML = `
        <iframe
          src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?autoplay=1&rel=0"
          title="${esc(v.title)}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen></iframe>
      `;
    } else {
      videoStage.innerHTML = `
        <video controls autoplay playsinline preload="metadata" poster="${esc(v.poster)}">
          <source src="${esc(v.src)}" type="video/webm">
          Tu navegador no soporta reproducción de video WebM.
        </video>
      `;
    }

    if (A && !RM) {
      A({ targets: '#videoStage', opacity: [0.65, 1], duration: 360, easing: 'easeOutQuad' });
    }
  };

  videoList.innerHTML = VIDEOS.map((v, idx) => `
    <button type="button" class="video-item ${idx === 0 ? 'active' : ''}" data-vid-idx="${idx}">
      <img src="${esc(v.poster)}" alt="${esc(v.title)}" loading="eager" width="92" height="58">
      <span>
        <span class="video-item-title">${esc(v.title)}</span>
        <span class="video-item-sub">${esc(v.tag)} · ${esc(v.source)}</span>
      </span>
    </button>
  `).join('');

  videoList.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-vid-idx]');
    if (!btn) return;
    renderVideoStage(Number(btn.dataset.vidIdx), true);
  });

  renderVideoStage(0, false);

  /* Galería fotográfica en carrusel Bootstrap (3 tarjetas por slide en desktop) */
  const galleryInner = document.getElementById('galleryInner');
  const photoModalEl = document.getElementById('photoModal');
  const photoModal = bootstrap.Modal.getOrCreateInstance(photoModalEl);
  const photoModalTitle = document.getElementById('photoModalTitle');
  const photoModalImg = document.getElementById('photoModalImg');
  const photoModalCaption = document.getElementById('photoModalCaption');

  const slideChunks = [];
  for (let i = 0; i < GALLERY_ITEMS.length; i += 3) {
    slideChunks.push(GALLERY_ITEMS.slice(i, i + 3));
  }

  galleryInner.innerHTML = slideChunks.map((chunk, sIdx) => `
    <div class="carousel-item ${sIdx === 0 ? 'active' : ''}">
      <div class="row g-3">
        ${chunk.map((item, cIdx) => {
          const gIdx = sIdx * 3 + cIdx;
          return `
            <div class="col-md-4">
              <button type="button" class="gallery-card w-100" data-photo-idx="${gIdx}">
                <img src="${esc(item.img)}" alt="${esc(item.title)}" loading="lazy">
                <div class="gallery-card-body">
                  <strong>${esc(item.title)}</strong>
                  <span>${esc(item.desc)}</span>
                </div>
              </button>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `).join('');

  galleryInner.addEventListener('click', (e) => {
    const card = e.target.closest('button[data-photo-idx]');
    if (!card) return;
    const item = GALLERY_ITEMS[Number(card.dataset.photoIdx)];
    if (!item) return;
    photoModalTitle.textContent = item.title;
    photoModalImg.src = item.img;
    photoModalImg.alt = item.title;
    photoModalCaption.textContent = item.desc;
    photoModal.show();
  });
})();
