import * as api from './api.js';
import * as scanner from './scanner.js';
import * as ui from './ui.js';
import * as storage from './storage.js';

// MAIN APP DOM ELEMENTS
const startScanBtn = document.getElementById('startScanBtn');
const stopScanBtn = document.getElementById('stopScanBtn');
const searchBtn = document.getElementById('searchBtn');
const manualCodeInput = document.getElementById('manualCode');
const favoriteBtn = document.getElementById('favoriteBtn');

let currentProduct = null;

// EVENT LISTENERS
startScanBtn.onclick = () => {
    ui.showError(null);
    startScanBtn.classList.add('d-none');
    stopScanBtn.classList.remove('d-none');

    scanner.startBarcodeScanner('#scanner-container', handleScanResult);
};

stopScanBtn.onclick = () => {
    scanner.stopScanner();
    stopScanBtn.classList.add('d-none');
    startScanBtn.classList.remove('d-none');
};

searchBtn.onclick = () => {
    const code = manualCodeInput.value.trim();
    if (code) {
        handleScanResult(code);
    }
};

favoriteBtn.onclick = () => {
    if (currentProduct) {
        const added = storage.toggleFavorite(currentProduct);
        updateFavoriteButton(added);
    }
};

// ACTIONS
async function handleScanResult(barcode) {
    ui.showLoading(true);
    ui.showError(null);

    try {
        const product = await api.getProductByBarcode(barcode);
        currentProduct = product;

        ui.renderProduct(product);
        storage.saveToHistory(product);
        updateFavoriteButton(storage.isFavorite(product._id));

    } catch (error) {
        ui.showError(error.message || "Une erreur est survenue lors de la recherche.");
    } finally {
        ui.showLoading(false);
        stopScanBtn.click(); // Reset buttons
    }
}

function updateFavoriteButton(isFav) {
    favoriteBtn.innerHTML = isFav ? '⭐ Favori' : '☆ Ajouter aux favoris';
    favoriteBtn.classList.toggle('btn-warning', isFav);
    favoriteBtn.classList.toggle('btn-outline-warning', !isFav);
}

// Check for PWA updates
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js')
            .then(reg => console.log('SW Registered', reg))
            .catch(err => console.log('SW Failed', err));
    });
}
