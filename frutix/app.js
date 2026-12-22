// Datos completos del menú de Frutix (16 categorías)

const MENU_DATA = [
  {
    id: 'clasicos',
    name: 'Clásicos',
    emoji: '🍊',
    note: '',
    type: 'drink',
    items: [
      { id: 'c1', name: 'Fresa', desc: 'Jugo natural de fresa recién preparado.', price: 5.00, img: 'img/fresa.jpg' },
      { id: 'c2', name: 'Naranja', desc: '100% naranja recién exprimida.', price: 5.00, img: 'img/naranja.enc' },
      { id: 'c3', name: 'Piña', desc: 'Refrescante jugo de piña golden.', price: 5.00, img: 'img/pina.enc' },
      { id: 'c4', name: 'Papaya', desc: 'Suave y natural, ideal para cualquier hora.', price: 5.00, img: 'img/papaya.enc' },
      { id: 'c5', name: 'Mango', desc: 'ideal para cualquier hora.', price: 5.00, img: 'img/mango.enc' },
      { id: 'c6', name: 'Sandía', desc: 'El clásico favorito.', price: 5.00, img: 'img/sandilla.enc' },
      { id: 'c7', name: 'Melón', desc: 'Energía y dulzura natural.', price: 5.00, img: 'img/melon.enc' },
      { id: 'c8', name: 'Papaya + Piña', desc: 'Combinación digestiva y fresca.', price: 5.00, img: 'img/papaya_pina.enc' },

    ]
  },
  {
    id: 'especiales',
    name: 'Especiales',
    emoji: '🥭',
    note: '',
    type: 'drink',
    items: [
      { id: 'e1', name: 'Fresa + Mango + Naranja', desc: 'Trío tropical lleno de sabor y vitamina C.', price: 7.00, img: 'img/FNM.enc' },
      { id: 'e2', name: 'Sandía + Fresa', desc: 'Súper refrescante e hidratante, ideal para el calor.', price: 7.00, img: 'img/SF.enc' },
      { id: 'e3', name: 'Melón + Mango', desc: 'Doble dulzura y textura cremosa natural.', price: 7.00, img: 'img/MM.enc' },
      { id: 'e4', name: 'Piña + Mango + Naranja', desc: 'Explosión cítrica y tropical en un solo vaso.', price: 7.00, img: 'img/PMN.enc' },
      { id: 'e5', name: 'Fresa + Papaya + Piña', desc: 'La especialidad de la casa: suave, dulce y digestivo.', price: 7.00, img: 'img/FPP.enc' },
      { id: 'e6', name: 'Sandía + Melón + Naranja', desc: 'Refrescante mix de frutas de estación con toque cítrico.', price: 7.00, img: 'img/SMN.enc' },
      { id: 'e7', name: 'Fresa + Mango', desc: 'El favorito cremoso con el equilibrio perfecto.', price: 7.00, img: 'img/FM.enc' },
      { id: 'e8', name: 'Papaya + Melón', desc: 'Combinación ligera, suave y muy natural.', price: 7.00, img: 'img/PM.enc' }
    ]
  },
 
  {
    id: 'batidos',
    name: 'Batidos',
    emoji: '🥛',
    note: 'Preparados con leche fresca',
    type: 'drink',
    items: [
      { id: 'b1', name: 'Lúcuma + Leche', desc: 'Cremoso batido peruano de lúcuma.', price: 14.90 },
      { id: 'b2', name: 'Fresa + Leche', desc: 'Clásico batido suave de fresa.', price: 13.90 },
      { id: 'b3', name: 'Mango + Fresa + Leche', desc: 'Frutal, cremoso y refrescante.', price: 14.90 },
      { id: 'b4', name: 'Papaya + Leche', desc: 'Suave y nutritivo.', price: 12.90 },
      { id: 'b5', name: 'Fresa + Plátano + Leche', desc: 'Energía perfecta para el día.', price: 14.50 },
      { id: 'b6', name: 'Mango + Leche', desc: 'Textura aterciopelada de mango.', price: 13.90 }
    ]
  },
  {
    id: 'peruanazos',
    name: 'Peruanazos',
    emoji: '🇵🇪',
    note: '*Estos jugos contienen un poco de naranja',
    type: 'drink',
    items: [
      { id: 'p1', name: 'Lúcuma + Leche', desc: 'El sabor emblemático del Perú.', price: 14.90 },
      { id: 'p2', name: 'Limonada de Camu Camu', desc: 'Rica en vitamina C y súper fresca.', price: 13.90 },
      { id: 'p3', name: 'Algarrobina + Leche', desc: 'Dulce y tradicional batido norteño.', price: 14.90 },
      { id: 'p4', name: 'Chirimoya + Fresa*', desc: 'Fusión irresistible de fruta peruana.', price: 16.50 },
      { id: 'p5', name: 'Frozen de Granadilla', desc: 'Granadilla helada al punto perfecto.', price: 15.90 }
    ]
  },
  {
    id: 'frozen',
    name: 'Frozen',
    emoji: '🧊',
    note: '*Estos jugos contienen un poco de naranja',
    type: 'drink',
    items: [
      { id: 'f1', name: 'Fresa Frozen*', desc: 'Helado y refrescante.', price: 13.90 },
      { id: 'f2', name: 'Granadilla Frozen', desc: 'Granadilla frappeada con hielo.', price: 15.50 },
      { id: 'f3', name: 'Piña Frozen*', desc: 'Tropical y súper helado.', price: 13.50 },
      { id: 'f4', name: 'Mango Frozen', desc: 'Mango natural en versión frozen.', price: 14.50 },
      { id: 'f5', name: 'Maracuyá Frozen', desc: 'El favorito para combatir el calor.', price: 13.90 },
      { id: 'f6', name: 'Limonada Frozen', desc: 'Clásica limonada al hielo.', price: 11.90 }
    ]
  },
  {
    id: 'limonada-frutada',
    name: 'Limonada Frutada',
    emoji: '🍋',
    type: 'drink',
    items: [
      { id: 'lf1', name: 'Limonada de Fresa', desc: 'Limón fresco con pulpa de fresa.', price: 12.90 },
      { id: 'lf2', name: 'Limonada de Piña', desc: 'Toque tropical y cítrico.', price: 12.50 },
      { id: 'lf3', name: 'Limonada de Mango', desc: 'Dulce mango con limón natural.', price: 12.90 },
      { id: 'lf4', name: 'Limonada de Camu Camu', desc: 'Ácida, fresca y revitalizante.', price: 13.50 }
    ]
  },
  {
    id: 'sparkling',
    name: 'Sparkling',
    emoji: '🫧',
    note: 'Bebidas burbujeantes con frutas naturales',
    type: 'drink',
    items: [
      { id: 'sp1', name: 'Sparkling Limón', desc: 'Burbujeante y refrescante.', price: 13.50 },
      { id: 'sp2', name: 'Sparkling Maracuyá', desc: 'Pulpa de maracuyá con gas.', price: 14.50 },
      { id: 'sp3', name: 'Sparkling Fresa', desc: 'Fresa natural con burbujas.', price: 14.50 },
      { id: 'sp4', name: 'Sparkling Piña', desc: 'Tropical y espumante.', price: 14.50 },
      { id: 'sp5', name: 'Sparkling Mango + Maracuyá', desc: 'Dúo exótico burbujeante.', price: 15.50 },
      { id: 'sp6', name: 'Sparkling Fresa + Maracuyá', desc: 'Intenso sabor frutal con gas.', price: 15.50 }
    ]
  },
  {
    id: 'poderosos',
    name: 'Poderosos',
    emoji: '💪',
    note: '*La granola contiene maní',
    type: 'drink',
    items: [
      { id: 'po1', name: 'Fresa + Plátano + Leche + Miel + Granola*', desc: 'Batido energético completo.', price: 17.90 },
      { id: 'po2', name: 'Mango + Fresa + Leche + Miel + Granola*', desc: 'Nutritivo y delicioso.', price: 18.50 },
      { id: 'po3', name: 'Mango + Chirimoya + Granadilla + Leche + Miel + Granola*', desc: 'El súper poderoso de Frutix.', price: 19.90 }
    ]
  },
  {
    id: 'bubble-juice',
    name: 'Bubble Juice',
    emoji: '🧋',
    note: 'Elige tu jugo favorito + complemento (*contienen un poco de naranja)',
    type: 'bubble-juice',
    items: [
      { id: 'bj1', name: 'Bubble Juice Personalizado', desc: 'Combina tu jugo favorito con Tapioca, Aloe Vera, Popping Boba o Coffee Jelly.', price: 15.90 }
    ]
  },
  {
    id: 'bubble-tea',
    name: 'Bubble Tea',
    emoji: '🍵',
    note: 'Elige té (Assam Black / Jazmine Green), sabor y complemento',
    type: 'bubble-tea',
    items: [
      { id: 'bt1', name: 'Bubble Tea Personalizado', desc: 'Té negro o verde con sabor frutal a elección y topping incluido.', price: 16.50 }
    ]
  },
  {
    id: 'bubble-latte',
    name: 'Bubble Latte',
    emoji: '🧋',
    note: 'Incluye un complemento a elección',
    type: 'topping-drink',
    items: [
      { id: 'bl1', name: 'Taro', desc: 'Cremoso latte de taro con topping.', price: 16.90 },
      { id: 'bl2', name: 'Brown Sugar', desc: 'Azúcar rubia caramelizada con leche.', price: 16.90 },
      { id: 'bl3', name: 'Matcha', desc: 'Té verde japonés con leche.', price: 17.50 },
      { id: 'bl4', name: 'Chocolate', desc: 'Rico cacao cremoso con topping.', price: 16.50 },
      { id: 'bl5', name: 'Taro Oreo', desc: 'Taro con trozos de Oreo.', price: 17.90 },
      { id: 'bl6', name: 'Taro Brown Sugar', desc: 'Fusión de taro y azúcar caramelizada.', price: 17.90 },
      { id: 'bl7', name: 'Matcha Fresa', desc: 'Capas de matcha y pulpa de fresa.', price: 18.50 },
      { id: 'bl8', name: 'Brown Sugar Oreo', desc: 'Brown sugar con galleta Oreo.', price: 17.90 }
    ]
  },
  {
    id: 'iced-coffee',
    name: 'Iced / Bubble Coffee',
    emoji: '☕',
    note: 'Tamaño Mediano',
    type: 'topping-drink',
    items: [
      { id: 'ic1', name: 'Iced Americano', desc: 'Espresso frío y refrescante.', price: 11.90 },
      { id: 'ic2', name: 'Iced Orange Coffee', desc: 'Espresso con jugo natural de naranja.', price: 14.90 },
      { id: 'ic3', name: 'Iced Latte', desc: 'Espresso con leche fría.', price: 13.90 },
      { id: 'ic4', name: 'Bubble Americano', desc: 'Americano frío con complemento.', price: 13.90 },
      { id: 'ic5', name: 'Bubble Orange Coffee', desc: 'Orange coffee con topping.', price: 16.50 },
      { id: 'ic6', name: 'Bubble Latte', desc: 'Latte frío con topping.', price: 15.90 },
      { id: 'ic7', name: 'Bubble Brown Sugar Coffee', desc: 'Café con azúcar caramelizada y topping.', price: 16.90 }
    ]
  },
  {
    id: 'frappe-coffee',
    name: 'Frappé Coffee',
    emoji: '🥤',
    type: 'drink',
    items: [
      { id: 'fc1', name: 'Brown Sugar con Tapioca', desc: 'Frappé de café con tapioca.', price: 17.90 },
      { id: 'fc2', name: 'Americano Frappé', desc: 'Café frappeado clásico.', price: 14.50 },
      { id: 'fc3', name: 'Moka Frappé', desc: 'Café, chocolate y hielo.', price: 16.50 },
      { id: 'fc4', name: 'Caramel Frappé', desc: 'Café cremoso con caramelo.', price: 16.50 }
    ]
  },
  {
    id: 'bebidas-calientes',
    name: 'Bebidas Calientes',
    emoji: '🔥',
    type: 'food',
    items: [
      { id: 'bc1', name: 'Americano', desc: 'Café de especialidad recién pasado.', price: 8.50 },
      { id: 'bc2', name: 'Espresso Simple', desc: 'Intenso y aromático.', price: 7.50 },
      { id: 'bc3', name: 'Capuccino', desc: 'Espresso con espuma cremosa de leche.', price: 10.90 },
      { id: 'bc4', name: 'Latte', desc: 'Suave café con leche vaporizada.', price: 10.90 },
      { id: 'bc5', name: 'Caramel Latte', desc: 'Latte caliente con toque de caramelo.', price: 12.50 },
      { id: 'bc6', name: 'Chocolate Caliente', desc: 'Reconfortante cacao caliente.', price: 11.90 },
      { id: 'bc7', name: 'Taro Latte Caliente', desc: 'Dulce y cremoso taro caliente.', price: 12.90 },
      { id: 'bc8', name: 'Matcha Latte Caliente', desc: 'Té verde matcha con leche vaporizada.', price: 13.50 }
    ]
  },
  {
    id: 'sandwiches',
    name: 'Sándwiches',
    emoji: '🥪',
    type: 'food',
    items: [
      { id: 'sw1', name: 'Panini Jamón + Queso Edam', desc: 'Caliente y crocante al grill.', price: 11.90 },
      { id: 'sw2', name: 'Panini Pechuga de Pollo + Mayonesa', desc: 'Pollo deshilachado con mayonesa de la casa.', price: 13.50 },
      { id: 'sw3', name: 'Panini Chanchito Oriental', desc: 'El clásico chanchito oriental en pan panini.', price: 14.90 },
      { id: 'sw4', name: 'Triángulo Doble de Pollo + Apio', desc: 'Fresco pan de molde con pollo y apio.', price: 12.50 },
      { id: 'sw5', name: 'Triángulo Triple Pollo + Jamón + Queso', desc: 'Contundente triple clásico.', price: 13.90 }
    ]
  },
  {
    id: 'combos',
    name: 'Combos',
    emoji: '🔥',
    type: 'food',
    items: [
      { id: 'cb1', name: 'Combo Empanada', desc: 'Jugo Clásico Mediano + Empanada de Carne o Pollo.', price: 15.90 },
      { id: 'cb2', name: 'Combo Clásico', desc: 'Jugo Clásico Mediano + Panini de Jamón y Queso Edam.', price: 19.90 },
      { id: 'cb3', name: 'Combo Especial', desc: 'Jugo Especial Mediano + Triángulo de pollo y apio.', price: 24.90 },
      { id: 'cb4', name: 'Combo Personal', desc: 'Jugo Clásico Mediano + Panini de Chanchito Oriental.', price: 22.90 },
      { id: 'cb5', name: 'Combo Para Dos', desc: '2 Jugos Clásicos Medianos + 1 Triángulo de Pollo y apio + 1 Panini de Jamón y Queso Edam.', price: 39.90 }
    ]
  }
  
];

          const VISIBLE_CATEGORIES = ['clasicos', 'especiales',];

