/* ========================================
   WEDDING INVITATION WEBSITE - JAVASCRIPT
   ======================================== */


// ========================================
// LANGUAGE SUPPORT
// ========================================

const LANGUAGE_STORAGE_KEY = 'wedding-invitation-language-v2';
const DEFAULT_LANGUAGE = 'kn';

const translations = {
    kn: {
        pageTitle: 'ಅರ್ಚನಾ ಟಿ. ವಿ. ♡ ವಿರುಪಾಕ್ಷ ಪಿ. ಸಿ.',
        pageDescription: 'ಪ್ರೀತಿ ಮತ್ತು ಆಶೀರ್ವಾದಗಳಿಂದ ತುಂಬಿದ ಸುಂದರ ಭಾರತೀಯ ವಿವಾಹ ಆಹ್ವಾನ',
        headerNames: 'ಅರ್ಚನಾ ಟಿ. ವಿ. <span class="wedding-header-separator" role="presentation" aria-hidden="true"><span class="whs-line whs-line-left"></span><span class="whs-sparkle whs-sparkle-left"></span><span class="whs-heart"></span><span class="whs-sparkle whs-sparkle-right"></span><span class="whs-line whs-line-right"></span></span> ವಿರುಪಾಕ್ಷ ಪಿ. ಸಿ.',
        headerLabel: 'ವಿವಾಹ ಆಹ್ವಾನ',
        heroSubtitle: 'ಪ್ರೇಮದಲ್ಲಿ ಒಟ್ಟಿಗೆ',
        heroBrideName: 'ಅರ್ಚನಾ ಟಿ. ವಿ.',
        heroGroomName: 'ವಿರೂಪಾಕ್ಷ ಪಿ. ಸಿ.',
        heroSeparator: 'ಜೊತೆ',
        heroDate: '2026',
        dateMonth: 'ಡಿಸೆಂಬರ್',
        scratchTitle: 'ಸ್ಕ್ರ್ಯಾಚ್ ಮಾಡಿ',
        heroLocation: '',
        openInvitation: '✨ ಆಹ್ವಾನವನ್ನು ತೆರೆಯಿರಿ',
        scrollText: 'ಅನ್ವೇಷಿಸಲು ಕೆಳಗೆ ಸ್ಕ್ರೋಲ್ ಮಾಡಿ',
        welcomeTitle: 'ಹೃತ್ಪೂರ್ವಕ ಸ್ವಾಗತ',
        brideFamilyTitle: 'ವಧುವಿನ ಕುಟುಂಬದಿಂದ',
        brideFamilyAlt: 'ವಧುವಿನ ಕುಟುಂಬ',
        brideFamilyDescription: 'ಸಂತೋಷ ಮತ್ತು ಕೃತಜ್ಞತೆಯಿಂದ ತುಂಬಿದ ಹೃದಯಗಳೊಂದಿಗೆ, ಪ್ರೀತಿಯ ಈ ಸುಂದರ ಬಂಧವನ್ನು ಆಚರಿಸಲು ನಿಮಗೆ ಹೃತ್ಪೂರ್ವಕ ಸ್ವಾಗತ. ನಾವು ಒಟ್ಟಾಗಿ ಈ ಅದ್ಭುತ ಪ್ರಯಾಣವನ್ನು ಆರಂಭಿಸುವಾಗ, ನಿಮ್ಮ ಹಾಜರಾತಿ ಮತ್ತು ಆಶೀರ್ವಾದಗಳು ನಮ್ಮಿಗೆ ಅತೀವ ಅಮೂಲ್ಯ.',
        groomFamilyTitle: 'ವರನ ಕುಟುಂಬದಿಂದ',
        groomFamilyAlt: 'ವರನ ಕುಟುಂಬ',
        groomFamilyDescription: 'ಈ ಮಹತ್ವದ ಸಂದರ್ಭದಲ್ಲಿ ನಿಮ್ಮನ್ನು ಸ್ವಾಗತಿಸಲು ನಾವು ಸಂತೋಷಪಟ್ಟಿದ್ದೇವೆ. ಈ ಆಚರಣೆ ಎರಡು ಕುಟುಂಬಗಳನ್ನು ಮತ್ತು ಅನೇಕ ಮೌಲ್ಯಯುತ ಸಂಬಂಧಗಳನ್ನು ಒಟ್ಟುಗೂಡಿಸುತ್ತದೆ. ನಿಮ್ಮೊಂದಿಗೆ ಮರೆಯಲಾಗದ ನೆನಪುಗಳನ್ನು ಸೃಷ್ಟಿಸಲು ನಾವು ಕಾಯುತ್ತಿದ್ದೇವೆ.',
        coupleTitle: 'ಜೋಡಿಯನ್ನು ಪರಿಚಯಿಸೋಣ',
        coupleRomanticQuote: '"ಕುಟುಂಬಗಳ ಪ್ರೀತಿ, ಸಂಸ್ಕಾರ ಮತ್ತು ಆಶೀರ್ವಾದಗಳಿಂದ ಒಂದಾಗುವ ಎರಡು ಜೀವಗಳು"',
        brideIntro: 'ಕರುಣೆ ಮತ್ತು ಸೌಮ್ಯತೆಯಿಂದ ತುಂಬಿದ ಸುಂದರ ಮನಸ್ಸು. ಆಕೆ ತನ್ನ ಸುತ್ತಲಿನ ಎಲ್ಲರಿಗೂ ಉಷ್ಣತೆ ಮತ್ತು ಸಂತೋಷವನ್ನು ತರುತ್ತಾಳೆ.',
        brideQuote: '"ಕರುಣೆ ಅನ್ನು ತನ್ನ ಎದೆಯಲ್ಲಿ ಇಟ್ಟುಕೊಂಡಿರುವ ಒಬ್ಬ ಸುಂದರ ಆತ್ಮ"',
        groomIntro: 'ಜೀವನದ ಬಗ್ಗೆ ಉತ್ಸಾಹ ಹೊಂದಿರುವ ದಯಾಳು ಮತ್ತು ಚಿಂತಾಶೀಲ ವ್ಯಕ್ತಿ. ಒಟ್ಟಾಗಿ ಸುಂದರ ಭವಿಷ್ಯವನ್ನು ಕಟ್ಟಲು ಅವನು ಸಮರ್ಪಿತ.',
        groomQuote: '"ಭವಿಷ್ಯವನ್ನು ರೂಪ ಕೊಡುವ ಜೀವನಕ್ಕೆ ಉತ್ಸಾಹಿ ಒಂದು ಆತ್ಮ"',
        countdownTitle: 'ನಮ್ಮ ವಿಶೇಷ ದಿನದವರೆಗೆ ಕೌಂಟ್‌ಡೌನ್',
        countdownLabels: {
            days: 'ದಿನಗಳು',
            hours: 'ಗಂಟೆಗಳು',
            minutes: 'ನಿಮಿಷಗಳು',
            seconds: 'ಸೆಕೆಂಡುಗಳು'
        },
        eventsTitle: 'ಶುಭ ಮುಹೂರ್ತ',
        event1Title: 'ವಿವಾಹ ಸಮಾರಂಭ',
        event1Day: 'ಸೋಮವಾರ',
        event1Date: '28 ಡಿಸೆಂಬರ್ 2026',
        event1Time: 'ಮಧ್ಯಾಹ್ನ 12:32 ರಿಂದ',
        venueTitle: 'ಸ್ಥಳದ ವಿವರಗಳು',
        venueName: 'ಶ್ರೀ ವಿದ್ಯಾಧಿರಾಜ್ ಕಲಾಕ್ಷೇತ್ರ',
        venueAddress: '<strong>ವಿಳಾಸ:</strong><br>ಶ್ರೀ ವಿದ್ಯಾಧಿರಾಜ್ ಕಲಾಕ್ಷೇತ್ರ, ರಾಯರಪೇಟೆ<br>ಶಿರಸಿ, ಕರ್ನಾಟಕ 581401',
        venuePhone: '<a href="tel:9482213127" class="venue-phone-link">📞 9482213127</a>',
        venueDirections: '📍 ದಿಕ್ಕುಗಳನ್ನು ಪಡೆಯಿರಿ',
        rockyHeading: '💛 ಹೊರಡುವ ಮೊದಲು...',
        rockyTypewriter: 'ಬೌ! 🐶',
        rockyLine2: 'ನನ್ನ ಅಕ್ಕನ ಮದುವೆ ಆಹ್ವಾನವನ್ನು ನೋಡಲು ಬಂದಿದ್ದಕ್ಕೆ ಧನ್ಯವಾದಗಳು.',
        rockyLine3: 'ನಿಮ್ಮ ಉಪಸ್ಥಿತಿ ಮತ್ತು ಆಶೀರ್ವಾದಗಳು ಈ ವಿಶೇಷ ದಿನವನ್ನು ಇನ್ನಷ್ಟು ಸುಂದರವಾಗಿಸುತ್ತವೆ. ಬಹಳ ಸಂತೋಷ ಮತ್ತು ಪ್ರೀತಿಯಿಂದ ನಿಮ್ಮನ್ನು ಸ್ವಾಗತಿಸಲು ನಾನು ಕಾತರನಾಗಿದ್ದೇನೆ! ಮದುವೆಯಲ್ಲಿ ಭೇಟಿಯಾಗೋಣ! ❤️',
        rockySign: '– ರಾಕಿ 🐶',
        luckyHeading: '🐾 ಮೊದಲು ಸ್ವಾಗತಿಸೋಣ...',
        luckyTypewriter: 'ಬೌ! 🐶',
        luckyLine2: 'ನಮಸ್ಕಾರ, ನಾನು ಲಕ್ಕಿ!',
        luckyLine3: 'ನನ್ನ ಅಣ್ಣನ ಮದುವೆಯ ಆಹ್ವಾನವನ್ನು ನೋಡಲು ಬಂದಿದ್ದಕ್ಕೆ ಹೃತ್ಪೂರ್ವಕ ಧನ್ಯವಾದಗಳು. ನಿಮ್ಮ ಉಪಸ್ಥಿತಿ ಮತ್ತು ಶುಭಾಶಯಗಳು ನಮ್ಮ ಕುಟುಂಬಕ್ಕೆ ಅಮೂಲ್ಯ. ಮದುವೆಗೆ ತಪ್ಪದೇ ಬಂದು ವಧು-ವರರನ್ನು ಆಶೀರ್ವದಿಸಿ.ಬಹಳ ಸಂತೋಷ ಮತ್ತು ಪ್ರೀತಿಯಿಂದ ನಿಮ್ಮನ್ನು ಸ್ವಾಗತಿಸಲು ನಾನು ಕಾತರನಾಗಿದ್ದೇನೆ! ಮದುವೆಯಲ್ಲಿ ಭೇಟಿಯಾಗೋಣ! ❤️',
        luckySign: '– ಲಕ್ಕಿ 🐶',
        footerBrideName: 'ಅರ್ಚನಾ ಟಿ. ವಿ.',
        footerGroomName: 'ವಿರುಪಾಕ್ಷ ಪಿ. ಸಿ.',
        footerDate: 'ಡಿಸೆಂಬರ್ 28, 2026',
        footerMessage: 'ಪ್ರೀತಿ ಮತ್ತು ಕೃತಜ್ಞತೆಯೊಂದಿಗೆ',
        footerCredit: 'ಈ ಮದುವೆಯ ಆಹ್ವಾನವನ್ನು ವಧುವಿನ ತಮ್ಮನಿಂದ ಪ್ರೀತಿಯಿಂದ ಮಾಡಲಾಗಿದೆ ♡',
        musicLabel: 'ಸಂಗೀತ'
    },
    en: {
        pageTitle: 'Archana T. V. ♡ Virupaksha P. C.',
        pageDescription: 'Premium Indian Wedding Invitation - Elegant celebration of love',
        headerNames: 'Archana T V <span class="wedding-header-separator" role="presentation" aria-hidden="true"><span class="whs-line whs-line-left"></span><span class="whs-sparkle whs-sparkle-left"></span><span class="whs-heart"></span><span class="whs-sparkle whs-sparkle-right"></span><span class="whs-line whs-line-right"></span></span> Virupaksha P C',
        headerLabel: 'Wedding Invitation',
        heroSubtitle: 'Together in Love',
        heroBrideName: 'Archana T V',
        heroGroomName: 'Virupaksha P C',
        heroSeparator: 'with',
        heroDate: '2026',
        dateMonth: 'DECEMBER',
        scratchTitle: 'Scratch Here',
        heroLocation: '',
        openInvitation: '✨ Open Invitation',
        scrollText: 'Scroll to Explore',
        welcomeTitle: 'A Warm Welcome',
        brideFamilyTitle: "From the Bride's Family",
        brideFamilyAlt: "Bride's Family",
        brideFamilyDescription: 'With hearts full of joy and gratitude, we welcome you to celebrate this beautiful union of love. Your presence and blessings mean the world to us as we embark on this wonderful journey together.',
        groomFamilyTitle: "From the Groom's Family",
        groomFamilyAlt: "Groom's Family",
        groomFamilyDescription: 'We are delighted to welcome you to this momentous occasion. This celebration brings together two families and countless cherished relationships. We look forward to creating unforgettable memories with you.',
        coupleTitle: 'Meet the Couple',
        coupleRomanticQuote: '"Two lives united through family values, love, and blessings."',
        brideIntro: 'A beautiful soul with a heart full of grace and compassion. She brings warmth and joy to everyone around her.',
        brideQuote: '"A beautiful soul with compassion engraved in her heart"',
        groomIntro: 'A kind and thoughtful gentleman with a passion for life. He is committed to building a beautiful future together.',
        groomQuote: '"A soul passionate about life, shaping the future"',
        countdownTitle: 'Countdown to Our Special Day',
        countdownLabels: {
            days: 'Days',
            hours: 'Hours',
            minutes: 'Minutes',
            seconds: 'Seconds'
        },
        eventsTitle: 'AUSPICIOUS MOMENT',
        event1Title: 'Wedding Ceremony',
        event1Day: 'Monday',
        event1Date: '28 December 2026',
        event1Time: '12:32 PM onwards',
        venueTitle: 'Venue Details',
        venueName: 'Shree Vidyadhiraj Kalakshetra',
        venueAddress: '<strong>Address:</strong><br>Shree Vidyadhiraj Kalakshetra, Rayerpeth<br>Sirsi, Karnataka 581401',
        venuePhone: '<a href="tel:9482213127" class="venue-phone-link">📞 9482213127</a>',
        venueDirections: '📍 Get Directions',
        rockyHeading: '💛 Before You Go...',
        rockyTypewriter: "Woof! 🐶",
        rockyLine2: "Hi, I'm Rocky! Thank you for visiting my sister's wedding invitation.",
        rockyLine3: "Your presence and blessings will make their special day even more memorable. I can't wait to welcome you all with wagging tails and lots of love! See you at the wedding! ❤️",
        rockySign: '– Rocky 🐶',
        luckyHeading: '🐾 Welcome, Friends...',
        luckyTypewriter: "Woof! 🐶",
        luckyLine2: "Hi, I'm Lucky!",
        luckyLine3: "Thank you for visiting my brother's wedding invitation. Your presence and blessings will make this special day even more memorable. We can't wait to welcome you all as our families come together to celebrate this beautiful occasion. See you at the wedding! ❤️",
        luckySign: '– Lucky 🐶',
        footerBrideName: 'Archana T V',
        footerGroomName: 'Virupaksha P C',
        footerDate: 'December 28, 2026',
        footerMessage: 'With Love and Gratitude',
        footerCredit: 'Made with Love by the Bride’s Brother Arun ♡',
        musicLabel: 'Music'
    }
};

