// "Travel Essentials Every Girl Needs" Application Logic

// 1. DOM Elements & State
let activeCategory = 'documents';
let currentTheme = localStorage.getItem('travel-essentials-theme') || 'light';

// Default checklist items database
const defaultChecklistData = {
  documents: [
    { id: 'doc1', label: 'Passport & Visas', desc: 'Valid for at least 6 months post-entry', priority: 'essential', checked: false },
    { id: 'doc2', label: 'Student ID Card', desc: 'Unlocks massive discounts at museums & transport', priority: 'recommended', checked: false },
    { id: 'doc3', label: 'Digital Travel Insurance Policy', desc: 'Saved offline on your phone', priority: 'essential', checked: false },
    { id: 'doc4', label: 'Flight Tickets & Hotel Bookings', desc: 'PDFs downloaded to device', priority: 'essential', checked: false },
    { id: 'doc5', label: 'Emergency Contact List', desc: 'Physical card in wallet & digital copy', priority: 'recommended', checked: false }
  ],
  safety: [
    { id: 'saf1', label: 'Anker Power Bank (10,000mAh+)', desc: 'Keep your navigation active all day', priority: 'essential', checked: false },
    { id: 'saf2', label: 'Personal Safety Alarm', desc: 'A loud key-chain siren for emergencies', priority: 'essential', checked: false },
    { id: 'saf3', label: 'Basic First-Aid Kit', desc: 'Painkillers, band-aids, blister cushions, allergy meds', priority: 'recommended', checked: false },
    { id: 'saf4', label: 'Micro Padlock', desc: 'For hostel lockers or daypack zippers', priority: 'recommended', checked: false },
    { id: 'saf5', label: 'Offline Google Maps', desc: 'Downloaded for your destination city', priority: 'essential', checked: false }
  ],
  clothing: [
    { id: 'clo1', label: 'Comfortable Walking Sneakers', desc: 'Break them in at least 2 weeks before trip', priority: 'essential', checked: false },
    { id: 'clo2', label: 'Lightweight Packable Rain Jacket', desc: 'Folds up into its own pocket', priority: 'recommended', checked: false },
    { id: 'clo3', label: 'Breathable Capsule Tops (x5)', desc: 'Neutral colors that mix & match', priority: 'essential', checked: false },
    { id: 'clo4', label: 'Comfy Jeans or Travel Pants (x2)', desc: 'High-waisted and stretchable', priority: 'essential', checked: false },
    { id: 'clo5', label: 'Microfiber Hair Towel', desc: 'Super absorbent and dries in minutes', priority: 'optional', checked: false }
  ],
  beauty: [
    { id: 'bea1', label: 'Broad-Spectrum SPF 50 Sunscreen', desc: 'Non-negotiable protection; skin-first', priority: 'essential', checked: false },
    { id: 'bea2', label: 'Hydrating Lip Balm with SPF', desc: 'Avoid dry lips from airplane cabin air', priority: 'essential', checked: false },
    { id: 'bea3', label: 'Travel-Size Moisturizer & Cleanser', desc: 'Decanted into TSA-compliant bottles', priority: 'recommended', checked: false },
    { id: 'bea4', label: 'Biodegradable Face Wipes', desc: 'For quick refreshment in transit', priority: 'recommended', checked: false },
    { id: 'bea5', label: 'Solid Shampoo & Conditioner Bar', desc: 'Saves space and avoids fluid restrictions', priority: 'optional', checked: false }
  ],
  electronics: [
    { id: 'ele1', label: 'Universal Travel Adapter', desc: 'With built-in USB/USB-C ports', priority: 'essential', checked: false },
    { id: 'ele2', label: 'Extra Long Charging Cables (10ft)', desc: 'For hard-to-reach hostel bed outlets', priority: 'recommended', checked: false },
    { id: 'ele3', label: 'Noise-Canceling Earphones', desc: 'For blocks of quiet on long flights/trains', priority: 'recommended', checked: false },
    { id: 'ele4', label: 'AirTag or GPS Tracker', desc: 'Placed securely inside your check-in bag', priority: 'optional', checked: false }
  ],
  food: [
    { id: 'foo1', label: 'Collapsible Water Bottle', desc: 'Clip it to your pack, refill post-security', priority: 'essential', checked: false },
    { id: 'foo2', label: 'Protein Bars / Raw Almonds', desc: 'Emergency calories for transit delays', priority: 'recommended', checked: false },
    { id: 'foo3', label: 'Electrolyte Packets', desc: 'Rehydrate quickly after dehydrating transit', priority: 'optional', checked: false }
  ],
  creator: [
    { id: 'cre1', label: 'Flexible Phone Tripod', desc: 'Perfect for solo selfies & stable videos', priority: 'recommended', checked: false },
    { id: 'cre2', label: 'Compact Bluetooth Remote shutter', desc: 'Snap photos discreetly without asking strangers', priority: 'optional', checked: false },
    { id: 'cre3', label: 'Travel Journal & Rose Gold Pen', desc: 'Document thoughts and sketches on-the-go', priority: 'recommended', checked: false }
  ]
};