const TOPPINGS = ['Tapioca', 'Aloe Vera', 'Popping Boba', 'Coffee Jelly'];
const BUBBLE_JUICE_BASES = ['Fresa*', 'Piña*', 'Fresa + Papaya + Piña*', 'Papaya + Piña + Naranja', 'Granadilla + Naranja + Mandarina', 'Mango + Maracuyá'];
const BUBBLE_TEAS = ['Assam Black Tea (té negro)', 'Jazmine Green Tea (té verde)'];
const BUBBLE_FLAVORS = ['Fresa', 'Mango', 'Piña', 'Granadilla', 'Maracuyá', 'Fresa + Maracuyá', 'Mango + Maracuyá', 'Fresa + Piña', 'Limón Natural'];

const state = {
  mode: 'pickup',
  search: '',
  cart: [],
  modalItem: null,
  modalCat: null,
  modalQty: 1,
  modalOpts: {}

};

// DOM Elements
const categoriesBar = document.getElementById('categoriesBar');
const menuContainer = document.getElementById('menuContainer');
const searchInput = document.getElementById('searchInput');
const clearSearch = document.getElementById('clearSearch');
const cartCount = document.getElementById('cartCount');
const cartHeaderTotal = document.getElementById('cartHeaderTotal');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartItems = document.getElementById('cartItems');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartDeliveryFee = document.getElementById('cartDeliveryFee');
const deliveryFeeRow = document.getElementById('deliveryFeeRow');
const cartGrandTotal = document.getElementById('cartGrandTotal');