let activeLanguage = DEFAULT_LANGUAGE;
let rockySectionVisible = false;

function safeGetStoredLanguage() {
    try {
        const storedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);
        return storedLanguage === 'en' ? 'en' : DEFAULT_LANGUAGE;
    } catch (error) {
        return DEFAULT_LANGUAGE;
    }
}

function safeStoreLanguage(language) {
    try {
        localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch (error) {
        // Ignore storage failures.
    }
}

function setText(selector, value) {
    const element = document.querySelector(selector);
    if (element) {
        element.textContent = value;
    }
}

function setHtml(selector, value) {
    const element = document.querySelector(selector);
    if (element) {
        element.innerHTML = value;
    }
}

function updateScratchCardText(language) {
    const label = document.getElementById('scratch-card-kannada-label');
    if (!label) return;

    label.textContent = translations[language].scratchTitle;
    label.hidden = language !== 'kn';

    const canvas = document.getElementById('scratch-canvas');
    if (canvas) {
        const width = canvas.getBoundingClientRect().width;
        label.style.fontSize = `${Math.max(13, Math.min(width * 0.05, 19))}px`;
    }
}

function setCountdownLabels(language) {
    const labelMap = translations[language].countdownLabels;
    document.querySelectorAll('[data-countdown-label]').forEach((label) => {
        const key = label.getAttribute('data-countdown-label');
        if (key && labelMap[key]) {
            label.textContent = labelMap[key];
        }
    });
}

function updateLanguageSwitcher(language) {
    document.querySelectorAll('.language-btn').forEach((button) => {
        const isActive = button.getAttribute('data-language') === language;
        button.classList.toggle('active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
    });
}

function stopRockyTypewriter() {
    if (window.__rockyTypewriterTimers) {
        window.__rockyTypewriterTimers.forEach((timerId) => clearTimeout(timerId));
        window.__rockyTypewriterTimers = [];
    }
}

function renderRockyTypewriter(language, animate = false) {
    const typewriterEl = document.getElementById('rocky-typewriter');
    if (!typewriterEl) return;

    stopRockyTypewriter();

    if (!animate) {
        typewriterEl.textContent = translations[language].rockyTypewriter;
        return;
    }

    typewriterEl.textContent = '';

    const cursor = document.createElement('span');
    cursor.className = 'typewriter-cursor';
    typewriterEl.appendChild(cursor);

    const fullText = Array.from(
        translations[language].rockyTypewriter
    );
    const timerIds = [];
    window.__rockyTypewriterTimers = timerIds;

    let index = 0;

    function typeNext() {
        if (index < fullText.length) {
            cursor.insertAdjacentText('beforebegin', fullText[index]);
            index += 1;
            const timerId = setTimeout(typeNext, 38);
            timerIds.push(timerId);
        } else {
            const timerId = setTimeout(() => cursor.remove(), 1400);
            timerIds.push(timerId);
        }
    }

    typeNext();
}

function stopLuckyTypewriter() {
    if (window.__luckyTypewriterTimers) {
        window.__luckyTypewriterTimers.forEach((timerId) => clearTimeout(timerId));
        window.__luckyTypewriterTimers = [];
    }
}

function renderLuckyTypewriter(language, animate = false) {
    const typewriterEl = document.getElementById('lucky-typewriter');
    if (!typewriterEl) return;

    stopLuckyTypewriter();

    if (!animate) {
        typewriterEl.textContent = translations[language].luckyTypewriter;
        return;
    }

    typewriterEl.textContent = '';

    const cursor = document.createElement('span');
    cursor.className = 'typewriter-cursor';
    typewriterEl.appendChild(cursor);

    const fullText = Array.from(
        translations[language].luckyTypewriter
    );
    const timerIds = [];
    window.__luckyTypewriterTimers = timerIds;

    let index = 0;

    function typeNext() {
        if (index < fullText.length) {
            cursor.insertAdjacentText('beforebegin', fullText[index]);
            index += 1;
            const timerId = setTimeout(typeNext, 38);
            timerIds.push(timerId);
        } else {
            const timerId = setTimeout(() => cursor.remove(), 1400);
            timerIds.push(timerId);
        }
    }

    typeNext();
}

function applyLanguage(language, options = {}) {
    const chosenLanguage = translations[language] ? language : DEFAULT_LANGUAGE;
    activeLanguage = chosenLanguage;

    document.documentElement.lang = chosenLanguage;
    document.documentElement.setAttribute('data-language', chosenLanguage);

    const copy = translations[chosenLanguage];

    document.title = copy.pageTitle;
    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta) {
        descriptionMeta.setAttribute('content', copy.pageDescription);
    }

    setHtml('.wedding-header-names', copy.headerNames);
    setText('#header-label', copy.headerLabel);
    setText('.hero-subtitle', copy.heroSubtitle);
    setText('.name-bride', copy.heroBrideName);
    setText('.name-groom', copy.heroGroomName);
    setText('.name-separator', copy.heroSeparator);
    setHtml('#hero-date', copy.heroDate);
    setText('#date-month-label', copy.dateMonth);
    setText('#hero-location', copy.heroLocation);
    setText('#open-invitation-text', copy.openInvitation);
    setText('#scroll-text', copy.scrollText);
    setText('#welcome-title', copy.welcomeTitle);
    setText('#bride-family-title', copy.brideFamilyTitle);
    const brideFamilyImg = document.getElementById('bride-family-img');
    if (brideFamilyImg && copy.brideFamilyAlt) {
        brideFamilyImg.setAttribute('alt', copy.brideFamilyAlt);
    }
    setText('#groom-family-title', copy.groomFamilyTitle);
    const groomFamilyImg = document.getElementById('groom-family-img');
    if (groomFamilyImg && copy.groomFamilyAlt) {
        groomFamilyImg.setAttribute('alt', copy.groomFamilyAlt);
    }
    document.querySelectorAll('.welcome-card p')[0]?.replaceChildren(copy.brideFamilyDescription);
    document.querySelectorAll('.welcome-card p')[1]?.replaceChildren(copy.groomFamilyDescription);
    setText('#couple-title', copy.coupleTitle);
    setText('#couple-romantic-quote', copy.coupleRomanticQuote);
    setText('#bride-name', copy.heroBrideName);
    setText('#bride-quote', copy.brideQuote);
    setText('#groom-name', copy.heroGroomName);
    setText('#groom-quote', copy.groomQuote);
    document.querySelectorAll('.couple-name')[0]?.replaceChildren(copy.heroBrideName);
    document.querySelectorAll('.couple-name')[1]?.replaceChildren(copy.heroGroomName);
    document.querySelectorAll('.couple-quote')[0]?.replaceChildren(copy.brideQuote);
    document.querySelectorAll('.couple-quote')[1]?.replaceChildren(copy.groomQuote);
    setText('#countdown-title', copy.countdownTitle);
    setCountdownLabels(chosenLanguage);
    setText('#events-title', copy.eventsTitle);
    setText('#event-1-title', copy.event1Title);
    setText('#event-1-day', copy.event1Day);
    setText('#event-1-date', copy.event1Date);
    setText('#event-1-time', copy.event1Time);
    setText('#venue-title', copy.venueTitle);
    setText('#venue-name', copy.venueName);
    setHtml('#venue-address', copy.venueAddress);
    setHtml('#venue-phone', copy.venuePhone);
    setHtml('#venue-email', copy.venueEmail);
    setText('#venue-directions', copy.venueDirections);
    setText('#rocky-heading', copy.rockyHeading);
    renderRockyTypewriter(chosenLanguage, false);
    setText('#rocky-line-2', copy.rockyLine2);
    setText('#rocky-line-3', copy.rockyLine3);
    setHtml('#rocky-sign-name', copy.rockySign);
    setText('#lucky-heading', copy.luckyHeading);
    renderLuckyTypewriter(chosenLanguage, false);
    setText('#lucky-line-2', copy.luckyLine2);
    setText('#lucky-line-3', copy.luckyLine3);
    setHtml('#lucky-sign-name', copy.luckySign);
    setHtml('.footer-couple-name', `<span class="footer-name">${copy.footerBrideName}</span> <span class="footer-heart">♡</span> <span class="footer-name">${copy.footerGroomName}</span>`);
    setText('#footer-date', copy.footerDate);
    setText('#footer-message', copy.footerMessage);
    setText('#footer-credit', copy.footerCredit);
    setText('#music-control-label', copy.musicLabel);
    updateScratchCardText(chosenLanguage);
    updateLanguageSwitcher(chosenLanguage);
    if (typeof window.__redrawScratchFoil === 'function') {
        window.__redrawScratchFoil();
    }

    if (options.persist !== false) {
        safeStoreLanguage(chosenLanguage);
    }
}

function initLanguageSupport() {
    const savedLanguage = safeGetStoredLanguage();
    applyLanguage(savedLanguage, { persist: false });

    document.querySelectorAll('.language-btn').forEach((button) => {
        button.addEventListener('click', () => {
            const nextLanguage = button.getAttribute('data-language');
            applyLanguage(nextLanguage);
        });
    });
}


// ========================================
// COUNTDOWN TIMER
// ========================================

function initCountdownTimer() {
    // Set wedding date (December 28, 2026)
    const weddingDate = new Date('December 28, 2026 10:00:00').getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = weddingDate - now;

        if (distance <= 0) {
            // Wedding day has arrived!
            document.getElementById('days').textContent = '0';
            document.getElementById('hours').textContent = '0';
            document.getElementById('minutes').textContent = '0';
            document.getElementById('seconds').textContent = '0';
            return;
        }

        // Calculate time values
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Update DOM
        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');

        if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
        if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
        if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    // Update immediately
    updateCountdown();

    // Update every second
    setInterval(updateCountdown, 1000);
}

// ========================================
// SMOOTH SCROLL BEHAVIOR
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// SCROLL ANIMATIONS
// ========================================

const hasIntersectionObserver = 'IntersectionObserver' in window && typeof IntersectionObserver === 'function';
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = hasIntersectionObserver ? new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions) : null;