// Initialize checklist list in LocalStorage
let checklistDb = JSON.parse(localStorage.getItem('travel-essentials-checklist')) || defaultChecklistData;

// Initialize comments list in LocalStorage
const defaultComments = [
  { name: 'Siena Rivers', essential: 'Anker Power Bank', date: 'Just now', body: 'Solo traveling through Italy right now and having a power bank is an absolute sanity saver. My phone battery drains so fast taking photos and checking directions!' },
  { name: 'Chloe Bennett', essential: 'Universal Adapter', date: '5 hours ago', body: 'Highly recommend getting an adapter that has multiple USB ports on the side. I can charge my phone, watch, and laptop all from one wall socket in my hostel!' },
  { name: 'Maya Lin', essential: 'Comfortable Sneakers', date: 'Yesterday', body: 'Please do not pack brand new shoes! I made that mistake in Paris and had horrible blisters on day one. Break them in before your trip!' }
];
let commentsDb = JSON.parse(localStorage.getItem('travel-essentials-comments')) || defaultComments;

// 2. Initial Setup on DOM Load
window.addEventListener('DOMContentLoaded', () => {
  // Setup theme
  document.documentElement.setAttribute('data-theme', currentTheme);
  
  // Initialize Header Scroll Effect
  initHeaderScroll();

  // Initialize Preloader Progress Simulator
  initPreloader();

  // Initialize Checklist
  initChecklist();

  // Initialize Calculator
  initCalculator();

  // Initialize AI Chatbot
  initChatbot();

  // Initialize Gallery
  initGallery();

  // Initialize Comments
  initComments();

  // Mobile navigation drawer toggle
  initMobileNav();
});

// 3. Preloader Progress Animation
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const percentText = document.getElementById('loader-percent');
  if (!preloader || !percentText) return;

  let currentPercent = 0;
  const interval = setInterval(() => {
    // Accelerate loading feel
    currentPercent += Math.floor(Math.random() * 15) + 5;
    if (currentPercent >= 100) {
      currentPercent = 100;
      clearInterval(interval);
      
      // Smooth fade out
      setTimeout(() => {
        preloader.style.opacity = 0;
        preloader.style.visibility = 'hidden';
      }, 500);
    }
    percentText.textContent = `${currentPercent}%`;
  }, 100);
}

// 4. Header Scroll Styles & Progress Indicator
function initHeaderScroll() {
  const header = document.querySelector('header');
  const progressBar = document.getElementById('reading-progress-bar');
  
  window.addEventListener('scroll', () => {
    // 1. Header background shrink
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // 2. Reading progress calculation
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0) {
      const scrolledRatio = (window.scrollY / totalHeight) * 100;
      progressBar.style.width = `${scrolledRatio}%`;
    }
  });
}

