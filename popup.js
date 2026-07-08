/**
 * Green Mail - Carbon Cleaner Extension
 * =====================================
 * A Chrome extension to track and clean carbon footprint from junk emails.
 */

// Translations
const translations = {
    id: {
        wait_login: "Siap untuk Scan",
        connecting: "Menghubungkan...",
        account_connected: "Akun Terhubung",
        total_achieve: "Total Pencapaian:",
        target_scan: "Target Pembersihan",
        cat_promo: "Promotions (Iklan)",
        cat_social: "Social (Medsos)",
        cat_updates: "Updates (Notifikasi)",
        cat_large: "File Besar (>1MB)",
        cat_unsub: "Auto-Unsubscribe",
        unsub_all: "Pilih Semua",
        scan_text: "Scan:",
        found_text: "Ditemukan (Sekali Scan)",
        btn_scan: "Mulai Analisis",
        btn_trash: "Pindahkan ke Sampah",
        btn_logout: "Logout Akun (Revoke)",
        loading: "Sedang memproses...",
        unsub_title: "Pilih Sender untuk Unsubscribe:",
        privacy_note: "Privasi Aman Terjaga. Data Anda diproses secara lokal.",
        hist_title: "Riwayat Penghapusan",
        hist_sort: "Urutkan:",
        sort_date: "Waktu",
        sort_co2: "Besar CO2",
        sort_mb: "Size (MB)",
        hist_empty: "Belum ada riwayat penghapusan.",
        error_auth: "Gagal autentikasi. Pastikan Anda mengizinkan akses Gmail.",
        error_network: "Koneksi terputus. Silakan coba lagi.",
        error_generic: "Terjadi kesalahan. Silakan coba lagi.",
        success_delete: "Berhasil!",
        success_close: "Tutup"
    },
    en: {
        wait_login: "Ready to Scan",
        connecting: "Connecting...",
        account_connected: "Account Connected",
        total_achieve: "Total Achievements:",
        target_scan: "Cleaning Target",
        cat_promo: "Promotions",
        cat_social: "Social Media",
        cat_updates: "Updates",
        cat_large: "Large Files (>1MB)",
        cat_unsub: "Auto-Unsubscribe",
        unsub_all: "Select All",
        scan_text: "Scan:",
        found_text: "Found (Single Scan)",
        btn_scan: "Start Analysis",
        btn_trash: "Move to Trash",
        btn_logout: "Logout Account",
        loading: "Processing...",
        unsub_title: "Select Sender to Unsubscribe:",
        privacy_note: "Privacy Secured. Your data is processed locally.",
        hist_title: "Deletion History",
        hist_sort: "Sort by:",
        sort_date: "Time",
        sort_co2: "CO2 Amount",
        sort_mb: "Size (MB)",
        hist_empty: "No deletion history yet.",
        error_auth: "Authentication failed. Please allow Gmail access.",
        error_network: "Connection lost. Please try again.",
        error_generic: "An error occurred. Please try again.",
        success_delete: "Success!",
        success_close: "Close"
    }
};

const SVG_ICONS = {
    sortDown: `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>`,
    sortUp: `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle;"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>`,
    trash: `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 4px; display: inline-block;"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>`,
    package: `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 4px; display: inline-block;"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>`,
    globe: `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 4px; display: inline-block;"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`,
    successGlobe: `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#27ae60" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display: block; margin: 0 auto 10px; animation: spin 4s linear infinite;"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`,
    egg: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#27ae60" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display: inline-block; vertical-align: middle;"><path d="M12 22a8 10 0 0 0 8-10V9a8 8 0 0 0-16 0v3a8 10 0 0 0 8 10Z"></path></svg>`,
    sprout: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#27ae60" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display: inline-block; vertical-align: middle;"><path d="M7 20h10"></path><path d="M12 20v-8"></path><path d="M12 12c0-3.5 2.5-6 6-6"></path><path d="M12 14c0-2.5-2-4.5-4.5-4.5"></path></svg>`,
    tree: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#27ae60" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display: inline-block; vertical-align: middle;"><path d="M12 22v-5"></path><path d="M17 17H7a5 5 0 0 1-3.66-8.4A6.5 6.5 0 0 1 15.5 4a6.5 6.5 0 0 1 5.16 4.6A5 5 0 0 1 17 17Z"></path></svg>`,
    earthBadge: `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#27ae60" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display: inline-block; vertical-align: middle;"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`
};

