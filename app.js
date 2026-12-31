/* ==========================================================================
   Kaliber Chile — Catálogo, URLs compartibles, transferencia Mercado Pago
   ========================================================================== */

const STORE_CONFIG = {
  name: 'Kaliber Chile',
  phone: '56931925956',
  email: 'kaliberchile@gmail.com',
  instagram: 'https://www.instagram.com/kaliberchile/'
};

const TRANSFER_CONFIG = {
  holder: 'Rodrigo Javier Manríquez Bastias',
  rut: '22.014.997-8',
  bank: 'Mercado Pago',
  accountType: 'Cuenta Vista',
  accountNumber: '1035048412',
  email: 'kaliberchile@gmail.com'
};

// Pega tus IDs cuando los tengas para activar analítica automática
const ANALYTICS_CONFIG = {
  metaPixelId: '',      // Ej: '123456789012345'
  ga4MeasurementId: ''  // Ej: 'G-XXXXXXXXXX'
};

const WARRANTY_POINTS = [
  {
    title: 'Falla de fábrica',
    detail: 'Si el producto presenta algún defecto al encenderlo o probarlo, gestionamos cambio o solución sin trámites complejos.'
  },
  {
    title: 'Daño en el transporte',
    detail: 'Si el paquete llega golpeado o con alguna pieza dañada, envíanos foto por WhatsApp al recibirlo.'
  },
  {
    title: 'Pedido incompleto o distinto',
    detail: 'Si falta algún accesorio indicado o recibes otro modelo, lo corregimos de inmediato.'
  },
  {
    title: 'Atención directa en Chile',
    detail: 'Soporte real por WhatsApp (+56 9 3192 5956) o correo (kaliberchile@gmail.com).'
  }
];

const FAQS = [
  {
    q: '¿Cómo pago por transferencia con Mercado Pago?',
    a: 'Dentro de cada producto haz clic en “Pagar por transferencia (Mercado Pago)” para ver los datos de la cuenta y copiarlos en un toque. Luego envíanos el comprobante y tu dirección por WhatsApp para coordinar el despacho.'
  },
  {
    q: '¿Con qué couriers envían y cuánto demora?',
    a: 'Despachamos desde Santiago en 24 a 48 horas hábiles vía Blue Express, Starken o Chilexpress con número de seguimiento. En la Región Metropolitana llega habitualmente en 1 a 3 días hábiles y en regiones entre 2 a 5 días hábiles.'
  },
  {
    q: '¿Los precios de Año Nuevo incluyen envío gratis?',
    a: 'Sí. Todos los productos del catálogo ya muestran su precio rebajado de Año Nuevo e incluyen envío gratis a todo Chile.'
  },
  {
    q: '¿Qué pasa si mi producto llega con alguna falla o daño?',
    a: 'Cuentas con nuestra garantía directa de compra protegida. Solo escríbenos por WhatsApp con foto o video del inconveniente al recibirlo y gestionamos el cambio o solución.'
  }
];