// Observe elements for scroll animation
const animatedElements = document.querySelectorAll(
    '.wedding-date-card, .welcome-card, .couple-card, .couple-quote-header, .couple-divider'
);

if (observer) {
    animatedElements.forEach(el => {
        observer.observe(el);
    });
} else {
    animatedElements.forEach(el => {
        el.classList.add('visible');
    });
}

// ========================================
// WEDDING HEADER SCROLL EFFECT
// ========================================

window.addEventListener('scroll', () => {
    const header = document.querySelector('.wedding-header');
    if (header) {
        if (window.scrollY > 30) {
            header.style.boxShadow = '0 4px 24px rgba(212, 175, 55, 0.14)';
        } else {
            header.style.boxShadow = '0 2px 20px rgba(212, 175, 55, 0.08)';
        }
    }
});

// ========================================
// BUTTON INTERACTIONS
// ========================================

const openInvitationBtn = document.querySelector('.btn-open-invitation');
if (openInvitationBtn) {
    openInvitationBtn.addEventListener('click', () => {
        const welcomeSection = document.getElementById('welcome');
        if (welcomeSection) {
            welcomeSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });

    // Add hover animation
    openInvitationBtn.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-3px)';
    });

    openInvitationBtn.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0)';
    });
}

// ========================================
// FORM SUBMISSION (if any)
// ========================================