// State
let currentLang = 'id';
let isScanning = false;
let scannedMessages = [];
let currentToken = "";
let currentScanMB = 0;
let foundUnsubData = [];

let ltXP = 0, ltMB = 0, ltCO2 = 0, ltCount = 0;
let currentLevelName = "Seedling", currentIcon = "egg";
let deleteHistory = [];
let isSortDesc = true;

// Use CONFIG if available, otherwise fallback to defaults
const CO2_PER_MB = (typeof CONFIG !== 'undefined' && CONFIG.GAMIFICATION) ? CONFIG.GAMIFICATION.CO2_PER_MB : 15.0;
const XP_PER_MB = (typeof CONFIG !== 'undefined' && CONFIG.GAMIFICATION) ? CONFIG.GAMIFICATION.XP_PER_MB : 15;
const LEVELS = (typeof CONFIG !== 'undefined' && CONFIG.GAMIFICATION && CONFIG.GAMIFICATION.LEVELS) ? CONFIG.GAMIFICATION.LEVELS : { SEEDLING: 500, SAPLING: 2500, GUARDIAN: 10000, HERO: 999999 };
const HISTORY_MAX = (typeof CONFIG !== 'undefined' && CONFIG.HISTORY) ? CONFIG.HISTORY.MAX_RECORDS : 50;
const GLOBAL_API_URL = (typeof CONFIG !== 'undefined' && CONFIG.GLOBAL_API_URL) ? CONFIG.GLOBAL_API_URL : "";

// DOM Ready
document.addEventListener('DOMContentLoaded', () => {
    initApp();

    document.getElementById('btn-lang').addEventListener('click', toggleLanguage);

    chrome.storage.local.get(['isLoggedOut', 'cachedEmail'], (result) => {
        if (!result.isLoggedOut && result.cachedEmail) {
            document.getElementById('user-display').textContent = result.cachedEmail;
            document.getElementById('btn-logout').style.display = "block";
            checkAutoLogin();
        } else {
            setI18nText('user-display', 'wait_login');
        }
    });

    const slider = document.getElementById('limit-slider');
    const output = document.getElementById('limit-val');
    if (slider && output) {
        slider.addEventListener('input', () => { output.textContent = slider.value; });
    }

    document.getElementById('btn-scan').addEventListener('click', startScan);
    document.getElementById('btn-delete').addEventListener('click', executeTrash);
    document.getElementById('btn-logout').addEventListener('click', handleLogout);
    document.getElementById('btn-share').addEventListener('click', handleShare);

    document.getElementById('feature-unsub').addEventListener('change', (e) => {
        const container = document.getElementById('unsub-list-container');
        container.style.display = (e.target.checked && foundUnsubData.length > 0) ? 'block' : 'none';
    });

    document.getElementById('unsub-list-container').addEventListener('change', (e) => {
        if (e.target.id === 'unsub-select-all') {
            const isChecked = e.target.checked;
            document.querySelectorAll('.unsub-cb').forEach(cb => cb.checked = isChecked);
        } else if (e.target.classList.contains('unsub-cb')) {
            const allCb = document.querySelectorAll('.unsub-cb');
            const allChecked = document.querySelectorAll('.unsub-cb:checked');
            const selectAllCb = document.getElementById('unsub-select-all');
            selectAllCb.checked = allCb.length === allChecked.length;
            selectAllCb.indeterminate = allChecked.length > 0 && allChecked.length < allCb.length;
        }
    });

    // History modal events
    document.getElementById('btn-hist').addEventListener('click', openHistory);
    document.getElementById('btn-close-hist').addEventListener('click', closeHistory);
    document.getElementById('hist-sort').addEventListener('change', renderHistoryList);
    document.getElementById('btn-sort-order').addEventListener('click', toggleSortOrder);

    // Close modal on overlay click
    document.getElementById('history-modal').addEventListener('click', (e) => {
        if (e.target.id === 'history-modal') closeHistory();
    });
});

