/**
 * Utility functions for the Food Scanner app.
 */

/**
 * Formats a Nutri-Score grade to a Bootstrap badge class.
 * @param {string} grade 
 * @returns {string}
 */
export function getNutriScoreClass(grade) {
    if (!grade) return 'bg-secondary';
    const grades = {
        'a': 'bg-success',
        'b': 'bg-primary text-light',
        'c': 'bg-warning text-dark',
        'd': 'bg-danger',
        'e': 'bg-dark'
    };
    return grades[grade.toLowerCase()] || 'bg-secondary';
}

/**
 * Validates if a string is a valid EAN-13 barcode.
 * @param {string} barcode 
 * @returns {boolean}
 */
export function isValidEAN(barcode) {
    return /^\d{8,13}$/.test(barcode);
}
