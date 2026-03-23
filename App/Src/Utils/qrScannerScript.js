/**
 * QR Scanner injection script for WebView.
 * jsQR is bundled locally (minified from node_modules) — no external CDN.
 *
 * Fixes applied:
 * - jsQR validates each candidate is actually a QR (not just any square image)
 * - Candidates sorted by area (largest first = most likely the QR)
 * - Iframe support (same-origin only — cross-origin iframes are inaccessible by design)
 * - CORS images are skipped (no fallback to img.src)
 * - No external script loading — jsQR is injected inline from local bundle
 */

import { JSQR_SOURCE } from './jsQRBundle';

export function buildQRScannerScript() {
    return `
    (function () {
        // ── Inject bundled jsQR if not already present ──
        if (typeof window.jsQR !== 'function') {
            ${JSQR_SOURCE}
        }

        // ── Helpers ──
        function sendResult(data, extra) {
            window.ReactNativeWebView.postMessage(JSON.stringify({
                type: 'QR_CAPTURED',
                data: data || null,
                ...extra
            }));
        }

        function isVisible(el) {
            if (!el) return false;
            var rect = el.getBoundingClientRect();
            return rect.width > 0 && rect.height > 0;
        }

        // ── Collect candidate elements from a document context ──
        function getCandidates(doc) {
            var candidates = [];

            // Canvas elements (square-ish, min 100px)
            try {
                var canvases = doc.querySelectorAll('canvas');
                for (var i = 0; i < canvases.length; i++) {
                    var c = canvases[i];
                    if (c.width >= 100 && c.height >= 100) {
                        var ratio = c.width / c.height;
                        if (ratio >= 0.8 && ratio <= 1.2) {
                            candidates.push({ type: 'canvas', el: c, area: c.width * c.height });
                        }
                    }
                }
            } catch (e) {}

            // Image elements (visible, square-ish, min 150px)
            try {
                var imgs = doc.querySelectorAll('img');
                for (var j = 0; j < imgs.length; j++) {
                    var img = imgs[j];
                    if (!isVisible(img)) continue;

                    var w = img.naturalWidth || img.width;
                    var h = img.naturalHeight || img.height;
                    if (w < 150 || h < 150) continue;

                    var ratio = w / h;
                    if (ratio < 0.8 || ratio > 1.2) continue;

                    candidates.push({ type: 'img', el: img, area: w * h });
                }
            } catch (e) {}

            return candidates;
        }

        // ── Collect from main document + same-origin iframes ──
        function getAllCandidates() {
            var all = getCandidates(document);

            try {
                var iframes = document.querySelectorAll('iframe');
                for (var i = 0; i < iframes.length; i++) {
                    try {
                        var iframeDoc = iframes[i].contentDocument || iframes[i].contentWindow.document;
                        if (iframeDoc) {
                            all = all.concat(getCandidates(iframeDoc));
                        }
                    } catch (e) {
                        // Cross-origin iframe — inaccessible, skip
                    }
                }
            } catch (e) {}

            // Largest area first — most likely to be the QR
            all.sort(function (a, b) { return b.area - a.area; });
            return all;
        }

        // ── Extract pixel data from a candidate ──
        function extractImageData(candidate) {
            try {
                var canvas, ctx, w, h;

                if (candidate.type === 'canvas') {
                    canvas = candidate.el;
                    w = canvas.width;
                    h = canvas.height;
                    ctx = canvas.getContext('2d');
                } else {
                    var img = candidate.el;
                    w = img.naturalWidth || img.width;
                    h = img.naturalHeight || img.height;

                    canvas = document.createElement('canvas');
                    canvas.width = w;
                    canvas.height = h;
                    ctx = canvas.getContext('2d');

                    try {
                        ctx.drawImage(img, 0, 0);
                    } catch (err) {
                        // CORS-tainted — skip entirely (no img.src fallback)
                        return null;
                    }
                }

                // Verify getImageData works (will throw on tainted canvas)
                var imageData = ctx.getImageData(0, 0, w, h);
                return { imageData: imageData, canvas: canvas, width: w, height: h };
            } catch (e) {
                return null;
            }
        }

        // ── Scan all candidates with jsQR — only return verified QR codes ──
        function scanAllCandidates() {
            if (typeof window.jsQR !== 'function') return null;

            var candidates = getAllCandidates();

            for (var i = 0; i < candidates.length; i++) {
                var extracted = extractImageData(candidates[i]);
                if (!extracted) continue;

                var code = window.jsQR(
                    extracted.imageData.data,
                    extracted.width,
                    extracted.height
                );

                // Only return if jsQR confirms it's a valid QR with data
                if (code && code.data) {
                    return {
                        base64: extracted.canvas.toDataURL('image/png'),
                        text: code.data
                    };
                }
            }

            return null;
        }

        // ── Retry with backoff ──
        var attempts = 0;
        var maxAttempts = 10;

        function attemptScan() {
            try {
                var result = scanAllCandidates();

                if (result) {
                    sendResult(result.base64, {
                        qrText: result.text,
                        success: true
                    });
                    return;
                }

                attempts++;
                if (attempts < maxAttempts) {
                    setTimeout(attemptScan, 800);
                } else {
                    sendResult(null, { success: false });
                }
            } catch (e) {
                sendResult(null, { success: false, error: e.message });
            }
        }

        attemptScan();
    })();
    true;
    `;
}