// 5. Mobile Navigation toggle
function initMobileNav() {
  const toggleBtn = document.querySelector('.menu-toggle');
  const navLinksContainer = document.querySelector('.nav-links');
  if (!toggleBtn || !navLinksContainer) return;

  toggleBtn.addEventListener('click', () => {
    const isVisible = navLinksContainer.style.display === 'flex';
    if (isVisible) {
      navLinksContainer.style.display = 'none';
    } else {
      navLinksContainer.style.display = 'flex';
      navLinksContainer.style.flexDirection = 'column';
      navLinksContainer.style.position = 'absolute';
      navLinksContainer.style.top = '80px';
      navLinksContainer.style.left = '0';
      navLinksContainer.style.width = '100%';
      navLinksContainer.style.background = 'var(--bg-secondary)';
      navLinksContainer.style.padding = '20px';
      navLinksContainer.style.borderBottom = '1px solid var(--glass-border)';
      navLinksContainer.style.gap = '15px';
    }
  });
}

// 6. Light / Dark Theme Toggle
window.toggleTheme = function() {
  currentTheme = currentTheme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);
  localStorage.setItem('travel-essentials-theme', currentTheme);
};

// 7. Interactive Checklist Logic
function initChecklist() {
  const categoriesList = document.querySelector('.checklist-categories-list');
  const itemsPane = document.querySelector('.checklist-items-pane');
  const addForm = document.getElementById('checklist-add-form');
  const downloadBtn = document.getElementById('btn-download-list');

  if (!categoriesList || !itemsPane || !addForm) return;

  // Render category filters
  renderChecklistCategories();

  // Render active items
  renderChecklistItems();

  // Update progress bar
  updateChecklistProgress();

  // Category switching event delegation
  categoriesList.addEventListener('click', (e) => {
    const btn = e.target.closest('.checklist-cat-btn');
    if (!btn) return;
    
    // Deactivate previous
    document.querySelectorAll('.checklist-cat-btn').forEach(b => b.classList.remove('active'));
    
    // Activate clicked
    btn.classList.add('active');
    activeCategory = btn.dataset.category;
    
    renderChecklistItems();
  });

  // Checklist Item click delegation (check/uncheck/delete)
  itemsPane.addEventListener('click', (e) => {
    const itemEl = e.target.closest('.checklist-item');
    if (!itemEl) return;

    // Check if clicked the delete button
    const deleteBtn = e.target.closest('.btn-delete-custom-item');
    const itemId = itemEl.dataset.id;

    if (deleteBtn) {
      e.stopPropagation(); // prevent checking item
      deleteCustomItem(itemId);
      return;
    }

    // Toggle checked status
    const item = checklistDb[activeCategory].find(i => i.id === itemId);
    if (item) {
      item.checked = !item.checked;
      saveChecklistDb();
      renderChecklistItems();
      updateChecklistProgress();
      renderChecklistCategories(); // refresh numbers
    }
  });

  // Handle Form Submission to add custom item
  addForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const labelInput = document.getElementById('new-item-label');
    const prioritySelect = document.getElementById('new-item-priority');
    if (!labelInput || !prioritySelect) return;

    const label = labelInput.value.trim();
    const priority = prioritySelect.value;

    if (label) {
      const newItem = {
        id: `custom_${Date.now()}`,
        label: label,
        desc: 'Custom user addition',
        priority: priority,
        checked: false
      };

      checklistDb[activeCategory].push(newItem);
      saveChecklistDb();
      labelInput.value = ''; // reset
      
      renderChecklistItems();
      updateChecklistProgress();
      renderChecklistCategories();
    }
  });

  // Download checklist text file
  if (downloadBtn) {
    downloadBtn.addEventListener('click', downloadChecklistFile);
  }
}

