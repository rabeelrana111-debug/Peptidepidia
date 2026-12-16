// Peptide presets database
const peptideData = {
  bpc157:      { name: 'BPC-157',           cat: 'HEALING',      vial: 5,   water: 2,   dose: 250,  unit: 'mcg', freq: '1-2x daily', duration: '8 weeks', presetVials: [5,10], presetWater: [1,2,3], suggestedWater: 2, presetDoses: [250,500] },
  tb500:       { name: 'TB-500',            cat: 'HEALING',      vial: 10,  water: 2,   dose: 2500, unit: 'mcg', freq: '2x weekly',  duration: '6 weeks', presetVials: [5,10], presetWater: [1,2],   suggestedWater: 2, presetDoses: [2500,5000] },
  semaglutide: { name: 'Semaglutide',       cat: 'WEIGHT LOSS',  vial: 5,   water: 2,   dose: 250,  unit: 'mcg', freq: '1x weekly',  duration: '12 weeks', presetVials: [5,10], presetWater: [1,2,3], suggestedWater: 2, presetDoses: [250,500] },
  tirzepatide: { name: 'Tirzepatide',       cat: 'WEIGHT LOSS',  vial: 5,   water: 2,   dose: 2500, unit: 'mcg', freq: '1x weekly',  duration: '12 weeks', presetVials: [5,10,15], presetWater: [1,2], suggestedWater: 2, presetDoses: [2500,5000] },
  retatrutide: { name: 'Retatrutide',       cat: 'WEIGHT LOSS',  vial: 10,  water: 2,   dose: 2000, unit: 'mcg', freq: '1x weekly',  duration: '12 weeks', presetVials: [5,10], presetWater: [1,2],   suggestedWater: 2, presetDoses: [2000,4000] },
  cjc1295:     { name: 'CJC-1295 (No DAC)', cat: 'GROWTH',       vial: 2,   water: 2,   dose: 100,  unit: 'mcg', freq: '1-3x daily', duration: '8 weeks', presetVials: [2,5],  presetWater: [1,2],   suggestedWater: 2, presetDoses: [100,200] },
  ipamorelin:  { name: 'Ipamorelin',        cat: 'GROWTH',       vial: 5,   water: 2,   dose: 200,  unit: 'mcg', freq: '2-3x daily', duration: '8 weeks', presetVials: [2,5],  presetWater: [1,2],   suggestedWater: 2, presetDoses: [200,300] },
  ghkcu:       { name: 'GHK-Cu',            cat: 'REPAIR',       vial: 50,  water: 5,   dose: 2000, unit: 'mcg', freq: '1x daily',   duration: '4 weeks', presetVials: [10,50],presetWater: [2,5],   suggestedWater: 5, presetDoses: [1000,2000] },
  tesamorelin: { name: 'Tesamorelin',       cat: 'GROWTH',       vial: 5,   water: 2.5, dose: 2000, unit: 'mcg', freq: '1x daily',   duration: '12 weeks', presetVials: [2,5], presetWater: [2,2.5], suggestedWater: 2.5, presetDoses: [1000,2000] },
  pt141:       { name: 'PT-141',            cat: 'SEXUAL',       vial: 10,  water: 2,   dose: 1750, unit: 'mcg', freq: 'as needed',  duration: 'as needed', presetVials: [5,10], presetWater: [1,2],  suggestedWater: 2, presetDoses: [500,1750] },
  motsc:       { name: 'MOTS-c',            cat: 'LONGEVITY',    vial: 10,  water: 1,   dose: 5000, unit: 'mcg', freq: '3x weekly',  duration: '4 weeks', presetVials: [5,10], presetWater: [1,2],   suggestedWater: 1, presetDoses: [5000,10000] },
  ss31:        { name: 'SS-31',             cat: 'LONGEVITY',    vial: 50,  water: 1,   dose: 40000, unit: 'mcg', freq: '1x daily',  duration: '4 weeks', presetVials: [10,50], presetWater: [1,2],  suggestedWater: 1, presetDoses: [20000,40000] },
  custom:      { name: 'Custom',            cat: 'CUSTOM',       vial: 5,   water: 2,   dose: 250,  unit: 'mcg', freq: '',           duration: '', presetVials: [5,10], presetWater: [1,2,3], suggestedWater: 2, presetDoses: [250,500] }
};

let currentDoseUnit = 'mcg';
let currentSyringeSize = 0.5;