const productModal = document.getElementById('productModal');
const modalOptions = document.getElementById('modalOptions');
const modalQtyValue = document.getElementById('modalQtyValue');
const modalTotalPrice = document.getElementById('modalTotalPrice');
const toast = document.getElementById('toast');

function formatPrice(val) {
  return `S/ ${val.toFixed(2)}`;
}

function showToast(msg) {
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => { toast.hidden = true; }, 2200);
}

function isItemInCart(itemId) {
  return state.cart.some(cartItem => cartItem.id === itemId);
}

             function getVisibleMenu() {
             return MENU_DATA.filter(cat => VISIBLE_CATEGORIES.includes(cat.id));
             }

function renderCategories() {
  const visibleMenu = getVisibleMenu();
  categoriesBar.innerHTML = visibleMenu.map((cat, idx) =>
    `<a href="#${cat.id}" class="cat-pill ${idx === 0 ? 'active' : ''}" data-cat="${cat.id}">${cat.emoji} ${cat.name}</a>`
  ).join('');
}

function renderMenu() {
  const q = state.search.trim().toLowerCase();
  const visibleMenu = getVisibleMenu();

  const sectionsHtml = visibleMenu.map(cat => {
    const filtered = cat.items.filter(item =>
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      cat.name.toLowerCase().includes(q)
    );
    if (!filtered.length) return '';

    const cards = filtered.map(item => {
      const selected = isItemInCart(item.id);
      return `
      <article class="product-card ${selected ? 'is-selected' : ''}">
        <div class="product-media">
          <img
            src="${item.img || ''}"
            alt="${item.name}"
            loading="lazy"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';"
          />
          <div class="product-emoji fallback-emoji" style="display:${item.img ? 'none' : 'grid'};">${cat.emoji}</div>
        </div>
        <div class="card-top">
          <div class="product-info">
            <h3>${item.name}</h3>
            <p>${item.desc}</p>
          </div>
        </div>
        <div class="card-bottom">
          <span class="price">${formatPrice(item.price)}</span>
          <button class="add-btn" onclick="openProductModal('${cat.id}', '${item.id}')">${selected ? '✓ En pedido (+)' : '+ Agregar'}</button>
        </div>
      </article>
      `;
    }).join('');

    return `
      <section id="${cat.id}" class="menu-section">
        <div class="section-header">
          <h2>${cat.emoji} ${cat.name}</h2>
          ${cat.note ? `<span class="section-note">${cat.note}</span>` : ''}
        </div>
        <div class="products-grid">${cards}</div>
      </section>
    `;
  }).join('');

  menuContainer.innerHTML =
    sectionsHtml ||
    `<p style="text-align:center; padding:3rem; color:#64748b;">No encontramos productos para "${state.search.replace(/[<>&]/g, '')}".</p>`;
}