function initApp() {
    loadUserData();
    updateGamificationUI();
}

// Translation helper
function toggleLanguage() {
    currentLang = currentLang === 'id' ? 'en' : 'id';
    document.getElementById('btn-lang').textContent = currentLang === 'id' ? 'ID' : 'EN';

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            if (el.tagName === 'INPUT' && el.type === 'checkbox') {
                // Skip checkbox innerText updates
            } else {
                el.textContent = translations[currentLang][key];
            }
        }
    });
    updateGamificationUI();
    if (document.getElementById('history-modal').style.display === 'flex') renderHistoryList();
}

function setI18nText(elementId, key) {
    const el = document.getElementById(elementId);
    if (el && translations[currentLang][key]) el.textContent = translations[currentLang][key];
}

// Authentication
function checkAutoLogin() {
    chrome.identity.getAuthToken({ interactive: false }, (token) => {
        if (token && !chrome.runtime.lastError) {
            currentToken = token;
            document.getElementById('btn-logout').style.display = "block";
            fetchUserProfile(token);
        }
    });
}

function handleLogout() {
    if (!confirm(currentLang === 'id' ? 'Logout dari akun?' : 'Logout from account?')) return;

    chrome.identity.getAuthToken({ interactive: false }, (token) => {
        chrome.storage.local.remove(['cachedEmail']);
        chrome.storage.local.set({ isLoggedOut: true }, () => {
            if (token) {
                fetch('https://accounts.google.com/o/oauth2/revoke?token=' + token, { mode: 'no-cors' })
                    .finally(() => {
                        chrome.identity.removeCachedAuthToken({ token: token }, () => resetUI());
                    });
            } else {
                resetUI();
            }
        });
    });
}

function resetUI() {
    setI18nText('user-display', 'wait_login');
    document.getElementById('btn-logout').style.display = 'none';
    document.getElementById('btn-delete').style.display = 'none';
    document.getElementById('unsub-list-container').style.display = 'none';
    document.getElementById('success-message').style.display = 'none';
    updateChart(0, 0, 0);
    document.getElementById('size-val').textContent = "0 MB";
    document.getElementById('pct-promo').textContent = "0%";
    document.getElementById('pct-social').textContent = "0%";
    document.getElementById('pct-other').textContent = "0%";
    currentToken = "";
    scannedMessages = [];
    foundUnsubData = [];
    currentScanMB = 0;
}