// Since there's no RSVP form, this is for future reference
// and to handle any form submissions properly if added

document.addEventListener('submit', (e) => {
    // Prevent default form submission
    // Add your form handling logic here
});


// ========================================
// PARALLAX EFFECT (Optional Enhancement)
// ========================================

function initParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');

    if (parallaxElements.length === 0) return;

    window.addEventListener('scroll', () => {
        parallaxElements.forEach(el => {
            const scrollY = window.scrollY;
            const elementOffset = el.offsetTop;
            const distance = scrollY - elementOffset;
            const parallaxValue = distance * 0.5;

            el.style.transform = `translateY(${parallaxValue}px)`;
        });
    });
}

// ========================================
// LAZY LOADING IMAGES
// ========================================

function initLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');

    if (!('IntersectionObserver' in window) || typeof IntersectionObserver !== 'function') {
        images.forEach(img => {
            img.src = img.dataset.src || img.src;
            img.classList.remove('lazy');
        });
        return;
    }

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// ========================================
// SCRATCH CARD
// ========================================

function initScratchCard() {
    const canvas = document.getElementById('scratch-canvas');
    const container = document.getElementById('scratch-card-container');
    const revealedContent = document.getElementById('scratch-revealed-content');

    if (!canvas || !container || !revealedContent) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;

    // Size canvas to match container in physical pixels
    function resizeCanvas() {
        const rect = container.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        canvas.style.width = rect.width + 'px';
        canvas.style.height = rect.height + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        updateScratchCardText(activeLanguage);
        drawGoldFoil(rect.width, rect.height);
    }

    // ── Draw the gold foil surface ──────────────────────────────────────
    function drawGoldFoil(w, h) {
        ctx.clearRect(0, 0, w, h);

        // Base gradient — rich multi-stop metallic gold
        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, '#BF9520');
        grad.addColorStop(0.12, '#E8C84F');
        grad.addColorStop(0.25, '#C9A227');
        grad.addColorStop(0.4, '#F5D060');
        grad.addColorStop(0.55, '#C9A227');
        grad.addColorStop(0.7, '#E8C84F');
        grad.addColorStop(0.85, '#C9A227');
        grad.addColorStop(1, '#A88820');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // Diagonal cross-hatching texture
        ctx.save();
        ctx.globalAlpha = 0.055;
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 1;
        for (let i = -h; i < w + h; i += 7) {
            ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + h, h); ctx.stroke();
        }
        for (let i = -h; i < w + h; i += 14) {
            ctx.beginPath(); ctx.moveTo(i, h); ctx.lineTo(i + h, 0); ctx.stroke();
        }
        ctx.restore();

        // Radial sheen highlight
        const sheen = ctx.createRadialGradient(w * 0.3, h * 0.25, 0, w * 0.5, h * 0.5, w * 0.75);
        sheen.addColorStop(0, 'rgba(255,255,230,0.28)');
        sheen.addColorStop(0.4, 'rgba(255,255,210,0.10)');
        sheen.addColorStop(1, 'rgba(0,0,0,0.10)');
        ctx.fillStyle = sheen;
        ctx.fillRect(0, 0, w, h);

        // Double border frame
        ctx.save();
        const bGrad = ctx.createLinearGradient(0, 0, w, h);
        bGrad.addColorStop(0, 'rgba(255,252,200,0.95)');
        bGrad.addColorStop(0.5, 'rgba(212,175,55,0.55)');
        bGrad.addColorStop(1, 'rgba(255,252,200,0.95)');
        ctx.strokeStyle = bGrad;
        ctx.lineWidth = 2.5;
        roundRect(ctx, 7, 7, w - 14, h - 14, 10);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255,252,200,0.3)';
        ctx.lineWidth = 1;
        roundRect(ctx, 14, 14, w - 28, h - 28, 7);
        ctx.stroke();
        ctx.restore();

        // Ornate corner ornaments
        drawCornerOrnament(ctx, 24, 24, 14);
        drawCornerOrnament(ctx, w - 24, 24, 14);
        drawCornerOrnament(ctx, 24, h - 24, 14);
        drawCornerOrnament(ctx, w - 24, h - 24, 14);

        // Centre invitation-style text
        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        // Small ornament line above
        const lineY = h * 0.28;
        const lineW = Math.min(w * 0.28, 80);
        const lineGrad = ctx.createLinearGradient(w / 2 - lineW, 0, w / 2 + lineW, 0);
        lineGrad.addColorStop(0, 'rgba(255,252,200,0)');
        lineGrad.addColorStop(0.5, 'rgba(255,252,200,0.7)');
        lineGrad.addColorStop(1, 'rgba(255,252,200,0)');
        ctx.strokeStyle = lineGrad;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(w / 2 - lineW, lineY); ctx.lineTo(w / 2 + lineW, lineY);
        ctx.stroke();

        // Main invitation text — centered horizontally and vertically
        ctx.shadowColor = 'rgba(120,80,0,0.5)';
        ctx.shadowBlur = 6;
        ctx.fillStyle = 'rgba(255,252,200,0.97)';
        const fontSize = Math.max(13, Math.min(w * 0.05, 19));
        ctx.font = `600 ${fontSize}px 'Noto Serif Kannada', serif`;
        ctx.letterSpacing = '0px';
        if (activeLanguage === 'en') {
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(translations[activeLanguage].scratchTitle, w / 2, h / 2);
        }

        // Small ornament line below (symmetrical around center)
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.moveTo(w / 2 - lineW * 0.7, h * 0.72); ctx.lineTo(w / 2 + lineW * 0.7, h * 0.72);
        ctx.stroke();

        ctx.restore();
    }

    function roundRect(ctx, x, y, w, h, r) {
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

    function drawCornerOrnament(ctx, cx, cy, size) {
        ctx.save();
        ctx.strokeStyle = 'rgba(255,248,180,0.75)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(cx - size, cy);
        ctx.lineTo(cx + size, cy);
        ctx.moveTo(cx, cy - size);
        ctx.lineTo(cx, cy + size);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, size * 0.32, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,248,180,0.5)';
        ctx.stroke();
        ctx.restore();
    }

    // ── Scratch path drawing ─────────────────────────────────────────────
    let isScratching = false;
    let lastX = 0, lastY = 0;
    let revealed = false;
    let lastCheckTime = 0;
    let hasScratched = false;

    window.__redrawScratchFoil = () => {
        if (revealed) return;
        const rect = container.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
            const scratchedMask = hasScratched
                ? ctx.getImageData(0, 0, canvas.width, canvas.height)
                : null;
            drawGoldFoil(rect.width, rect.height);
            if (scratchedMask) {
                const foil = ctx.getImageData(0, 0, canvas.width, canvas.height);
                for (let i = 3; i < foil.data.length; i += 4) {
                    foil.data[i] = Math.min(foil.data[i], scratchedMask.data[i]);
                }
                ctx.putImageData(foil, 0, 0);
            }
        }
    };

    function getPos(e) {
        const rect = canvas.getBoundingClientRect();
        const touch = e.touches ? e.touches[0] : e;
        return {
            x: touch.clientX - rect.left,
            y: touch.clientY - rect.top
        };
    }

    function scratchAt(x, y) {
        if (revealed) return;
        hasScratched = true;
        ctx.save();
        ctx.globalCompositeOperation = 'destination-out';
        // Balanced brush radius requiring ~2 short swipes/rubs
        const cardW = container.offsetWidth || 320;
        const radius = Math.max(26, Math.min(cardW * 0.085, 32));
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();

        // Smooth connecting stroke
        if (isScratching) {
            ctx.beginPath();
            ctx.lineWidth = radius * 2;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.moveTo(lastX, lastY);
            ctx.lineTo(x, y);
            ctx.stroke();
        }
        ctx.restore();

        spawnTrailSparkle(x, y);
    }

    // ── Completion check ─────────────────────────────────────────────────
    function checkScratchCompletion(force = false) {
        if (revealed) return;
        const now = Date.now();
        if (!force && now - lastCheckTime < 50) return;
        lastCheckTime = now;

        const step = 8; // sample every 8px
        const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let transparent = 0, total = 0;

        for (let y = 0; y < canvas.height; y += step * dpr) {
            for (let x = 0; x < canvas.width; x += step * dpr) {
                const idx = (Math.floor(y) * canvas.width + Math.floor(x)) * 4;
                if (data[idx + 3] < 20) transparent++;
                total++;
            }
        }

        const pct = total > 0 ? (transparent / total) : 0;
        // ~25% scratched requires at least 2 short swipes / rubs before full reveal
        if (pct >= 0.25) {
            revealCard();
        }
    }

    // Helper to adjust color brightness for realistic gradient shading
    function adjustColorBrightness(hex, percent) {
        let R = parseInt(hex.substring(1, 3), 16);
        let G = parseInt(hex.substring(3, 5), 16);
        let B = parseInt(hex.substring(5, 7), 16);
        R = parseInt(R * (100 + percent) / 100);
        G = parseInt(G * (100 + percent) / 100);
        B = parseInt(B * (100 + percent) / 100);
        R = Math.min(255, Math.max(0, R));
        G = Math.min(255, Math.max(0, G));
        B = Math.min(255, Math.max(0, B));
        const rHex = R.toString(16).padStart(2, '0');
        const gHex = G.toString(16).padStart(2, '0');
        const bHex = B.toString(16).padStart(2, '0');
        return `#${rHex}${gHex}${bHex}`;
    }

    // ── Reveal ───────────────────────────────────────────────────────────
    function revealCard() {
        if (revealed) return;
        revealed = true;

        const label = document.getElementById('scratch-card-kannada-label');
        if (label) {
            label.style.transition = 'opacity 0.7s ease';
            label.style.opacity = '0';
        }
        canvas.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
        canvas.style.opacity = '0';
        canvas.style.transform = 'scale(1.04)';

        setTimeout(() => {
            revealedContent.classList.add('revealed');
            canvas.style.pointerEvents = 'none';
        }, 350);

        setTimeout(() => {
            container.classList.add('celebrating');
            spawnFlowerPetals();
            spawnCardSparkles();
        }, 600);

        setTimeout(() => {
            container.classList.remove('celebrating');
        }, 3600);
    }

    // ── Sparkle effects ──────────────────────────────────────────────────
    function spawnTrailSparkle(x, y) {
        if (Math.random() > 0.25) return;
        const el = document.createElement('div');
        const size = 3 + Math.random() * 3;
        el.className = 'scratch-trail-sparkle';
        el.style.cssText = `
            position:absolute;
            width:${size}px;
            height:${size}px;
            border-radius:50%;
            background:radial-gradient(circle, rgba(255,215,120,0.95) 0%, rgba(255,215,120,0.5) 45%, transparent 100%);
            left:${x - size / 2}px;
            top:${y - size / 2}px;
            opacity:1;
            pointer-events:none;
            will-change:transform, opacity;
            transform:translate3d(0,0,0);
        `;
        container.appendChild(el);

        requestAnimationFrame(() => {
            el.style.transition = 'transform 0.45s ease-out, opacity 0.45s ease-out';
            el.style.transform = `translate3d(${(Math.random() - 0.5) * 12}px, ${(Math.random() - 0.5) * 12}px, 0) scale(0.35)`;
            el.style.opacity = '0';
        });

        setTimeout(() => el.remove(), 520);
    }

    // ── Flower petal celebration ─────────────────────────────────────────
    const petalShapes = [
        {
            svg: (color, gradId) => `<svg viewBox="0 0 40 44" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${gradId}" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="${color}"/><stop offset="100%" stop-color="#CC8A5A"/></linearGradient></defs><path d="M20 4 C10 6, 4 16, 6 26 C8 34, 14 40, 20 40 C26 40, 32 34, 34 26 C36 16, 30 6, 20 4 Z" fill="url(#${gradId})"/><path d="M18 10 C16 18, 16 26, 20 30" stroke="rgba(255,255,255,0.24)" stroke-width="1" fill="none"/></svg>`,
            colors: ['#F5C19C', '#F8D7B3', '#E2A975']
        },
        {
            svg: (color, gradId) => `<svg viewBox="0 0 32 44" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${gradId}" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="${color}"/><stop offset="100%" stop-color="#F5E8D8"/></linearGradient></defs><path d="M16 2 C8 10, 4 20, 8 32 C10 38, 14 42, 16 42 C18 42, 22 38, 24 32 C28 20, 24 10, 16 2 Z" fill="url(#${gradId})"/><path d="M16 8 C13 15, 13 24, 16 30" stroke="rgba(255,255,255,0.22)" stroke-width="0.8" fill="none"/></svg>`,
            colors: ['#FFF5E8', '#FFF1D5', '#F5E2C7']
        },
        {
            svg: (color, gradId) => `<svg viewBox="0 0 34 44" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${gradId}" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="${color}"/><stop offset="100%" stop-color="#DD8F00"/></linearGradient></defs><path d="M17 2 C10 8, 4 18, 6 30 C8 36, 14 42, 17 42 C20 42, 26 36, 28 30 C30 18, 24 8, 17 2 Z" fill="url(#${gradId})"/><path d="M17 7 C14 15, 14 23, 17 30" stroke="rgba(255,255,255,0.18)" stroke-width="0.9" fill="none"/></svg>`,
            colors: ['#F6AB49', '#F0A12A', '#E68615']
        }
    ];

    function spawnFlowerPetals() {
        const petalCount = 10;
        const rect = container.getBoundingClientRect();
        const petalContainer = document.createElement('div');
        petalContainer.className = 'petal-celebration-container';
        petalContainer.style.cssText = 'position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:12;';
        container.appendChild(petalContainer);

        const petals = [];
        const startTime = performance.now();

        for (let i = 0; i < petalCount; i++) {
            const shape = petalShapes[Math.floor(Math.random() * petalShapes.length)];
            const color = shape.colors[Math.floor(Math.random() * shape.colors.length)];
            const gradId = `petal-grad-${Date.now()}-${i}-${Math.floor(Math.random() * 10000)}`;
            const petal = document.createElement('div');
            petal.className = 'celebration-petal';
            petal.innerHTML = shape.svg(color, gradId);
            const size = 18 + Math.random() * 20;
            petal.style.width = `${size}px`;
            petal.style.height = `${size * 1.25}px`;
            petal.style.position = 'absolute';
            petal.style.left = '0';
            petal.style.top = '0';
            petal.style.opacity = '0';
            petal.style.willChange = 'transform, opacity';
            petalContainer.appendChild(petal);

            petals.push({
                el: petal,
                x: Math.random() * rect.width,
                y: -size - Math.random() * 32,
                speed: 18 + Math.random() * 12,
                sway: 12 + Math.random() * 12,
                swaySpeed: 1.2 + Math.random() * 0.8,
                rot: Math.random() * 360,
                rotSpeed: (Math.random() - 0.5) * 42,
                drift: (Math.random() - 0.5) * 12,
                delay: Math.random() * 220,
                fadeStart: 2.8 + Math.random() * 0.3,
                opacity: 0,
                removed: false
            });
        }

        function animatePetals(now) {
            const elapsed = (now - startTime) / 1000;
            let anyAlive = false;

            for (const petal of petals) {
                if (petal.removed) continue;
                if (elapsed < petal.delay / 1000) continue;
                const life = elapsed - petal.delay / 1000;
                const x = petal.x + Math.sin(life * petal.swaySpeed) * petal.sway + petal.drift * life * 12;
                const y = petal.y + life * petal.speed;
                petal.rot += petal.rotSpeed * 0.016;
                const appear = life < 0.25 ? life / 0.25 : 1;
                petal.opacity = life > petal.fadeStart ? Math.max(0, 1 - (life - petal.fadeStart) / 1.0) : appear;

                petal.el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${petal.rot}deg)`;
                petal.el.style.opacity = String(petal.opacity);

                if (y < rect.height + 40 && petal.opacity > 0) {
                    anyAlive = true;
                } else {
                    petal.el.remove();
                    petal.removed = true;
                }
            }

            if (anyAlive) {
                requestAnimationFrame(animatePetals);
            } else {
                petalContainer.remove();
            }
        }

        requestAnimationFrame(animatePetals);
        setTimeout(() => {
            if (petalContainer.parentNode) {
                petalContainer.style.transition = 'opacity 0.35s ease';
                petalContainer.style.opacity = '0';
                setTimeout(() => petalContainer.remove(), 350);
            }
        }, 3800);
    }

    // ── Sparkle particles around card container perimeter ───────────────
    function spawnCardSparkles() {
        const rect = container.getBoundingClientRect();
        const parentRect = container.offsetParent ? container.offsetParent.getBoundingClientRect() : { left: 0, top: 0 };
        
        const left = rect.left - parentRect.left;
        const top = rect.top - parentRect.top;
        const width = rect.width;
        const height = rect.height;

        const sparkleCount = 10;
        for (let i = 0; i < sparkleCount; i++) {
            const delay = i * 120;
            setTimeout(() => {
                const el = document.createElement('div');
                el.className = 'card-reveal-sparkle';
                
                // Position randomly along the perimeter of the card container
                let x, y;
                const edge = Math.floor(Math.random() * 4); // 0: top, 1: right, 2: bottom, 3: left
                if (edge === 0) {
                    x = left + Math.random() * width;
                    y = top;
                } else if (edge === 1) {
                    x = left + width;
                    y = top + Math.random() * height;
                } else if (edge === 2) {
                    x = left + Math.random() * width;
                    y = top + height;
                } else {
                    x = left;
                    y = top + Math.random() * height;
                }

                const size = 6 + Math.random() * 6;
                el.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    left: ${x - size/2}px;
                    top: ${y - size/2}px;
                    pointer-events: none;
                    z-index: 15;
                    opacity: 0;
                    will-change: transform, opacity;
                `;
                
                el.innerHTML = `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" fill="#D4AF37" />
                </svg>`;
                
                container.appendChild(el);

                requestAnimationFrame(() => {
                    el.style.transition = 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.8s ease';
                    el.style.transform = `scale(1.4) translate3d(${(Math.random() - 0.5) * 30}px, ${(Math.random() - 0.5) * 30}px, 0) rotate(${Math.random() * 90}deg)`;
                    el.style.opacity = '1';
                });

                setTimeout(() => {
                    el.style.transition = 'transform 0.6s ease, opacity 0.6s ease';
                    el.style.transform = `${el.style.transform} scale(0.1)`;
                    el.style.opacity = '0';
                    setTimeout(() => el.remove(), 600);
                }, 800);
            }, delay);
        }
    }

    function hideScratchHint() {
        const hint = document.getElementById('scratch-hand-hint');
        if (hint) hint.classList.add('hidden');
    }

    // ── Event listeners ──────────────────────────────────────────────────
    canvas.addEventListener('mousedown', (e) => {
        hideScratchHint();
        isScratching = true;
        const { x, y } = getPos(e);
        lastX = x; lastY = y;
        scratchAt(x, y);
    });

    canvas.addEventListener('mousemove', (e) => {
        if (!isScratching) return;
        const { x, y } = getPos(e);
        scratchAt(x, y);
        lastX = x; lastY = y;
        checkScratchCompletion();
    });

    window.addEventListener('mouseup', () => {
        if (isScratching) {
            isScratching = false;
            checkScratchCompletion(true);
        }
    });

    canvas.addEventListener('touchstart', (e) => {
        e.preventDefault();
        hideScratchHint();
        isScratching = true;
        const { x, y } = getPos(e);
        lastX = x; lastY = y;
        scratchAt(x, y);
    }, { passive: false });

    canvas.addEventListener('touchmove', (e) => {
        e.preventDefault();
        if (!isScratching) return;
        const { x, y } = getPos(e);
        scratchAt(x, y);
        lastX = x; lastY = y;
        checkScratchCompletion();
    }, { passive: false });

    canvas.addEventListener('touchend', () => {
        if (isScratching) {
            isScratching = false;
            checkScratchCompletion(true);
        }
    });

    // Initial paint
    resizeCanvas();
}