function renderChecklistCategories() {
  const categoriesList = document.querySelector('.checklist-categories-list');
  if (!categoriesList) return;

  const categories = [
    { key: 'documents', label: 'Documents', icon: 'file-text' },
    { key: 'safety', label: 'Safety', icon: 'shield' },
    { key: 'clothing', label: 'Clothing', icon: 'shirt' },
    { key: 'beauty', label: 'Beauty', icon: 'sparkles' },
    { key: 'electronics', label: 'Electronics', icon: 'laptop' },
    { key: 'food', label: 'Food & Hydration', icon: 'apple' },
    { key: 'creator', label: 'Creator Kit', icon: 'camera' }
  ];

  categoriesList.innerHTML = categories.map(cat => {
    const total = checklistDb[cat.key].length;
    const checked = checklistDb[cat.key].filter(i => i.checked).length;
    const activeClass = cat.key === activeCategory ? 'active' : '';

    return `
      <button class="checklist-cat-btn ${activeClass}" data-category="${cat.key}">
        <span>${cat.label}</span>
        <span class="checklist-cat-count">${checked}/${total}</span>
      </button>
    `;
  }).join('');
}

function renderChecklistItems() {
  const itemsPane = document.querySelector('.checklist-items-pane');
  if (!itemsPane) return;

  const items = checklistDb[activeCategory] || [];
  if (items.length === 0) {
    itemsPane.innerHTML = `<p style="text-align:center; color:var(--text-muted); margin-top:2rem;">No items in this category yet. Add one below!</p>`;
    return;
  }

  itemsPane.innerHTML = items.map(item => {
    const isCheckedClass = item.checked ? 'checked' : '';
    const isCustom = item.id.startsWith('custom_');
    const deleteBtn = isCustom ? `
      <button class="btn-delete-custom-item" title="Delete custom item">
        <i data-lucide="trash-2" style="width: 14px; height: 14px;"></i>
      </button>
    ` : '';

    return `
      <div class="checklist-item ${isCheckedClass}" data-id="${item.id}">
        <div class="checklist-item-left">
          <div class="checkbox-custom">
            <i data-lucide="check"></i>
          </div>
          <div>
            <div class="checklist-item-label">${item.label}</div>
            <div class="checklist-item-desc">${item.desc}</div>
          </div>
        </div>
        <div class="checklist-item-actions">
          <span class="badge-priority ${item.priority}">${item.priority}</span>
          ${deleteBtn}
        </div>
      </div>
    `;
  }).join('');

  // Re-run Lucide Icons rendering for newly inserted nodes
  lucide.createIcons();
}

function deleteCustomItem(id) {
  checklistDb[activeCategory] = checklistDb[activeCategory].filter(i => i.id !== id);
  saveChecklistDb();
  renderChecklistItems();
  updateChecklistProgress();
  renderChecklistCategories();
}

function updateChecklistProgress() {
  const progressInner = document.getElementById('checklist-progress-inner');
  const percentText = document.getElementById('progress-percent');
  if (!progressInner || !percentText) return;

  let totalItems = 0;
  let checkedItems = 0;

  Object.keys(checklistDb).forEach(cat => {
    totalItems += checklistDb[cat].length;
    checkedItems += checklistDb[cat].filter(i => i.checked).length;
  });

  const percentage = totalItems > 0 ? Math.round((checkedItems / totalItems) * 100) : 0;
  progressInner.style.width = `${percentage}%`;
  percentText.textContent = `${percentage}%`;
}

function saveChecklistDb() {
  localStorage.setItem('travel-essentials-checklist', JSON.stringify(checklistDb));
}

