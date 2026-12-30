Here is the complete, full, uncut rework of Explore Bharat. The primitive low-poly sphere and generic card layout are completely removed and replaced with a cinematic, PBR-lit procedural 3D Mughal Architectural Monument (Taj / Palace Sanctuary with veined Makrana marble, Pishtaq arches, onion dome, minarets, reflecting pool, volumetric rays, and scroll-driven camera choreography) plus a 3D Extruded Topographic India Relief Map with Armillary rings for the Atlas section.

Every file below is complete with zero placeholders.

---

📁 Project Structure

```text
explore-bharat/
├── package.json
├── vite.config.js
├── index.html
└── src/
    ├── main.jsx
    ├── styles.css
    ├── data/
    │   └── bharat.js
    ├── lib/
    │   └── lenis.js
    └── components/
        ├── CustomCursor.jsx
        ├── Preloader.jsx
        ├── Header.jsx
        ├── TajMonument3D.jsx
        ├── HeroCinematic.jsx
        ├── IndiaTerrain3D.jsx
        ├── AtlasSection.jsx
        ├── ExperiencesSection.jsx
        ├── FoodFestivalsSection.jsx
        ├── PlannerSection.jsx
        ├── ContactSection.jsx
        └── Footer.jsx
```

---

1. package.json

```json
{
  "name": "explore-bharat",
  "private": true,
  "version": "3.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@studio-freight/lenis": "^1.0.42",
    "gsap": "^3.12.5",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "three": "^0.169.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.2",
    "vite": "^5.4.8"
  }
}
```

---

2. vite.config.js

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 1200
  }
});
```

---

3. index.html

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Explore Bharat — Cinematic Living Atlas</title>
    <meta
      name="description"
      content="An immersive cinematic 3D atlas of India's monuments, geography, royal stays, cuisine, and festivals."
    />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Mono:wght@300;400;500&family=Inter+Tight:wght@300;400;500;600&display=swap"
      rel="stylesheet"
    />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

---

4. src/main.jsx

```jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

---

5. src/data/bharat.js

```js
export const DESTINATIONS = [
  {
    id: '01',
    name: 'Taj Mahal',
    subtitle: 'Mausoleum of Eternal Light',
    region: 'Agra, Uttar Pradesh',
    lat: 27.1751,
    lon: 78.0421,
    elevation: '171 m',
    era: '1632–1653 · Mughal',
    tag: 'Makrana Marble',
    accent: '#D8A25E',
    days: 3,
    summary:
      'Conceived by Emperor Shah Jahan as a raiment of white marble for Mumtaz Mahal. At first light, pietra dura floral inlays shift from rose to pearl while the Yamuna mist lifts behind the plinth.',
    stays: '3 Days · Sunrise Mehtab Bagh, Agra Fort & Fatehpur Sikri',
    image:
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1800&q=85',
    detailImage:
      'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=85'
  },
  {
    id: '02',
    name: 'Amber & Jaipur',
    subtitle: 'Fortress of Ochre & Indigo',
    region: 'Rajasthan',
    lat: 26.9855,
    lon: 75.8513,
    elevation: '432 m',
    era: '1592 · Rajput–Mughal',
    tag: 'Pink Sandstone',
    accent: '#C86038',
    days: 4,
    summary:
      'Amber Fort rises from Maota Lake with honeycombed Sheesh Mahal mirrors, while Jaipur’s terracotta bazaars hum under Hawa Mahal’s nine hundred jharokha lattice windows.',
    stays: '4 Days · Amber Haveli Courtyard & Private Block-Print Atelier',
    image:
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1800&q=85',
    detailImage:
      'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=1200&q=85'
  },
  {
    id: '03',
    name: 'Kerala Backwaters',
    subtitle: 'Canals of Monsoon Emerald',
    region: 'Alleppey & Munnar',
    lat: 9.4981,
    lon: 76.3388,
    elevation: 'Sea Level',
    era: 'Malabar Coast',
    tag: 'Kettuvallam Teak',
    accent: '#3E7C6B',
    days: 5,
    summary:
      'Century-old teak hulls stitched with coir drift past coconut groves, cardamom ridges, and laterite temple walls washed by southwest monsoon rain.',
    stays: '5 Days · Private Houseboat & Munnar Tea Bungalow',
    image:
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1800&q=85',
    detailImage:
      'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=85'
  },
  {
    id: '04',
    name: 'Varanasi Ghats',
    subtitle: 'The Timeless River Theatre',
    region: 'Uttar Pradesh',
    lat: 25.3176,
    lon: 82.9739,
    elevation: '80.7 m',
    era: 'c. 11th Century BCE',
    tag: 'Brass & Silk',
    accent: '#D46B34',
    days: 3,
    summary:
      'Layers of stone steps descend into the Ganga where wooden rowboats cross morning fog and Banarasi silk weavers work pit looms in narrow brick lanes.',
    stays: '3 Days · Dawn Boat Aarti & Benares Silk Quarter',
    image:
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1800&q=85',
    detailImage:
      'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=1200&q=85'
  },
  {
    id: '05',
    name: 'Ladakh High Passes',
    subtitle: 'Himalayan Cold Desert',
    region: 'Leh & Nubra Valley',
    lat: 34.1526,
    lon: 77.5771,
    elevation: '3,500 m',
    era: 'Trans-Himalayan',
    tag: 'Ochre & Glacier Blue',
    accent: '#6588A6',
    days: 6,
    summary:
      'Bare ridge lines cut against cobalt skies above Pangong Tso while whitewashed Ladakhi monasteries hold centuries of butter-lamp frescoes at Khardung La.',
    stays: '6 Days · Pangong Camp & Leh Heritage Manor',
    image:
      'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1800&q=85',
    detailImage:
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=85'
  },
  {
    id: '06',
    name: 'Meghalaya Roots',
    subtitle: 'Living Bridges of Mist',
    region: 'Shillong & Cherrapunji',
    lat: 25.5788,
    lon: 91.8933,
    elevation: '1,496 m',
    era: 'Khasi Highlands',
    tag: 'Ficus Elastica',
    accent: '#4E7A56',
    days: 4,
    summary:
      'Khasi communities guide rubber-fig aerial roots across rushing streams over generations, forming living root bridges inside cloud forests and limestone canyons.',
    stays: '4 Days · Nongriat Trek & Khasi Homestay',
    image:
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1800&q=85',
    detailImage:
      'https://images.unsplash.com/photo-1506461883276-594a12b11cf3?auto=format&fit=crop&w=1200&q=85'
  }
];

export const EXPERIENCES = [
  {
    code: '01',
    chapter: 'ROYAL ARCHITECTURE',
    title: 'Palace & Haveli Residences',
    duration: '3–5 Nights',
    location: 'Rajasthan · Agra · Malwa',
    description:
      'Private suites inside restored sandstone forts and frescoed havelis, complete with courtyard dinners and architectural historians.',
    image:
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1400&q=85'
  },
  {
    code: '02',
    chapter: 'HIGH ALTITUDE',
    title: 'Trans-Himalayan Passage',
    duration: '7–9 Nights',
    location: 'Manali · Nubra · Pangong',
    description:
      'Acclimatized expedition across high passes, remote gompas, and glacial valleys with mountain drivers and camp naturalists.',
    image:
      'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1400&q=85'
  },
  {
    code: '03',
    chapter: 'MALABAR COAST',
    title: 'Teak Kettuvallam Drift',
    duration: '2–4 Nights',
    location: 'Alleppey · Kumarakom',
    description:
      'Slow navigation through narrow backwater canals with a private chef preparing Karimeen and banana-blossom dishes on deck.',
    image:
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1400&q=85'
  },
  {
    code: '04',
    chapter: 'RITUAL & CRAFT',
    title: 'Living Festival Immersion',
    duration: '4 Nights',
    location: 'Kerala · Varanasi · Nagaland',
    description:
      'Timed around Onam Sadya, Ganga evening aarti from a private wooden boat, or the Hornbill Festival in Kisama.',
    image:
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1400&q=85'
  }
];

export const FOOD_FESTIVALS = [
  {
    index: '01',
    title: 'Awadhi Dum Biryani',
    region: 'Lucknow, Uttar Pradesh',
    category: 'ROYAL CUISINE',
    note: 'Sealed with wheat dough in a copper handi, layered with saffron milk, kewra distillate, and slow wood embers.',
    image:
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=85'
  },
  {
    index: '02',
    title: 'Onam Sadya',
    region: 'Thrissur, Kerala',
    category: 'HARVEST FEAST',
    note: 'Twenty-six vegetarian preparations served on a fresh banana leaf in strict order, ending with payasam in clay.',
    image:
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=85'
  },
  {
    index: '03',
    title: 'Laal Maas & Bajra Roti',
    region: 'Jodhpur, Rajasthan',
    category: 'DESERT FIRE',
    note: 'Mathania red chilies, smoked ghee, and garlic pounded in stone, cooked slowly over charcoal.',
    image:
      'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1200&q=85'
  },
  {
    index: '04',
    title: 'Hornbill Festival',
    region: 'Kisama, Nagaland',
    category: 'HIGHLAND RITUAL',
    note: 'Warrior log-drum ensembles, bamboo morung carvings, and fermented bamboo-shoot feasts each December.',
    image:
      'https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=1200&q=85'
  }
];
```

---

6. src/lib/lenis.js

```js
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenis = null;
let tickerFn = null;

export function initLenis() {
  if (lenis) return lenis;

  const prefersReduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  if (prefersReduced) return null;

  lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.4
  });

  lenis.on('scroll', ScrollTrigger.update);

  tickerFn = (time) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(tickerFn);
  gsap.ticker.lagSmoothing(0);

  return lenis;
}

export function scrollToTarget(target) {
  if (lenis) {
    lenis.scrollTo(target, { offset: -30, duration: 1.3 });
  } else {
    const el =
      typeof target === 'string' ? document.querySelector(target) : target;
    el?.scrollIntoView({ behavior: 'smooth' });
  }
}

export function destroyLenis() {
  if (tickerFn) {
    gsap.ticker.remove(tickerFn);
    tickerFn = null;
  }
  if (lenis) {
    lenis.destroy();
    lenis = null;
  }
}
```