async function fetchUserProfile(token) {
    try {
        const response = await fetch('https://www.googleapis.com/oauth2/v1/userinfo?alt=json', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error("Failed to fetch profile");
        const data = await response.json();

        if (data.email) {
            document.getElementById('user-display').textContent = data.email;
            chrome.storage.local.set({ cachedEmail: data.email });
        }
    } catch (e) {
        console.error('Profile fetch error:', e);
    }
}

// Scan & Unsubscribe
function startScan() {
    if (isScanning) return;
    isScanning = true;

    chrome.storage.local.set({ isLoggedOut: false });
    const scanLimit = parseInt(document.getElementById('limit-slider').value);
    setLoading(true, currentLang === 'id' ? `Menganalisis ${scanLimit} Email...` : `Analyzing ${scanLimit} Emails...`);

    document.getElementById('success-message').style.display = 'none';
    document.getElementById('btn-delete').style.display = 'none';
    document.getElementById('unsub-list-container').style.display = 'none';

    scannedMessages = [];
    foundUnsubData = [];
    currentScanMB = 0;

    chrome.identity.getAuthToken({ interactive: true }, (token) => {
        if (chrome.runtime.lastError || !token) {
            showError('error_auth');
            setLoading(false);
            isScanning = false;
            return;
        }
        currentToken = token;
        document.getElementById('btn-logout').style.display = "block";
        fetchUserProfile(token);
        fetchFilteredEmails(token, scanLimit, true);
    });
}

async function fetchFilteredEmails(token, limit, retry) {
    try {
        const promo = document.getElementById('cat-promo').checked;
        const social = document.getElementById('cat-social').checked;
        const updates = document.getElementById('cat-updates').checked;
        const heavyOnly = document.getElementById('filter-size').checked;
        const doUnsubScan = document.getElementById('feature-unsub').checked;

        const queryParts = [];
        const categories = [];
        if (promo) categories.push("category:promotions");
        if (social) categories.push("category:social");
        if (updates) categories.push("category:updates");

        if (categories.length > 0) queryParts.push(`(${categories.join(" OR ")})`);
        if (heavyOnly) queryParts.push("larger:1M");
        if (queryParts.length === 0) queryParts.push("larger:1M");

        const listUrl = `https://www.googleapis.com/gmail/v1/users/me/messages?q=${encodeURIComponent(queryParts.join(" "))}&maxResults=${limit}`;
        const listResponse = await fetch(listUrl, {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (listResponse.status === 401 && retry) {
            chrome.identity.removeCachedAuthToken({ token: token }, () => {
                chrome.identity.getAuthToken({ interactive: true }, (newToken) => {
                    if (newToken) {
                        currentToken = newToken;
                        fetchFilteredEmails(newToken, limit, false);
                    } else {
                        showError('error_auth');
                        setLoading(false);
                        isScanning = false;
                    }
                });
            });
            return;
        }

        if (listResponse.status === 403) {
            showError('error_auth');
            setLoading(false);
            isScanning = false;
            return;
        }

        if (!listResponse.ok) {
            showError('error_generic');
            setLoading(false);
            isScanning = false;
            return;
        }

        const listData = await listResponse.json();
        if (!listData.messages || listData.messages.length === 0) {
            alert(currentLang === 'id' ? "Inbox bersih!" : "Inbox clean!");
            setLoading(false);
            isScanning = false;
            return;
        }

        // Fetch metadata in batches to avoid rate limits
        const batchSize = 10;
        const details = [];
        for (let i = 0; i < listData.messages.length; i += batchSize) {
            const batch = listData.messages.slice(i, i + batchSize);
            const batchPromises = batch.map(msg =>
                fetch(`https://www.googleapis.com/gmail/v1/users/me/messages/${msg.id}?format=metadata&metadataHeaders=List-Unsubscribe&metadataHeaders=From`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                }).then(res => res.json()).catch(() => null)
            );
            const batchResults = await Promise.all(batchPromises);
            details.push(...batchResults);
        }

        let totalBytes = 0, sizePromo = 0, sizeSocial = 0, sizeOther = 0;
        const seenSenders = new Set();

        details.forEach(email => {
            if (!email) return;
            const size = email.sizeEstimate || 0;
            totalBytes += size;
            scannedMessages.push(email.id);

            const labels = email.labelIds || [];
            if (labels.includes("CATEGORY_PROMOTIONS")) sizePromo += size;
            else if (labels.includes("CATEGORY_SOCIAL")) sizeSocial += size;
            else sizeOther += size;

            if (doUnsubScan && email.payload && email.payload.headers) {
                const unsubHeader = email.payload.headers.find(h => h.name.toLowerCase() === 'list-unsubscribe');
                const fromHeader = email.payload.headers.find(h => h.name.toLowerCase() === 'from');

                if (unsubHeader) {
                    const httpMatch = unsubHeader.value.match(/<https?:\/\/[^>]+>/);
                    if (httpMatch) {
                        const cleanUrl = httpMatch[0].replace(/[<>]/g, '');
                        let senderName = "Unknown";
                        if (fromHeader) {
                            const parts = fromHeader.value.split('<');
                            senderName = parts[0].replace(/"/g, '').trim() || "Unknown";
                        }
                        if (!seenSenders.has(senderName)) {
                            seenSenders.add(senderName);
                            foundUnsubData.push({ name: senderName, url: cleanUrl });
                        }
                    }
                }
            }
        });

        const totalMB = (totalBytes / (1024 * 1024)).toFixed(2);
        currentScanMB = parseFloat(totalMB);
        document.getElementById('size-val').textContent = `${totalMB} MB`;
        updateChart(sizePromo, sizeSocial, sizeOther);

        if (foundUnsubData.length > 0 && doUnsubScan) {
            renderUnsubList();
        }

        if (scannedMessages.length > 0) {
            document.getElementById('btn-delete').style.display = 'block';
        }
        setLoading(false);
        isScanning = false;

    } catch (error) {
        console.error('Scan error:', error);
        showError('error_network');
        setLoading(false);
        isScanning = false;
    }
}

function renderUnsubList() {
    const unsubContainer = document.getElementById('unsub-list-container');
    const unsubItems = document.getElementById('unsub-items');
    unsubItems.innerHTML = '';

    document.getElementById('unsub-select-all').checked = true;
    document.getElementById('unsub-select-all').indeterminate = false;

    foundUnsubData.forEach((item, index) => {
        const label = document.createElement('label');
        label.className = 'unsub-item';

        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.className = 'unsub-cb';
        cb.value = String(index);
        cb.checked = true;

        label.appendChild(cb);
        label.appendChild(document.createTextNode(item.name));
        unsubItems.appendChild(label);
    });

    unsubContainer.style.display = 'block';
}

function updateChart(promo, social, other) {
    const total = promo + social + other;
    if (total === 0) {
        document.getElementById('pie-chart').style.background = `conic-gradient(#ecf0f1 0% 100%)`;
        document.getElementById('pct-promo').textContent = "0%";
        document.getElementById('pct-social').textContent = "0%";
        document.getElementById('pct-other').textContent = "0%";
        return;
    }
    const pPromo = (promo / total) * 100, pSocial = (social / total) * 100, pOther = (other / total) * 100;
    document.getElementById('pct-promo').textContent = Math.round(pPromo) + '%';
    document.getElementById('pct-social').textContent = Math.round(pSocial) + '%';
    document.getElementById('pct-other').textContent = Math.round(pOther) + '%';
    const degPromo = (pPromo / 100) * 360, degSocial = degPromo + ((pSocial / 100) * 360);
    document.getElementById('pie-chart').style.background = `conic-gradient(#e74c3c 0deg ${degPromo}deg, #3498db ${degPromo}deg ${degSocial}deg, #f1c40f ${degSocial}deg 360deg)`;
}

function showError(key) {
    const msg = translations[currentLang][key] || translations.en[key] || "An error occurred";
    alert(msg);
}

// Execute trash & unsubscribe
async function executeTrash() {
    if (scannedMessages.length === 0) return;

    const xpGain = Math.ceil(currentScanMB * XP_PER_MB);
    const co2Gain = parseFloat((currentScanMB * CO2_PER_MB).toFixed(2));
    let activeUnsubUrls = [];

    const doUnsub = document.getElementById('feature-unsub').checked;
    if (doUnsub) {
        document.querySelectorAll('.unsub-cb:checked').forEach(cb => {
            if (foundUnsubData[cb.value]) {
                activeUnsubUrls.push(foundUnsubData[cb.value].url);
            }
        });
    }

    const count = scannedMessages.length;
    const msg = currentLang === 'id'
        ? `Pindahkan ${count} email${doUnsub && activeUnsubUrls.length > 0 ? ` & Unsubscribe ${activeUnsubUrls.length} list` : ''} ke Sampah?\n(+${xpGain} XP)`
        : `Move ${count} emails${doUnsub && activeUnsubUrls.length > 0 ? ` & Unsubscribe ${activeUnsubUrls.length} lists` : ''} to Trash?\n(+${xpGain} XP)`;

    if (!confirm(msg)) return;
    setLoading(true, currentLang === 'id' ? "Memindahkan..." : "Moving...");

    try {
        const labelsToRemove = ["INBOX", "CATEGORY_PROMOTIONS", "CATEGORY_SOCIAL", "CATEGORY_UPDATES"];

        const response = await fetch(`https://www.googleapis.com/gmail/v1/users/me/messages/batchModify`, {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${currentToken}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({ "ids": scannedMessages, "addLabelIds": ["TRASH"], "removeLabelIds": labelsToRemove })
        });

        if (response.status === 403) {
            showError('error_auth');
            chrome.identity.removeCachedAuthToken({ token: currentToken }, () => {
                chrome.identity.getAuthToken({ interactive: true }, (newToken) => {
                    if (newToken) {
                        currentToken = newToken;
                        setLoading(false);
                        executeTrash();
                    } else {
                        setLoading(false);
                    }
                });
            });
            return;
        }

        if (!response.ok) {
            showError('error_generic');
            setLoading(false);
            return;
        }

        // Process unsubscribe requests
        if (doUnsub && activeUnsubUrls.length > 0) {
            const unsubResults = await Promise.allSettled(
                activeUnsubUrls.map(url =>
                    fetch(url, { mode: 'no-cors' })
                        .then(() => ({ url, success: true }))
                        .catch(() => ({ url, success: false }))
                )
            );
            const failed = unsubResults.filter(r => !r.value.success).length;
            if (failed > 0) {
                console.warn(`Unsubscribe failed for ${failed} lists`);
            }
        }

        handleSuccessDelete(xpGain, currentScanMB, co2Gain, count);

    } catch (error) {
        console.error('Delete error:', error);
        showError('error_network');
    }
    setLoading(false);
}

function handleSuccessDelete(xpGained, mbGained, co2Gained, countGained) {
    document.getElementById('btn-delete').style.display = 'none';
    document.getElementById('unsub-list-container').style.display = 'none';

    const newRecord = {
        id: Date.now(),
        date: Date.now(),
        co2: co2Gained,
        mb: mbGained,
        count: countGained
    };

    deleteHistory.unshift(newRecord);
    if (deleteHistory.length > HISTORY_MAX) deleteHistory.pop();

    ltXP += xpGained;
    ltMB += mbGained;
    ltCO2 += co2Gained;
    ltCount += countGained;

    chrome.storage.local.set({
        userXP: ltXP,
        lifetimeMB: ltMB,
        lifetimeCO2: ltCO2,
        lifetimeCount: ltCount,
        historyRecords: deleteHistory
    }, () => {
        updateGamificationUI();
    });

    // Send to global database if configured
    if (GLOBAL_API_URL) {
        sendToGlobalDatabase(co2Gained, mbGained, countGained);
    }

    const successMsg = document.getElementById('success-message');
    const title = currentLang === 'id' ? 'Berhasil!' : 'Success!';
    const closeText = currentLang === 'id' ? 'Tutup' : 'Close';

    successMsg.innerHTML = `
        ${SVG_ICONS.successGlobe}
        <h3 style="margin:5px 0; color:#27ae60;">${title}</h3>
        <div style="font-weight:bold; color:#f39c12; font-size:12px;">+${xpGained} XP | -${co2Gained}g CO2</div>
        <button id="btn-close-msg" style="background:#bdc3c7; border:none; padding:5px; margin-top:5px; border-radius:3px; cursor:pointer;">${closeText}</button>
    `;
    successMsg.style.display = 'block';

    const closeBtn = document.getElementById('btn-close-msg');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            successMsg.style.display = 'none';
        });
    }

    // Reset scan state
    scannedMessages = [];
    foundUnsubData = [];
    currentScanMB = 0;
}

