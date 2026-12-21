import {
  COUNTRIES,
  CURRENCIES,
  CAR_BRANDS,
  PAINT_SWATCHES,
  PAINT_FINISHES,
  LIVERY_GRAPHICS,
  WHEEL_STYLES,
  WHEEL_FINISHES,
  WHEEL_SIZES,
  CALIPER_COLORS,
  AERO_SPLITTERS,
  AERO_SPOILERS,
  AERO_SKIRTS,
  AERO_DIFFUSERS,
  SUSPENSION_STANCE,
  WINDOW_TINTS,
  HEADLIGHT_TINTS,
  EXHAUST_TIPS,
  INTERIOR_TRIMS,
  CUSTOM_DECAL_PRICE_USD,
} from './data/catalog.js';
import { buildCar3D } from './three/carBuilder.js';
import { StudioSceneManager } from './three/sceneManager.js';

// Flatten models for easy lookup
const ALL_MODELS = CAR_BRANDS.flatMap((b) =>
  b.models.map((m) => ({ ...m, brandId: b.id, brandName: b.name }))
);

const state = {
  countryId: 'US',
  currencyCode: 'USD',
  includeTax: true,
  activeTab: 'vehicle',
  selectedBrandFilter: 'all',
  modelId: ALL_MODELS[0].id,
  config: getDefaultConfig(ALL_MODELS[0]),
  headlightsOn: true,
  autoRotate: false,
};

function getDefaultConfig(model) {
  return {
    paintColor: model.defaultColor,
    paintFinish: 'gloss',
    livery: 'none',
    liveryAccent: '#ffffff',
    racingNumber: '',
    customText: '',
    wheelStyle: '5-spoke',
    wheelFinish: 'silver',
    wheelSize: 20,
    caliperColor: 'red',
    splitter: 'stock',
    spoiler: 'none',
    skirts: 'stock',
    diffuser: 'stock',
    stance: 'stock',
    windowTint: 'light',
    headlightTint: 'oem',
    exhaustTip: 'chrome',
    interiorTrim: 'black',
  };
}

// DOM Refs
const countrySelect = document.getElementById('countrySelect');
const currencySelect = document.getElementById('currencySelect');
const includeTaxToggle = document.getElementById('includeTaxToggle');
const tabBar = document.getElementById('tabBar');
const tabContent = document.getElementById('tabContent');
const quoteDialog = document.getElementById('quoteDialog');

// Initialize 3D Studio
const studio = new StudioSceneManager(document.getElementById('canvasContainer'));

function getCurrentModel() {
  return ALL_MODELS.find((m) => m.id === state.modelId) || ALL_MODELS[0];
}

function formatMoney(usdAmount) {
  const cur = CURRENCIES[state.currencyCode] || CURRENCIES.USD;
  const converted = Math.round(usdAmount * cur.rate);
  try {
    return new Intl.NumberFormat(cur.locale, {
      style: 'currency',
      currency: cur.code,
      maximumFractionDigits: cur.decimals,
    }).format(converted);
  } catch {
    return `${cur.symbol}${converted.toLocaleString()}`;
  }
}