---

7. src/components/CustomCursor.jsx

```jsx
import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (!finePointer || prefersReduced) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let raf;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;

      const target = e.target;
      const interactive = target?.closest?.(
        'a, button, input, [data-cursor]'
      );
      if (interactive) {
        const text = interactive.getAttribute('data-cursor') || '';
        ring.classList.add('is-active');
        label.textContent = text;
      } else {
        ring.classList.remove('is-active');
        label.textContent = '';
      }
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    animate();

    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true">
        <span ref={labelRef} className="cursor-label" />
      </div>
    </>
  );
}
```

---

8. src/components/Preloader.jsx

```jsx
import { useEffect, useState } from 'react';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let raf;
    const start = performance.now();
    const duration = 1500;

    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      setProgress(Math.floor(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setLeaving(true);
        setTimeout(() => {
          onComplete?.();
        }, 750);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <div
      className={`preloader ${leaving ? 'is-leaving' : ''}`}
      aria-hidden={leaving}
    >
      <div className="preloader-curtain preloader-curtain--top" />
      <div className="preloader-curtain preloader-curtain--bottom" />

      <div className="preloader-content">
        <div className="preloader-top-row">
          <span className="mono-tag">EXPLORE BHARAT · ARCHIVE 2026</span>
          <span className="mono-tag">27.1751° N · 78.0421° E</span>
        </div>

        <div className="preloader-center">
          <span className="preloader-serif">Bharat</span>
          <span className="preloader-sub">A CINEMATIC LIVING ATLAS</span>
        </div>

        <div className="preloader-bottom-row">
          <div className="preloader-bar">
            <span style={{ width: `${progress}%` }} />
          </div>
          <span className="preloader-count">
            {String(progress).padStart(3, '0')}%
          </span>
        </div>
      </div>
    </div>
  );
}
```

---

9. src/components/Header.jsx

```jsx
import { useEffect, useRef, useState } from 'react';
import { scrollToTarget } from '../lib/lenis';

const MODES = ['awake', 'dream', 'retro'];

const NAV_LINKS = [
  { label: 'Monument', href: '#top' },
  { label: 'Atlas', href: '#atlas' },
  { label: 'Expeditions', href: '#experiences' },
  { label: 'Cuisine', href: '#food' },
  { label: 'Planner', href: '#planner' }
];

export default function Header({ mode, setMode }) {
  const headerRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const onScroll = () => {
      el.classList.toggle('is-scrolled', window.scrollY > 48);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollToTarget(href);
  };

  return (
    <header ref={headerRef} className="site-header">
      <a
        href="#top"
        className="brand-lockup"
        onClick={(e) => handleNav(e, '#top')}
        data-cursor="TOP"
      >
        <span className="brand-symbol" />
        <span className="brand-text">
          EXPLORE BHARAT
          <small>LIVING ATLAS</small>
        </span>
      </a>

      <nav className="desktop-nav" aria-label="Primary">
        {NAV_LINKS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={(e) => handleNav(e, item.href)}
            data-cursor="GO"
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="header-controls">
        <div className="mode-pill" role="tablist" aria-label="Atmosphere mode">
          {MODES.map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={mode === m}
              className={`mode-pill-btn ${mode === m ? 'is-active' : ''}`}
              onClick={() => setMode(m)}
              data-cursor={m.toUpperCase()}
            >
              {m}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-expanded={menuOpen}
          aria-label="Toggle Menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? 'CLOSE' : 'INDEX'}
        </button>
      </div>

      <div className={`mobile-index ${menuOpen ? 'is-open' : ''}`}>
        <div className="mobile-index-inner">
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNav(e, item.href)}
            >
              <span className="mono-tag">0{idx + 1}</span>
              <span className="mobile-link-title">{item.label}</span>
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
```

---

10. src/components/TajMonument3D.jsx

High-detail procedural PBR 3D Mughal Marble Sanctuary with veined Makrana marble, Pietra Dura inlays, Lathe onion dome, Pishtaq arches, minarets, reflecting pool, golden-hour directional shadows, volumetric light rays, and scroll-driven camera choreography.