function loadUserData() {
    chrome.storage.local.get(['userXP', 'lifetimeMB', 'lifetimeCO2', 'lifetimeCount', 'historyRecords'], (res) => {
        ltXP = res.userXP || 0;
        ltMB = res.lifetimeMB || 0;
        ltCO2 = res.lifetimeCO2 || 0;
        ltCount = res.lifetimeCount || 0;
        deleteHistory = res.historyRecords || [];
    });
}

function updateGamificationUI() {
    currentLevelName = currentLang === 'id' ? "Bibit" : "Seedling";
    currentIcon = "egg";
    let nextXP = LEVELS.SEEDLING;

    if (ltXP >= LEVELS.SEEDLING) {
        currentLevelName = currentLang === 'id' ? "Tunas" : "Sapling";
        currentIcon = "sprout";
        nextXP = LEVELS.SAPLING;
    }
    if (ltXP >= LEVELS.SAPLING) {
        currentLevelName = currentLang === 'id' ? "Penjaga Pohon" : "Tree Guardian";
        currentIcon = "tree";
        nextXP = LEVELS.GUARDIAN;
    }
    if (ltXP >= LEVELS.GUARDIAN) {
        currentLevelName = currentLang === 'id' ? "Pahlawan Iklim" : "Climate Hero";
        currentIcon = "earthBadge";
        nextXP = LEVELS.HERO;
    }

    let percent = Math.min((ltXP / nextXP) * 100, 100);
    if (ltXP >= LEVELS.HERO) percent = 100;

    document.getElementById('badge-name').textContent = currentLevelName;
    document.getElementById('badge-icon').innerHTML = SVG_ICONS[currentIcon];
    document.getElementById('lt-co2').textContent = ltCO2.toFixed(1);
    document.getElementById('progress').style.width = `${percent}%`;
}

