// Tab switching
document.querySelectorAll('.calc-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.calc-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.calc-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    const panelId = tab.dataset.tab === 'dosing' ? 'dosing-calc' : tab.dataset.tab;
    document.getElementById(panelId).classList.add('active');
  });
});

// Reconstitution Calculator
function calculateReconstitution() {
  const amount = parseFloat(document.getElementById('recon-peptide-amount').value);
  const amountUnit = document.getElementById('recon-peptide-unit').value;
  const dosePerTick = parseFloat(document.getElementById('recon-dose-per-tick').value);
  const doseUnit = document.getElementById('recon-dose-unit').value;
  const syringeSize = parseInt(document.getElementById('recon-syringe').value);

  if (!amount || !dosePerTick) return;

  let peptideMcg = amount;
  if (amountUnit === 'mg') peptideMcg = amount * 1000;

  let doseMcg = dosePerTick;
  if (doseUnit === 'mg') doseMcg = dosePerTick * 1000;

  const ticksPerSyringe = syringeSize / 10;
  const mcgPerSyringe = doseMcg * ticksPerSyringe;
  const totalSyringes = peptideMcg / mcgPerSyringe;
  const waterMl = totalSyringes * (syringeSize / 100);
  const concentrationPerMl = peptideMcg / waterMl;

  const resultEl = document.getElementById('recon-result');
  resultEl.innerHTML = `
    <div class="result-content">
      <div class="result-hero-value">
        <div class="result-hero-number">${waterMl.toFixed(2)}</div>
        <div class="result-hero-unit">mL of bacteriostatic water to add</div>
      </div>
      <div class="result-details">
        <div class="result-row">
          <span class="result-row-label">Concentration per mL</span>
          <span class="result-row-value">${formatNumber(concentrationPerMl)} mcg/mL</span>
        </div>
        <div class="result-row">
          <span class="result-row-label">Dose per 10 units (1 tick)</span>
          <span class="result-row-value">${formatNumber(doseMcg)} mcg</span>
        </div>
        <div class="result-row">
          <span class="result-row-label">Total full syringes from vial</span>
          <span class="result-row-value">${totalSyringes.toFixed(1)}</span>
        </div>
        <div class="result-row">
          <span class="result-row-label">Syringe type</span>
          <span class="result-row-value">${syringeSize} unit (${(syringeSize/100).toFixed(1)} mL)</span>
        </div>
      </div>
      <div class="result-note">
        <strong>Note:</strong> This calculator is for educational reference only. Always verify measurements independently and consult a qualified professional before using any peptide compound.
      </div>
    </div>
  `;
}

// Dosing Calculator
function calculateDosing() {
  const totalPeptide = parseFloat(document.getElementById('dose-total-peptide').value);
  const totalUnit = document.getElementById('dose-total-unit').value;
  const waterMl = parseFloat(document.getElementById('dose-water').value);
  const desiredDose = parseFloat(document.getElementById('dose-desired').value);
  const desiredUnit = document.getElementById('dose-desired-unit').value;
  const syringeSize = parseInt(document.getElementById('dose-syringe').value);

  if (!totalPeptide || !waterMl || !desiredDose) return;

  let peptideMcg = totalPeptide;
  if (totalUnit === 'mg') peptideMcg = totalPeptide * 1000;

  let doseMcg = desiredDose;
  if (desiredUnit === 'mg') doseMcg = desiredDose * 1000;

  const concentrationMcgPerMl = peptideMcg / waterMl;
  const doseVolumeMl = doseMcg / concentrationMcgPerMl;
  const unitsOnSyringe = doseVolumeMl * 100;
  const tickMarks = unitsOnSyringe / 10;
  const dosesPerVial = peptideMcg / doseMcg;

  const resultEl = document.getElementById('dose-result');
  resultEl.innerHTML = `
    <div class="result-content">
      <div class="result-hero-value">
        <div class="result-hero-number">${unitsOnSyringe.toFixed(1)}</div>
        <div class="result-hero-unit">units to draw on syringe</div>
      </div>
      <div class="result-details">
        <div class="result-row">
          <span class="result-row-label">Volume to inject</span>
          <span class="result-row-value">${doseVolumeMl.toFixed(3)} mL</span>
        </div>
        <div class="result-row">
          <span class="result-row-label">Tick marks on syringe</span>
          <span class="result-row-value">${tickMarks.toFixed(1)} ticks</span>
        </div>
        <div class="result-row">
          <span class="result-row-label">Concentration</span>
          <span class="result-row-value">${formatNumber(concentrationMcgPerMl)} mcg/mL</span>
        </div>
        <div class="result-row">
          <span class="result-row-label">Doses per vial</span>
          <span class="result-row-value">${dosesPerVial.toFixed(1)} doses</span>
        </div>
      </div>
      <div class="result-note">
        <strong>Note:</strong> This calculator is for educational reference only. Always verify measurements independently and consult a qualified professional before using any peptide compound.
      </div>
    </div>
  `;
}

// Unit Converter
function convertUnits() {
  const amount = parseFloat(document.getElementById('conv-amount').value);
  const from = document.getElementById('conv-from').value;
  const to = document.getElementById('conv-to').value;

  if (!amount && amount !== 0) return;

  const toGrams = { g: 1, mg: 0.001, mcg: 0.000001, ml: 1 };
  const fromGrams = { g: 1, mg: 1000, mcg: 1000000, ml: 1 };
  const unitLabels = { g: 'grams', mg: 'milligrams', mcg: 'micrograms', ml: 'milliliters' };

  if ((from === 'ml' && to !== 'ml') || (to === 'ml' && from !== 'ml')) {
    const resultEl = document.getElementById('conv-result');
    resultEl.innerHTML = `
      <div class="result-content">
        <div class="result-note">
          <strong>Note:</strong> Converting between volume (mL) and mass (mg/mcg/g) requires knowing the concentration of your solution. Use the reconstitution or dosing calculator instead.
        </div>
      </div>
    `;
    return;
  }

  const inGrams = amount * toGrams[from];
  const result = inGrams * fromGrams[to];

  const resultEl = document.getElementById('conv-result');
  resultEl.innerHTML = `
    <div class="result-content">
      <div class="result-hero-value">
        <div class="result-hero-number">${formatNumber(result)}</div>
        <div class="result-hero-unit">${unitLabels[to]}</div>
      </div>
      <div class="result-details">
        <div class="result-row">
          <span class="result-row-label">Input</span>
          <span class="result-row-value">${formatNumber(amount)} ${from}</span>
        </div>
        <div class="result-row">
          <span class="result-row-label">Output</span>
          <span class="result-row-value">${formatNumber(result)} ${to}</span>
        </div>
      </div>
      <div class="result-note">
        <strong>Quick Reference:</strong> 1 mg = 1,000 mcg · 1 g = 1,000 mg = 1,000,000 mcg
      </div>
    </div>
  `;
}

function swapUnits() {
  const from = document.getElementById('conv-from');
  const to = document.getElementById('conv-to');
  const temp = from.value;
  from.value = to.value;
  to.value = temp;
}

function formatNumber(num) {
  if (num >= 1000) return num.toLocaleString('en-US', { maximumFractionDigits: 2 });
  if (num < 0.01) return num.toFixed(6);
  return num.toLocaleString('en-US', { maximumFractionDigits: 4 });
}