/*
function renderMenu() {
  const q = state.search.trim().toLowerCase();
  const sectionsHtml = MENU_DATA.map(cat => {
    const filtered = cat.items.filter(item =>
      !q || item.name.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q) || cat.name.toLowerCase().includes(q)
    );
    if (!filtered.length) return '';

    const cards = filtered.map(item => `
      <article class="product-card">
        <div class="card-top">
          <div class="product-emoji">${cat.emoji}</div>
          <div class="product-info">
            <h3>${item.name}</h3>
            <p>${item.desc}</p>
          </div>
        </div>
        <div class="card-bottom">
          <span class="price">${formatPrice(item.price)}</span>
          <button class="add-btn" onclick="openProductModal('${cat.id}', '${item.id}')">+ Agregar</button>
        </div>
      </article>
    `).join('');

    return `
      <section id="${cat.id}" class="menu-section">
        <div class="section-header">
          <h2>${cat.emoji} ${cat.name}</h2>
          ${cat.note ? `<span class="section-note">${cat.note}</span>` : ''}
        </div>
        <div class="products-grid">${cards}</div>
      </section>
    `;
  }).join('');

  menuContainer.innerHTML = sectionsHtml || `<p style="text-align:center; padding:3rem; color:#64748b;">No encontramos productos para "${state.search}".</p>`;
}
*/