function downloadChecklistFile() {
  let fileContent = `=========================================\n`;
  fileContent += `   TRAVEL ESSENTIALS CHECKLIST FOR GIRLS \n`;
  fileContent += `=========================================\n\n`;

  const categoryNames = {
    documents: 'TRAVEL DOCUMENTS',
    safety: 'SAFETY & EMERGENCY',
    clothing: 'CLOTHING & OUTDOORS',
    beauty: 'BEAUTY & SELF-CARE',
    electronics: 'TECH & ELECTRONICS',
    food: 'FOOD & HYDRATION',
    creator: 'CONTENT CREATION'
  };

  Object.keys(checklistDb).forEach(cat => {
    fileContent += `--- ${categoryNames[cat]} ---\n`;
    checklistDb[cat].forEach(item => {
      const mark = item.checked ? '[X]' : '[ ]';
      fileContent += `${mark} ${item.label} (${item.priority.toUpperCase()}) - ${item.desc}\n`;
    });
    fileContent += `\n`;
  });

  fileContent += `Generated on ${new Date().toLocaleDateString()} - explore confidently!`;

  const blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = 'My_Travel_Essentials_Packing_List.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// 8. Packing Quantity Calculator
function initCalculator() {
  const form = document.getElementById('packing-calc-form');
  const placeholder = document.getElementById('calc-placeholder');
  const resultsOutput = document.getElementById('calc-results');
  const resultsList = document.getElementById('calc-results-list');
  const summaryDest = document.getElementById('calc-summary-dest');
  const summaryDays = document.getElementById('calc-summary-days');

  if (!form || !placeholder || !resultsOutput || !resultsList) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const destination = document.getElementById('calc-destination').value;
    const duration = parseInt(document.getElementById('calc-duration').value);
    const weather = document.getElementById('calc-weather').value;

    // Calculate packing quantities based on duration & destination
    const items = generateCalculatedList(destination, duration, weather);

    // Hide placeholder
    placeholder.style.display = 'none';
    
    // Show results
    resultsOutput.style.display = 'block';
    summaryDest.textContent = destination.toUpperCase();
    summaryDays.textContent = `${duration} DAYS`;

    // Render results rows
    resultsList.innerHTML = items.map(item => `
      <div class="calc-result-row">
        <span class="result-item-name">${item.name}</span>
        <span class="result-item-qty">${item.qty} ${item.unit}</span>
      </div>
    `).join('');
  });
}

function generateCalculatedList(destination, duration, weather) {
  // core basics based on duration
  const underwearQty = duration + 1;
  const socksQty = duration;
  const topsQty = Math.min(duration, 7); // wash after 7 days
  const bottomsQty = Math.max(1, Math.min(Math.round(duration / 3), 4));

  const list = [
    { name: 'Undergarments (underwear)', qty: underwearQty, unit: 'pcs' },
    { name: 'Socks', qty: socksQty, unit: 'pairs' },
    { name: 'Tops (T-shirts / Blouses)', qty: topsQty, unit: 'pcs' },
    { name: 'Bottoms (Jeans / Shorts)', qty: bottomsQty, unit: 'pcs' },
    { name: 'Toothpaste & Toothbrush', qty: 1, unit: 'set' },
    { name: 'Liquid Toiletries (100ml max)', qty: 1, unit: 'bag' },
    { name: 'Power Bank', qty: 1, unit: 'pc' }
  ];

  // Specific adds based on destination
  if (destination === 'beach') {
    list.push({ name: 'Swimsuits', qty: Math.max(1, Math.min(Math.round(duration / 4), 3)), unit: 'pcs' });
    list.push({ name: 'Beach Sarong / Coverup', qty: 1, unit: 'pc' });
    list.push({ name: 'Walkable Beach Sandals', qty: 1, unit: 'pair' });
    list.push({ name: 'Wide Brim Sun Hat', qty: 1, unit: 'pc' });
  } else if (destination === 'city') {
    list.push({ name: 'Walkable City Sneakers', qty: 1, unit: 'pair' });
    list.push({ name: 'Sleek Cross-body bag (Anti-theft)', qty: 1, unit: 'pc' });
    list.push({ name: 'Casual Chic Outfit (dinners)', qty: 1, unit: 'set' });
  } else if (destination === 'mountain') {
    list.push({ name: 'Hiking Boots / Trail Sneakers', qty: 1, unit: 'pair' });
    list.push({ name: 'Reusable Hydration Flask', qty: 1, unit: 'pc' });
    list.push({ name: 'Basic First-aid / Blister patches', qty: 1, unit: 'kit' });
    list.push({ name: 'Dry Sac (backpack cover)', qty: 1, unit: 'pc' });
  }

  // Weather alterations
  if (weather === 'cold') {
    list.push({ name: 'Thermal Base Layers (Tops/Leggings)', qty: Math.min(duration, 3), unit: 'sets' });
    list.push({ name: 'Heavy Insulated Coat/Jacket', qty: 1, unit: 'pc' });
    list.push({ name: 'Fleece/Sweater layers', qty: Math.min(Math.round(duration / 2), 3), unit: 'pcs' });
    list.push({ name: 'Warm Scarf & Gloves set', qty: 1, unit: 'set' });
    list.push({ name: 'Warm Beanie', qty: 1, unit: 'pc' });
  } else {
    // warm weather additions
    list.push({ name: 'Lightweight Cardigan / Kimono', qty: 1, unit: 'pc' });
    list.push({ name: 'Polarized Sunglasses', qty: 1, unit: 'pair' });
  }

  return list;
}