// ========================================
// ROCKY SECTION — FADE-IN + TYPEWRITER
// ========================================

function initRockySection() {
    const photoWrap = document.getElementById('rocky-photo-wrap');
    const messageCard = document.querySelector('.rocky-message-card');
    const typewriterEl = document.getElementById('rocky-typewriter');

    if (!photoWrap || !messageCard || !typewriterEl) return;

    let typewriterStarted = false;

    function runTypewriter() {
        if (typewriterStarted) return;
        typewriterStarted = true;
        rockySectionVisible = true;
        renderRockyTypewriter(activeLanguage, false);
    }

    if (!('IntersectionObserver' in window) || typeof IntersectionObserver !== 'function') {
        photoWrap.classList.add('rocky-visible');
        messageCard.classList.add('rocky-visible');
        setTimeout(runTypewriter, 300);
        return;
    }

    // Observe the rocky section to trigger animations on scroll
    const rockyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            // Fade in photo
            photoWrap.classList.add('rocky-visible');

            // Fade in card (CSS transition-delay handles stagger)
            messageCard.classList.add('rocky-visible');

            // Start typewriter after card begins fading in
            setTimeout(runTypewriter, 600);

            rockyObserver.disconnect();
        });
    }, { threshold: 0.18 });

    rockyObserver.observe(document.getElementById('rocky'));
}