function buildOptionGroup(key, title, values) {
  return `
    <div class="option-group" data-group="${key}">
      <h4>${title}</h4>
      <div class="option-pills">
        ${values.map((v, i) => `<button type="button" class="opt-pill ${i === 0 ? 'selected' : ''}" data-key="${key}" data-value="${v}">${v}</button>`).join('')}
      </div>
    </div>
  `;
}

window.openProductModal = function(catId, itemId) {
  const cat = MENU_DATA.find(c => c.id === catId);
  const item = cat.items.find(i => i.id === itemId);
  state.modalCat = cat;
  state.modalItem = item;
  state.modalQty = 1;
  state.modalOpts = {};

  document.getElementById('modalEmoji').textContent = cat.emoji;
  document.getElementById('modalCategory').textContent = cat.name;
  document.getElementById('modalTitle').textContent = item.name;
  document.getElementById('modalDesc').textContent = item.desc;

  let html = '';
  if (cat.type === 'drink') {
    html += buildOptionGroup('size', 'Tamaño', ['Mediano', 'Grande (+S/ 3.00)']);
    html += buildOptionGroup('sweetness', 'Nivel de dulzor', ['Normal', 'Bajo en azúcar', 'Sin azúcar']);
    state.modalOpts = { size: 'Mediano', sweetness: 'Normal' };
  } else if (cat.type === 'bubble-juice') {
    html += buildOptionGroup('base', '1. Elige tu jugo favorito', BUBBLE_JUICE_BASES);
    html += buildOptionGroup('topping', '2. Elige tu complemento', TOPPINGS);
    state.modalOpts = { base: BUBBLE_JUICE_BASES[0], topping: TOPPINGS[0] };
  } else if (cat.type === 'bubble-tea') {
    html += buildOptionGroup('tea', '1. Elige el té', BUBBLE_TEAS);
    html += buildOptionGroup('flavor', '2. Elige el sabor', BUBBLE_FLAVORS);
    html += buildOptionGroup('topping', '3. Elige tu complemento', TOPPINGS);
    state.modalOpts = { tea: BUBBLE_TEAS[0], flavor: BUBBLE_FLAVORS[0], topping: TOPPINGS[0] };
  } else if (cat.type === 'topping-drink') {
    html += buildOptionGroup('topping', 'Elige un complemento', TOPPINGS);
    state.modalOpts = { topping: TOPPINGS[0] };
  } else {
    html += `<p style="font-size:0.86rem; color:#64748b;">Preparado fresco al momento de tu pedido.</p>`;
  }

  modalOptions.innerHTML = html;
  modalOptions.querySelectorAll('.opt-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.key;
      modalOptions.querySelectorAll(`.opt-pill[data-key="${key}"]`).forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.modalOpts[key] = btn.dataset.value;
      updateModalPrice();
    });
  });

  modalQtyValue.textContent = '1';
  updateModalPrice();
  productModal.hidden = false;
  productModal.setAttribute('aria-hidden', 'false');
};

