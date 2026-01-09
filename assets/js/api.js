/**
 * OpenFoodFacts API service.
 */

const BASE_URL = 'https://world.openfoodfacts.org/api/v2';

/**
 * Fetches product data from OpenFoodFacts by barcode.
 * @param {string} barcode 
 * @returns {Promise<Object>}
 */
export async function getProductByBarcode(barcode) {
    try {
        const response = await fetch(`${BASE_URL}/product/${barcode}.json`);
        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }
        const data = await response.json();

        if (data.status === 0) {
            throw new Error('Produit non trouvé');
        }

        return data.product;
    } catch (error) {
        console.error('Error fetching product:', error);
        throw error;
    }
}