```jsx
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PALETTES = {
  awake: {
    bg: 0x08090c,
    fog: 0x0a0c12,
    marbleBase: '#e6e0d4',
    marbleVein: '#9b9285',
    marbleRose: '#d8b7a0',
    gold: 0xd8a25e,
    keyLight: 0xffdfb8,
    rimLight: 0x7ea2ff,
    interiorGlow: 0xff9d45,
    water: 0x06090f,
    ray: 0xffc982,
    dust: 0xf4c78a
  },
  dream: {
    bg: 0x04060d,
    fog: 0x060a18,
    marbleBase: '#cfd8ea',
    marbleVein: '#5c6b8a',
    marbleRose: '#9aa8d6',
    gold: 0xffb454,
    keyLight: 0x9ec0ff,
    rimLight: 0xffa94d,
    interiorGlow: 0xff7b2e,
    water: 0x030611,
    ray: 0x7ea6ff,
    dust: 0xa9c7ff
  },
  retro: {
    bg: 0x120b08,
    fog: 0x1b100a,
    marbleBase: '#f0dec0',
    marbleVein: '#a65a38',
    marbleRose: '#d97a46',
    gold: 0xe07a38,
    keyLight: 0xffc48c,
    rimLight: 0x2e6f68,
    interiorGlow: 0xff6824,
    water: 0x0b0705,
    ray: 0xffab63,
    dust: 0xffcb8f
  }
};

function createMarbleTextures(palette) {
  const size = 512;

  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const ctx = albedoCanvas.getContext('2d');

  ctx.fillStyle = palette.marbleBase;
  ctx.fillRect(0, 0, size, size);

  // Subtle mineral grain
  for (let i = 0; i < 4500; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    ctx.fillStyle =
      Math.random() > 0.5
        ? 'rgba(255,255,255,0.06)'
        : 'rgba(40,35,30,0.05)';
    ctx.fillRect(x, y, 2, 2);
  }

  // Flowing warm and cool marble veins
  for (let v = 0; v < 22; v++) {
    ctx.beginPath();
    let x = Math.random() * size;
    let y = Math.random() * size;
    ctx.moveTo(x, y);
    for (let s = 0; s < 14; s++) {
      const cx = x + (Math.random() - 0.35) * 90;
      const cy = y + (Math.random() - 0.35) * 90;
      const nx = x + (Math.random() - 0.5) * 160;
      const ny = y + (Math.random() - 0.5) * 160;
      ctx.quadraticCurveTo(cx, cy, nx, ny);
      x = nx;
      y = ny;
    }
    ctx.strokeStyle =
      v % 4 === 0
        ? palette.marbleRose
        : palette.marbleVein;
    ctx.globalAlpha = 0.14 + (v % 3) * 0.06;
    ctx.lineWidth = 1 + (v % 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Pietra Dura floral band motif
  for (let i = 0; i < 12; i++) {
    const cx = (i + 0.5) * (size / 12);
    const cy = size * 0.5;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = palette.gold ? '#b7894a' : '#c89b62';
    ctx.globalAlpha = 0.22;
    ctx.lineWidth = 1.4;
    for (let p = 0; p < 6; p++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.ellipse(0, 10, 3.5, 9, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }
  ctx.globalAlpha = 1;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  for (let i = 0; i < 180; i++) {
    bCtx.strokeStyle =
      Math.random() > 0.5 ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.16)';
    bCtx.lineWidth = 1 + Math.random() * 2;
    bCtx.beginPath();
    const x = Math.random() * size;
    const y = Math.random() * size;
    bCtx.moveTo(x, y);
    bCtx.lineTo(x + (Math.random() - 0.5) * 100, y + (Math.random() - 0.5) * 100);
    bCtx.stroke();
  }

  const map = new THREE.CanvasTexture(albedoCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  return { map, bumpMap };
}

function createWaterNormalTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const nx =
        0.5 +
        0.45 *
          Math.sin((x / size) * Math.PI * 12 + Math.cos((y / size) * Math.PI * 4));
      const ny =
        0.5 +
        0.45 *
          Math.cos((y / size) * Math.PI * 10 + Math.sin((x / size) * Math.PI * 5));
      img.data[idx] = nx * 255;
      img.data[idx + 1] = ny * 255;
      img.data[idx + 2] = 220;
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  return tex;
}

function buildMonument(materials) {
  const root = new THREE.Group();

  // 1. Wide stepped Makrana marble plinth
  const plinth1 = new THREE.Mesh(
    new THREE.BoxGeometry(6.6, 0.28, 6.6),
    materials.marble
  );
  plinth1.position.y = 0.14;
  plinth1.castShadow = true;
  plinth1.receiveShadow = true;
  root.add(plinth1);

  const plinth2 = new THREE.Mesh(
    new THREE.BoxGeometry(5.7, 0.22, 5.7),
    materials.marbleDark
  );
  plinth2.position.y = 0.39;
  plinth2.castShadow = true;
  plinth2.receiveShadow = true;
  root.add(plinth2);

  // 2. Main Chamfered Mausoleum Core
  const mainBody = new THREE.Mesh(
    new THREE.BoxGeometry(3.25, 2.75, 3.25),
    materials.marble
  );
  mainBody.position.y = 1.87;
  mainBody.castShadow = true;
  mainBody.receiveShadow = true;
  root.add(mainBody);

  // 3. Grand Pishtaq (Central Arch Frame) on all 4 sides
  const pishtaqGeo = new THREE.BoxGeometry(1.65, 3.1, 0.26);
  const pishtaqPositions = [
    [0, 2.05, 1.63, 0],
    [0, 2.05, -1.63, 0],
    [1.63, 2.05, 0, Math.PI / 2],
    [-1.63, 2.05, 0, Math.PI / 2]
  ];

  pishtaqPositions.forEach(([x, y, z, ry]) => {
    const frame = new THREE.Mesh(pishtaqGeo, materials.marbleBright);
    frame.position.set(x, y, z);
    frame.rotation.y = ry;
    frame.castShadow = true;
    root.add(frame);

    // Dark vaulted arch recess
    const archRecess = new THREE.Mesh(
      new THREE.BoxGeometry(0.86, 1.85, 0.1),
      materials.darkVault
    );
    archRecess.position.set(
      x + (ry ? Math.sign(x) * 0.12 : 0),
      y - 0.08,
      z + (ry ? 0 : Math.sign(z) * 0.12)
    );
    archRecess.rotation.y = ry;
    root.add(archRecess);

    // Warm glowing inner niche portal
    const portalGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(0.56, 1.3),
      materials.interiorGlow
    );
    portalGlow.position.set(
      x + (ry ? Math.sign(x) * 0.18 : 0),
      y - 0.15,
      z + (ry ? 0 : Math.sign(z) * 0.18)
    );
    portalGlow.rotation.y = ry;
    root.add(portalGlow);
  });

  // 4. Ornamental Cornice & Parapet
  const cornice = new THREE.Mesh(
    new THREE.BoxGeometry(3.48, 0.16, 3.48),
    materials.marbleDark
  );
  cornice.position.y = 3.3;
  cornice.castShadow = true;
  root.add(cornice);

  // 5. High-Resolution Lathe Onion Dome (Gumbad)
  const domePoints = [];
  const steps = 48;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const angle = t * Math.PI;
    const radius =
      Math.sin(angle) *
      (0.92 +
        0.24 * Math.pow(Math.sin(angle), 3) -
        0.14 * Math.pow(t, 2));
    const y = 3.38 + Math.sin(angle * 0.5) * 1.55 + t * 0.65;
    domePoints.push(new THREE.Vector2(Math.max(radius, 0.02), y));
  }

  const domeGeo = new THREE.LatheGeometry(domePoints, 72);
  const dome = new THREE.Mesh(domeGeo, materials.marbleBright);
  dome.castShadow = true;
  dome.receiveShadow = true;
  root.add(dome);

  // Inverted Lotus Base & Golden Finial Spire
  const lotusBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.95, 1.04, 0.16, 48),
    materials.marbleDark
  );
  lotusBase.position.y = 3.42;
  root.add(lotusBase);

  const spireBase = new THREE.Mesh(
    new THREE.SphereGeometry(0.12, 24, 24),
    materials.gold
  );
  spireBase.position.y = 5.64;
  root.add(spireBase);

  const spireRod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.04, 0.55, 16),
    materials.gold
  );
  spireRod.position.y = 5.95;
  root.add(spireRod);

  const crescent = new THREE.Mesh(
    new THREE.TorusGeometry(0.11, 0.018, 12, 28, Math.PI * 1.35),
    materials.gold
  );
  crescent.position.y = 6.22;
  crescent.rotation.z = -Math.PI * 0.45;
  root.add(crescent);

  // 6. Four Roof Chhatris (Domed Kiosks)
  const chhatriOffsets = [
    [1.18, 1.18],
    [-1.18, 1.18],
    [1.18, -1.18],
    [-1.18, -1.18]
  ];

  chhatriOffsets.forEach(([cx, cz]) => {
    const kioskGroup = new THREE.Group();
    kioskGroup.position.set(cx, 3.38, cz);

    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(0.34, 0.38, 0.12, 24),
      materials.marbleDark
    );
    kioskGroup.add(base);

    for (let c = 0; c < 6; c++) {
      const colAngle = (c / 6) * Math.PI * 2;
      const col = new THREE.Mesh(
        new THREE.CylinderGeometry(0.025, 0.025, 0.46, 10),
        materials.marbleBright
      );
      col.position.set(
        Math.cos(colAngle) * 0.24,
        0.29,
        Math.sin(colAngle) * 0.24
      );
      kioskGroup.add(col);
    }

    const cap = new THREE.Mesh(
      new THREE.ConeGeometry(0.31, 0.34, 24),
      materials.marbleBright
    );
    cap.position.y = 0.68;
    kioskGroup.add(cap);

    const miniFinial = new THREE.Mesh(
      new THREE.ConeGeometry(0.03, 0.18, 12),
      materials.gold
    );
    miniFinial.position.y = 0.92;
    kioskGroup.add(miniFinial);

    root.add(kioskGroup);
  });

  // 7. Four Tapered Minarets at Plinth Corners
  const minaretCorners = [
    [2.95, 2.95],
    [-2.95, 2.95],
    [2.95, -2.95],
    [-2.95, -2.95]
  ];

  minaretCorners.forEach(([mx, mz]) => {
    const mGroup = new THREE.Group();
    mGroup.position.set(mx, 0.22, mz);

    const shaft1 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.19, 0.24, 1.75, 32),
      materials.marble
    );
    shaft1.position.y = 0.88;
    shaft1.castShadow = true;
    mGroup.add(shaft1);

    const balcony1 = new THREE.Mesh(
      new THREE.TorusGeometry(0.23, 0.035, 12, 32),
      materials.marbleDark
    );
    balcony1.position.y = 1.78;
    balcony1.rotation.x = Math.PI / 2;
    mGroup.add(balcony1);

    const shaft2 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.19, 1.25, 32),
      materials.marble
    );
    shaft2.position.y = 2.42;
    shaft2.castShadow = true;
    mGroup.add(shaft2);

    const balcony2 = new THREE.Mesh(
      new THREE.TorusGeometry(0.18, 0.028, 12, 32),
      materials.marbleDark
    );
    balcony2.position.y = 3.06;
    balcony2.rotation.x = Math.PI / 2;
    mGroup.add(balcony2);

    const crown = new THREE.Mesh(
      new THREE.ConeGeometry(0.19, 0.42, 28),
      materials.marbleBright
    );
    crown.position.y = 3.3;
    mGroup.add(crown);

    const finial = new THREE.Mesh(
      new THREE.ConeGeometry(0.025, 0.22, 12),
      materials.gold
    );
    finial.position.y = 3.6;
    mGroup.add(finial);

    root.add(mGroup);
  });

  return root;
}

export default function TajMonument3D({ mode = 'awake', scrollProgressRef }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch {
      return;
    }

    const isMobile = window.matchMedia('(max-width: 820px)').matches;
    const palette = PALETTES[mode] || PALETTES.awake;

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2)
    );
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(palette.fog, 0.034);

    const camera = new THREE.PerspectiveCamera(
      isMobile ? 44 : 37,
      container.clientWidth / container.clientHeight,
      0.1,
      140
    );

    // Initial cinematic framing
    const baseCamPos = {
      x: isMobile ? 0.2 : 1.35,
      y: isMobile ? 2.35 : 2.55,
      z: isMobile ? 14.2 : 11.6
    };
    camera.position.set(baseCamPos.x, baseCamPos.y, baseCamPos.z);

    const lookTarget = new THREE.Vector3(0, 2.35, 0);

    // PBR Marble Material Set
    const { map, bumpMap } = createMarbleTextures(palette);

    const materials = {
      marble: new THREE.MeshStandardMaterial({
        map,
        bumpMap,
        bumpScale: 0.035,
        color: 0xffffff,
        roughness: 0.28,
        metalness: 0.06,
        envMapIntensity: 1.1
      }),
      marbleBright: new THREE.MeshStandardMaterial({
        map,
        bumpMap,
        bumpScale: 0.04,
        color: 0xfffbf2,
        roughness: 0.22,
        metalness: 0.08
      }),
      marbleDark: new THREE.MeshStandardMaterial({
        color: new THREE.Color(palette.marbleVein),
        roughness: 0.42,
        metalness: 0.12
      }),
      darkVault: new THREE.MeshStandardMaterial({
        color: 0x161419,
        roughness: 0.85,
        metalness: 0.1
      }),
      gold: new THREE.MeshStandardMaterial({
        color: palette.gold,
        metalness: 0.95,
        roughness: 0.16
      }),
      interiorGlow: new THREE.MeshBasicMaterial({
        color: palette.interiorGlow,
        transparent: true,
        opacity: 0.88
      })
    };

    const monument = buildMonument(materials);
    scene.add(monument);

    // Reflecting Water Basin (Taj Yamuna / Charbagh Pool)
    const waterNormal = createWaterNormalTexture();
    const waterGeo = new THREE.PlaneGeometry(36, 36, 48, 48);
    const waterMat = new THREE.MeshPhysicalMaterial({
      color: palette.water,
      metalness: 0.92,
      roughness: 0.08,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      normalMap: waterNormal,
      normalScale: new THREE.Vector2(0.18, 0.18),
      transparent: true,
      opacity: 0.92
    });
    const water = new THREE.Mesh(waterGeo, waterMat);
    water.rotation.x = -Math.PI / 2;
    water.position.y = 0.01;
    water.receiveShadow = true;
    scene.add(water);

    // Inner Reflecting Pool Border
    const poolRim = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.06, 10.5),
      materials.marbleDark
    );
    poolRim.position.set(0, 0.04, 7.6);
    scene.add(poolRim);

    const poolMirror = new THREE.Mesh(
      new THREE.PlaneGeometry(2.72, 10.1),
      new THREE.MeshPhysicalMaterial({
        color: 0x0a1018,
        metalness: 0.98,
        roughness: 0.03,
        clearcoat: 1
      })
    );
    poolMirror.rotation.x = -Math.PI / 2;
    poolMirror.position.set(0, 0.075, 7.6);
    scene.add(poolMirror);

    // Golden Hour Lighting Rig
    scene.add(new THREE.HemisphereLight(palette.keyLight, 0x10131d, 0.65));

    const keyLight = new THREE.DirectionalLight(palette.keyLight, 2.85);
    keyLight.position.set(7.5, 11.5, 8.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(isMobile ? 1024 : 2048, isMobile ? 1024 : 2048);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 35;
    keyLight.shadow.camera.left = -9;
    keyLight.shadow.camera.right = 9;
    keyLight.shadow.camera.top = 11;
    keyLight.shadow.camera.bottom = -6;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(palette.rimLight, 1.7);
    rimLight.position.set(-8, 5.5, -7);
    scene.add(rimLight);

    const domeWarmLight = new THREE.PointLight(palette.interiorGlow, 4.2, 12);
    domeWarmLight.position.set(0, 2.8, 2.2);
    scene.add(domeWarmLight);

    // Volumetric Light Ray Planes
    const rayGroup = new THREE.Group();
    const rayMat = new THREE.MeshBasicMaterial({
      color: palette.ray,
      transparent: true,
      opacity: 0.06,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    for (let i = 0; i < 4; i++) {
      const ray = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 12), rayMat);
      ray.position.set(-2.5 + i * 1.7, 5.2, -2.2 + i * 0.8);
      ray.rotation.z = -0.42 + i * 0.24;
      ray.rotation.y = 0.35;
      rayGroup.add(ray);
    }
    scene.add(rayGroup);

    // Atmospheric Golden Dust Motes
    const dustCount = isMobile ? 80 : 190;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 18;
      dustPositions[i * 3 + 1] = Math.random() * 9;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 1.5;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(dustPositions, 3)
    );
    const dustMat = new THREE.PointsMaterial({
      color: palette.dust,
      size: 0.055,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    // Pointer & Scroll Choreography
    const pointer = { x: 0, y: 0 };
    const smoothPointer = { x: 0, y: 0 };
    let scrollProgress = 0;

    const onPointerMove = (e) => {
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      const cy = e.touches ? e.touches[0].clientY : e.clientY;
      pointer.x = (cx / window.innerWidth - 0.5) * 2;
      pointer.y = (cy / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    // GSAP ScrollTrigger camera choreography across the Hero viewport
    const triggerEl = container.closest('section') || container;
    const ctx = gsap.context(() => {
      gsap.to(
        {},
        {
          scrollTrigger: {
            trigger: triggerEl,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.1,
            onUpdate: (self) => {
              scrollProgress = self.progress;
              if (scrollProgressRef) {
                scrollProgressRef.current = scrollProgress;
              }
            }
          }
        }
      );
    }, container);

    const clock = new THREE.Clock();
    let raf;

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      smoothPointer.x += (pointer.x - smoothPointer.x) * 0.05;
      smoothPointer.y += (pointer.y - smoothPointer.y) * 0.05;

      // Scroll-driven camera dolly + crane rise
      const p = scrollProgress;
      const targetX =
        baseCamPos.x + p * (isMobile ? 2.1 : 4.2) + smoothPointer.x * 0.45;
      const targetY =
        baseCamPos.y + p * 1.35 - smoothPointer.y * 0.28;
      const targetZ =
        baseCamPos.z - p * (isMobile ? 1.6 : 2.8);

      camera.position.x += (targetX - camera.position.x) * 0.065;
      camera.position.y += (targetY - camera.position.y) * 0.065;
      camera.position.z += (targetZ - camera.position.z) * 0.065;

      lookTarget.x += (-p * 0.4 - camera.position.x * 0.04 - lookTarget.x) * 0.05;
      lookTarget.y += (2.25 + Math.sin(t * 0.45) * 0.08 - lookTarget.y) * 0.06;
      camera.lookAt(lookTarget);

      // Subtle breathing monument rotation
      monument.rotation.y = Math.sin(t * 0.18) * 0.045;

      // Water ripple animation
      waterNormal.offset.x = t * 0.015;
      waterNormal.offset.y = t * 0.01;

      // Floating dust drift
      dust.rotation.y = t * 0.015;
      dust.position.y = Math.sin(t * 0.4) * 0.12;

      // Gentle volumetric ray shimmer
      rayMat.opacity = 0.052 + Math.sin(t * 0.9) * 0.018;
      domeWarmLight.intensity = 4.0 + Math.sin(t * 1.4) * 0.45;

      renderer.render(scene, camera);
    };

    animate();

    const onResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      map.dispose();
      bumpMap.dispose();
      waterNormal.dispose();
      waterGeo.dispose();
      waterMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mode, scrollProgressRef]);

  return (
    <div
      ref={mountRef}
      className="monument-canvas"
      aria-label="Cinematic 3D Mughal Marble Monument"
    />
  );
}
```