// Para sumar más fotos por producto, agrega las rutas dentro del array `images`
const PRODUCTS = [
  {
    id: 'kit-taladro-bateria',
    sku: 'KLB-TL01',
    category: 'Herramientas',
    name: 'Kit Taladro Inalámbrico + Batería y Maletín',
    shortName: 'Kit Taladro + Batería',
    images: ['images/kit-taladro-bateria.jpg'],
    outOfStock: false,
    showLowStock: true,
    stock: 3,
    stockBadge: 'Últimas 3 unidades',
    stockPercent: 25,
    rating: 4.9,
    buyers: 59,
    price1: 45990,
    compare1: 62990,
    price2: 83990,
    compare2: 125980,
    subtitle: 'Taladro percutor/atornillador inalámbrico con maletín rígido, batería recargable y set de herramientas.',
    description:
      'Pensado para resolver instalaciones, armado de muebles y mantenciones del hogar o taller sin depender de cables. Incluye maletín rígido organizador, batería recargable y accesorios esenciales.',
    specs: [
      'Doble sentido de giro (avance y reversa) para perforar, apretar y aflojar.',
      'Gatillo de velocidad variable con control de torque ajustable.',
      'Bloqueo de seguridad integrado y sistema de ventilación para el motor.',
      'Empuñadura ergonómica con recubrimiento de goma antideslizante.',
      'Batería recargable de ion de litio con cargador incluido.',
      'Maletín rígido con brocas, puntas, dados y herramientas manuales.'
    ],
    reviews: [
      { name: 'Marcelo Fuentes', city: 'Maipú, RM', rating: 5, date: 'Hace 4 días', comment: 'Lo usé para instalar cortinas y armar un mueble de cocina. Cómodo el mango y la batería aguanta harto.' },
      { name: 'Carolina Muñoz', city: 'Concepción', rating: 5, date: 'Hace 1 semana', comment: 'Llegó rápido y bien embalado. El maletín trae lo justo para resolver todo en la casa.' },
      { name: 'Cristián Rojas', city: 'Viña del Mar', rating: 5, date: 'Hace 2 semanas', comment: 'Buena fuerza para trabajos domésticos y el modo reversible responde muy bien.' }
    ]
  },
  {
    id: 'drone-998-pro',
    sku: 'KLB-DR98',
    category: 'Drones',
    name: 'Drone 998 Pro Plegable con Cámara Dual WiFi',
    shortName: 'Drone 998 Pro',
    images: ['images/drone-998-pro.jpg'],
    outOfStock: false,
    showLowStock: true,
    stock: 4,
    stockBadge: 'Últimas 4 unidades',
    stockPercent: 32,
    rating: 4.8,
    buyers: 45,
    price1: 35990,
    compare1: 49990,
    price2: 64990,
    compare2: 99980,
    subtitle: 'Drone plegable recreativo con cámara dual WiFi en tiempo real, giroscopio de 6 ejes y luces LED.',
    description:
      'Ideal para iniciarse en el vuelo de drones recreativos. Su diseño plegable cabe en cualquier mochila y se conecta por WiFi a iOS o Android para ver y grabar desde el celular.',
    specs: [
      'Cámara dual con transmisión WiFi 2.4 GHz en tiempo real a iOS y Android.',
      'Giroscopio de 6 ejes y barómetro para mantener estabilidad en vuelo.',
      'Alcance aproximado de 80 a 100 metros en espacios despejados.',
      'Autonomía de vuelo: 10 a 12 minutos por carga (batería 3.7V 500 mAh incluida).',
      'Control remoto 2.4 GHz con soporte para teléfono (usa 3 pilas AA, no incluidas).',
      'Brazos plegables en ABS liviano y luces LED para vuelo al atardecer. Edad recomendada: 14+.'
    ],
    reviews: [
      { name: 'Felipe Contreras', city: 'San Bernardo, RM', rating: 5, date: 'Hace 2 días', comment: 'Ideal para partir con drones. Es estable con poco viento y las luces LED se ven geniales al atardecer.' },
      { name: 'Camila Navarro', city: 'Viña del Mar', rating: 5, date: 'Hace 1 semana', comment: 'Se lo regalé a mi hermano y se conectó fácil al iPhone. Llegó bien protegido.' },
      { name: 'Matías Valenzuela', city: 'Concepción', rating: 4, date: 'Hace 2 semanas', comment: 'Entretenido y liviano para volar en el parque. Ojo con tener 3 pilas AA a mano para el control.' }
    ]
  },
  {
    id: 'lentes-inteligentes-fg713',
    sku: 'KLB-LN06',
    category: 'Tecnología',
    name: 'Lentes Inteligentes Bluetooth Fg713 / F-06',
    shortName: 'Lentes Bluetooth Fg713',
    images: ['images/lentes-inteligentes-fg713.png'],
    outOfStock: true,
    showLowStock: false,
    rating: 4.8,
    buyers: 31,
    price1: 24990,
    compare1: 34990,
    price2: 44990,
    compare2: 69980,
    subtitle: 'Gafas polarizadas UV400 con audio Bluetooth integrado, micrófono para llamadas y control táctil.',
    description:
      'Gafas inalámbricas F-06 (Fg713) con altavoces integrados en las patillas, control táctil y protección solar polarizada UV400.',
    specs: [
      'Llamadas y música Bluetooth con altavoces integrados.',
      'Control táctil en la patilla y micrófono integrado.',
      'Lentes polarizadas con filtro UV400 y resistencia a salpicaduras IPX4.',
      'Hasta 120 minutos de uso continuo por carga.'
    ],
    reviews: [
      { name: 'Sebastián Araya', city: 'Providencia, RM', rating: 5, date: 'Hace 3 días', comment: 'Los uso caminando a la pega y para contestar llamadas sin sacar el teléfono.' }
    ]
  }
];

