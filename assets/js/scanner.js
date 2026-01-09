/**
 * Scanner module handling camera and library integrations.
 */

let isScanning = false;

/**
 * Initializes and starts the Quagga scan (barcodes).
 * @param {string} containerId CSS selector for the video container.
 * @param {Function} onDetected Callback when a code is found.
 */
export function startBarcodeScanner(containerId, onDetected) {
    if (isScanning) return;

    const container = document.querySelector(containerId);
    container.classList.remove('d-none');

    Quagga.init({
        inputStream: {
            name: "Live",
            type: "LiveStream",
            target: container,
            constraints: {
                facingMode: "environment" // back camera
            },
        },
        decoder: {
            readers: [
                "ean_reader",
                "ean_8_reader",
                "upc_reader",
                "upc_e_reader",
                "code_128_reader"
            ]
        }
    }, function (err) {
        if (err) {
            console.error("Quagga init failed:", err);
            return;
        }
        Quagga.start();
        isScanning = true;
    });

    Quagga.onDetected((data) => {
        const code = data.codeResult.code;
        if (code) {
            stopScanner();
            onDetected(code);
        }
    });
}

/**
 * Stop all scanners.
 */
export function stopScanner() {
    if (!isScanning) return;

    Quagga.stop();
    const container = document.querySelector('#scanner-container');
    if (container) container.classList.add('d-none');

    isScanning = false;
}

/**
 * Handle QR Code scanning if needed via jsQR.
 * (Simplified for demo as Quagga focuses on barcodes).
 */
export function scanFromImage(file, onDetected) {
    const reader = new FileReader();
    reader.onload = function (e) {
        const img = new Image();
        img.onload = function () {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);

            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const code = jsQR(imageData.data, imageData.width, imageData.height);

            if (code) {
                onDetected(code.data);
            } else {
                // Try Quagga on image as fallback for barcode in image
                Quagga.decodeSingle({
                    src: e.target.result,
                    decoder: {
                        readers: ["ean_reader", "upc_reader"]
                    }
                }, function (result) {
                    if (result && result.codeResult) {
                        onDetected(result.codeResult.code);
                    } else {
                        alert("Aucun code détecté dans l'image.");
                    }
                });
            }
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}