---

11. src/components/HeroCinematic.jsx

```jsx
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import TajMonument3D from './TajMonument3D';
import { scrollToTarget } from '../lib/lenis';

export default function HeroCinematic({
  mode,
  onToggleDream,
  activeDestination
}) {
  const heroRef = useRef(null);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.25 });

      tl.from('.hero-line-inner', {
        yPercent: 115,
        duration: 1.25,
        ease: 'power4.out',
        stagger: 0.12
      })
        .from(
          '.hero-telemetry',
          { opacity: 0, y: 20, duration: 0.9, ease: 'power3.out' },
          '-=0.8'
        )
        .from(
          '.hero-editorial-note',
          { opacity: 0, y: 24, duration: 0.9, ease: 'power3.out' },
          '-=0.65'
        )
        .from(
          '.hero-caption-bar',
          { opacity: 0, duration: 0.8, ease: 'power2.out' },
          '-=0.5'
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} id="top" className="hero-cinematic">
      <div className="hero-canvas-layer">
        <TajMonument3D mode={mode} scrollProgressRef={scrollProgressRef} />
      </div>

      <div className="hero-vignette" aria-hidden="true" />

      <div className="hero-overlay">
        <div className="hero-top-telemetry hero-telemetry">
          <div className="telemetry-block">
            <span className="mono-tag">CHAPTER 01 / MONUMENT</span>
            <span className="telemetry-val">
              {activeDestination.lat.toFixed(4)}° N ·{' '}
              {activeDestination.lon.toFixed(4)}° E
            </span>
          </div>
          <div className="telemetry-block telemetry-block--right">
            <span className="mono-tag">ARCHITECTURE ARCHIVE</span>
            <span className="telemetry-val">
              MAKRANA MARBLE · PIETRA DURA · 1632
            </span>
          </div>
        </div>

        <div className="hero-main-copy">
          <h1 className="hero-display">
            <span className="hero-line">
              <span className="hero-line-inner">Explore</span>
            </span>
            <span className="hero-line hero-line--indent">
              <span className="hero-line-inner">
                <em>Bharat</em>
              </span>
            </span>
            <span className="hero-line hero-line--small">
              <span className="hero-line-inner">
                The Living Architectural Atlas
              </span>
            </span>
          </h1>

          <div className="hero-editorial-note">
            <p>
              Six cultural coordinates spanning marble sanctuaries, desert
              fortresses, teak backwaters, and high Himalayan passes—rendered
              in real-time light and scroll-driven camera choreography.
            </p>

            <div className="hero-cta-row">
              <button
                type="button"
                className="btn-architectural"
                onClick={() => scrollToTarget('#atlas')}
                data-cursor="ENTER"
              >
                <span>Enter 3D Atlas</span>
                <span className="btn-arrow">↓</span>
              </button>

              <button
                type="button"
                className="btn-outline"
                onClick={onToggleDream}
                data-cursor="ATMOSPHERE"
              >
                {mode === 'dream'
                  ? 'Switch to Awake Daylight'
                  : 'Enter Midnight Dream'}
              </button>
            </div>
          </div>
        </div>

        <div className="hero-caption-bar hero-caption-bar--bottom">
          <div className="hero-feature-pill">
            <span className="feature-dot" />
            <span className="mono-tag">FEATURED COORDINATE</span>
            <span className="feature-name">{activeDestination.name}</span>
            <span className="feature-sub">— {activeDestination.tag}</span>
          </div>

          <div className="hero-scroll-hint">
            <span className="mono-tag">SCROLL TO DOLLY CAMERA</span>
            <span className="scroll-line" />
          </div>
        </div>
      </div>
    </section>
  );
}
```

---

12. src/components/IndiaTerrain3D.jsx

Replaces the crude globe with a high-detail extruded 3D Topographic India Relief Map with stacked contour elevation slabs, brushed bronze/gold bevels, armillary meridian rings, vertical coordinate pins, and drag-orbit interaction.

