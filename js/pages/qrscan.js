// ============================================================
// js/pages/qrscan.js — Table Selection & QR Scanner Page
// ============================================================

let html5QrCodeInstance = null;
let currentScanMode = 'camera'; // Default to camera scanner

/**
 * Navigate to the QR Scan page
 */
function goQRScan() {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('qr-scan-page').classList.add('active');
  document.getElementById('navbar').innerHTML = buildNavbar('qr-scan');
  applyTheme(State.theme);
  renderQRScan();
}

/**
 * Render QR scan page elements and toggle sections
 */
function renderQRScan() {
  const el = document.getElementById('qr-scan-page');
  if (!el) return;

  // Generate simulated table cards for the manual grid (1 to 20)
  const grid = Array.from({ length: 20 }, (_, i) => i + 1).map(i => `
    <div class="qr-sim-card tw-cursor-pointer tw-transition-all hover:tw-scale-105"
         onclick="selectTable(${i})">
      <div class="qr-sim-num">${i}</div>
      <div class="tw-text-2xl tw-my-1">📱</div>
      <div class="qr-sim-code">EVAN-TBL-${String(i).padStart(3, '0')}</div>
    </div>`).join('');

  el.innerHTML = `
  <div class="container">
    <div class="qr-scan-wrap">

      <!-- Header -->
      <div class="tw-text-center tw-mb-6">
        <div class="hero-badge tw-inline-flex tw-mx-auto tw-mb-4">📱 EVAN QR SCANNER</div>
        <h1 class="tw-font-cinzel tw-text-2xl tw-mb-2">Select Your Table</h1>
        <p class="tw-text-sm tw-text-[var(--text-2)]">Scan the QR code on your table using the mobile scanner, or select manually</p>
        <p class="tw-text-sm tw-mt-3">EVAN Restaurant تجربة تدريبية لاختيار الطاولة وتصفح المنيو والطلب عبر QR، ببيانات محاكاة محلية دون إرسال طلبات فعلية.</p>
        <p class="tw-text-xs tw-mt-2"><a class="tw-underline" href="https://ahmed-kahlout-portfolio.vercel.app/ar/profile/#archive">ضمن معرض أعمال أحمد الكحلوت</a></p>
      </div>

      <!-- Scan Mode Navigation Tabs -->
      <div class="tw-flex tw-justify-center tw-gap-3 tw-mb-6">
        <button id="btn-mode-camera" class="btn btn-outline btn-sm ${currentScanMode === 'camera' ? 'active' : ''}" 
                onclick="toggleScanMode('camera')">
          📷 Camera Scanner
        </button>
        <button id="btn-mode-manual" class="btn btn-outline btn-sm ${currentScanMode === 'manual' ? 'active' : ''}" 
                onclick="toggleScanMode('manual')">
          🔢 Table Grid Selection
        </button>
      </div>

      <!-- Camera Scanner Section -->
      <div id="scanner-section" class="card tw-mb-4" style="display: ${currentScanMode === 'camera' ? 'block' : 'none'};">
        <div class="tw-text-center tw-mb-4">
          <p class="tw-text-xs tw-text-[var(--text-2)]">Point your smartphone camera at the table QR code</p>
        </div>
        <div class="scanner-container">
          <div id="reader" style="width: 100%; height: 100%;"></div>
          <div class="scanner-laser"></div>
        </div>
        <div id="camera-error-msg" class="tw-text-xs tw-text-center tw-text-[var(--error)] tw-mt-4" style="display: none; font-weight: 600;"></div>
      </div>

      <!-- Manual Selector Section -->
      <div id="manual-section" class="tw-mb-4" style="display: ${currentScanMode === 'manual' ? 'block' : 'none'};">
        <!-- Simulator Grid -->
        <div class="card tw-mb-4">
          <p class="tw-text-xs tw-text-center tw-text-[var(--text-2)] tw-mb-4">
            🔲 Tap on any table card to simulate scanning the table's QR code
          </p>
          <div class="qr-sim-grid">${grid}</div>
        </div>

        <!-- Manual Numeric Entry -->
        <div class="card">
          <div class="section-title tw-text-sm tw-mb-3">Or Enter Table Number Manually</div>
          <div class="tw-flex tw-gap-3">
            <input type="number" id="manual-table" class="input tw-flex-1"
                   placeholder="Enter number (1-99)" min="1" max="99">
            <button class="btn btn-gold" onclick="confirmManualTable()">Confirm ✓</button>
          </div>
        </div>
      </div>

    </div>
  </div>`;

  // Register Enter key listener for manual input field
  const manualInput = el.querySelector('#manual-table');
  if (manualInput) {
    manualInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') confirmManualTable();
    });
  }

  // Auto start scanner if camera mode is active
  if (currentScanMode === 'camera') {
    startCameraScanner();
  }
}