let currentProduct = null;
let currentBundle = 1;
let currentImageIndex = 0;
let toastTimer = null;

/* ==========================================================================
   Utilidades
   ========================================================================== */

function formatCLP(value) {
  return '$' + Number(value).toLocaleString('es-CL');
}

function getDiscountPercent(price, compare) {
  return Math.round(((compare - price) / compare) * 100);
}

function renderStars(rating) {
  const full = Math.round(rating);
  return '★'.repeat(full) + '☆'.repeat(5 - full);
}

function getInitials(fullName) {
  return fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0].toUpperCase())
    .join('');
}

function buildWhatsAppUrl(message) {
  return 'https://wa.me/' + STORE_CONFIG.phone + '?text=' + encodeURIComponent(message);
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2200);
}

function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  return new Promise((resolve) => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    resolve();
  });
}

/* ==========================================================================
   Analítica opcional (Meta Pixel + GA4)
   ========================================================================== */

function initAnalytics() {
  if (ANALYTICS_CONFIG.metaPixelId) {
    !(function(f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function() { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n;
      n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = true; t.src = v;
      s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', ANALYTICS_CONFIG.metaPixelId);
    window.fbq('track', 'PageView');
  }

  if (ANALYTICS_CONFIG.ga4MeasurementId) {
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ANALYTICS_CONFIG.ga4MeasurementId);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ANALYTICS_CONFIG.ga4MeasurementId);
  }
}

function trackEvent(eventName, params = {}) {
  if (typeof window.fbq === 'function') {
    window.fbq('track', eventName, params);
  }
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName.toLowerCase(), params);
  }
}

/* ==========================================================================
   URL compartible y navegación (History API)
   ========================================================================== */

function getProductIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const queryId = params.get('p');
  if (queryId) return queryId;

  const hash = window.location.hash.replace(/^#/, '');
  if (hash.startsWith('p=')) return hash.slice(2);
  return null;
}

function updateBrowserUrl(productId, replace = false) {
  if (window.location.protocol === 'file:') {
    const nextHash = productId ? '#p=' + productId : '';
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    return;
  }

  const url = new URL(window.location.href);
  if (productId) {
    url.searchParams.set('p', productId);
  } else {
    url.searchParams.delete('p');
  }
  url.hash = '';

  const method = replace ? 'replaceState' : 'pushState';
  window.history[method]({ productId }, '', url.toString());
}

/* ==========================================================================
   Renderizado de catálogo
   ========================================================================== */