function calculatePricing() {
  const model = getCurrentModel();
  const c = state.config;
  const items = [];

  const addIfPaid = (category, label, priceUSD) => {
    if (priceUSD > 0) items.push({ category, label, priceUSD });
  };

  const finishObj = PAINT_FINISHES.find((f) => f.id === c.paintFinish);
  addIfPaid('Paint Finish', finishObj.name, finishObj.priceUSD);

  const liveryObj = LIVERY_GRAPHICS.find((l) => l.id === c.livery);
  addIfPaid('Graphics / Wrap', liveryObj.name, liveryObj.priceUSD);

  if (c.racingNumber.trim() || c.customText.trim()) {
    addIfPaid('Bespoke Decals', 'Custom Number / Text Graphic', CUSTOM_DECAL_PRICE_USD);
  }

  const wheelStyleObj = WHEEL_STYLES.find((w) => w.id === c.wheelStyle);
  addIfPaid('Wheels', wheelStyleObj.name, wheelStyleObj.priceUSD);

  const wheelFinishObj = WHEEL_FINISHES.find((w) => w.id === c.wheelFinish);
  addIfPaid('Wheel Finish', wheelFinishObj.name, wheelFinishObj.priceUSD);

  const wheelSizeObj = WHEEL_SIZES.find((w) => w.id === c.wheelSize);
  addIfPaid('Wheel Diameter', wheelSizeObj.name, wheelSizeObj.priceUSD);

  const caliperObj = CALIPER_COLORS.find((x) => x.id === c.caliperColor);
  addIfPaid('Brake Calipers', caliperObj.name, caliperObj.priceUSD);

  const splitterObj = AERO_SPLITTERS.find((x) => x.id === c.splitter);
  addIfPaid('Front Aero', splitterObj.name, splitterObj.priceUSD);

  const spoilerObj = AERO_SPOILERS.find((x) => x.id === c.spoiler);
  addIfPaid('Rear Wing', spoilerObj.name, spoilerObj.priceUSD);

  const skirtsObj = AERO_SKIRTS.find((x) => x.id === c.skirts);
  addIfPaid('Side Skirts', skirtsObj.name, skirtsObj.priceUSD);

  const diffuserObj = AERO_DIFFUSERS.find((x) => x.id === c.diffuser);
  addIfPaid('Rear Diffuser', diffuserObj.name, diffuserObj.priceUSD);

  const stanceObj = SUSPENSION_STANCE.find((x) => x.id === c.stance);
  addIfPaid('Suspension', stanceObj.name, stanceObj.priceUSD);

  const tintObj = WINDOW_TINTS.find((x) => x.id === c.windowTint);
  addIfPaid('Window Tint', tintObj.name, tintObj.priceUSD);

  const hlObj = HEADLIGHT_TINTS.find((x) => x.id === c.headlightTint);
  addIfPaid('Headlight DRL', hlObj.name, hlObj.priceUSD);

  const exObj = EXHAUST_TIPS.find((x) => x.id === c.exhaustTip);
  addIfPaid('Exhaust System', exObj.name, exObj.priceUSD);

  const intObj = INTERIOR_TRIMS.find((x) => x.id === c.interiorTrim);
  addIfPaid('Interior Trim', intObj.name, intObj.priceUSD);

  const baseUSD = model.basePriceUSD;
  const optionsUSD = items.reduce((sum, i) => sum + i.priceUSD, 0);
  const subtotalUSD = baseUSD + optionsUSD;

  const country = COUNTRIES.find((co) => co.id === state.countryId) || COUNTRIES[0];
  const importDutyUSD = subtotalUSD * country.importDuty;
  const taxUSD = (subtotalUSD + importDutyUSD) * country.taxRate;
  const totalTaxAndDutyUSD = importDutyUSD + taxUSD;
  const grandTotalUSD = state.includeTax ? subtotalUSD + totalTaxAndDutyUSD : subtotalUSD;

  return {
    model,
    country,
    items,
    baseUSD,
    optionsUSD,
    importDutyUSD,
    taxUSD,
    totalTaxAndDutyUSD,
    grandTotalUSD,
  };
}

function rebuildCar3D() {
  const model = getCurrentModel();
  const c = state.config;
  const wheelFinishObj = WHEEL_FINISHES.find((w) => w.id === c.wheelFinish);
  const wheelSizeObj = WHEEL_SIZES.find((w) => w.id === c.wheelSize);
  const caliperObj = CALIPER_COLORS.find((x) => x.id === c.caliperColor);
  const stanceObj = SUSPENSION_STANCE.find((x) => x.id === c.stance);
  const tintObj = WINDOW_TINTS.find((x) => x.id === c.windowTint);
  const hlObj = HEADLIGHT_TINTS.find((x) => x.id === c.headlightTint);
  const intObj = INTERIOR_TRIMS.find((x) => x.id === c.interiorTrim);

  const carMesh = buildCar3D(model, {
    paintColor: c.paintColor,
    paintFinish: c.paintFinish,
    livery: c.livery,
    liveryAccent: c.liveryAccent,
    racingNumber: c.racingNumber,
    customText: c.customText,
    wheelStyle: c.wheelStyle,
    wheelFinishHex: wheelFinishObj.hex,
    wheelScale: wheelSizeObj.scale,
    caliperHex: caliperObj.hex,
    splitter: c.splitter,
    spoiler: c.spoiler,
    skirts: c.skirts,
    diffuser: c.diffuser,
    stanceDrop: stanceObj.drop,
    windowTintColor: tintObj.color,
    windowTintOpacity: tintObj.opacity,
    headlightColor: hlObj.color,
    headlightsOn: state.headlightsOn,
    exhaustTip: c.exhaustTip,
    interiorColor: intObj.hex,
  });

  studio.setCar(carMesh);
}