// ========================================
// LUCKY SECTION — FADE-IN + TYPEWRITER
// ========================================

function initLuckySection() {
    const photoWrap = document.getElementById('lucky-photo-wrap');
    const messageCard = document.querySelector('.lucky-message-card');
    const typewriterEl = document.getElementById('lucky-typewriter');

    if (!photoWrap || !messageCard || !typewriterEl) return;

    let typewriterStarted = false;

    function runTypewriter() {
        if (typewriterStarted) return;
        typewriterStarted = true;
        renderLuckyTypewriter(activeLanguage, false);
    }

    if (!('IntersectionObserver' in window) || typeof IntersectionObserver !== 'function') {
        photoWrap.classList.add('lucky-visible');
        messageCard.classList.add('lucky-visible');
        setTimeout(runTypewriter, 300);
        return;
    }

    // Observe the lucky section to trigger animations on scroll
    const luckyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            // Fade in photo
            photoWrap.classList.add('lucky-visible');

            // Fade in card (CSS transition-delay handles stagger)
            messageCard.classList.add('lucky-visible');

            // Start typewriter after card begins fading in
            setTimeout(runTypewriter, 600);

            luckyObserver.disconnect();
        });
    }, { threshold: 0.18 });

    luckyObserver.observe(document.getElementById('lucky'));
}