function renderLobby() {
  const grid = document.getElementById('products-grid');
  // Disponibles primero, agotados al final
  const ordered = [...PRODUCTS].sort((a, b) => Number(a.outOfStock) - Number(b.outOfStock));
  const availableCount = ordered.filter(p => !p.outOfStock).length;

  const countEl = document.getElementById('catalog-count');
  if (countEl) {
    countEl.textContent = `${availableCount} disponibles / ${ordered.length} referencias`;
  }

  grid.innerHTML = ordered.map(p => {
    const discountPct = getDiscountPercent(p.price1, p.compare1);
    const isOut = Boolean(p.outOfStock);
    const coverImage = p.images[0];

    const stockBadgeHtml = !isOut && p.showLowStock
      ? `<span class="badge-stock"><span class="pulse-dot"></span>${p.stockBadge}</span>`
      : '';

    const discountBadgeHtml = isOut
      ? ''
      : `<span class="badge-discount">-${discountPct}%</span>`;

    const soldOutOverlayHtml = isOut
      ? `
        <div class="sold-out-overlay">
          <span class="sold-out-stamp">Agotado</span>
          <span class="sold-out-sub">Sin stock temporal</span>
        </div>
      `
      : '';

    const stockPillHtml = isOut
      ? `<span class="card-stock-pill is-out">Sin stock</span>`
      : p.showLowStock
      ? `<span class="card-stock-pill is-low">${p.stock} en bodega</span>`
      : `<span class="card-stock-pill is-ok">Disponible</span>`;

    return `
      <article
        ${isOut ? 'aria-disabled="true"' : `onclick="openProduct('${p.id}')"`}
        class="product-card ${isOut ? 'is-sold-out' : 'is-available'}"
      >
        <div class="card-top-spec">
          <span class="card-sku">${p.sku}</span>
          <span class="card-cat-pill">${p.category}</span>
        </div>

        <div class="card-media-wrap">
          <div class="card-media">
            ${stockBadgeHtml}
            ${discountBadgeHtml}
            ${soldOutOverlayHtml}
            <img
              src="${encodeURI(coverImage)}"
              alt="${p.name}"
              loading="lazy"
              class="${isOut ? 'is-grayscale' : ''}"
            />
          </div>
        </div>

        <div class="card-body">
          <div class="card-rating-row">
            <span class="card-rating">
              <span class="star">★</span> ${p.rating.toFixed(1)}
              <span class="buyers">(${p.buyers})</span>
            </span>
            ${stockPillHtml}
          </div>

          <h3 class="card-title">${p.name}</h3>
          <p class="card-subtitle">${p.subtitle}</p>

          <div class="card-footer">
            <div class="price-block ${isOut ? 'is-muted' : ''}">
              <span class="price-old">${formatCLP(p.compare1)}</span>
              <span class="price-now">${formatCLP(p.price1)}</span>
            </div>
            ${
              isOut
                ? `<span class="card-cta is-disabled">Agotado</span>`
                : `<span class="card-cta">Ver ficha <span aria-hidden="true">→</span></span>`
            }
          </div>
        </div>
      </article>
    `;
  }).join('');
}

/* ==========================================================================
   Vista de detalle de producto
   ========================================================================== */

function renderGallery(product) {
  const mainImg = document.getElementById('detail-img');
  const thumbs = document.getElementById('detail-thumbs');
  const images = product.images && product.images.length ? product.images : [''];

  currentImageIndex = 0;
  mainImg.src = encodeURI(images[0]);
  mainImg.alt = product.name;

  if (images.length > 1) {
    thumbs.classList.remove('hidden');
    thumbs.innerHTML = images.map((src, idx) => `
      <button
        type="button"
        class="gallery-thumb ${idx === 0 ? 'active' : ''}"
        onclick="selectGalleryImage(${idx})"
        aria-label="Ver foto ${idx + 1} de ${product.shortName}"
      >
        <img src="${encodeURI(src)}" alt="${product.name} vista ${idx + 1}" />
      </button>
    `).join('');
  } else {
    thumbs.classList.add('hidden');
    thumbs.innerHTML = '';
  }
}

function selectGalleryImage(index) {
  if (!currentProduct || !currentProduct.images[index]) return;
  currentImageIndex = index;
  document.getElementById('detail-img').src = encodeURI(currentProduct.images[index]);
  document.querySelectorAll('#detail-thumbs .gallery-thumb').forEach((btn, i) => {
    btn.classList.toggle('active', i === index);
  });
}

function renderTransferPanel() {
  const container = document.getElementById('detail-transfer-container');
  const fields = [
    { label: 'Nombre', value: TRANSFER_CONFIG.holder, mono: false },
    { label: 'RUT', value: TRANSFER_CONFIG.rut, mono: true },
    { label: 'Banco', value: TRANSFER_CONFIG.bank, mono: false },
    { label: 'Tipo de cuenta', value: TRANSFER_CONFIG.accountType, mono: false },
    { label: 'N° de cuenta', value: TRANSFER_CONFIG.accountNumber, mono: true },
    { label: 'Correo para comprobante', value: TRANSFER_CONFIG.email, mono: true }
  ];

  container.innerHTML = `
    <div id="transfer-panel" class="transfer-panel hidden">
      <div class="transfer-head">
        <div>
          <h3>Datos para transferir</h3>
          <p>Transfiere desde cualquier banco y envíanos tu comprobante por WhatsApp.</p>
        </div>
        <span class="mp-badge">Mercado Pago</span>
      </div>

      <div class="transfer-amount-row">
        <span>Monto exacto a transferir</span>
        <strong id="transfer-amount"></strong>
      </div>

      <div class="transfer-fields">
        ${fields.map(f => `
          <div class="transfer-row">
            <div>
              <p class="transfer-field-label">${f.label}</p>
              <p class="transfer-field-val ${f.mono ? 'mono' : ''}">${f.value}</p>
            </div>
            <button
              type="button"
              class="copy-btn"
              data-label="${f.label}"
              data-copy="${f.value}"
              onclick="copyTransferField(this)"
            >
              Copiar
            </button>
          </div>
        `).join('')}
      </div>

      <div class="transfer-actions">
        <button type="button" class="btn-copy-all" onclick="copyAllTransferData(this)">
          Copiar todos los datos
        </button>
        <a
          id="transfer-receipt-wa-btn"
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-send-receipt"
        >
          Enviar comprobante por WhatsApp
        </a>
      </div>
    </div>
  `;
}