function getModalUnitPrice() {
  let price = state.modalItem.price;
  if (state.modalOpts.size && state.modalOpts.size.includes('+S/ 3.00')) {
    price += 3.0;
  }
  return price;
}

function updateModalPrice() {
  modalTotalPrice.textContent = formatPrice(getModalUnitPrice() * state.modalQty);
}

function closeModal() {
  productModal.hidden = true;
  productModal.setAttribute('aria-hidden', 'true');
}

function renderCart() {
  const count = state.cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = state.cart.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  const delivery = state.mode === 'delivery' && count > 0 ? 0.0 : 0.0;
  const total = subtotal + delivery;

  cartCount.textContent = count;
  cartHeaderTotal.textContent = formatPrice(total);
  cartSubtotal.textContent = formatPrice(subtotal);
  cartDeliveryFee.textContent = formatPrice(delivery);
  deliveryFeeRow.style.display = state.mode === 'delivery' ? 'flex' : 'none';
  cartGrandTotal.textContent = formatPrice(total);

  if (!count) {
    cartItems.innerHTML = `<p style="text-align:center; color:#64748b; padding:2rem 0;">Tu carrito está vacío. ¡Agrega tu jugo favorito!</p>`;
    renderMenu();
    return;
  }

  cartItems.innerHTML = state.cart.map((item, idx) => `
    <div class="cart-item">
      <div class="cart-item-top">
        <strong>${item.name}</strong>
        <button class="clear-btn" style="position:static" onclick="removeCartItem(${idx})" aria-label="Eliminar">🗑️</button>
      </div>
      ${item.optsText ? `<div class="cart-item-opts">${item.optsText}</div>` : ''}
      <div class="cart-item-bottom">
        <div class="qty-control" style="padding:0.25rem 0.6rem;">
          <button onclick="changeCartQty(${idx}, -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="changeCartQty(${idx}, 1)">+</button>
        </div>
        <strong>${formatPrice(item.unitPrice * item.qty)}</strong>
      </div>
    </div>
  `).join('');

  renderMenu();
}