// ========================================
// INITIALIZATION ON DOM READY
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    initLanguageSupport();
    initCountdownTimer();
    initParallax();
    initLazyLoading();
    initScratchCard();
    initRockySection();
    initLuckySection();

    console.log('Wedding invitation website loaded successfully!');
});

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Debounce function for better performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Smooth scroll polyfill for older browsers
if (!('scrollBehavior' in document.documentElement.style)) {
    const smoothScroll = (target) => {
        const element = typeof target === 'string' ? document.querySelector(target) : target;
        if (element) {
            const scrollTop = element.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({
                top: scrollTop - 80,
                behavior: 'smooth'
            });
        }
    };
}

// ========================================
// PERFORMANCE OPTIMIZATION
// ========================================

// Prefetch links
window.addEventListener('mouseover', (e) => {
    const link = e.target.closest('a[href]');
    if (link && link.href.startsWith('#')) {
        // Prefetch if needed
    }
});

// ========================================
// ERROR HANDLING
// ========================================

window.addEventListener('error', (e) => {
    console.error('An error occurred:', e.error);
    // Add error tracking here if needed
});

// Handle missing images gracefully
document.addEventListener('error', (e) => {
    if (e.target.tagName === 'IMG') {
        e.target.style.opacity = '0.5';
        e.target.alt = 'Image not available';
    }
}, true);