function init() {
  const select = document.getElementById('peptide-select');
  if (select) {
    select.addEventListener('change', () => loadPeptide(select.value));
  }

  document.querySelectorAll('#vial-presets .calc-preset').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('vial-size').value = btn.dataset.value;
      setActivePreset('vial-presets', btn);
      recalculate();
    });
  });

  document.querySelectorAll('#water-presets .calc-preset:not(.suggested)').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('water-amount').value = btn.dataset.value;
      setActivePreset('water-presets', btn);
      recalculate();
    });
  });

  document.querySelectorAll('#dose-presets .calc-preset').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('dose-amount').value = btn.dataset.value;
      setActivePreset('dose-presets', btn);
      recalculate();
    });
  });

  document.querySelectorAll('#syringe-presets .calc-preset').forEach(btn => {
    btn.addEventListener('click', () => {
      currentSyringeSize = parseFloat(btn.dataset.value);
      setActivePreset('syringe-presets', btn);
      recalculate();
    });
  });

  // Unit toggles (mcg/mg)
  document.querySelectorAll('.calc-toggle[data-target="dose-unit"]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.calc-toggle[data-target="dose-unit"]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentDoseUnit = btn.dataset.unit;
      recalculate();
    });
  });

  // Powder/Liquid toggle
  document.querySelectorAll('.calc-powder-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.calc-powder-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // Input change listeners
  ['vial-size', 'water-amount', 'dose-amount'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', recalculate);
    }
  });

  recalculate();
}

function loadPeptide(key) {
  const data = peptideData[key];
  if (!data) return;

  document.getElementById('peptide-select').value = key;
  document.getElementById('peptide-category').textContent = data.cat;
  document.getElementById('vial-size').value = data.vial;
  document.getElementById('water-amount').value = data.water;

  // Convert dose for display
  let doseVal = data.dose;
  if (currentDoseUnit === 'mg' && data.unit === 'mcg') {
    doseVal = data.dose / 1000;
  } else if (currentDoseUnit === 'mcg' && data.unit === 'mcg') {
    doseVal = data.dose;
  }
  document.getElementById('dose-amount').value = doseVal;

  // Update presets
  updatePresetButtons('vial-presets', data.presetVials, 'mg', data.vial);
  updateWaterPresets(data.presetWater, data.suggestedWater, data.water);
  updateDosePresets(data.presetDoses, data.unit, data.dose);

  // Update notes
  const waterNote = document.getElementById('water-note');
  const concMgMl = data.vial / data.water;
  if (waterNote) {
    waterNote.textContent = `Most people add ${data.water} mL for a concentration of ${concMgMl.toFixed(1)} mg/mL. On a 0.5 mL syringe, ${formatDose(data.dose, data.unit)} comes to ${Math.round(getDoseUnits(data.vial, data.water, data.dose, data.unit, 0.5))} units.`;
  }

  const doseNote = document.getElementById('dose-note');
  if (doseNote && data.freq) {
    doseNote.innerHTML = `Usual dose ${formatDose(data.presetDoses[0], data.unit)} to ${formatDose(data.presetDoses[1] || data.presetDoses[0], data.unit)}.<br>Often dosed ${data.freq}${data.duration ? ' for ' + data.duration : ''}.`;
  }

  const syringeNote = document.getElementById('syringe-note');
  const units = getDoseUnits(data.vial, data.water, data.dose, data.unit, currentSyringeSize);
  if (syringeNote) {
    if (units <= 10) {
      syringeNote.textContent = 'A 0.3 mL syringe gives the widest marks for small draws.';
    } else if (units <= 50) {
      syringeNote.textContent = 'This is the most common size for peptides. Read up to 50 units easily.';
    } else {
      syringeNote.textContent = 'Use this standard insulin syringe for draws over 50 units.';
    }
  }

  // scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  recalculate();
}