// 9. AI Assistant Chatbot
function initChatbot() {
  const chatInput = document.getElementById('chat-user-input');
  const chatSubmitBtn = document.getElementById('chat-send-btn');
  const chatMessages = document.getElementById('chatbot-messages-container');
  const chatChipsRow = document.getElementById('chatbot-chips');

  if (!chatInput || !chatSubmitBtn || !chatMessages) return;

  // Click handler for sending
  chatSubmitBtn.addEventListener('click', handleUserSendMessage);
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleUserSendMessage();
  });

  // Handle suggested question chips click
  if (chatChipsRow) {
    chatChipsRow.addEventListener('click', (e) => {
      const chip = e.target.closest('.chat-chip');
      if (!chip) return;
      chatInput.value = chip.dataset.query;
      handleUserSendMessage();
    });
  }
}

function handleUserSendMessage() {
  const chatInput = document.getElementById('chat-user-input');
  const chatMessages = document.getElementById('chatbot-messages-container');
  if (!chatInput || !chatMessages) return;

  const query = chatInput.value.trim();
  if (!query) return;

  // Append user message
  appendChatMessage('user', query);
  chatInput.value = ''; // clear

  // Scroll to bottom
  chatMessages.scrollTop = chatMessages.scrollHeight;

  // Simulate typing delay
  setTimeout(() => {
    const response = getAssistantResponse(query);
    appendChatMessage('bot', response);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 700);
}

function appendChatMessage(sender, text) {
  const chatMessages = document.getElementById('chatbot-messages-container');
  const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const senderInitial = sender === 'bot' ? 'AI' : 'U';

  const msgHtml = `
    <div class="chat-msg ${sender}">
      <div class="msg-avatar">${senderInitial}</div>
      <div class="msg-bubble">
        <p>${text}</p>
        <span class="time">${timeString}</span>
      </div>
    </div>
  `;

  chatMessages.insertAdjacentHTML('beforeend', msgHtml);
}

function getAssistantResponse(query) {
  const text = query.toLowerCase();

  // Rule-based keyword matching
  if (text.includes('sunscreen') || text.includes('liquid') || text.includes('leak') || text.includes('tsa')) {
    return `<strong>TSA & Liquid Leak Hack:</strong> All liquid toiletries must be in containers of 100ml (3.4oz) or less inside a single quart-sized clear plastic bag. To prevent leaks caused by cabin pressure changes, place a small square of plastic cling wrap over the bottle opening before screwing the cap on! Alternately, opt for solid shampoo/conditioner bars.`;
  }
  if (text.includes('passport') || text.includes('document') || text.includes('ticket') || text.includes('lost')) {
    return `<strong>Document Safety:</strong> Always keep a high-quality color photocopy of your passport inside your suitcase separate from your physical passport. Save copies of your visa, insurance, and booking tickets to a secure cloud drive (e.g. Google Drive) marked as "Available Offline". Never keep your passport in your back pocket while moving; keep it in an inside zipped pocket or neck wallet.`;
  }
  if (text.includes('shoe') || text.includes('sneaker') || text.includes('walking') || text.includes('boot')) {
    return `<strong>Shoe Pack Hack:</strong> Shoes are the bulkiest items. Wear your heaviest pair (boots or platform sneakers) on transit days to save bag weight. Pack other shoes (sandals, flats) inside lightweight dust/shoe bags, and tuck socks, underwear, or rolled charging cords inside them to utilize the hollow interior space!`;
  }
  if (text.includes('budget') || text.includes('hostel') || text.includes('cheap') || text.includes('student')) {
    return `<strong>Student Hostel Pack:</strong> When staying in hostel dorms, packing three things is essential: a compact combination padlock (for locker security), soft earplugs & an eye mask (dorms can get loud at odd hours), and a quick-dry microfiber towel. Microfiber towels pack down 80% smaller than cotton and dry overnight!`;
  }
  if (text.includes('safety') || text.includes('solo') || text.includes('alone') || text.includes('emergency')) {
    return `<strong>Solo Female Safety:</strong> Share your live location with a parent or trusted friend back home via Google Maps. Keep your power bank fully charged so your phone never dies. Hide emergency cash ($50-$100) in two separate secret spots, like inside a clean sanitary pad package or an empty lip balm tube!`;
  }
  if (text.includes('makeup') || text.includes('beauty') || text.includes('cosmetic') || text.includes('skincare')) {
    return `<strong>Minimal Beauty Packing:</strong> Ditch heavy glass makeup bottles. Decant your liquid foundations/serums into small plastic lens-cases or sample jars. Opt for multi-use sticks (such as lip-and-cheek blush crayons) to eliminate extra liquids and brushes.`;
  }
  if (text.includes('clothing') || text.includes('wardrobe') || text.includes('capsule') || text.includes('outfit')) {
    return `<strong>Capsule Wardrobe Principle:</strong> Stick to a 5-4-3-2-1 rule for a week-long trip: 5 tops, 4 bottoms, 3 pairs of shoes (one walking, one sandal, one dressy), 2 swimsuits/layers, and 1 hat/accessory. Stick to a neutral color scheme (e.g. beige, cream, denim, white) so every single item can be mixed and matched.`;
  }
  if (text.includes('camera') || text.includes('photography') || text.includes('instagram') || text.includes('tripod')) {
    return `<strong>Blogger & Creator Gear:</strong> Keep all lithium batteries, memory cards, and cameras in your carry-on bag (never check them). Pack a flexible, lightweight GorillaPod tripod which can wrap around street poles or sit on café tables for self-timers. Snap photos early in the morning to get tourist-free background shots!`;
  }

  // default response
  return `I'm Siena, your AI travel helper! Feel free to ask about:<br>
          • <strong>"sunscreen leaks"</strong><br>
          • <strong>"passport security"</strong><br>
          • <strong>"shoe space hacks"</strong><br>
          • <strong>"hostel checklist"</strong><br>
          • <strong>"capsule wardrobes"</strong><br>
          Tell me where you are going next!`;
}

// 10. Photo Gallery filtering and Lightbox Viewer
function initGallery() {
  const tabsContainer = document.querySelector('.gallery-filter-tabs');
  const masonry = document.querySelector('.gallery-masonry');
  const lightbox = document.getElementById('lightbox-viewer');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  if (!masonry) return;

  // Filter functionality
  if (tabsContainer) {
    tabsContainer.addEventListener('click', (e) => {
      const tab = e.target.closest('.gallery-tab-btn');
      if (!tab) return;

      document.querySelectorAll('.gallery-tab-btn').forEach(btn => btn.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;
      const items = document.querySelectorAll('.gallery-item');

      items.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  }

  // Lightbox functionality
  masonry.addEventListener('click', (e) => {
    const item = e.target.closest('.gallery-item');
    if (!item) return;

    const img = item.querySelector('img');
    const title = item.querySelector('h5')?.textContent || 'Travel Moments';
    const tag = item.querySelector('p')?.textContent || '';

    if (lightbox && lightboxImg && lightboxCaption) {
      lightboxImg.src = img.src;
      lightboxCaption.textContent = `${title} - ${tag}`;
      lightbox.classList.add('active');
    }
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', () => {
      lightbox.classList.remove('active');
    });
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove('active');
      }
    });
  }
}