window.removeCartItem = function(idx) {
  state.cart.splice(idx, 1);
  renderCart();
};

window.changeCartQty = function(idx, delta) {
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  renderCart();
};

function openCart() {
  cartDrawer.classList.add('open');
  cartOverlay.hidden = false;
}

function closeCart() {
  cartDrawer.classList.remove('open');
  cartOverlay.hidden = true;
}

// Event Listeners
document.getElementById('closeModalBtn').addEventListener('click', closeModal);
productModal.addEventListener('click', e => { if (e.target === productModal) closeModal(); });

document.getElementById('modalQtyMinus').addEventListener('click', () => {
  if (state.modalQty > 1) {
    state.modalQty--;
    modalQtyValue.textContent = state.modalQty;
    updateModalPrice();
  }
});

document.getElementById('modalQtyPlus').addEventListener('click', () => {
  state.modalQty++;
  modalQtyValue.textContent = state.modalQty;
  updateModalPrice();
});

document.getElementById('addToCartConfirm').addEventListener('click', () => {
  const optsText = Object.values(state.modalOpts).join(' • ');
  const found = state.cart.find(i => i.id === state.modalItem.id && i.optsText === optsText);
  if (found) found.qty += state.modalQty;
  else state.cart.push({ id: state.modalItem.id, name: state.modalItem.name, unitPrice: getModalUnitPrice(), qty: state.modalQty, optsText });
  closeModal();
  renderCart();
  showToast(`Agregaste ${state.modalItem.name} 🛒`);
});

document.getElementById('openCartBtn').addEventListener('click', openCart);
document.getElementById('closeCartBtn').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

document.querySelectorAll('.mode-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.mode = btn.dataset.mode;
    renderCart();
  });
});

searchInput.addEventListener('input', e => {
  state.search = e.target.value;
  clearSearch.hidden = !state.search;
  renderMenu();
});

clearSearch.addEventListener('click', () => {
  state.search = '';
  searchInput.value = '';
  clearSearch.hidden = true;
  renderMenu();
});