function openProduct(id, pushHistory = true) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product || product.outOfStock) return;

  currentProduct = product;
  currentBundle = 1;

  document.title = `${product.shortName} — Kaliber Chile`;
  if (pushHistory) updateBrowserUrl(product.id);

  renderGallery(product);

  document.getElementById('detail-category-badge').textContent = product.category;
  document.getElementById('detail-sku').textContent = product.sku;
  document.getElementById('detail-rating-val').textContent = product.rating.toFixed(1);
  document.getElementById('detail-buyers-val').textContent = product.buyers;
  document.getElementById('detail-title').textContent = product.name;
  document.getElementById('detail-subtitle').textContent = product.subtitle;
  document.getElementById('detail-description').textContent = product.description;

  const stockContainer = document.getElementById('detail-stock-container');
  if (product.showLowStock) {
    stockContainer.innerHTML = `
      <div class="stock-alert">
        <div class="stock-alert-top">
          <span>Quedan ${product.stock} unidades disponibles en bodega Santiago</span>
          <span class="mono">${product.stock} disp.</span>
        </div>
        <div class="stock-bar-track">
          <div class="stock-bar-fill" style="width:${product.stockPercent}%"></div>
        </div>
      </div>
    `;
  } else {
    stockContainer.innerHTML = '';
  }

  const extraSaving = product.price1 * 2 - product.price2;
  document.getElementById('bundle-price-1').textContent = formatCLP(product.price1);
  document.getElementById('bundle-price-2').textContent = formatCLP(product.price2);
  document.getElementById('bundle-extra-saving').textContent = `Ahorras ${formatCLP(extraSaving)} extra`;

  renderTransferPanel();

  document.getElementById('detail-specs').innerHTML = product.specs.map(s => `
    <li>
      <svg fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
      </svg>
      <span>${s}</span>
    </li>
  `).join('');

  document.getElementById('detail-warranties').innerHTML = WARRANTY_POINTS.map(w => `
    <div class="warranty-point">
      <strong>${w.title}</strong>
      <span>${w.detail}</span>
    </div>
  `).join('');

  document.getElementById('reviews-avg').textContent = product.rating.toFixed(1);
  document.getElementById('reviews-avg-stars').textContent = renderStars(product.rating);
  document.getElementById('reviews-total-label').textContent = product.reviews.length;
  document.getElementById('reviews-buyers-count').textContent = `${product.buyers} compras`;
  document.getElementById('reviews-buyers-summary').textContent = 'Opiniones verificadas de clientes en Chile';

  document.getElementById('detail-reviews-grid').innerHTML = product.reviews.map(r => `
    <article class="review-card">
      <div>
        <div class="review-top">
          <span class="reviews-stars">${renderStars(r.rating)}</span>
          <span class="review-date">${r.date}</span>
        </div>
        <p class="review-text">“${r.comment}”</p>
      </div>
      <div class="review-author">
        <div class="review-author-left">
          <span class="review-avatar" aria-hidden="true">${getInitials(r.name)}</span>
          <div>
            <strong>${r.name}</strong>
            <span>${r.city}</span>
          </div>
        </div>
        <span class="verified-tag">Verificada</span>
      </div>
    </article>
  `).join('');

  selectBundle(1);

  document.getElementById('lobby-view').classList.add('hidden');
  document.getElementById('detail-view').classList.remove('hidden');
  document.getElementById('float-wa-link').classList.add('hidden');
  document.getElementById('mobile-buy-bar').classList.remove('hidden');
  document.body.classList.add('has-mobile-bar');

  window.scrollTo({ top: 0, behavior: 'smooth' });

  trackEvent('ViewContent', {
    content_name: product.name,
    content_ids: [product.sku],
    content_type: 'product',
    value: product.price1,
    currency: 'CLP'
  });
}