// History modal
function openHistory() {
    document.getElementById('history-modal').style.display = 'flex';
    renderHistoryList();
}

function closeHistory() {
    document.getElementById('history-modal').style.display = 'none';
}

function toggleSortOrder() {
    isSortDesc = !isSortDesc;
    document.getElementById('btn-sort-order').innerHTML = isSortDesc ? SVG_ICONS.sortDown : SVG_ICONS.sortUp;
    renderHistoryList();
}

function renderHistoryList() {
    const sortType = document.getElementById('hist-sort').value;
    const listContainer = document.getElementById('history-list');
    listContainer.innerHTML = '';

    if (deleteHistory.length === 0) {
        listContainer.innerHTML = `<div class="hist-empty">${translations[currentLang]['hist_empty']}</div>`;
        return;
    }

    let sortedHistory = [...deleteHistory];
    sortedHistory.sort((a, b) => {
        const valA = a[sortType];
        const valB = b[sortType];
        return isSortDesc ? valB - valA : valA - valB;
    });

    sortedHistory.forEach(item => {
        const dateStr = new Date(item.date).toLocaleString(currentLang === 'id' ? 'id-ID' : 'en-US', {
            day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
        });

        const html = `
            <div class="hist-item">
                <div class="hist-date">${dateStr}</div>
                <div class="hist-stats">
                    <span style="display: inline-flex; align-items: center; gap: 4px;">${SVG_ICONS.trash} ${item.count}</span>
                    <span style="display: inline-flex; align-items: center; gap: 4px;">${SVG_ICONS.package} ${item.mb.toFixed(1)} MB</span>
                    <span class="hist-co2" style="display: inline-flex; align-items: center; gap: 4px;">${SVG_ICONS.globe} ${item.co2.toFixed(1)}g</span>
                </div>
            </div>
        `;
        listContainer.insertAdjacentHTML('beforeend', html);
    });
}