function recalculate() {
  const vialMg = parseFloat(document.getElementById('vial-size').value) || 0;
  const waterMl = parseFloat(document.getElementById('water-amount').value) || 0;
  let doseVal = parseFloat(document.getElementById('dose-amount').value) || 0;

  if (!vialMg || !waterMl || !doseVal) return;

  // Convert dose to mcg
  let doseMcg = doseVal;
  if (currentDoseUnit === 'mg') doseMcg = doseVal * 1000;

  const vialMcg = vialMg * 1000;
  const concMcgMl = vialMcg / waterMl;
  const concMgMl = vialMg / waterMl;
  const doseVolMl = doseMcg / concMcgMl;
  const syringeUnits = currentSyringeSize * 100;
  const unitsOnSyringe = doseVolMl * 100;
  const dosesPerVial = vialMcg / doseMcg;
  const mcgPerUnit = concMcgMl / 100;
  const vialLifeDays = Math.floor(dosesPerVial);

  // Update result display
  document.getElementById('result-units').textContent = Math.round(unitsOnSyringe * 10) / 10;
  document.getElementById('result-equiv').textContent = `= ${doseVolMl.toFixed(2)} mL \u00B7 ${mcgPerUnit.toFixed(2)} mcg per unit`;

  // Syringe visual
  const fillPct = Math.min((unitsOnSyringe / syringeUnits) * 100, 100);
  document.getElementById('syringe-fill').style.width = fillPct + '%';

  // Update syringe label
  const syringeLabel = document.querySelector('.result-syringe-label');
  if (syringeLabel) {
    syringeLabel.textContent = `U-100 \u00B7 ${currentSyringeSize} ML`;
  }

  // Stats
  document.getElementById('stat-dose').innerHTML = `${formatDose(doseMcg, 'mcg')} <small>${doseMcg >= 1000 ? 'mg' : 'mcg'}</small>`;
  if (doseMcg >= 1000) {
    document.getElementById('stat-dose').innerHTML = `${(doseMcg/1000).toFixed(doseMcg%1000===0 ? 0 : 1)} <small>mg</small>`;
  } else {
    document.getElementById('stat-dose').innerHTML = `${Math.round(doseMcg)} <small>mcg</small>`;
  }

  document.getElementById('stat-doses').innerHTML = `${Math.floor(dosesPerVial)} <small>doses</small>`;
  document.getElementById('stat-vial-life').innerHTML = `${vialLifeDays} <small>days</small>`;

  // Summary text
  const peptideName = document.getElementById('peptide-select').options[document.getElementById('peptide-select').selectedIndex].text;
  document.getElementById('result-summary').textContent = `A vial with ${vialMg} mg in ${waterMl} mL of water gives you ${concMgMl.toFixed(2)} mg/mL.`;
  document.getElementById('result-detail').textContent = `With ${waterMl} mL of water in your ${vialMg} mg vial of ${peptideName}, you would draw ${Math.round(unitsOnSyringe*10)/10} units for each injection of ${formatDose(doseMcg, 'mcg')}. On your ${currentSyringeSize} mL syringe, the mark for ${Math.round(unitsOnSyringe*10)/10} units shows a volume of ${doseVolMl.toFixed(2)} mL. Each unit you draw contains ${mcgPerUnit.toFixed(1)} mcg of peptide.`;
}

function getDoseUnits(vialMg, waterMl, dose, unit, syringeMl) {
  let doseMcg = dose;
  if (unit === 'mg') doseMcg = dose * 1000;
  const concMcgMl = (vialMg * 1000) / waterMl;
  const doseVolMl = doseMcg / concMcgMl;
  return doseVolMl * 100;
}

function formatDose(mcg, unit) {
  if (unit === 'mcg' && mcg >= 1000) return (mcg / 1000).toFixed(mcg % 1000 === 0 ? 0 : 1) + ' mg';
  if (unit === 'mcg') return Math.round(mcg) + ' mcg';
  return mcg + ' ' + unit;
}

function setActivePreset(containerId, activeBtn) {
  document.querySelectorAll(`#${containerId} .calc-preset:not(.suggested)`).forEach(b => b.classList.remove('active'));
  activeBtn.classList.add('active');
}

function updatePresetButtons(containerId, values, suffix, activeVal) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = values.map(v =>
    `<button class="calc-preset${v === activeVal ? ' active' : ''}" data-value="${v}">${v} ${suffix}</button>`
  ).join('');

  container.querySelectorAll('.calc-preset').forEach(btn => {
    btn.addEventListener('click', () => {
      const inputId = containerId === 'vial-presets' ? 'vial-size' : 'water-amount';
      document.getElementById(inputId).value = btn.dataset.value;
      setActivePreset(containerId, btn);
      recalculate();
    });
  });
}

function updateWaterPresets(values, suggested, activeVal) {
  const container = document.getElementById('water-presets');
  if (!container) return;
  let html = '';
  values.forEach(v => {
    const isActive = v === activeVal;
    html += `<button class="calc-preset${isActive ? ' active' : ''}" data-value="${v}">${v} mL</button>`;
    if (v === suggested) {
      html += `<button class="calc-preset suggested" data-value="${v}">SUGGESTED</button>`;
    }
  });
  container.innerHTML = html;

  container.querySelectorAll('.calc-preset:not(.suggested)').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('water-amount').value = btn.dataset.value;
      setActivePreset('water-presets', btn);
      recalculate();
    });
  });
}

function updateDosePresets(values, unit, activeVal) {
  const container = document.getElementById('dose-presets');
  if (!container) return;
  container.innerHTML = values.map(v =>
    `<button class="calc-preset${v === activeVal ? ' active' : ''}" data-value="${v}">${formatDose(v, unit)}</button>`
  ).join('');

  container.querySelectorAll('.calc-preset').forEach(btn => {
    btn.addEventListener('click', () => {
      document.getElementById('dose-amount').value = btn.dataset.value;
      setActivePreset('dose-presets', btn);
      recalculate();
    });
  });
}

// FAQ toggle
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  item.classList.toggle('open');
}

// Initialize
document.addEventListener('DOMContentLoaded', init);
