import { getNutriScoreClass } from './utils.js';

/**
 * UI Controller for updating the DOM.
 */

export function showLoading(show) {
    const loader = document.getElementById('loading');
    if (show) loader.classList.remove('d-none');
    else loader.classList.add('d-none');
}

export function showError(message) {
    const errorBox = document.getElementById('errorBox');
    if (message) {
        errorBox.textContent = message;
        errorBox.classList.remove('d-none');
    } else {
        errorBox.classList.add('d-none');
    }
}

export function renderProduct(product) {
    const section = document.getElementById('productSection');
    section.classList.remove('d-none');

    document.getElementById('productName').textContent = product.product_name || 'Nom non disponible';
    document.getElementById('productBrand').textContent = product.brands || 'Marque inconnue';
    document.getElementById('productCategory').textContent = product.categories || 'N/A';
    document.getElementById('productCountry').textContent = product.countries || 'N/A';
    document.getElementById('productBarcode').textContent = product._id;
    document.getElementById('productImage').src = product.image_front_url || 'assets/img/placeholder.png';

    const nutriScore = document.getElementById('nutriScore');
    const score = product.nutriscore_grade;
    if (score) {
        nutriScore.textContent = `Nutri-Score ${score.toUpperCase()}`;
        nutriScore.className = `badge fs-6 ${getNutriScoreClass(score)}`;
        nutriScore.classList.remove('d-none');
    } else {
        nutriScore.classList.add('d-none');
    }

    document.getElementById('ingredients').textContent = product.ingredients_text_fr || product.ingredients_text || 'Non renseigné';
    document.getElementById('allergens').textContent = product.allergens_from_ingredients || 'Aucun détecté';

    const nutrients = product.nutriments || {};
    document.getElementById('calories').textContent = `${nutrients['energy-kcal_100g'] || 0} kcal`;
    document.getElementById('sugars').textContent = `${nutrients.sugars_100g || 0} g`;
    document.getElementById('fat').textContent = `${nutrients.fat_100g || 0} g`;
    document.getElementById('salt').textContent = `${nutrients.salt_100g || 0} g`;
    document.getElementById('proteins').textContent = `${nutrients.proteins_100g || 0} g`;
}