// Share API
async function handleShare() {
    const text = currentLang === 'id'
        ? `Saya telah mencegah ${ltCO2.toFixed(1)}g emisi CO2 dengan membersihkan ${ltCount} email sampah! Rank: ${currentLevelName} (${ltXP} XP). Ayo gunakan Green Mail! #SDG13`
        : `I've prevented ${ltCO2.toFixed(1)}g of CO2 emissions by cleaning ${ltCount} junk emails! Rank: ${currentLevelName} (${ltXP} XP). Let's use Green Mail! #SDG13`;

    const canvas = document.createElement('canvas');
    canvas.width = 600;
    canvas.height = 350;
    const ctx = canvas.getContext('2d');

    // Background gradient
    const grd = ctx.createLinearGradient(0, 0, 600, 350);
    grd.addColorStop(0, "#27ae60");
    grd.addColorStop(1, "#2ecc71");
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, 600, 350);

    // White card
    ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
    roundRectCompat(ctx, 30, 30, 540, 290, 20);
    ctx.fill();

    // Title
    ctx.fillStyle = "#2c3e50";
    ctx.font = "bold 28px Arial";
    ctx.textAlign = "center";
    ctx.fillText("GREEN MAIL IMPACT", 300, 80);

    // Level badge
    ctx.strokeStyle = "#27ae60";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (currentIcon === 'egg') {
        ctx.beginPath();
        ctx.ellipse(300, 135, 22, 30, 0, 0, 2 * Math.PI);
        ctx.stroke();
    } else if (currentIcon === 'sprout') {
        ctx.beginPath();
        ctx.moveTo(300, 165);
        ctx.lineTo(300, 125);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(300, 135);
        ctx.bezierCurveTo(285, 135, 275, 115, 300, 115);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(300, 135);
        ctx.bezierCurveTo(315, 135, 325, 120, 300, 120);
        ctx.stroke();
    } else if (currentIcon === 'tree') {
        ctx.beginPath();
        ctx.moveTo(300, 165);
        ctx.lineTo(300, 145);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(300, 125, 22, 0, 2 * Math.PI);
        ctx.fillStyle = "#2ecc71";
        ctx.fill();
        ctx.stroke();
    } else if (currentIcon === 'earthBadge') {
        ctx.beginPath();
        ctx.arc(300, 135, 30, 0, 2 * Math.PI);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(270, 135);
        ctx.lineTo(330, 135);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(300, 135, 12, 30, 0, 0, 2 * Math.PI);
        ctx.stroke();
    }

    // Level name
    ctx.fillStyle = "#27ae60";
    ctx.font = "bold 22px Arial";
    ctx.fillText(`Rank: ${currentLevelName.toUpperCase()}`, 300, 190);

    // Stats
    ctx.fillStyle = "#34495e";
    ctx.font = "bold 18px Arial";
    ctx.fillText(`Cleaned: ${ltCount} Emails (${ltMB.toFixed(1)} MB)`, 300, 230);
    ctx.fillText(`Carbon Saved: ${ltCO2.toFixed(1)}g CO2`, 300, 260);
    ctx.fillStyle = "#f39c12";
    ctx.fillText(`Total XP: ${ltXP}`, 300, 290);

    canvas.toBlob(async (blob) => {
        const file = new File([blob], "GreenMail_Impact.png", { type: "image/png" });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
            try {
                await navigator.share({ title: 'Green Mail Impact', text: text, files: [file] });
            } catch (err) {
                if (err.name !== 'AbortError') {
                    downloadImage(canvas);
                }
            }
        } else {
            downloadImage(canvas);
        }
    });
}

function roundRectCompat(ctx, x, y, w, h, r) {
    if (ctx.roundRect) {
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, r);
    } else {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
    }
}

function downloadImage(canvas) {
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = 'GreenMail_Impact.png';
    a.click();
}

function setLoading(state, text = "Loading...") {
    const loadingEl = document.getElementById('loading');
    if (loadingEl) {
        loadingEl.style.display = state ? 'block' : 'none';
        if (text) document.getElementById('loading-text').textContent = text;
    }
}

function sendToGlobalDatabase(co2, mb, count) {
    if (!GLOBAL_API_URL) return;

    const payload = {
        co2_saved: co2,
        mb_cleaned: mb,
        emails_deleted: count
    };

    fetch(GLOBAL_API_URL, {
        method: 'POST',
        body: JSON.stringify(payload),
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }
    })
        .then(() => console.log("Global data recorded"))
        .catch(err => console.error("Failed to send global data", err));
}