// 11. Comments / Discussion Board
function initComments() {
  const form = document.getElementById('comments-form-action');
  const list = document.getElementById('comments-display-list');
  const countSpan = document.getElementById('comment-count');

  if (!form || !list || !countSpan) return;

  // Render comments
  renderCommentsList();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('comment-name');
    const essentialSelect = document.getElementById('comment-essential');
    const bodyInput = document.getElementById('comment-body-input');

    if (!nameInput || !essentialSelect || !bodyInput) return;

    const name = nameInput.value.trim();
    const essential = essentialSelect.value;
    const body = bodyInput.value.trim();

    if (name && body) {
      const newComment = {
        name: name,
        essential: essential,
        date: 'Just now',
        body: body
      };

      commentsDb.unshift(newComment);
      localStorage.setItem('travel-essentials-comments', JSON.stringify(commentsDb));
      
      // Reset inputs
      nameInput.value = '';
      bodyInput.value = '';

      renderCommentsList();
    }
  });
}

function renderCommentsList() {
  const list = document.getElementById('comments-display-list');
  const countSpan = document.getElementById('comment-count');
  if (!list || !countSpan) return;

  countSpan.textContent = commentsDb.length;

  list.innerHTML = commentsDb.map(comment => {
    const initial = comment.name ? comment.name.charAt(0).toUpperCase() : 'U';
    return `
      <div class="comment-item">
        <div class="comment-avatar">${initial}</div>
        <div class="comment-content-box">
          <div class="comment-meta">
            <span class="commenter-name">${comment.name}</span>
            <span class="comment-essential-tag">${comment.essential}</span>
            <span class="comment-date">${comment.date}</span>
          </div>
          <p class="comment-body">${comment.body}</p>
        </div>
      </div>
    `;
  }).join('');
}