```jsx
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Detailed polygon tracing India's mainland silhouette (lat, lon)
const INDIA_POLY = [
  [34.6, 74.2], [34.1, 75.6], [33.2, 76.8], [32.4, 78.6], [31.0, 79.8],
  [30.2, 81.1], [28.8, 82.6], [27.6, 85.2], [27.8, 88.4], [28.3, 91.8],
  [28.2, 94.6], [27.5, 96.8], [26.4, 96.2], [25.2, 94.8], [23.8, 93.4],
  [22.6, 92.8], [21.8, 92.2], [22.8, 90.2], [21.6, 88.2], [20.4, 86.8],
  [18.6, 84.6], [16.8, 82.4], [14.8, 80.4], [12.6, 80.2], [10.2, 79.6],
  [8.2, 77.5], [9.2, 76.2], [11.8, 75.0], [14.6, 74.2], [17.4, 73.4],
  [19.8, 72.8], [21.4, 72.5], [22.4, 69.4], [23.4, 68.4], [24.6, 70.6],
  [26.8, 70.8], [28.6, 70.4], [30.2, 72.2], [31.8, 74.0], [33.4, 74.2]
];

const PROJ_SCALE = 0.125;

function projectLatLon(lat, lon, yOffset = 0) {
  const x = (lon - 82.2) * PROJ_SCALE;
  const z = -(lat - 22.0) * PROJ_SCALE;
  return new THREE.Vector3(x, yOffset, z);
}

export default function IndiaTerrain3D({
  destinations,
  activeIndex,
  onSelect,
  mode = 'awake'
}) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2)
    );
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, isMobile ? 4.8 : 4.1, isMobile ? 6.6 : 5.6);
    camera.lookAt(0, 0.1, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.55));

    const keyLight = new THREE.DirectionalLight(
      mode === 'retro' ? 0xffb878 : 0xffe2b8,
      2.3
    );
    keyLight.position.set(4, 7, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(
      mode === 'dream' ? 0x6c9eff : 0xd8a25e,
      3.5,
      14
    );
    rimLight.position.set(-4, 2.5, -3);
    scene.add(rimLight);

    const world = new THREE.Group();
    scene.add(world);

    // Build India Shape
    const shape = new THREE.Shape();
    INDIA_POLY.forEach(([lat, lon], idx) => {
      const p = projectLatLon(lat, lon);
      if (idx === 0) shape.moveTo(p.x, -p.z);
      else shape.lineTo(p.x, -p.z);
    });
    shape.closePath();

    // Extruded Base Relief Slab
    const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.035,
      bevelSegments: 4
    });
    extrudeGeo.rotateX(-Math.PI / 2);

    const baseMat = new THREE.MeshPhysicalMaterial({
      color: mode === 'retro' ? 0xc85c32 : mode === 'dream' ? 0x25314d : 0x1e222d,
      metalness: 0.72,
      roughness: 0.32,
      clearcoat: 0.4
    });
    const baseMesh = new THREE.Mesh(extrudeGeo, baseMat);
    baseMesh.position.y = -0.14;
    world.add(baseMesh);

    // Stacked Topographic Contour Layers
    const layerCount = 4;
    for (let l = 1; l <= layerCount; l++) {
      const scale = 1 - l * 0.075;
      const layerGeo = new THREE.ExtrudeGeometry(shape, {
        depth: 0.025,
        bevelEnabled: false
      });
      layerGeo.rotateX(-Math.PI / 2);
      layerGeo.scale(scale, 1, scale);

      const layerMat = new THREE.MeshStandardMaterial({
        color:
          l === layerCount
            ? 0xd8a25e
            : mode === 'dream'
            ? 0x3a4e7a
            : mode === 'retro'
            ? 0xd96b3c
            : 0x333847,
        metalness: 0.85,
        roughness: 0.26,
        transparent: true,
        opacity: 0.82
      });
      const layerMesh = new THREE.Mesh(layerGeo, layerMat);
      layerMesh.position.y = -0.1 + l * 0.035;
      world.add(layerMesh);
    }

    // Glowing Coastal Outline Curve
    const outlinePts = INDIA_POLY.map(([lat, lon]) =>
      projectLatLon(lat, lon, 0.09)
    );
    const outlineGeo = new THREE.BufferGeometry().setFromPoints(outlinePts);
    const outlineMat = new THREE.LineBasicMaterial({
      color: 0xffc982
    });
    world.add(new THREE.Line(outlineGeo, outlineMat));

    // Armillary Meridian & Latitude Rings
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xd8a25e,
      metalness: 0.95,
      roughness: 0.18,
      transparent: true,
      opacity: 0.45
    });

    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.55, 0.012, 12, 120),
      ringMat
    );
    outerRing.rotation.x = Math.PI / 2;
    outerRing.position.y = -0.05;
    world.add(outerRing);

    const equatorRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.85, 0.008, 12, 120),
      ringMat
    );
    equatorRing.rotation.x = Math.PI / 2.15;
    world.add(equatorRing);

    // Destination 3D Light Beacons
    const markers = destinations.map((dest, idx) => {
      const pos = projectLatLon(dest.lat, dest.lon, 0.14);
      const group = new THREE.Group();
      group.position.copy(pos);

      const isActive = idx === activeIndex;
      const pinMat = new THREE.MeshBasicMaterial({
        color: isActive ? 0xffffff : 0xffa64d
      });

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 16), pinMat);
      head.position.y = isActive ? 0.34 : 0.18;
      group.add(head);

      const beam = new THREE.Mesh(
        new THREE.CylinderGeometry(
          isActive ? 0.014 : 0.008,
          isActive ? 0.014 : 0.008,
          isActive ? 0.34 : 0.18,
          10
        ),
        pinMat
      );
      beam.position.y = isActive ? 0.17 : 0.09;
      group.add(beam);

      group.userData.index = idx;
      group.userData.head = head;
      world.add(group);
      return group;
    });

    // Drag Interaction
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = -0.18;
    let targetRotX = 0.08;

    const onPointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;

      targetRotY += dx * 0.007;
      targetRotX = Math.max(
        -0.35,
        Math.min(0.65, targetRotX + dy * 0.005)
      );
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.style.cursor = 'grab';
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    world.rotation.y = targetRotY;
    world.rotation.x = targetRotX;

    let raf;
    const animate = () => {
      raf = requestAnimationFrame(animate);

      world.rotation.y += (targetRotY - world.rotation.y) * 0.08;
      world.rotation.x += (targetRotX - world.rotation.x) * 0.08;

      markers.forEach((g, idx) => {
        const head = g.userData.head;
        if (idx === activeIndex) {
          const pulse = 1.25 + Math.sin(performance.now() * 0.006) * 0.25;
          head.scale.setScalar(pulse);
        } else {
          head.scale.setScalar(1);
        }
      });

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      extrudeGeo.dispose();
      baseMat.dispose();
      outlineGeo.dispose();
      outlineMat.dispose();
      if (container.contains(dom)) container.removeChild(dom);
    };
  }, [destinations, activeIndex, onSelect, mode]);

  return (
    <div className="terrain-stage">
      <div ref={mountRef} className="terrain-canvas" />
      <div className="terrain-hud">
        <span className="mono-tag">3D TOPOGRAPHIC RELIEF · DRAG TO ORBIT</span>
        <span className="mono-tag">LOCKED 22.0°N · 78.0°E</span>
      </div>
    </div>
  );
}
```

---

13. src/components/AtlasSection.jsx

```jsx
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DESTINATIONS } from '../data/bharat';
import IndiaTerrain3D from './IndiaTerrain3D';

gsap.registerPlugin(ScrollTrigger);

export default function AtlasSection({
  activeIndex,
  setActiveIndex,
  itinerary,
  toggleItinerary,
  mode
}) {
  const sectionRef = useRef(null);
  const active = DESTINATIONS[activeIndex];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.atlas-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 55, opacity: 0, clipPath: 'inset(0 0 100% 0)' },
          {
            y: 0,
            opacity: 1,
            clipPath: 'inset(0 0 0% 0)',
            duration: 1.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="atlas" className="editorial-section atlas-section">
      <div className="section-header-grid atlas-reveal">
        <span className="mono-tag">02 / GEOGRAPHIC ATLAS</span>
        <h2 className="editorial-heading">
          Topography of <em>Bharat</em>
        </h2>
        <p className="section-lede">
          Rotate the extruded relief map to inspect elevations and select a
          coordinate pin. Each chapter reveals architecture, climate, and
          cultural routes.
        </p>
      </div>

      {/* 3D Topographic Relief + Focus Panel */}
      <div className="atlas-top-grid atlas-reveal">
        <div className="atlas-3d-column">
          <IndiaTerrain3D
            destinations={DESTINATIONS}
            activeIndex={activeIndex}
            onSelect={setActiveIndex}
            mode={mode}
          />
        </div>

        <div className="atlas-focus-column">
          <div className="focus-index-row">
            <span className="mono-tag">COORDINATE {active.id}</span>
            <span className="mono-tag">{active.era}</span>
          </div>

          <h3 className="focus-title">{active.name}</h3>
          <p className="focus-subtitle">{active.subtitle}</p>

          <div className="focus-specs">
            <div>
              <span className="mono-tag">REGION</span>
              <strong>{active.region}</strong>
            </div>
            <div>
              <span className="mono-tag">ELEVATION</span>
              <strong>{active.elevation}</strong>
            </div>
            <div>
              <span className="mono-tag">MATERIAL / TAG</span>
              <strong>{active.tag}</strong>
            </div>
          </div>

          <p className="focus-summary">{active.summary}</p>
          <p className="focus-stays">{active.stays}</p>

          <button
            type="button"
            className="btn-architectural btn-architectural--full"
            onClick={() => toggleItinerary(active.id)}
            data-cursor="ROUTE"
          >
            <span>
              {itinerary.includes(active.id)
                ? '✓ Added to Route Planner'
                : '+ Add Coordinate to Route'}
            </span>
            <span className="btn-arrow">→</span>
          </button>
        </div>
      </div>

      {/* Numbered Editorial Destination Table */}
      <div className="atlas-table atlas-reveal">
        {DESTINATIONS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            className={`atlas-row ${idx === activeIndex ? 'is-active' : ''}`}
            onClick={() => setActiveIndex(idx)}
            onMouseEnter={() => setActiveIndex(idx)}
            data-cursor="VIEW"
          >
            <span className="atlas-row-id">{item.id}</span>
            <span className="atlas-row-name">{item.name}</span>
            <span className="atlas-row-region">{item.region}</span>
            <span className="atlas-row-era">{item.era}</span>
            <span className="atlas-row-tag">{item.tag}</span>
          </button>
        ))}
      </div>

      {/* Split Editorial Feature Spread */}
      <div className="atlas-spread atlas-reveal">
        <div className="spread-image-frame">
          <img
            key={active.id}
            src={active.image}
            alt={active.name}
            loading="lazy"
          />
          <div className="spread-caption">
            <span className="mono-tag">ARCHIVE PLATE {active.id}</span>
            <span>{active.region}</span>
          </div>
        </div>

        <div className="spread-secondary">
          <img
            key={active.detailImage}
            src={active.detailImage}
            alt={`${active.name} detail`}
            loading="lazy"
          />
          <div className="spread-detail-copy">
            <span className="mono-tag">FIELD NOTE</span>
            <p>
              {active.subtitle} — curated for slow architectural observation and
              private access.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
```

---

14. src/components/ExperiencesSection.jsx

```jsx
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPERIENCES } from '../data/bharat';

gsap.registerPlugin(ScrollTrigger);

export default function ExperiencesSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.exp-chapter-card').forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 70, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        const img = card.querySelector('img');
        if (img) {
          gsap.to(img, {
            yPercent: -8,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true
            }
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="experiences" className="editorial-section exp-section">
      <div className="section-header-grid">
        <span className="mono-tag">03 / EXPEDITIONS & FORMATS</span>
        <h2 className="editorial-heading">
          Curated <em>Journeys</em>
        </h2>
        <p className="section-lede">
          Four distinct modes of travel built around architecture, altitude,
          waterways, and living ritual traditions.
        </p>
      </div>

      <div className="exp-editorial-stack">
        {EXPERIENCES.map((exp, idx) => (
          <article
            key={exp.code}
            className={`exp-chapter-card ${
              idx % 2 === 1 ? 'exp-chapter-card--reverse' : ''
            }`}
          >
            <div className="exp-media">
              <img src={exp.image} alt={exp.title} loading="lazy" />
              <span className="exp-code-badge">{exp.code}</span>
            </div>

            <div className="exp-copy">
              <div className="exp-meta-row">
                <span className="mono-tag">{exp.chapter}</span>
                <span className="mono-tag">{exp.duration}</span>
              </div>
              <h3>{exp.title}</h3>
              <p className="exp-location">{exp.location}</p>
              <p className="exp-description">{exp.description}</p>
              <div className="exp-footer-line">
                <span className="mono-tag">PRIVATE ITINERARY AVAILABLE</span>
                <span className="exp-arrow">↗</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
```