/**
 * Toggle between camera scanner and manual grid selector
 * @param {string} mode - 'camera' or 'manual'
 */
function toggleScanMode(mode) {
  currentScanMode = mode;
  
  const scannerSec = document.getElementById('scanner-section');
  const manualSec = document.getElementById('manual-section');
  const btnCamera = document.getElementById('btn-mode-camera');
  const btnManual = document.getElementById('btn-mode-manual');

  if (mode === 'camera') {
    if (scannerSec) scannerSec.style.display = 'block';
    if (manualSec) manualSec.style.display = 'none';
    if (btnCamera) btnCamera.classList.add('active');
    if (btnManual) btnManual.classList.remove('active');
    startCameraScanner();
  } else {
    if (scannerSec) scannerSec.style.display = 'none';
    if (manualSec) manualSec.style.display = 'block';
    if (btnCamera) btnCamera.classList.remove('active');
    if (btnManual) btnManual.classList.add('active');
    stopCameraScanner();
  }
}

/**
 * Start the HTML5 QR camera scanner stream
 */
function startCameraScanner() {
  stopCameraScanner(); // Ensure any existing instance is stopped

  const readerDiv = document.getElementById('reader');
  if (!readerDiv) return;

  const errorMsgDiv = document.getElementById('camera-error-msg');
  if (errorMsgDiv) errorMsgDiv.style.display = 'none';

  html5QrCodeInstance = new Html5Qrcode("reader");

  const qrCodeSuccessCallback = (decodedText, decodedResult) => {
    stopCameraScanner();

    // Parse table number from URL, EVAN-TBL format, or raw integer
    let tableNum = null;
    if (decodedText.includes('table=')) {
      const urlParams = new URLSearchParams(decodedText.split('?')[1]);
      tableNum = parseInt(urlParams.get('table'));
    } else if (decodedText.startsWith('EVAN-TBL-')) {
      tableNum = parseInt(decodedText.replace('EVAN-TBL-', ''));
    } else {
      tableNum = parseInt(decodedText);
    }

    if (tableNum && tableNum >= 1 && tableNum <= 99) {
      selectTable(tableNum);
    } else {
      Toast.show('Invalid QR code scanned', 'error');
      // Restart scanner after a short delay
      setTimeout(() => startCameraScanner(), 2000);
    }
  };

  const config = { 
    fps: 15, 
    qrbox: (width, height) => {
      const minDimension = Math.min(width, height);
      const boxSize = Math.floor(minDimension * 0.7);
      return { width: boxSize, height: boxSize };
    }
  };

  // Launch camera using environment facing mode for back camera
  html5QrCodeInstance.start({ facingMode: "environment" }, config, qrCodeSuccessCallback)
    .catch(err => {
      console.warn("Camera scan initiation failed:", err);
      if (errorMsgDiv) {
        errorMsgDiv.textContent = "Camera access denied or unavailable. Switching to Manual Mode.";
        errorMsgDiv.style.display = 'block';
      }
      // Fail-soft: switch tabs to manual after a short display delay
      setTimeout(() => {
        toggleScanMode('manual');
      }, 2500);
    });
}

/**
 * Safely stop the camera scanner stream
 */
function stopCameraScanner() {
  if (html5QrCodeInstance && html5QrCodeInstance.isScanning) {
    html5QrCodeInstance.stop().then(() => {
      html5QrCodeInstance = null;
    }).catch(err => {
      console.error("Error stopping camera scan stream:", err);
    });
  } else {
    html5QrCodeInstance = null;
  }
}

/**
 * Set the selected table and navigate to menu
 * @param {number} n - The table number
 */
function selectTable(n) {
  if (State.setTable(n)) {
    navigate('menu');
  }
}

/**
 * Handle manual numeric input confirmation
 */
function confirmManualTable() {
  const inputEl = document.getElementById('manual-table');
  const v = parseInt(inputEl?.value);
  if (v >= 1 && v <= 99) {
    selectTable(v);
  } else {
    Toast.show('Please enter a valid table number (1–99)', 'error');
  }
}