// ========================================
// ANALYTICS TRACKING (Optional)
// ========================================

// Track user interactions
function trackEvent(eventName, data = {}) {
    if (window.gtag) {
        gtag('event', eventName, data);
    } else {
        console.log(`Event: ${eventName}`, data);
    }
}

if ('IntersectionObserver' in window && typeof IntersectionObserver === 'function') {
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;
                trackEvent('section_viewed', { section: sectionId });
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('section').forEach(section => {
        sectionObserver.observe(section);
    });
}

// ========================================
// MOBILE DETECTION
// ========================================

function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

if (isMobileDevice()) {
    document.body.classList.add('mobile-device');
}

// ========================================
// ADDITIONAL FEATURES
// ========================================

// Share functionality
function shareContent() {
    const shareUrl = 'https://virupaksha-archana.vercel.app/';
    const shareText = activeLanguage === 'kn'
        ? 'ಪ್ರೀತಿ ಮತ್ತು ಸಂತೋಷದಿಂದ, ಡಿಸೆಂಬರ್ 28, 2026 ರಂದು ನಡೆಯಲಿರುವ ಅರ್ಚನಾ ಮತ್ತು ವಿರುಪಾಕ್ಷರ ವಿವಾಹ ಮಹೋತ್ಸವಕ್ಕೆ ನಿಮ್ಮನ್ನು ಹೃತ್ಪೂರ್ವಕವಾಗಿ ಆಹ್ವಾನಿಸುತ್ತಿದ್ದೇವೆ. ಬಂದು ನವದಂಪತಿಗಳನ್ನು ಆಶೀರ್ವದಿಸಿ!'
        : 'With love and joy, we invite you to celebrate the wedding of Archana and Virupaksha on Monday, 28 December 2026 (12:32 PM onwards). Join us and bless the couple on their special day!';

    const shareData = {
        title: 'Archana & Virupaksha – Wedding Invitation',
        text: shareText,
        url: shareUrl
    };

    if (navigator.share) {
        navigator.share(shareData).catch(err => console.log('Error sharing:', err));
    } else {
        copyToClipboard(`${shareText}\n${shareUrl}`);
    }
}

// Copy to clipboard
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            console.log('Copied to clipboard');
        }).catch(err => console.error('Error copying:', err));
    }
}

// ========================================
// DARK MODE TOGGLE (Optional)
// ========================================

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Check for saved dark mode preference
const darkModePreference = localStorage.getItem('darkMode') === 'true';
if (darkModePreference) {
    document.body.classList.add('dark-mode');
}

// ========================================
// SERVICE WORKER REGISTRATION (Optional)
// ========================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable service worker
        // navigator.serviceWorker.register('sw.js').catch(err => {
        //     console.log('Service Worker registration failed:', err);
        // });
    });
}

// ========================================
// END OF JAVASCRIPT
// ========================================