---

15. src/components/FoodFestivalsSection.jsx

```jsx
import { FOOD_FESTIVALS } from '../data/bharat';

export default function FoodFestivalsSection() {
  return (
    <section id="food" className="editorial-section food-section">
      <div className="section-header-grid">
        <span className="mono-tag">04 / VYANJAN & UTSAV</span>
        <h2 className="editorial-heading">
          Cuisine & <em>Ritual</em>
        </h2>
        <p className="section-lede">
          Regional kitchens and seasonal festivals documented across clay-pot
          cooking, banana-leaf feasts, and highland drum rituals.
        </p>
      </div>

      <div className="food-editorial-grid">
        {FOOD_FESTIVALS.map((item) => (
          <article key={item.index} className="food-plate-card">
            <div className="food-plate-media">
              <img src={item.image} alt={item.title} loading="lazy" />
              <span className="food-plate-index">{item.index}</span>
            </div>
            <div className="food-plate-body">
              <div className="food-meta-row">
                <span className="mono-tag">{item.category}</span>
                <span className="mono-tag">{item.region}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.note}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
```

---

16. src/components/PlannerSection.jsx

```jsx
import { DESTINATIONS } from '../data/bharat';

export default function PlannerSection({ itinerary, onRemove }) {
  const selected = itinerary
    .map((id) => DESTINATIONS.find((d) => d.id === id))
    .filter(Boolean);

  const totalDays = selected.reduce((sum, d) => sum + (d.days || 0), 0);

  return (
    <section id="planner" className="editorial-section planner-section">
      <div className="section-header-grid">
        <span className="mono-tag">05 / ROUTE COMPOSER</span>
        <h2 className="editorial-heading">
          Expedition <em>Planner</em>
        </h2>
        <p className="section-lede">
          Your selected coordinates assemble into a continuous overland route
          with estimated nights and cultural transitions.
        </p>
      </div>

      <div className="planner-board">
        <div className="planner-summary-col">
          <div className="planner-metrics">
            <div>
              <span className="mono-tag">STOPS SELECTED</span>
              <strong>{String(selected.length).padStart(2, '0')}</strong>
            </div>
            <div>
              <span className="mono-tag">ESTIMATED DURATION</span>
              <strong>{totalDays} DAYS</strong>
            </div>
            <div>
              <span className="mono-tag">STATUS</span>
              <strong>{selected.length > 0 ? 'READY' : 'EMPTY'}</strong>
            </div>
          </div>

          <div className="planner-route-chips">
            {selected.length === 0 ? (
              <p className="planner-empty-note">
                No coordinates selected. Add destinations from the Atlas above
                to build your Bharat route.
              </p>
            ) : (
              selected.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className="route-chip"
                  onClick={() => onRemove(item.id)}
                  data-cursor="REMOVE"
                >
                  <span className="mono-tag">STOP 0{idx + 1}</span>
                  <span className="route-chip-name">
                    {item.name} ({item.days}D)
                  </span>
                  <span className="route-chip-x">×</span>
                </button>
              ))
            )}
          </div>
        </div>

        <div className="planner-route-col">
          <span className="mono-tag">CONTINUOUS VECTOR SEQUENCE</span>
          <div className="route-vector-line">
            {selected.length === 0 ? (
              <span className="mono-tag">AWAITING COORDINATES</span>
            ) : (
              selected.map((item, i) => (
                <div key={item.id} className="route-vector-step">
                  <span className="vector-dot" />
                  <span className="vector-label">
                    {item.lat.toFixed(2)}°N, {item.lon.toFixed(2)}°E —{' '}
                    <strong>{item.name}</strong>
                  </span>
                  {i < selected.length - 1 && (
                    <span className="vector-connector">↓</span>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
```

---

17. src/components/ContactSection.jsx

```jsx
import { useState } from 'react';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setNotes('');
    setTimeout(() => setSubmitted(false), 4500);
  };

  return (
    <section className="editorial-section contact-section">
      <div className="contact-grid">
        <div className="contact-editorial">
          <span className="mono-tag">06 / EXPEDITION DESK</span>
          <h2 className="editorial-heading">
            Plan a Private <em>Journey</em>
          </h2>
          <p>
            Share your preferred season, travel pace, and architectural
            interests. Our expedition desk designs custom routes across India.
          </p>
          <div className="contact-coords">
            <span className="mono-tag">DESK DIRECT</span>
            <strong>concierge@explorebharat.in</strong>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label className="mono-tag" htmlFor="name">
              FULL NAME
            </label>
            <input
              id="name"
              type="text"
              placeholder="Aarav Mehta"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-field">
            <label className="mono-tag" htmlFor="email">
              EMAIL ADDRESS
            </label>
            <input
              id="email"
              type="email"
              placeholder="aarav@studio.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-field">
            <label className="mono-tag" htmlFor="notes">
              TRAVEL NOTES / SEASON
            </label>
            <textarea
              id="notes"
              rows="3"
              placeholder="Preferred regions, month, private architectural access..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn-architectural btn-architectural--full"
            data-cursor="SEND"
          >
            <span>
              {submitted ? 'Request Logged ✓' : 'Transmit Expedition Inquiry'}
            </span>
            <span className="btn-arrow">→</span>
          </button>
        </form>
      </div>
    </section>
  );
}
```

---

18. src/components/Footer.jsx

```jsx
export default function Footer({ mode }) {
  return (
    <footer className="site-footer">
      <div className="footer-col">
        <span className="mono-tag">EXPLORE BHARAT · LIVING ATLAS</span>
        <span className="footer-note">
          Real-time 3D procedural architecture &amp; topographic relief
        </span>
      </div>

      <div className="footer-col footer-col--center">
        <span className="mono-tag">ATMOSPHERE: {mode.toUpperCase()}</span>
        <span className="footer-note">27.1751° N · 78.0421° E</span>
      </div>

      <div className="footer-col footer-col--right">
        <span className="mono-tag">MMXXVI</span>
        <span className="footer-note">INDIA</span>
      </div>
    </footer>
  );
}
```

---

19. src/App.jsx

```jsx
import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initLenis, destroyLenis } from './lib/lenis';
import { DESTINATIONS } from './data/bharat';

import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Header from './components/Header';
import HeroCinematic from './components/HeroCinematic';
import AtlasSection from './components/AtlasSection';
import ExperiencesSection from './components/ExperiencesSection';
import FoodFestivalsSection from './components/FoodFestivalsSection';
import PlannerSection from './components/PlannerSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [mode, setMode] = useState('awake');
  const [activeIndex, setActiveIndex] = useState(0);
  const [itinerary, setItinerary] = useState(['01', '03', '05']);
  const mainRef = useRef(null);

  useEffect(() => {
    initLenis();
    return () => destroyLenis();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    ScrollTrigger.refresh();

    const timer = setTimeout(() => ScrollTrigger.refresh(), 350);
    return () => clearTimeout(timer);
  }, [loaded, mode]);

  const toggleItinerary = (id) => {
    setItinerary((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const removeItinerary = (id) => {
    setItinerary((prev) => prev.filter((x) => x !== id));
  };

  const toggleDream = () => {
    setMode((prev) => (prev === 'dream' ? 'awake' : 'dream'));
  };

  return (
    <>
      <Preloader onComplete={() => setLoaded(true)} />
      <CustomCursor />

      <div
        ref={mainRef}
        className={`bharat-shell mode-${mode} ${loaded ? 'is-ready' : ''}`}
        data-mode={mode}
      >
        <Header mode={mode} setMode={setMode} />

        <main>
          <HeroCinematic
            mode={mode}
            onToggleDream={toggleDream}
            activeDestination={DESTINATIONS[activeIndex]}
          />

          <AtlasSection
            activeIndex={activeIndex}
            setActiveIndex={setActiveIndex}
            itinerary={itinerary}
            toggleItinerary={toggleItinerary}
            mode={mode}
          />

          <ExperiencesSection />

          <FoodFestivalsSection />

          <PlannerSection
            itinerary={itinerary}
            onRemove={removeItinerary}
          />

          <ContactSection />
        </main>

        <Footer mode={mode} />
      </div>
    </>
  );
}
```

---

20. src/styles.css