function updateHUDAndPricing() {
  const p = calculatePricing();
  const m = p.model;

  document.getElementById('hudBrand').textContent = m.brandName;
  document.getElementById('hudYear').textContent = m.year;
  document.getElementById('hudCat').textContent = m.category;
  document.getElementById('hudModel').textContent = m.name;

  document.getElementById('hudSpecs').innerHTML = `
    <span class="spec-chip"><strong>${m.specs.hp}</strong> Power</span>
    <span class="spec-chip"><strong>${m.specs.zeroToSixty}</strong> 0–60 mph</span>
    <span class="spec-chip"><strong>${m.specs.topSpeed}</strong> Top Speed</span>
    <span class="spec-chip"><strong>${m.specs.drivetrain}</strong></span>
  `;

  document.getElementById('footerBasePrice').textContent = formatMoney(p.baseUSD);
  document.getElementById('footerOptionCount').textContent = p.items.length;
  document.getElementById('footerOptionsPrice').textContent = `+${formatMoney(p.optionsUSD)}`;

  const taxRow = document.getElementById('footerTaxRow');
  if (state.includeTax) {
    taxRow.style.display = 'flex';
    const dutyText = p.country.importDuty > 0 ? ` + ${Math.round(p.country.importDuty * 100)}% Duty` : '';
    document.getElementById('footerTaxLabel').textContent = `${p.country.taxLabel}${dutyText}`;
    document.getElementById('footerTaxPrice').textContent = formatMoney(p.totalTaxAndDutyUSD);
  } else {
    taxRow.style.display = 'none';
  }

  document.getElementById('footerCountryNote').textContent =
    `${p.country.flag} ${p.country.name} • ${state.currencyCode}`;
  document.getElementById('footerGrandTotal').textContent = formatMoney(p.grandTotalUSD);
}

