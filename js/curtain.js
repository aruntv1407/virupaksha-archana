/* ============================================================
   WEDDING CURTAIN OPENING EXPERIENCE — JavaScript
   Archana ♡ Virupaksha
   Matching Visual Reference: Stage Curtain, AV Monogram, Rope Tiebacks
   ============================================================ */

(function () {
  'use strict';

  /* ── Reduced-motion detection ── */
  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Timing constants (ms) matching design specification ── */
  const TIMINGS = {
    monogramExitDuration: prefersReducedMotion ? 50 : 450,
    curtainOpenDuration:  prefersReducedMotion ? 400 : 1800,
    finishDelay:          50
  };

  function initializeBackgroundMusic() {
    const audio = document.getElementById('background-music');
    const control = document.getElementById('music-control');
    if (!audio || !control) return null;

    /* ── NOTE: navigator.mediaSession / MediaMetadata intentionally NOT used.
       Registering a Media Session causes the OS (Android / iOS) to show a
       persistent media player card in the Notification Center, Lock Screen,
       and Control Center — even after the audio has been paused.
       This wedding website does not need system-level media controls.
       The on-page music button is the only control provided. ── */

    /* Single play-attempt flag — prevents double-play race conditions */
    let playAttempted = false;
    audio.preload = 'auto';
    audio.volume = 0.35;

    /* Store the original source so we can restore it after a background release */
    const sourceEl = audio.querySelector('source');
    const AUDIO_SRC = sourceEl ? sourceEl.src : '/assets/music/wedding-song.mp3';

    /* ── Update the visible music control button ── */
    const updateControl = function () {
      const playing = !audio.paused;
      const isKannada = getActiveLanguage() === 'kn';
      const label = isKannada
        ? (playing ? 'ಹಿನ್ನೆಲೆ ಸಂಗೀತವನ್ನು ನಿಲ್ಲಿಸಿ' : 'ಹಿನ್ನೆಲೆ ಸಂಗೀತವನ್ನು ಪ್ಲೇ ಮಾಡಿ')
        : (playing ? 'Pause background music' : 'Play background music');
      control.classList.toggle('is-playing', playing);
      control.setAttribute('aria-label', label);
      control.title = label;
    };

    /* ── Show the music button as soon as the file is accessible ── */
    audio.addEventListener('loadedmetadata', function () {
      control.hidden = false;
    }, { once: true });
    audio.addEventListener('canplay', function () {
      control.hidden = false;
    }, { once: true });
    audio.addEventListener('error', function () {
      control.hidden = true;
    });
    audio.addEventListener('play',  updateControl);
    audio.addEventListener('pause', updateControl);

    /* ── Music toggle button ── */
    control.addEventListener('click', function (e) {
      e.stopPropagation();
      if (audio.paused) {
        /* If the source was released (page came back from background),
           restore it before playing */
        if (!audio.src || audio.src === window.location.href) {
          audio.src = AUDIO_SRC;
          audio.load();
          audio.addEventListener('loadedmetadata', function () {
            audio.currentTime = savedMusicTime;
            audio.volume = 0.35;
            audio.play().then(updateControl).catch(function () {});
          }, { once: true });
        } else {
          audio.volume = 0.35;
          audio.play().then(updateControl).catch(function () {});
        }
      } else {
        /* Manual pause — record that user intentionally paused */
        wasPlayingBeforeHidden = false;
        audio.pause();
        updateControl();
      }
    });

    /* ── Core unlock function ──
       Called as the VERY FIRST action in the curtain button click handler,
       so audio.play() rides directly on the trusted user-gesture event stack.
       Resets to 0:00 and plays; subsequent calls are no-ops. */
    function unlockAndPlay() {
      if (playAttempted) return;
      playAttempted = true;
      audio.currentTime = 0;
      audio.volume = 0.35;
      const promise = audio.play();
      if (promise && typeof promise.then === 'function') {
        promise.then(function () {
          control.hidden = false;
          updateControl();
        }).catch(function () {
          /* Play was blocked — show the manual control so the user can tap it */
          control.hidden = false;
          playAttempted = false; /* allow retry via the music control button */
        });
      }
    }

    /* NOTE: No ambient autoplay attempt on page load.
       The browser almost always blocks it without a user gesture.
       Music starts cleanly from the invitation button click instead. */

    /* ════════════════════════════════════════════════════════════════
       PAGE VISIBILITY — SOURCE RELEASE STRATEGY

       WHY: Merely calling audio.pause() is not enough to prevent the
       OS from showing a media player card. The browser keeps the audio
       context alive as long as an src is loaded, even if paused, and
       the OS reads this to maintain the Lock Screen / Notification card.

       THE FIX: When the page goes hidden we fully release the audio
       source (removeAttribute("src") + audio.load()). This destroys
       the browser's internal audio pipeline for this element, so there
       is nothing for the OS media session to attach to.

       ON RETURN: We restore the src, wait for loadedmetadata, seek to
       the saved timestamp, and call play() — resuming exactly where
       the user left off, but only if the song was playing before.

       One visibilitychange listener. One pagehide listener.
       Scrolling, language changes, in-page animations never fire
       visibilitychange so they are completely unaffected.
    ════════════════════════════════════════════════════════════════ */

    let wasPlayingBeforeHidden = false;
    let savedMusicTime = 0;

    function releaseWeddingAudio() {
      /* 1. Snapshot playback state BEFORE touching audio */
      if (!audio.paused) {
        savedMusicTime       = audio.currentTime;
        wasPlayingBeforeHidden = true;
      }
      else {
        wasPlayingBeforeHidden = false;
      }

      /* 2. Pause cleanly */
      if (!audio.paused) {
        audio.pause();
      }

      /* 3. Release the source so the OS has no audio context to latch onto.
            This is the key step that removes the Lock Screen / Notification card. */
      audio.removeAttribute('src');
      /* Remove source children as well so iOS Safari has no media resource to retain. */
      var sources = audio.querySelectorAll('source');
      sources.forEach(function (s) { s.remove(); });
      audio.load(); /* resets the element to "no source" state */

      updateControl();
    }

    function restoreWeddingAudio() {
      if (!wasPlayingBeforeHidden) return;
      wasPlayingBeforeHidden = false; /* consume the flag */

      /* Recreate the one source only when the page is visible again. */
      audio.src = AUDIO_SRC;
      audio.volume = 0.35;
      audio.load();

      /* Wait for enough metadata to seek, then resume */
      audio.addEventListener('loadedmetadata', function () {
        audio.currentTime = savedMusicTime;
        audio.play().then(updateControl).catch(function () {
          /* Resume blocked — user can tap the on-page button to retry */
        });
      }, { once: true });
    }

    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden') {
        releaseWeddingAudio();
      } else if (document.visibilityState === 'visible') {
        restoreWeddingAudio();
      }
    });

    /* pagehide: fires on iOS Safari BFCache navigation and Android
       Chrome when the tab/activity is destroyed. Intentionally
       separate from visibilitychange — some browsers fire only one. */
    window.addEventListener('pagehide', function () {
      releaseWeddingAudio();
    });

    return unlockAndPlay;
  }

  /* ── Refined AV Monogram: Intertwined Serif A+V with Indian Jasmine Motifs & Delicate Broken Oval Frame ── */
  const AV_MONOGRAM_SVG = `
    <svg class="monogram-svg" viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Archana and Virupaksha Monogram">
      <defs>
        <!-- Rich Antique Gold Multi-stop Gradient -->
        <linearGradient id="antiqueGoldAV" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stop-color="#FFF6D6" />
          <stop offset="25%"  stop-color="#E5C368" />
          <stop offset="50%"  stop-color="#BA8E26" />
          <stop offset="75%"  stop-color="#D9B24D" />
          <stop offset="100%" stop-color="#805912" />
        </linearGradient>

        <!-- Hairline Gold Gradient -->
        <linearGradient id="goldHairlineAV" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stop-color="#FFFBF0" />
          <stop offset="50%"  stop-color="#DEB750" />
          <stop offset="100%" stop-color="#9B7016" />
        </linearGradient>

        <!-- Soft Antique Gold Glow & Depth Filter -->
        <filter id="monogramDepthAV" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.8" />
          <feDropShadow dx="0" dy="0" stdDeviation="5" flood-color="#E5C368" flood-opacity="0.25" />
        </filter>
      </defs>

      <g filter="url(#monogramDepthAV)">
        <!-- ── SUBTLE ORNAMENTAL FRAME (Delicate broken oval with Indian jasmine & leaf sprigs) ── -->
        <!-- Fine Hairline Arcs (0.85px) -->
        <path d="M 68 85 A 110 82 0 0 1 140 38" fill="none" stroke="url(#antiqueGoldAV)" stroke-width="0.85" opacity="0.65" />
        <path d="M 180 38 A 110 82 0 0 1 252 85" fill="none" stroke="url(#antiqueGoldAV)" stroke-width="0.85" opacity="0.65" />
        <path d="M 252 155 A 110 82 0 0 1 180 202" fill="none" stroke="url(#antiqueGoldAV)" stroke-width="0.85" opacity="0.65" />
        <path d="M 140 202 A 110 82 0 0 1 68 155" fill="none" stroke="url(#antiqueGoldAV)" stroke-width="0.85" opacity="0.65" />

        <!-- Accent dots marking open side quadrants -->
        <circle cx="56" cy="120" r="1.5" fill="#FFF5CF" opacity="0.85" />
        <circle cx="50" cy="114" r="1" fill="#C29629" opacity="0.6" />
        <circle cx="50" cy="126" r="1" fill="#C29629" opacity="0.6" />

        <circle cx="264" cy="120" r="1.5" fill="#FFF5CF" opacity="0.85" />
        <circle cx="270" cy="114" r="1" fill="#C29629" opacity="0.6" />
        <circle cx="270" cy="126" r="1" fill="#C29629" opacity="0.6" />

        <!-- TOP JASMINE MOTIF & CREST -->
        <g transform="translate(160, 36)">
          <circle cx="0" cy="0" r="1.8" fill="#FFF6D6" />
          <path d="M 0 -2 C -1.5 -5, 1.5 -5, 0 -2 Z" fill="url(#antiqueGoldAV)" />
          <path d="M 2 -1 C 5 -2.5, 4.5 0.5, 2 -1 Z" fill="url(#antiqueGoldAV)" />
          <path d="M 1.5 1.5 C 4 3.5, 1.5 5, 1.5 1.5 Z" fill="url(#antiqueGoldAV)" />
          <path d="M -1.5 1.5 C -1.5 5, -4 3.5, -1.5 1.5 Z" fill="url(#antiqueGoldAV)" />
          <path d="M -2 -1 C -4.5 0.5, -5 -2.5, -2 -1 Z" fill="url(#antiqueGoldAV)" />
          <path d="M -5 0 Q -12 -3 -16 1 Q -10 3 -5 0 Z" fill="url(#antiqueGoldAV)" opacity="0.8" />
          <path d="M 5 0 Q 12 -3 16 1 Q 10 3 5 0 Z" fill="url(#antiqueGoldAV)" opacity="0.8" />
          <path d="M 0 -8 L 1.8 -6 L 0 -4 L -1.8 -6 Z" fill="#FFF6D6" />
        </g>

        <!-- BOTTOM JASMINE MOTIF & PENDANT -->
        <g transform="translate(160, 204)">
          <circle cx="0" cy="0" r="1.8" fill="#FFF6D6" />
          <path d="M 0 2 C -1.5 5, 1.5 5, 0 2 Z" fill="url(#antiqueGoldAV)" />
          <path d="M 2 1 C 5 2.5, 4.5 -0.5, 2 1 Z" fill="url(#antiqueGoldAV)" />
          <path d="M 1.5 -1.5 C 4 -3.5, 1.5 -5, 1.5 -1.5 Z" fill="url(#antiqueGoldAV)" />
          <path d="M -1.5 -1.5 C -1.5 -5, -4 -3.5, -1.5 -1.5 Z" fill="url(#antiqueGoldAV)" />
          <path d="M -2 1 C -4.5 -0.5, -5 2.5, -2 1 Z" fill="url(#antiqueGoldAV)" />
          <path d="M -5 0 Q -12 3 -16 -1 Q -10 -3 -5 0 Z" fill="url(#antiqueGoldAV)" opacity="0.8" />
          <path d="M 5 0 Q 12 3 16 -1 Q 10 -3 5 0 Z" fill="url(#antiqueGoldAV)" opacity="0.8" />
          <path d="M 0 8 L 1.8 6 L 0 4 L -1.8 6 Z" fill="#FFF6D6" />
        </g>

        <!-- ── INTERTWINED SERIF MONOGRAM: A + V ── -->
        <g id="letters-AV">
          <!-- ── LETTER A (Left) ── -->
          <path d="M 75 168 L 75 163 C 83 162 86 159 88 153 L 110 74 C 111 69 110 66 105 64 L 105 60 L 124 60 L 124 64 C 119 66 117 69 119 75 L 102 153 C 99 160 102 162 108 163 L 108 168 Z" 
                fill="url(#antiqueGoldAV)" />
          <path d="M 68 168 L 84 168 L 84 164 L 68 164 Z" fill="url(#goldHairlineAV)" />
          <path d="M 104 60 L 125 60 L 125 63 L 104 63 Z" fill="url(#goldHairlineAV)" />

          <!-- Right Bold Stem of A -->
          <path d="M 118 64 L 127 64 L 157 154 C 159 161 163 163 170 163 L 170 168 L 142 168 L 142 163 C 147 163 150 160 148 154 L 144 140 L 104 140 L 118 64 Z" 
                fill="url(#antiqueGoldAV)" />
          <path d="M 144 168 L 170 168 L 170 164 L 144 164 Z" fill="url(#goldHairlineAV)" />

          <!-- Hairline Crossbar of A -->
          <path d="M 103 138 Q 124 135 145 138" stroke="url(#goldHairlineAV)" stroke-width="2.2" stroke-linecap="round" fill="none" />
          <path d="M 130 136 C 140 133 146 125 142 118 C 138 112 130 119 135 123 C 138 125 142 122 140 119" 
                fill="none" stroke="url(#goldHairlineAV)" stroke-width="1.6" stroke-linecap="round" />
          <circle cx="140" cy="118" r="1.8" fill="#FFF6D6" />

          <!-- ── LETTER V (Right, Gracefully Intertwined) ── -->
          <!-- Top Left Serif of V -->
          <path d="M 135 60 L 158 60 L 158 64 L 135 64 Z" fill="url(#goldHairlineAV)" />
          <!-- Left Bold Stem Body of V -->
          <path d="M 139 64 C 146 65 148 68 150 76 L 176 150 C 178 157 180 161 185 164 L 185 168 L 168 168 L 168 164 C 172 160 173 156 170 148 L 150 82 C 148 74 146 66 139 64 Z" 
                fill="url(#antiqueGoldAV)" />

          <!-- Right Hairline Stem of V -->
          <path d="M 178 166 L 214 74 C 216 68 214 66 208 64 L 208 60 L 234 60 L 234 64 C 227 65 224 68 221 75 L 187 168 L 176 168 Z" 
                fill="url(#antiqueGoldAV)" />
          <path d="M 210 60 L 236 60 L 236 64 L 210 64 Z" fill="url(#goldHairlineAV)" />

          <!-- Leaf flourish at V's right arm -->
          <path d="M 222 84 Q 230 80 232 86 Q 226 90 222 84 Z" fill="url(#antiqueGoldAV)" opacity="0.85" />
          <path d="M 227 91 Q 235 88 236 94 Q 231 97 227 91 Z" fill="url(#antiqueGoldAV)" opacity="0.75" />
          <circle cx="233" cy="85" r="1.4" fill="#FFF6D6" />
        </g>
      </g>
    </svg>
  `;

  /* ── Luxury botanical AV artwork layered over the legacy badge SVG ── */
  const AV_MONOGRAM_UPGRADE_SVG = `
    <svg class="monogram-upgrade-svg" viewBox="0 0 360 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Archana and Virupaksha AV Monogram">
      <defs>
        <linearGradient id="upgradeGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff5ca"/><stop offset=".2" stop-color="#d9ad4f"/><stop offset=".48" stop-color="#8b5b17"/><stop offset=".7" stop-color="#f0cf7b"/><stop offset="1" stop-color="#9a671c"/></linearGradient>
        <linearGradient id="upgradeHighlight" x1="-1" y1="0" x2="0" y2="0"><animate attributeName="x1" values="-1;1;-1" dur="4.8s" repeatCount="indefinite"/><animate attributeName="x2" values="0;2;0" dur="4.8s" repeatCount="indefinite"/><stop offset="0" stop-color="#fff9df" stop-opacity=".2"/><stop offset=".48" stop-color="#fff8d0" stop-opacity=".95"/><stop offset=".56" stop-color="#fff8d0" stop-opacity=".15"/><stop offset="1" stop-color="#fff9df" stop-opacity=".2"/></linearGradient>
        <radialGradient id="flowerCream"><stop offset="0" stop-color="#fffdf1"/><stop offset=".7" stop-color="#f3dfb4"/><stop offset="1" stop-color="#bd8c39"/></radialGradient>
        <filter id="upgradeDepth" x="-25%" y="-20%" width="150%" height="150%"><feDropShadow dx="0" dy="3" stdDeviation="2.2" flood-color="#180208" flood-opacity=".9"/><feDropShadow dx="0" dy="0" stdDeviation="4" flood-color="#e8bf62" flood-opacity=".22"/></filter>
        <g id="upgradeLeaf"><path d="M0 0 C8 -12 18 -12 22 -3 C13 5 6 5 0 0Z" fill="url(#upgradeGold)"/><path d="M1 0L19 -5" stroke="#fff0b0" stroke-width=".7" opacity=".65"/></g>
        <g id="upgradeFlower"><circle r="3.5" fill="#b77c27"/><path d="M0 -4 C-14 -18 -22 -5 -9 3 C-21 1 -19 14 -5 8 C-12 20 2 22 4 9 C12 19 22 9 10 2 C22 -3 14 -17 3 -5Z" fill="url(#flowerCream)" stroke="#fff0c0" stroke-width=".65"/></g>
        <g id="upgradeBud"><circle r="3" fill="#f7df9d"/><path d="M-2 3Q0 7 2 3" fill="none" stroke="#a87322" stroke-width="1"/></g>
      </defs>
      <g class="upgrade-wreath" fill="none" stroke="url(#upgradeGold)" stroke-linecap="round" filter="url(#upgradeDepth)">
        <path class="upgrade-wreath-path" d="M180 365 C115 375 60 315 60 210 C60 105 115 30 180 30 C245 30 300 105 300 210 C300 315 245 375 180 365 C180 365 180 365 180 365Z" stroke-width="1.6" opacity=".95">
        </path>
        <path class="upgrade-heart-glow" d="M180 365 C115 315 60 260 58 190 C48 128 83 78 135 78 C160 78 177 96 180 116 C183 96 200 78 225 78 C277 78 312 128 302 190 C300 260 245 315 180 365" stroke-width="3.5" opacity="0"/>
      </g>
      <g class="upgrade-sparks" fill="#f8d982"><circle cx="61" cy="190" r="1.5"/><circle cx="299" cy="190" r="1.5"/><circle cx="83" cy="116" r="1.1"/><circle cx="277" cy="116" r="1.1"/><circle cx="107" cy="326" r="1.2"/><circle cx="253" cy="326" r="1.2"/></g>
      <g class="upgrade-ornaments" fill="url(#upgradeGold)" filter="url(#upgradeDepth)"><path d="M180 15l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/><path d="M180 381l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/><path d="M180 27Q161 18 148 29Q165 31 180 27Q195 31 212 29Q199 18 180 27Z" opacity=".8"/><path d="M180 393Q161 402 148 391Q165 389 180 393Q195 389 212 391Q199 402 180 393Z" opacity=".8"/></g>
      <g class="upgrade-letters" filter="url(#upgradeDepth)" font-family="'Cormorant Garamond', 'Times New Roman', serif" font-weight="600" fill="url(#upgradeGold)" stroke="#ffe6a4" stroke-width=".65" paint-order="stroke"><text x="75" y="285" font-size="238">A</text><text x="164" y="314" font-size="216">V</text><text x="75" y="285" font-size="238" fill="url(#upgradeHighlight)" stroke="none" opacity=".34">A</text><text x="164" y="314" font-size="216" fill="url(#upgradeHighlight)" stroke="none" opacity=".3">V</text></g>
      <g class="upgrade-botanicals" stroke="#b7822b" stroke-width="1.1" fill="none"><path d="M52 279 C88 294 99 327 126 341"/><path d="M308 279 C272 294 261 327 234 341"/><path d="M72 286Q62 271 56 257"/><path d="M83 299Q69 295 58 301"/><path d="M101 320Q91 307 88 294"/><path d="M288 286Q298 271 304 257"/><path d="M277 299Q291 295 302 301"/><path d="M259 320Q269 307 272 294"/></g>
      <g class="upgrade-botanicals" filter="url(#upgradeDepth)"><use href="#upgradeLeaf" transform="translate(56 257) rotate(-78)"/><use href="#upgradeLeaf" transform="translate(59 300) rotate(198)"/><use href="#upgradeLeaf" transform="translate(88 294) rotate(-75)"/><use href="#upgradeLeaf" transform="translate(304 257) scale(-1 1) rotate(-78)"/><use href="#upgradeLeaf" transform="translate(301 300) scale(-1 1) rotate(198)"/><use href="#upgradeLeaf" transform="translate(272 294) scale(-1 1) rotate(-75)"/><use href="#upgradeFlower" transform="translate(83 269) scale(.72)"/><use href="#upgradeFlower" transform="translate(277 269) scale(.72)"/><use href="#upgradeFlower" transform="translate(125 337) scale(.55)"/><use href="#upgradeFlower" transform="translate(235 337) scale(.55)"/><use href="#upgradeBud" transform="translate(67 242)"/><use href="#upgradeBud" transform="translate(293 242)"/><use href="#upgradeBud" transform="translate(111 330) scale(.7)"/><use href="#upgradeBud" transform="translate(249 330) scale(.7)"/><circle cx="73" cy="285" r="2.5" fill="#f2d487"/><circle cx="287" cy="285" r="2.5" fill="#f2d487"/></g>
    </svg>
  `;

  function animateHeartFormation(monogram) {
    const path = monogram.querySelector('.upgrade-wreath-path');
    if (!path) return;

    const initialPath = 'M180 365 C115 375 60 315 60 210 C60 105 115 30 180 30 C245 30 300 105 300 210 C300 315 245 375 180 365 C180 365 180 365 180 365 C180 365 180 365 180 365 C180 365 180 365 180 365Z';
    const heartPath = 'M180 365 C115 315 60 260 58 190 C48 128 83 78 135 78 C160 78 177 96 180 116 C183 96 200 78 225 78 C277 78 312 128 302 190 C300 260 245 315 180 365 C180 365 180 365 180 365Z';
    const initialValues = initialPath.match(/-?\d+(?:\.\d+)?/g).map(Number);
    const heartValues = heartPath.match(/-?\d+(?:\.\d+)?/g).map(Number);
    const numberPattern = /-?\d+(?:\.\d+)?/g;
    const start = performance.now() + 500;
    const duration = 1700;

    function frame(now) {
      const progress = Math.max(0, Math.min(1, (now - start) / duration));
      const eased = progress < .5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      let index = 0;
      path.setAttribute('d', initialPath.replace(numberPattern, () => {
        const value = initialValues[index] + (heartValues[index] - initialValues[index]) * eased;
        index += 1;
        return value.toFixed(2);
      }));
      if (progress < 1) requestAnimationFrame(frame);
    }

    if (prefersReducedMotion) {
      path.setAttribute('d', heartPath);
    } else {
      requestAnimationFrame(frame);
    }
  }

  /* ── Floral Sprig Divider SVG ── */
  const FLORAL_SPRIG_SVG = `
    <svg viewBox="0 0 60 16" width="46" height="13" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sprigGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#c69a27" />
          <stop offset="50%" stop-color="#fff2b2" />
          <stop offset="100%" stop-color="#c69a27" />
        </linearGradient>
      </defs>
      <!-- Center Rosette -->
      <circle cx="30" cy="8" r="2.5" fill="url(#sprigGrad)" />
      <!-- Side leaves -->
      <path d="M25 8 Q18 4 15 8 Q18 12 25 8 Z" fill="url(#sprigGrad)" opacity="0.85" />
      <path d="M35 8 Q42 4 45 8 Q42 12 35 8 Z" fill="url(#sprigGrad)" opacity="0.85" />
      <circle cx="12" cy="8" r="1.5" fill="url(#sprigGrad)" opacity="0.7" />
      <circle cx="48" cy="8" r="1.5" fill="url(#sprigGrad)" opacity="0.7" />
    </svg>
  `;

  /* ── Language definitions for curtain ── */
  const CURTAIN_TRANSLATIONS = {
    kn: {
      names: 'ಅರ್ಚನಾ ♡ ವಿರುಪಾಕ್ಷ',
      subtitle: 'ವಿವಾಹ ಆಹ್ವಾನ',
      button: 'ಆಹ್ವಾನವನ್ನು ತೆರೆಯಿರಿ &nbsp;→',
      ariaLabel: 'ಆಹ್ವಾನವನ್ನು ತೆರೆಯಿರಿ'
    },
    en: {
      names: 'ARCHANA ♡ VIRUPAKSHA',
      subtitle: 'WEDDING INVITATION',
      button: 'OPEN INVITATION &nbsp;→',
      ariaLabel: 'Open wedding invitation'
    }
  };

  /* ── Retrieve active language ── */
  function getActiveLanguage() {
    try {
      const stored = localStorage.getItem('wedding-invitation-language-v2');
      if (stored === 'en') return 'en';
      if (document.documentElement.lang === 'en') return 'en';
    } catch (e) {}
    return 'kn';
  }

  /* ============================================================
     BUILD THE COMPLETE CURTAIN COMPONENT
     ============================================================ */
  function createCurtainComponent() {
    let curtain = document.getElementById('wedding-curtain');
    if (!curtain) {
      curtain = document.createElement('div');
      curtain.id = 'wedding-curtain';
      curtain.className = 'wedding-curtain';
      curtain.setAttribute('role', 'dialog');
      curtain.setAttribute('aria-modal', 'true');
      curtain.setAttribute('aria-label', 'Wedding Invitation Curtain');
      document.body.insertBefore(curtain, document.body.firstChild);
    }

    if (!curtain.querySelector('.curtain-panel')) {
      curtain.innerHTML = `
      <!-- AMBIENT ATMOSPHERE & LIGHTING -->
      <div class="curtain-atmosphere">
        <div class="curtain-spotlight"></div>
        <div class="curtain-bokeh bokeh-1"></div>
        <div class="curtain-bokeh bokeh-2"></div>
        <div class="curtain-bokeh bokeh-3"></div>
        <div class="curtain-bokeh bokeh-4"></div>
        <div class="curtain-particles" id="curtain-petals-container"></div>
      </div>

      <!-- LEFT CURTAIN PANEL -->
      <div class="curtain-panel curtain-panel-left" aria-hidden="true">
        <div class="curtain-velvet"></div>
        <div class="curtain-folds-shading"></div>
        <div class="curtain-velvet-sheen"></div>
        <div class="curtain-border-bottom"></div>

        <!-- Left Rope Tieback & Tassel -->
        <div class="curtain-tieback tieback-left">
          <svg class="tieback-rope-svg" viewBox="0 0 280 130" preserveAspectRatio="none">
            <defs>
              <linearGradient id="ropeGoldL" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%"   stop-color="#7a520e"/>
                <stop offset="25%"  stop-color="#f5d678"/>
                <stop offset="50%"  stop-color="#c49726"/>
                <stop offset="75%"  stop-color="#fae7a5"/>
                <stop offset="100%" stop-color="#694308"/>
              </linearGradient>
              <filter id="ropeShadowL" x="-10%" y="-10%" width="120%" height="130%">
                <feDropShadow dx="-2" dy="4" stdDeviation="3" flood-color="#000" flood-opacity="0.6"/>
              </filter>
            </defs>
            <path d="M -15 25 C 65 15, 140 38, 205 82 C 228 98, 246 106, 260 102" fill="none" stroke="url(#ropeGoldL)" stroke-width="8" stroke-linecap="round" filter="url(#ropeShadowL)" />
            <path d="M -15 32 C 65 22, 140 45, 205 89 C 228 105, 246 113, 260 109" fill="none" stroke="url(#ropeGoldL)" stroke-width="4.5" stroke-linecap="round" opacity="0.85" />
            <circle cx="236" cy="95" r="16" fill="url(#ropeGoldL)" filter="url(#ropeShadowL)" />
            <circle cx="236" cy="95" r="9" fill="#523608" />
          </svg>
          <div class="curtain-tassel-wrap tassel-left">
            <img src="assets/images/curtain/tassel.png" alt="Gold Tassel" class="curtain-tassel-img">
          </div>
        </div>
      </div>

      <!-- RIGHT CURTAIN PANEL -->
      <div class="curtain-panel curtain-panel-right" aria-hidden="true">
        <div class="curtain-velvet"></div>
        <div class="curtain-folds-shading"></div>
        <div class="curtain-velvet-sheen"></div>
        <div class="curtain-border-bottom"></div>

        <!-- Right Rope Tieback & Tassel -->
        <div class="curtain-tieback tieback-right">
          <svg class="tieback-rope-svg" viewBox="0 0 280 130" preserveAspectRatio="none">
            <defs>
              <linearGradient id="ropeGoldR" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%"   stop-color="#7a520e"/>
                <stop offset="25%"  stop-color="#f5d678"/>
                <stop offset="50%"  stop-color="#c49726"/>
                <stop offset="75%"  stop-color="#fae7a5"/>
                <stop offset="100%" stop-color="#694308"/>
              </linearGradient>
              <filter id="ropeShadowR" x="-10%" y="-10%" width="120%" height="130%">
                <feDropShadow dx="2" dy="4" stdDeviation="3" flood-color="#000" flood-opacity="0.6"/>
              </filter>
            </defs>
            <path d="M 295 25 C 215 15, 140 38, 75 82 C 52 98, 34 106, 20 102" fill="none" stroke="url(#ropeGoldR)" stroke-width="8" stroke-linecap="round" filter="url(#ropeShadowR)" />
            <path d="M 295 32 C 215 22, 140 45, 75 89 C 52 105, 34 113, 20 109" fill="none" stroke="url(#ropeGoldR)" stroke-width="4.5" stroke-linecap="round" opacity="0.85" />
            <circle cx="44" cy="95" r="16" fill="url(#ropeGoldR)" filter="url(#ropeShadowR)" />
            <circle cx="44" cy="95" r="9" fill="#523608" />
          </svg>
          <div class="curtain-tassel-wrap tassel-right">
            <img src="assets/images/curtain/tassel.png" alt="Gold Tassel" class="curtain-tassel-img">
          </div>
        </div>
      </div>

      <!-- TOP LUXURY HEADER VALANCE -->
      <div class="curtain-top-header" aria-hidden="true"></div>

      <!-- CENTER FLOATING MONOGRAM & INVITATION -->
      <div id="curtain-center-content" class="curtain-center-content">
        <!-- AV Monogram Badge -->
        <div class="curtain-monogram-badge">
          <div class="monogram-halo"></div>
          ${AV_MONOGRAM_SVG}
        </div>

        <!-- Couple Names -->
        <div class="curtain-names" id="curtain-names">
          ಅರ್ಚನಾ ♡ ವಿರುಪಾಕ್ಷ
        </div>

        <!-- Subtitle & Ornament -->
        <div class="curtain-subtitle-wrap">
          <span class="curtain-sub-line"></span>
          <span class="curtain-subtitle" id="curtain-subtitle">ವಿವಾಹ ಆಹ್ವಾನ</span>
          <span class="curtain-sub-line"></span>
        </div>
        <div class="curtain-floral-sprig">
          ${FLORAL_SPRIG_SVG}
        </div>

        <!-- Luxury Interactive CTA Button -->
        <button class="curtain-cta-button" id="curtain-open-btn" type="button" aria-label="ಆಹ್ವಾನವನ್ನು ತೆರೆಯಿರಿ">
          <span class="curtain-btn-notch notch-tl"></span>
          <span class="curtain-btn-notch notch-tr"></span>
          <span class="curtain-btn-notch notch-bl"></span>
          <span class="curtain-btn-notch notch-br"></span>
          <span class="curtain-btn-label" id="curtain-btn-label">ಆಹ್ವಾನವನ್ನು ತೆರೆಯಿರಿ &nbsp;→</span>
        </button>
      </div>
    `;
    }

    const monogramBadge = curtain.querySelector('.curtain-monogram-badge');
    if (monogramBadge && !monogramBadge.querySelector('.monogram-upgrade-svg')) {
      monogramBadge.insertAdjacentHTML('beforeend', AV_MONOGRAM_UPGRADE_SVG);
    }
    const upgradedMonogram = curtain.querySelector('.monogram-upgrade-svg');
    if (upgradedMonogram) {
      if (prefersReducedMotion) upgradedMonogram.classList.add('reduced-motion');
      animateHeartFormation(upgradedMonogram);
    }

    document.body.classList.add('curtain-active');
  }

  /* ============================================================
     SUBTLE FLOATING PETALS GENERATOR
     ============================================================ */
  function generatePetals() {
    if (prefersReducedMotion) return;
    const container = document.getElementById('curtain-petals-container');
    if (!container) return;

    container.innerHTML = '';
    const petalCount = 14;

    for (let i = 0; i < petalCount; i++) {
      const p = document.createElement('div');
      p.className = 'curtain-petal';

      const size = 5 + Math.random() * 8;
      const left = Math.random() * 96;
      const duration = 9 + Math.random() * 11;
      const delay = -(Math.random() * 14);

      p.style.left = left + '%';
      p.style.width = size + 'px';
      p.style.height = (size * 1.45) + 'px';
      p.style.animationDuration = duration + 's';
      p.style.animationDelay = delay + 's';

      container.appendChild(p);
    }
  }

  /* ============================================================
     LANGUAGE SYNCHRONIZATION
     ============================================================ */
  function updateLanguage() {
    const lang = getActiveLanguage();
    const t = CURTAIN_TRANSLATIONS[lang] || CURTAIN_TRANSLATIONS.kn;

    const namesEl = document.getElementById('curtain-names');
    const subEl   = document.getElementById('curtain-subtitle');
    const btn     = document.getElementById('curtain-open-btn');
    const labelEl = document.getElementById('curtain-btn-label');

    if (namesEl) namesEl.textContent = t.names;
    if (subEl)   subEl.textContent   = t.subtitle;
    if (labelEl) labelEl.innerHTML   = t.button;
    if (btn)     btn.setAttribute('aria-label', t.ariaLabel);
  }

  /* ============================================================
     OPEN CURTAIN INTERACTION SEQUENCE
     0.0s – 0.4s: AV monogram & text fade / scale down
     0.4s – 2.2s: Left & Right curtains pull open physically
     2.2s: Complete reveal of existing website, full interactivity
     ============================================================ */
  let isOpening = false;
  let startBackgroundMusic = null;

  function triggerOpenCurtain() {
    /* ── MUSIC FIRST: audio.currentTime = 0; audio.play() must fire
       as the very first synchronous action on the user-gesture event stack.
       Browsers (especially mobile) only allow audio.play() in the first
       synchronous call frame of a trusted interaction. ── */
    if (startBackgroundMusic) startBackgroundMusic();

    if (isOpening) return;
    isOpening = true;

    const curtain = document.getElementById('wedding-curtain');
    const btn     = document.getElementById('curtain-open-btn');

    if (btn) {
      btn.disabled = true;
      btn.style.pointerEvents = 'none';
    }

    /* ── STEP 1: Monogram and center content exit gently (0.0s – 0.4s) ── */
    if (curtain) {
      curtain.classList.add('monogram-exiting');
    }

    /* ── STEP 2: Curtain physical opening begins (0.4s – 2.2s) ── */
    setTimeout(function () {
      if (curtain) {
        curtain.classList.add('curtain-opening');
      }

      /* ── STEP 3: Animation complete, remove overlay, restore full interaction ── */
      setTimeout(function () {
        if (curtain) {
          curtain.classList.add('curtain-gone');
          curtain.style.display = 'none';
          curtain.style.pointerEvents = 'none';
        }
        document.body.classList.remove('curtain-active');

        /* Safe restore focus to top navigation/interactive element */
        const focusable = document.querySelector(
          '.wedding-header a, .wedding-header button, #hero button, a[href]'
        );
        if (focusable) {
          focusable.focus({ preventScroll: true });
        }
      }, TIMINGS.curtainOpenDuration + TIMINGS.finishDelay);

    }, TIMINGS.monogramExitDuration);
  }

  /* ============================================================
     INITIALIZATION & EVENT BINDINGS
     ============================================================ */
  function initialize() {
    startBackgroundMusic = initializeBackgroundMusic();
    createCurtainComponent();
    generatePetals();
    updateLanguage();

    /* Bind CTA button click & key events */
    const btn = document.getElementById('curtain-open-btn');
    if (btn) {
      btn.addEventListener('click', triggerOpenCurtain);
      btn.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerOpenCurtain();
        }
      });
    }

    /* Also allow Enter / Space on the curtain overlay for keyboard navigation */
    const curtain = document.getElementById('wedding-curtain');
    if (curtain) {
      curtain.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerOpenCurtain();
        }
      });
    }

    /* Keep curtain in sync if user changes language switcher */
    document.querySelectorAll('.language-btn').forEach(function (button) {
      button.addEventListener('click', function () {
        setTimeout(updateLanguage, 40);
      });
    });

    try {
      const observer = new MutationObserver(function (mutations) {
        for (let i = 0; i < mutations.length; i++) {
          if (mutations[i].attributeName === 'lang' || mutations[i].attributeName === 'data-language') {
            updateLanguage();
            break;
          }
        }
      });
      observer.observe(document.documentElement, { attributes: true });
    } catch (e) {}

    /* Focus on CTA button for keyboard accessibility */
    setTimeout(function () {
      const openBtn = document.getElementById('curtain-open-btn');
      if (openBtn && !isOpening) {
        openBtn.focus({ preventScroll: true });
      }
    }, prefersReducedMotion ? 50 : 600);
  }

  /* Run immediately or on DOM ready */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize);
  } else {
    initialize();
  }
})();