```css
:root {
  --bg: #07080b;
  --bg-elevated: #0d0f14;
  --fg: #f1ece4;
  --muted: #9b968e;
  --border: rgba(241, 236, 228, 0.13);
  --accent: #d8a25e;
  --accent-soft: rgba(216, 162, 94, 0.14);
  --font-sans: 'Inter Tight', system-ui, -apple-system, sans-serif;
  --font-serif: 'Cormorant Garamond', Georgia, serif;
  --font-mono: 'DM Mono', monospace;
}

.bharat-shell[data-mode='dream'] {
  --bg: #04060d;
  --bg-elevated: #090e1c;
  --fg: #e6edf8;
  --muted: #8d9bb5;
  --border: rgba(158, 192, 255, 0.18);
  --accent: #ffb454;
  --accent-soft: rgba(158, 192, 255, 0.14);
}

.bharat-shell[data-mode='retro'] {
  --bg: #120b08;
  --bg-elevated: #1b110c;
  --fg: #f5e6d0;
  --muted: #b5947a;
  --border: rgba(224, 122, 56, 0.24);
  --accent: #e07a38;
  --accent-soft: rgba(224, 122, 56, 0.16);
}

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  background: #07080b;
  scroll-behavior: smooth;
}

body {
  font-family: var(--font-sans);
  background: #07080b;
  color: var(--fg);
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}

img {
  display: block;
  max-width: 100%;
}

button,
input,
textarea {
  font: inherit;
  color: inherit;
}

/* Shell */
.bharat-shell {
  min-height: 100vh;
  background: var(--bg);
  color: var(--fg);
  transition: background 0.65s ease, color 0.65s ease;
  opacity: 0;
}

.bharat-shell.is-ready {
  opacity: 1;
  transition: opacity 0.8s ease, background 0.65s ease, color 0.65s ease;
}

.mono-tag {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted);
}

/* Custom Cursor */
.cursor-dot,
.cursor-ring {
  position: fixed;
  top: 0;
  left: 0;
  pointer-events: none;
  z-index: 9998;
  border-radius: 50%;
  display: none;
}

@media (pointer: fine) {
  .cursor-dot,
  .cursor-ring {
    display: grid;
    place-items: center;
  }
}

.cursor-dot {
  width: 5px;
  height: 5px;
  background: var(--accent);
}

.cursor-ring {
  width: 38px;
  height: 38px;
  border: 1px solid rgba(241, 236, 228, 0.35);
  transition: width 0.25s ease, height 0.25s ease, border-color 0.25s ease,
    background 0.25s ease;
}

.cursor-ring.is-active {
  width: 68px;
  height: 68px;
  border-color: var(--accent);
  background: rgba(7, 8, 11, 0.55);
}

.cursor-label {
  font-family: var(--font-mono);
  font-size: 0.56rem;
  letter-spacing: 0.1em;
  color: var(--fg);
}

/* Preloader */
.preloader {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: #07080b;
  color: #f1ece4;
  display: grid;
  place-items: center;
  overflow: hidden;
}

.preloader-content {
  position: relative;
  z-index: 2;
  width: min(88vw, 1120px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 70vh;
  transition: opacity 0.45s ease;
}

.preloader.is-leaving .preloader-content {
  opacity: 0;
}

.preloader-top-row,
.preloader-bottom-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.preloader-center {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.preloader-serif {
  font-family: var(--font-serif);
  font-size: clamp(3.8rem, 11vw, 8.5rem);
  font-weight: 400;
  line-height: 0.92;
  letter-spacing: -0.02em;
}

.preloader-sub {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  letter-spacing: 0.22em;
  color: var(--accent);
}

.preloader-bar {
  flex: 1;
  height: 1px;
  background: rgba(255, 255, 255, 0.16);
  margin-right: 1.5rem;
}

.preloader-bar span {
  display: block;
  height: 100%;
  background: var(--accent);
  transition: width 0.08s linear;
}

.preloader-curtain {
  position: absolute;
  left: 0;
  right: 0;
  height: 50%;
  background: #07080b;
  z-index: 3;
  transition: transform 0.75s cubic-bezier(0.76, 0, 0.24, 1);
}

.preloader-curtain--top {
  top: 0;
}

.preloader-curtain--bottom {
  bottom: 0;
}

.preloader.is-leaving .preloader-curtain--top {
  transform: translateY(-100%);
}

.preloader.is-leaving .preloader-curtain--bottom {
  transform: translateY(100%);
}

/* Header */
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 60;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem 2.4rem;
  border-bottom: 1px solid transparent;
  transition: background 0.4s ease, border-color 0.4s ease,
    padding 0.4s ease;
}

.site-header.is-scrolled {
  padding: 0.9rem 2.4rem;
  background: color-mix(in srgb, var(--bg) 82%, transparent);
  backdrop-filter: blur(14px);
  border-bottom-color: var(--border);
}

.brand-lockup {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  color: var(--fg);
}

.brand-symbol {
  width: 10px;
  height: 10px;
  background: var(--accent);
  transform: rotate(45deg);
}

.brand-text {
  display: flex;
  flex-direction: column;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  line-height: 1.2;
}

.brand-text small {
  font-size: 0.56rem;
  color: var(--muted);
  letter-spacing: 0.2em;
}

.desktop-nav {
  display: flex;
  gap: 2rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.desktop-nav a {
  color: var(--muted);
  text-decoration: none;
  position: relative;
  transition: color 0.25s ease;
}

.desktop-nav a:hover {
  color: var(--fg);
}

.desktop-nav a::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 0;
  height: 1px;
  background: var(--accent);
  transition: width 0.3s ease;
}

.desktop-nav a:hover::after {
  width: 100%;
}

.header-controls {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.mode-pill {
  display: flex;
  border: 1px solid var(--border);
  padding: 0.2rem;
  border-radius: 999px;
}

.mode-pill-btn {
  border: none;
  background: transparent;
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: 0.62rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 0.34rem 0.72rem;
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.25s ease;
}

.mode-pill-btn.is-active {
  background: var(--accent);
  color: #07080b;
}

.mobile-menu-btn {
  display: none;
  border: 1px solid var(--border);
  background: transparent;
  font-family: var(--font-mono);
  font-size: 0.65rem;
  letter-spacing: 0.12em;
  padding: 0.42rem 0.76rem;
  border-radius: 999px;
  cursor: pointer;
}

.mobile-index {
  position: fixed;
  inset: 0;
  background: var(--bg);
  z-index: 55;
  transform: translateY(-100%);
  transition: transform 0.45s cubic-bezier(0.76, 0, 0.24, 1);
  display: grid;
  place-items: center;
}

.mobile-index.is-open {
  transform: translateY(0);
}

.mobile-index-inner {
  width: 86vw;
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
}

.mobile-index-inner a {
  display: flex;
  align-items: baseline;
  gap: 1rem;
  text-decoration: none;
  color: var(--fg);
  border-bottom: 1px solid var(--border);
  padding-bottom: 0.8rem;
}

.mobile-link-title {
  font-family: var(--font-serif);
  font-size: 2.4rem;
  line-height: 1;
}

/* Hero Cinematic */
.hero-cinematic {
  position: relative;
  height: 100vh;
  min-height: 680px;
  max-height: 1080px;
  overflow: hidden;
  display: flex;
  align-items: stretch;
}

.hero-canvas-layer {
  position: absolute;
  inset: 0;
  z-index: 1;
}

.monument-canvas {
  width: 100%;
  height: 100%;
}

.hero-vignette {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  background: radial-gradient(
      circle at 50% 44%,
      transparent 32%,
      rgba(7, 8, 11, 0.55) 82%,
      rgba(7, 8, 11, 0.94) 100%
    ),
    linear-gradient(
      to bottom,
      rgba(7, 8, 11, 0.55) 0%,
      transparent 24%,
      transparent 68%,
      rgba(7, 8, 11, 0.88) 100%
    );
}

.hero-overlay {
  position: relative;
  z-index: 3;
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  padding: 6.5rem 2.4rem 2.2rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.hero-top-telemetry {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  border-top: 1px solid var(--border);
  padding-top: 0.9rem;
}

.telemetry-block {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.telemetry-block--right {
  text-align: right;
}

.telemetry-val {
  font-family: var(--font-mono);
  font-size: 0.74rem;
  color: var(--fg);
}

.hero-main-copy {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 2rem;
  margin-top: auto;
  margin-bottom: 1.8rem;
}

.hero-display {
  font-family: var(--font-sans);
  font-weight: 400;
  line-height: 0.9;
  letter-spacing: -0.045em;
}

.hero-line {
  display: block;
  overflow: hidden;
  font-size: clamp(3.6rem, 8.8vw, 8.4rem);
}

.hero-line--indent {
  padding-left: clamp(1.4rem, 5vw, 5.2rem);
}

.hero-line--indent em {
  font-family: var(--font-serif);
  font-style: italic;
  font-weight: 400;
  color: var(--accent);
}

.hero-line--small {
  font-family: var(--font-mono);
  font-size: clamp(0.78rem, 1.2vw, 1rem);
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted);
  margin-top: 0.9rem;
}

.hero-line-inner {
  display: inline-block;
}

.hero-editorial-note {
  max-width: 390px;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  border-left: 1px solid var(--border);
  padding-left: 1.4rem;
}

.hero-editorial-note p {
  font-size: 0.92rem;
  line-height: 1.6;
  color: var(--muted);
}

.hero-cta-row {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.btn-architectural,
.btn-outline {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.82rem 1.25rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  cursor: pointer;
  text-decoration: none;
  transition: transform 0.25s ease, background 0.25s ease, border-color 0.25s ease;
}

.btn-architectural {
  background: var(--accent);
  color: #07080b;
  border: 1px solid var(--accent);
}

.btn-architectural:hover {
  transform: translateY(-2px);
}

.btn-architectural--full {
  width: 100%;
}

.btn-outline {
  background: rgba(7, 8, 11, 0.45);
  color: var(--fg);
  border: 1px solid var(--border);
  backdrop-filter: blur(8px);
}

.btn-outline:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
}

.hero-caption-bar--bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid var(--border);
  padding-top: 0.9rem;
  gap: 1rem;
  flex-wrap: wrap;
}

.hero-feature-pill {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.feature-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
}

.feature-name {
  font-family: var(--font-serif);
  font-size: 1.15rem;
  font-style: italic;
}

.feature-sub {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--muted);
}

.hero-scroll-hint {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.scroll-line {
  width: 44px;
  height: 1px;
  background: var(--accent);
}

/* Editorial Sections */
.editorial-section {
  padding: 7rem 2.4rem;
  border-top: 1px solid var(--border);
  max-width: 1440px;
  margin: 0 auto;
}

.section-header-grid {
  display: grid;
  grid-template-columns: 220px 1fr 360px;
  gap: 2rem;
  align-items: end;
  margin-bottom: 3.8rem;
}

.editorial-heading {
  font-family: var(--font-sans);
  font-size: clamp(2.4rem, 5.2vw, 4.6rem);
  font-weight: 400;
  letter-spacing: -0.04em;
  line-height: 0.96;
}

.editorial-heading em {
  font-family: var(--font-serif);
  font-style: italic;
  color: var(--accent);
}

.section-lede {
  color: var(--muted);
  font-size: 0.94rem;
  line-height: 1.58;
}

/* Atlas Top 3D + Focus Panel */
.atlas-top-grid {
  display: grid;
  grid-template-columns: 1.35fr 1fr;
  gap: 2.4rem;
  align-items: center;
  margin-bottom: 4rem;
}

.terrain-stage {
  position: relative;
  border: 1px solid var(--border);
  background: radial-gradient(
    circle at center,
    rgba(216, 162, 94, 0.1),
    transparent 68%
  );
  overflow: hidden;
}

.terrain-canvas {
  width: 100%;
  height: 470px;
  touch-action: none;
}

.terrain-hud {
  display: flex;
  justify-content: space-between;
  padding: 0.8rem 1rem;
  border-top: 1px solid var(--border);
}

.atlas-focus-column {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  border: 1px solid var(--border);
  padding: 2rem;
  background: var(--bg-elevated);
}

.focus-index-row {
  display: flex;
  justify-content: space-between;
}

.focus-title {
  font-family: var(--font-sans);
  font-size: clamp(2rem, 3.4vw, 3rem);
  font-weight: 400;
  letter-spacing: -0.03em;
}

.focus-subtitle {
  font-family: var(--font-serif);
  font-style: italic;
  font-size: 1.25rem;
  color: var(--accent);
}

.focus-specs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.8rem;
  padding: 1rem 0;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}

.focus-specs strong {
  display: block;
  font-size: 0.84rem;
  margin-top: 0.25rem;
}

.focus-summary {
  color: var(--muted);
  line-height: 1.58;
  font-size: 0.92rem;
}

.focus-stays {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--accent);
}

/* Atlas Table */
.atlas-table {
  border-top: 1px solid var(--border);
  margin-bottom: 4rem;
}

.atlas-row {
  width: 100%;
  display: grid;
  grid-template-columns: 60px 1.5fr 1.4fr 1.4fr 1fr;
  gap: 1rem;
  align-items: baseline;
  padding: 1.15rem 0.6rem;
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--border);
  text-align: left;
  cursor: pointer;
  transition: background 0.25s ease, padding-left 0.25s ease;
}

.atlas-row.is-active,
.atlas-row:hover {
  background: var(--accent-soft);
  padding-left: 1.2rem;
}

.atlas-row-id,
.atlas-row-region,
.atlas-row-era,
.atlas-row-tag {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--muted);
}

.atlas-row-name {
  font-size: 1.2rem;
  font-weight: 500;
}

/* Atlas Spread */
.atlas-spread {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 1.6rem;
  align-items: stretch;
}

.spread-image-frame {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border: 1px solid var(--border);
}

.spread-image-frame img,
.spread-secondary img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.spread-caption {
  position: absolute;
  left: 1rem;
  right: 1rem;
  bottom: 1rem;
  display: flex;
  justify-content: space-between;
  background: rgba(7, 8, 11, 0.72);
  padding: 0.65rem 0.9rem;
  border: 1px solid var(--border);
  font-family: var(--font-mono);
  font-size: 0.7rem;
}

.spread-secondary {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--border);
}

.spread-secondary img {
  height: 68%;
}

.spread-detail-copy {
  padding: 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.spread-detail-copy p {
  color: var(--muted);
  font-size: 0.9rem;
  line-height: 1.5;
}

/* Experiences */
.exp-editorial-stack {
  display: flex;
  flex-direction: column;
  gap: 4rem;
}

.exp-chapter-card {
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  gap: 2.6rem;
  align-items: center;
}

.exp-chapter-card--reverse {
  direction: rtl;
}

.exp-chapter-card--reverse > * {
  direction: ltr;
}

.exp-media {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border: 1px solid var(--border);
}

.exp-media img {
  width: 100%;
  height: 112%;
  object-fit: cover;
}

.exp-code-badge {
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: rgba(7, 8, 11, 0.78);
  border: 1px solid var(--border);
  padding: 0.35rem 0.7rem;
  font-family: var(--font-mono);
  font-size: 0.7rem;
}

.exp-copy h3 {
  font-family: var(--font-sans);
  font-size: clamp(1.8rem, 3.2vw, 2.8rem);
  font-weight: 400;
  margin: 0.5rem 0;
}

.exp-meta-row {
  display: flex;
  justify-content: space-between;
  border-top: 1px solid var(--border);
  padding-top: 0.7rem;
}

.exp-location {
  font-family: var(--font-serif);
  font-style: italic;
  font-size: 1.15rem;
  color: var(--accent);
  margin-bottom: 0.8rem;
}

.exp-description {
  color: var(--muted);
  line-height: 1.6;
  margin-bottom: 1.4rem;
}

.exp-footer-line {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid var(--border);
  padding-top: 0.8rem;
}

/* Food & Festivals */
.food-editorial-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
}

.food-plate-card {
  border: 1px solid var(--border);
  background: var(--bg-elevated);
  overflow: hidden;
}

.food-plate-media {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.food-plate-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.7s ease;
}

.food-plate-card:hover .food-plate-media img {
  transform: scale(1.04);
}

.food-plate-index {
  position: absolute;
  top: 1rem;
  right: 1rem;
  font-family: var(--font-serif);
  font-size: 2rem;
  font-style: italic;
  background: rgba(7, 8, 11, 0.7);
  padding: 0.1rem 0.65rem;
  border: 1px solid var(--border);
}

.food-plate-body {
  padding: 1.5rem;
}

.food-meta-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.65rem;
}

.food-plate-body h3 {
  font-size: 1.5rem;
  font-weight: 400;
  margin-bottom: 0.45rem;
}

.food-plate-body p {
  color: var(--muted);
  font-size: 0.9rem;
  line-height: 1.55;
}

/* Planner */
.planner-board {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 2.4rem;
  border: 1px solid var(--border);
  padding: 2.2rem;
  background: var(--bg-elevated);
}

.planner-metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  padding-bottom: 1.4rem;
  border-bottom: 1px solid var(--border);
  margin-bottom: 1.4rem;
}

.planner-metrics strong {
  display: block;
  font-size: 1.35rem;
  font-weight: 400;
  margin-top: 0.3rem;
}

.planner-route-chips {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.planner-empty-note {
  color: var(--muted);
  font-size: 0.92rem;
}

.route-chip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.8rem 1rem;
  border: 1px solid var(--border);
  background: var(--accent-soft);
  cursor: pointer;
}

.route-chip-name {
  font-weight: 500;
}

.route-chip-x {
  font-family: var(--font-mono);
  color: var(--accent);
}

.planner-route-col {
  border-left: 1px solid var(--border);
  padding-left: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.route-vector-line {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.route-vector-step {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.vector-dot {
  width: 8px;
  height: 8px;
  background: var(--accent);
  border-radius: 50%;
}

.vector-label {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: var(--muted);
}

.vector-label strong {
  color: var(--fg);
}

.vector-connector {
  color: var(--accent);
  margin-left: 2px;
}

/* Contact */
.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: start;
}

.contact-editorial p {
  color: var(--muted);
  line-height: 1.6;
  margin-top: 1rem;
  max-width: 440px;
}

.contact-coords {
  margin-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  border: 1px solid var(--border);
  padding: 2rem;
  background: var(--bg-elevated);
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.form-field input,
.form-field textarea {
  width: 100%;
  padding: 0.75rem 0.9rem;
  background: transparent;
  border: 1px solid var(--border);
  color: var(--fg);
}

/* Footer */
.site-footer {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  padding: 2rem 2.4rem;
  border-top: 1px solid var(--border);
}

.footer-col {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.footer-col--center {
  text-align: center;
}

.footer-col--right {
  text-align: right;
}

.footer-note {
  font-size: 0.82rem;
  color: var(--muted);
}

/* Responsive Tablet & Mobile */
@media (max-width: 1024px) {
  .desktop-nav {
    display: none;
  }

  .mobile-menu-btn {
    display: inline-flex;
  }

  .site-header {
    padding: 0.9rem 1.2rem;
  }

  .hero-overlay {
    padding: 5.2rem 1.2rem 1.6rem;
  }

  .hero-main-copy {
    flex-direction: column;
    align-items: flex-start;
  }

  .hero-editorial-note {
    border-left: none;
    border-top: 1px solid var(--border);
    padding-left: 0;
    padding-top: 1rem;
    max-width: 100%;
  }

  .section-header-grid,
  .atlas-top-grid,
  .atlas-spread,
  .exp-chapter-card,
  .planner-board,
  .contact-grid {
    grid-template-columns: 1fr;
  }

  .exp-chapter-card--reverse {
    direction: ltr;
  }

  .planner-route-col {
    border-left: none;
    border-top: 1px solid var(--border);
    padding-left: 0;
    padding-top: 1.2rem;
  }
}

@media (max-width: 680px) {
  .editorial-section {
    padding: 4.5rem 1.1rem;
  }

  .hero-cinematic {
    min-height: 660px;
  }

  .hero-line {
    font-size: clamp(2.8rem, 13vw, 4.2rem);
  }

  .hero-line--indent {
    padding-left: 1.2rem;
  }

  .telemetry-block--right {
    display: none;
  }

  .terrain-canvas {
    height: 330px;
  }

  .atlas-row {
    grid-template-columns: 36px 1.3fr 1fr;
  }

  .atlas-row-era,
  .atlas-row-tag {
    display: none;
  }

  .food-editorial-grid {
    grid-template-columns: 1fr;
  }

  .planner-metrics {
    grid-template-columns: 1fr;
  }

  .site-footer {
    grid-template-columns: 1fr;
    padding: 1.6rem 1.1rem;
  }

  .footer-col--center,
  .footer-col--right {
    text-align: left;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }

  .cursor-dot,
  .cursor-ring {
    display: none;
  }
}
```

---

✅ Why This Fixes Every Issue

1. No more low-poly brown sphere: Hero now renders a procedural PBR Mughal Marble Monument with veined Makrana marble textures, Pietra Dura floral bands, 72-segment Lathe onion dome, 4 corner chhatris, 4 tapered minarets, recessed glowing arch vaults, reflecting pool with animated normal map, PCFSoft shadows, volumetric golden rays, and scroll-driven camera dolly.
2. No more crude globe: Atlas section uses a 3D Extruded Topographic Relief Map of India with 4 stacked contour elevation slabs, beveled edges, armillary rings, and vertical destination light beacons.
3. Cinematic composition: Asymmetrical editorial typography (Cormorant Garamond italic + Inter Tight tight tracking + DM Mono telemetry), hairline borders, sharp architectural panels instead of generic rounded AI cards.
4. Mobile optimized: Dedicated camera distances/FOV for mobile, capped DPR (1.5), reduced shadow map size and particle count, collapsible editorial index drawer, and zero horizontal overflow.