function renderActiveTab() {
  const c = state.config;
  let html = '';

  if (state.activeTab === 'vehicle') {
    const filteredModels =
      state.selectedBrandFilter === 'all'
        ? ALL_MODELS
        : ALL_MODELS.filter((m) => m.brandId === state.selectedBrandFilter);

    html = `
      <div class="section-group">
        <div class="section-title">Manufacturer (${CAR_BRANDS.length} Brands)</div>
        <div class="brand-filter-grid">
          <button class="brand-chip ${state.selectedBrandFilter === 'all' ? 'active' : ''}" data-brand="all">All Brands</button>
          ${CAR_BRANDS.map(
            (b) => `<button class="brand-chip ${state.selectedBrandFilter === b.id ? 'active' : ''}" data-brand="${b.id}">${b.name}</button>`
          ).join('')}
        </div>
      </div>

      <div class="section-group">
        <div class="section-title">Select Existing Model (${filteredModels.length})</div>
        <div class="option-list">
          ${filteredModels
            .map(
              (m) => `
            <button class="option-card ${state.modelId === m.id ? 'active' : ''}" data-model="${m.id}">
              <div class="opt-main">
                <span class="opt-title">${m.brandName} ${m.name}</span>
                <span class="opt-desc">${m.year} • ${m.category} • ${m.specs.hp}</span>
              </div>
              <span class="opt-price">${formatMoney(m.basePriceUSD)}</span>
            </button>
          `
            )
            .join('')}
        </div>
      </div>
    `;
  } else if (state.activeTab === 'paint') {
    html = `
      <div class="section-group">
        <div class="section-title">Factory &amp; Bespoke Swatches</div>
        <div class="swatch-grid">
          ${PAINT_SWATCHES.map(
            (s) => `
            <button class="swatch-btn ${c.paintColor.toLowerCase() === s.hex.toLowerCase() ? 'active' : ''}"
              style="background:${s.hex}" title="${s.name}" data-paint-swatch="${s.hex}"></button>
          `
          ).join('')}
        </div>
        <div class="color-picker-row">
          <span>Custom Paint Spectrum</span>
          <input type="color" id="customPaintPicker" value="${c.paintColor}" />
        </div>
      </div>

      <div class="section-group">
        <div class="section-title">Paint Finish / Wrap Material</div>
        ${renderOptionCards(PAINT_FINISHES, c.paintFinish, 'paintFinish')}
      </div>

      <div class="section-group">
        <div class="section-title">Graphics, Stripes &amp; Liveries</div>
        ${renderOptionCards(LIVERY_GRAPHICS, c.livery, 'livery')}
        <div class="color-picker-row">
          <span>Graphics / Stripe Accent Color</span>
          <input type="color" id="liveryAccentPicker" value="${c.liveryAccent}" />
        </div>
      </div>

      <div class="section-group">
        <div class="section-title">
          <span>Custom Racing Number &amp; Decal</span>
          <span class="opt-price">+${formatMoney(CUSTOM_DECAL_PRICE_USD)}</span>
        </div>
        <div class="text-input-row">
          <div class="field-box">
            <label>Number</label>
            <input type="text" id="racingNumberInput" maxlength="3" placeholder="e.g. 77" value="${c.racingNumber}" />
          </div>
          <div class="field-box">
            <label>Custom Text Decal</label>
            <input type="text" id="customTextInput" maxlength="14" placeholder="e.g. APEX GT" value="${c.customText}" />
          </div>
        </div>
      </div>
    `;
  } else if (state.activeTab === 'wheels') {
    html = `
      <div class="section-group">
        <div class="section-title">Rim Design</div>
        ${renderOptionCards(WHEEL_STYLES, c.wheelStyle, 'wheelStyle')}
      </div>
      <div class="section-group">
        <div class="section-title">Rim Finish</div>
        ${renderOptionCards(WHEEL_FINISHES, c.wheelFinish, 'wheelFinish')}
      </div>
      <div class="section-group">
        <div class="section-title">Wheel Diameter</div>
        ${renderOptionCards(WHEEL_SIZES, c.wheelSize, 'wheelSize')}
      </div>
      <div class="section-group">
        <div class="section-title">Brake Caliper Color</div>
        ${renderOptionCards(CALIPER_COLORS, c.caliperColor, 'caliperColor')}
      </div>
    `;
  } else if (state.activeTab === 'aero') {
    html = `
      <div class="section-group">
        <div class="section-title">Front Splitter</div>
        ${renderOptionCards(AERO_SPLITTERS, c.splitter, 'splitter')}
      </div>
      <div class="section-group">
        <div class="section-title">Rear Wing / Spoiler</div>
        ${renderOptionCards(AERO_SPOILERS, c.spoiler, 'spoiler')}
      </div>
      <div class="section-group">
        <div class="section-title">Side Skirts</div>
        ${renderOptionCards(AERO_SKIRTS, c.skirts, 'skirts')}
      </div>
      <div class="section-group">
        <div class="section-title">Rear Diffuser</div>
        ${renderOptionCards(AERO_DIFFUSERS, c.diffuser, 'diffuser')}
      </div>
      <div class="section-group">
        <div class="section-title">Suspension &amp; Stance</div>
        ${renderOptionCards(SUSPENSION_STANCE, c.stance, 'stance')}
      </div>
    `;
  } else if (state.activeTab === 'details') {
    html = `
      <div class="section-group">
        <div class="section-title">Window Tint</div>
        ${renderOptionCards(WINDOW_TINTS, c.windowTint, 'windowTint')}
      </div>
      <div class="section-group">
        <div class="section-title">Headlight DRL Tint</div>
        ${renderOptionCards(HEADLIGHT_TINTS, c.headlightTint, 'headlightTint')}
      </div>
      <div class="section-group">
        <div class="section-title">Exhaust Tips</div>
        ${renderOptionCards(EXHAUST_TIPS, c.exhaustTip, 'exhaustTip')}
      </div>
      <div class="section-group">
        <div class="section-title">Interior Leather / Alcantara</div>
        ${renderOptionCards(INTERIOR_TRIMS, c.interiorTrim, 'interiorTrim')}
      </div>
    `;
  }

  tabContent.innerHTML = html;
  bindTabInputs();
}