document.getElementById('joinPointsBtn').addEventListener('click', () => {
  showToast('¡Pronto podrás registrarte en FrutiPoints!');
});

// Datos de Yape
const YAPE_NUMERO = '927 747 602';
const YAPE_TITULAR = 'Nixson Dia*';

document.getElementById('yapeNum').textContent = YAPE_NUMERO;
document.getElementById('yapeName').textContent =
    `A nombre de ${YAPE_TITULAR}`;

// Función para copiar el número
async function copiarYape() {
    const numero = YAPE_NUMERO.replace(/\s/g, '');
    const mensaje = document.getElementById('yapeMessage');

    try {
        await navigator.clipboard.writeText(numero);
        mensaje.textContent = '¡Número copiado correctamente! 💜';
    } catch (error) {
        const input = document.createElement('textarea');
        input.value = numero;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        input.remove();

        mensaje.textContent = '¡Número copiado! 💜';
    }

    setTimeout(() => {
        mensaje.textContent = '';
    }, 3000);
}

document.getElementById('checkoutWhatsAppBtn').addEventListener('click', async (event) => {
  if (!state.cart.length) return showToast('Agrega al menos un producto primero');
  const button = event.currentTarget;
  const nameInput = document.getElementById('clientName');
  const codeInput = document.getElementById('yapeCode');
  const nombre = nameInput.value.trim();
  const codigo = codeInput.value.trim();
  if (!nombre) { nameInput.focus(); return showToast('Escribe tu nombre para el recojo'); }
  if (codigo && !/^\d{3}$/.test(codigo)) { codeInput.focus(); return showToast('El código de Yape tiene 3 dígitos'); }

  const order = {
    id: Date.now().toString(36).toUpperCase(),
    nombre, codigo,
    eta: document.getElementById('eta').value,
    total: state.cart.reduce((s, i) => s + i.unitPrice * i.qty, 0),
    items: state.cart.map(({ name, qty }) => ({ name, qty }))
  };
  const lines = state.cart.map(i => `- ${i.qty}x ${i.name}${i.optsText ? ` (${i.optsText})` : ''}: ${formatPrice(i.unitPrice * i.qty)}`).join('\n');
  const msg = `Hola Frutix! Soy ${nombre}. Pedido #${order.id} para recojo en tienda:\n${lines}\n\nTotal: ${formatPrice(order.total)}\nPagado con Yape Código: ${codigo || 'sin código'}\nLlego en: ${order.eta}`;
  const whatsappUrl = `https://wa.me/51922393359?text=${encodeURIComponent(msg)}`;

  button.disabled = true;
  const whatsappWindow = window.open('about:blank', '_blank');
  try {
    const response = await fetch('/api/pedidos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order)
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    if (whatsappWindow) whatsappWindow.location.href = whatsappUrl;
    else window.location.href = whatsappUrl;
    state.cart = [];
    codeInput.value = '';
    renderCart();
    showToast('Pedido registrado. Ahora confirma por WhatsApp.');
  } catch (error) {
    if (whatsappWindow) whatsappWindow.close();
    console.error('No se pudo registrar el pedido:', error);
    showToast('No se pudo registrar tu pedido. Inténtalo nuevamente.');
  } finally {
    button.disabled = false;
  }
});

// Cambia este enlace por el de tu local en Google Maps
document.getElementById('mapLink').href = 'https://www.google.com/maps/search/?api=1&query=Frutix+Panamericana';

document.getElementById('addToCartConfirm').addEventListener('click', () => {
  const btn = document.getElementById('openCartBtn');
  btn.classList.remove('bump'); void btn.offsetWidth; btn.classList.add('bump');
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closeCart(); } });
window.addEventListener('scroll', () => {
  const current = [...document.querySelectorAll('.menu-section')].filter(s => s.getBoundingClientRect().top < 180).pop();
  if (current) document.querySelectorAll('.cat-pill').forEach(p => p.classList.toggle('active', p.dataset.cat === current.id));
}, { passive: true });

// Initialize
renderCategories();
renderMenu();
renderCart();