// 12. Interactive Wardrobe Capsule Select tab
window.switchOutfitTab = function(element, tabName) {
  // Deactivate all buttons
  const buttons = element.parentElement.querySelectorAll('.outfit-tab-btn');
  buttons.forEach(btn => btn.classList.remove('active'));
  
  // Activate selected button
  element.classList.add('active');

  const container = document.getElementById('combo-outfit-container');
  if (!container) return;

  let comboHtml = '';
  
  if (tabName === 'transit') {
    comboHtml = `
      <div class="combo-items-row">
        <span class="combo-item-chip"> leggings </span>
        <span class="combo-plus">+</span>
        <span class="combo-item-chip"> oversized hoodie </span>
        <span class="combo-plus">+</span>
        <span class="combo-item-chip"> sneakers </span>
      </div>
      <p class="combo-desc">"The airport chic look." Leggings keep you cozy, layering with a loose hoodie protects against plane air conditioner drafts, and slip-on sneakers get you through security hassle-free.</p>
    `;
  } else if (tabName === 'sightseeing') {
    comboHtml = `
      <div class="combo-items-row">
        <span class="combo-item-chip"> midi dress </span>
        <span class="combo-plus">+</span>
        <span class="combo-item-chip"> denim jacket </span>
        <span class="combo-plus">+</span>
        <span class="combo-item-chip"> sneakers </span>
      </div>
      <p class="combo-desc">"Comfortable and photography-ready." Midi dresses allow easy movement and photograph beautifully in historical squares. Top with a denim jacket for light drafts, and support your arches with white sneakers.</p>
    `;
  } else if (tabName === 'dinner') {
    comboHtml = `
      <div class="combo-items-row">
        <span class="combo-item-chip"> linen trousers </span>
        <span class="combo-plus">+</span>
        <span class="combo-item-chip"> satin top </span>
        <span class="combo-plus">+</span>
        <span class="combo-item-chip"> strappy sandals </span>
      </div>
      <p class="combo-desc">"Elegant dining under the stars." Flowy linen pants keep you cool in warm climates while looking extremely polished. Pair with a lightweight satin tank top and neutral flats or low-heeled sandals.</p>
    `;
  }

  container.innerHTML = comboHtml;
}

// 13. Form handlers (Newsletter)
window.handleNewsletterSubmit = function(event) {
  event.preventDefault();
  const emailInput = event.target.querySelector('input');
  alert(`Thank you for subscribing! We've sent a confirmation checklist to: ${emailInput.value}`);
  emailInput.value = '';
}