function selectBundle(qty) {
  if (!currentProduct) return;
  currentBundle = qty;

  const isOne = qty === 1;
  const price = isOne ? currentProduct.price1 : currentProduct.price2;
  const compare = isOne ? currentProduct.compare1 : currentProduct.compare2;
  const saving = compare - price;
  const discountPct = getDiscountPercent(price, compare);

  document.getElementById('detail-price').textContent = formatCLP(price);
  document.getElementById('detail-compare').textContent = formatCLP(compare);
  document.getElementById('detail-saving').textContent = `Ahorras ${formatCLP(saving)} (-${discountPct}%)`;
  document.getElementById('detail-discount-badge').textContent = `-${discountPct}%`;

  document.getElementById('bundle-btn-1').classList.toggle('active', isOne);
  document.getElementById('bundle-btn-2').classList.toggle('active', !isOne);

  const unitLabel = qty === 1 ? 'unidad' : 'unidades';
  const waMsg = `Hola Kaliber! Quiero aprovechar el precio de Año Nuevo: ${currentProduct.name} (${qty} ${unitLabel}) por ${formatCLP(price)}. ¿Cómo coordinamos el envío?`;
  const waUrl = buildWhatsAppUrl(waMsg);

  document.getElementById('detail-wa-btn').href = waUrl;
  document.getElementById('mobile-bar-qty').textContent = `${qty} ${unitLabel} · Envío gratis`;
  document.getElementById('mobile-bar-price').textContent = formatCLP(price);
  document.getElementById('mobile-bar-wa').href = waUrl;

  const transferAmount = document.getElementById('transfer-amount');
  if (transferAmount) transferAmount.textContent = formatCLP(price);

  const receiptBtn = document.getElementById('transfer-receipt-wa-btn');
  if (receiptBtn) {
    const receiptMsg = `Hola Kaliber! Acabo de realizar una transferencia a Mercado Pago por ${formatCLP(price)} (${currentProduct.name} - ${qty} ${unitLabel}). Adjunto mi comprobante para coordinar el envío.`;
    receiptBtn.href = buildWhatsAppUrl(receiptMsg);
  }
}

function toggleTransferPanel(forceOpen = false) {
  const panel = document.getElementById('transfer-panel');
  if (!panel) return;
  if (forceOpen) {
    panel.classList.remove('hidden');
  } else {
    panel.classList.toggle('hidden');
  }
  if (!panel.classList.contains('hidden')) {
    panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    if (currentProduct) {
      const price = currentBundle === 1 ? currentProduct.price1 : currentProduct.price2;
      trackEvent('InitiateCheckout', {
        content_name: currentProduct.name,
        content_ids: [currentProduct.sku],
        num_items: currentBundle,
        value: price,
        currency: 'CLP'
      });
    }
  }
}

function openTransferFromMobileBar() {
  toggleTransferPanel(true);
}

function copyTransferField(btn) {
  const value = btn.getAttribute('data-copy');
  const label = btn.getAttribute('data-label') || 'Dato';
  copyTextToClipboard(value).then(() => {
    const prev = btn.textContent;
    btn.textContent = 'Copiado';
    btn.classList.add('copied');
    showToast(`${label} copiado al portapapeles`);
    setTimeout(() => {
      btn.textContent = prev;
      btn.classList.remove('copied');
    }, 1800);
  });
}

