/**
 * LocalStorage manager for history and favorites.
 */

const HISTORY_KEY = 'food_scanner_history';
const FAVORITES_KEY = 'food_scanner_favorites';

export function getHistory() {
    const data = localStorage.getItem(HISTORY_KEY);
    return data ? JSON.parse(data) : [];
}

export function saveToHistory(product) {
    const history = getHistory();
    // Avoid duplicates or limit size
    const filteredHistory = history.filter(p => p.barcode !== product._id);
    const newEntry = {
        barcode: product._id,
        name: product.product_name || 'Inconnu',
        brand: product.brands || 'Marque inconnue',
        image: product.image_front_small_url || 'assets/img/placeholder.png',
        date: new Date().toISOString()
    };
    filteredHistory.unshift(newEntry);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(filteredHistory.slice(0, 50)));
}

export function clearHistory() {
    localStorage.removeItem(HISTORY_KEY);
}

export function getFavorites() {
    const data = localStorage.getItem(FAVORITES_KEY);
    return data ? JSON.parse(data) : [];
}

export function toggleFavorite(product) {
    const favorites = getFavorites();
    const index = favorites.findIndex(p => p.barcode === product._id);

    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push({
            barcode: product._id,
            name: product.product_name,
            brand: product.brands,
            image: product.image_front_small_url
        });
    }

    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    return index === -1; // returns true if added
}

export function isFavorite(barcode) {
    const favorites = getFavorites();
    return favorites.some(p => p.barcode === barcode);
}