function renderOptionCards(list, currentVal, key) {
  return `<div class="option-list">
    ${list
      .map((item) => {
        const active = String(item.id) === String(currentVal);
        const priceText = item.priceUSD === 0 ? 'Included' : `+${formatMoney(item.priceUSD)}`;
        return `
        <button class="option-card ${active ? 'active' : ''}" data-key="${key}" data-val="${item.id}">
          <div class="opt-main">
            <span class="opt-title">${item.name}</span>
            ${item.desc ? `<span class="opt-desc">${item.desc}</span>` : ''}
          </div>
          <span class="opt-price ${item.priceUSD === 0 ? 'included' : ''}">${priceText}</span>
        </button>`;
      })
      .join('')}
  </div>`;
}

function bindTabInputs() {
  // Brand filter chips
  tabContent.querySelectorAll('[data-brand]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedBrandFilter = btn.dataset.brand;
      renderActiveTab();
    });
  });

  // Model selection
  tabContent.querySelectorAll('[data-model]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.modelId = btn.dataset.model;
      state.config = getDefaultConfig(getCurrentModel());
      refreshAll();
    });
  });

  // Generic option cards
  tabContent.querySelectorAll('[data-key]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.key;
      const rawVal = btn.dataset.val;
      state.config[key] = key === 'wheelSize' ? Number(rawVal) : rawVal;
      refreshAll();
    });
  });

  // Paint swatches
  tabContent.querySelectorAll('[data-paint-swatch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.config.paintColor = btn.dataset.paintSwatch;
      refreshAll();
    });
  });

  const paintPicker = document.getElementById('customPaintPicker');
  if (paintPicker) {
    paintPicker.addEventListener('input', (e) => {
      state.config.paintColor = e.target.value;
      rebuildCar3D();
    });
  }

  const accentPicker = document.getElementById('liveryAccentPicker');
  if (accentPicker) {
    accentPicker.addEventListener('input', (e) => {
      state.config.liveryAccent = e.target.value;
      rebuildCar3D();
    });
  }

  const numInput = document.getElementById('racingNumberInput');
  if (numInput) {
    numInput.addEventListener('input', (e) => {
      state.config.racingNumber = e.target.value;
      rebuildCar3D();
      updateHUDAndPricing();
    });
  }

  const textInput = document.getElementById('customTextInput');
  if (textInput) {
    textInput.addEventListener('input', (e) => {
      state.config.customText = e.target.value;
      rebuildCar3D();
      updateHUDAndPricing();
    });
  }
}

function refreshAll() {
  rebuildCar3D();
  updateHUDAndPricing();
  renderActiveTab();
}

function initSelectors() {
  countrySelect.innerHTML = COUNTRIES.map(
    (c) => `<option value="${c.id}">${c.flag} ${c.name}</option>`
  ).join('');
  countrySelect.value = state.countryId;

  currencySelect.innerHTML = Object.values(CURRENCIES)
    .map((cur) => `<option value="${cur.code}">${cur.code} (${cur.symbol})</option>`)
    .join('');
  currencySelect.value = state.currencyCode;

  countrySelect.addEventListener('change', (e) => {
    state.countryId = e.target.value;
    const country = COUNTRIES.find((c) => c.id === state.countryId);
    if (country) {
      state.currencyCode = country.currency;
      currencySelect.value = country.currency;
    }
    updateHUDAndPricing();
    renderActiveTab();
  });

  currencySelect.addEventListener('change', (e) => {
    state.currencyCode = e.target.value;
    updateHUDAndPricing();
    renderActiveTab();
  });

  includeTaxToggle.addEventListener('change', (e) => {
    state.includeTax = e.target.checked;
    updateHUDAndPricing();
  });
}