function copyAllTransferData(btn) {
  const price = currentProduct
    ? formatCLP(currentBundle === 1 ? currentProduct.price1 : currentProduct.price2)
    : '';
  const allText = [
    `Nombre: ${TRANSFER_CONFIG.holder}`,
    `RUT: ${TRANSFER_CONFIG.rut}`,
    `Banco: ${TRANSFER_CONFIG.bank}`,
    `Tipo de cuenta: ${TRANSFER_CONFIG.accountType}`,
    `N° de cuenta: ${TRANSFER_CONFIG.accountNumber}`,
    `Correo: ${TRANSFER_CONFIG.email}`,
    price ? `Monto: ${price}` : ''
  ].filter(Boolean).join('\n');

  copyTextToClipboard(allText).then(() => {
    const prev = btn.textContent;
    btn.textContent = 'Datos copiados';
    showToast('Todos los datos de transferencia copiados');
    setTimeout(() => {
      btn.textContent = prev;
    }, 1800);
  });
}

function copyProductLink(btn) {
  const label = btn.querySelector('span');
  copyTextToClipboard(window.location.href).then(() => {
    const prev = label.textContent;
    label.textContent = 'Enlace copiado';
    showToast('Enlace del producto copiado');
    setTimeout(() => {
      label.textContent = prev;
    }, 1800);
  });
}

function showLobby(pushHistory = true) {
  currentProduct = null;
  document.title = 'Kaliber Chile — Herramientas y Tecnología · Edición Año Nuevo';
  if (pushHistory) updateBrowserUrl(null);

  document.getElementById('detail-view').classList.add('hidden');
  document.getElementById('lobby-view').classList.remove('hidden');
  document.getElementById('float-wa-link').classList.remove('hidden');
  document.getElementById('mobile-buy-bar').classList.add('hidden');
  document.body.classList.remove('has-mobile-bar');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goToSection(event, sectionId) {
  const isLobbyVisible = !document.getElementById('lobby-view').classList.contains('hidden');
  if (isLobbyVisible) return;
  event.preventDefault();
  showLobby();
  setTimeout(() => {
    const target = document.getElementById(sectionId);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  }, 80);
}

/* ==========================================================================
   FAQ Acordeón
   ========================================================================== */

function toggleAccordion(btn) {
  const item = btn.closest('.accordion-item');
  if (item) item.classList.toggle('open');
}

function renderFaq(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = FAQS.map(f => `
    <div class="accordion-item">
      <button type="button" class="accordion-trigger" onclick="toggleAccordion(this)">
        <span>${f.q}</span>
        <svg class="accordion-icon" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div class="accordion-body">${f.a}</div>
    </div>
  `).join('');
}

/* ==========================================================================
   Modo Claro / Modo Oscuro
   ========================================================================== */

function syncThemeUI(theme) {
  const isDark = theme === 'dark';
  const btn = document.getElementById('theme-toggle-btn');
  const moon = document.getElementById('theme-icon-moon');
  const sun = document.getElementById('theme-icon-sun');
  const label = document.getElementById('theme-toggle-label');
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  if (moon && sun) {
    moon.classList.toggle('hidden', isDark);
    sun.classList.toggle('hidden', !isDark);
  }
  if (label) {
    label.textContent = isDark ? 'Claro' : 'Oscuro';
  }
  if (btn) {
    btn.setAttribute('aria-label', isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  }
  if (metaTheme) {
    metaTheme.setAttribute('content', isDark ? '#24143D' : '#3B1F63');
  }
}

function toggleTheme() {
  const isCurrentlyDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const next = isCurrentlyDark ? 'light' : 'dark';
  if (next === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  try {
    localStorage.setItem('kaliber-theme', next);
  } catch (e) {}
  syncThemeUI(next);
  showToast(next === 'dark' ? 'Modo oscuro activado' : 'Modo claro activado');
}

/* ==========================================================================
   Inicialización
   ========================================================================== */

window.addEventListener('popstate', () => {
  const id = getProductIdFromUrl();
  if (id) {
    openProduct(id, false);
  } else {
    showLobby(false);
  }
});

document.addEventListener('DOMContentLoaded', () => {
  syncThemeUI(document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
  initAnalytics();
  renderLobby();
  renderFaq('faq-container-lobby');
  renderFaq('faq-container-detail');

  const initialId = getProductIdFromUrl();
  if (initialId) {
    const exists = PRODUCTS.some(p => p.id === initialId && !p.outOfStock);
    if (exists) {
      openProduct(initialId, false);
    } else {
      updateBrowserUrl(null, true);
    }
  }
});