function initControls() {
  tabBar.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      tabBar.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.activeTab = btn.dataset.tab;
      renderActiveTab();
    });
  });

  document.getElementById('cameraPills').querySelectorAll('[data-cam]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('cameraPills').querySelectorAll('[data-cam]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      studio.setCameraPreset(btn.dataset.cam);
    });
  });

  const autoRotBtn = document.getElementById('autoRotateBtn');
  autoRotBtn.addEventListener('click', () => {
    state.autoRotate = !state.autoRotate;
    autoRotBtn.classList.toggle('active', state.autoRotate);
    studio.setAutoRotate(state.autoRotate);
  });

  const hlBtn = document.getElementById('headlightsBtn');
  hlBtn.addEventListener('click', () => {
    state.headlightsOn = !state.headlightsOn;
    hlBtn.classList.toggle('active', state.headlightsOn);
    hlBtn.textContent = state.headlightsOn ? 'Lights On' : 'Lights Off';
    rebuildCar3D();
  });

  document.getElementById('envSelect').addEventListener('change', (e) => {
    studio.setEnvironmentPreset(e.target.value);
  });

  document.getElementById('resetBtn').addEventListener('click', () => {
    state.config = getDefaultConfig(getCurrentModel());
    refreshAll();
  });

  const downloadSnap = () => {
    const dataUrl = studio.captureScreenshot();
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `${getCurrentModel().id}-custom-3d.png`;
    a.click();
  };

  document.getElementById('screenshotBtn').addEventListener('click', downloadSnap);
  document.getElementById('downloadSnapBtn').addEventListener('click', downloadSnap);

  // Itemized Quote Modal
  document.getElementById('quoteBtn').addEventListener('click', () => {
    const p = calculatePricing();
    document.getElementById('dialogTitle').textContent = `${p.model.brandName} ${p.model.name}`;
    document.getElementById('dialogSubtitle').textContent =
      `${p.country.flag} ${p.country.name} • Priced in ${state.currencyCode}`;

    const lines = [
      `<div class="quote-line"><span>Base Vehicle MSRP (${p.model.year})</span><strong>${formatMoney(p.baseUSD)}</strong></div>`,
      ...p.items.map(
        (i) => `<div class="quote-line"><span>${i.category}: ${i.label}</span><span>+${formatMoney(i.priceUSD)}</span></div>`
      ),
    ];

    if (p.items.length === 0) {
      lines.push(`<div class="quote-line"><span>Factory Standard Specification</span><span>Included</span></div>`);
    }

    if (state.includeTax) {
      if (p.importDutyUSD > 0) {
        lines.push(`<div class="quote-line"><span>Estimated Import Duty (${Math.round(p.country.importDuty * 100)}%)</span><span>${formatMoney(p.importDutyUSD)}</span></div>`);
      }
      lines.push(`<div class="quote-line"><span>${p.country.taxLabel}</span><span>${formatMoney(p.taxUSD)}</span></div>`);
    }

    lines.push(`<div class="quote-line total"><span>Estimated Total</span><span>${formatMoney(p.grandTotalUSD)}</span></div>`);
    document.getElementById('dialogBody').innerHTML = lines.join('');
    quoteDialog.showModal();
  });

  document.getElementById('closeDialogBtn').addEventListener('click', () => quoteDialog.close());

  document.getElementById('copyQuoteBtn').addEventListener('click', async () => {
    const p = calculatePricing();
    const text = [
      `${p.model.brandName} ${p.model.name} (${p.model.year}) — ${p.country.name} (${state.currencyCode})`,
      `Base MSRP: ${formatMoney(p.baseUSD)}`,
      ...p.items.map((i) => `- ${i.category}: ${i.label} (+${formatMoney(i.priceUSD)})`),
      state.includeTax ? `Tax & Duties: ${formatMoney(p.totalTaxAndDutyUSD)}` : 'Tax: Excluded',
      `Grand Total: ${formatMoney(p.grandTotalUSD)}`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      document.getElementById('copyQuoteBtn').textContent = 'Copied!';
      setTimeout(() => {
        document.getElementById('copyQuoteBtn').textContent = 'Copy Build Summary';
      }, 1500);
    } catch {
      // ignore clipboard errors
    }
  });
}

// Boot
initSelectors();
initControls();
refreshAll();
