Below is the complete, uncut, production-ready codebase for Explore Bharat combining the cinematic scroll storytelling of Vectr with the experimental editorial + 3D reality-switching of Daiki Fujita.

Every file is written in full—no placeholders, no omitted lines, no mismatched selectors.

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
    │   ├── lenis.js
    │   └── motion.js
    └── components/
        ├── Preloader.jsx
        ├── CustomCursor.jsx
        ├── Header.jsx
        ├── Hero.jsx
        ├── BharatShard.jsx
        ├── ScrollYatra.jsx
        ├── DestinationAtlas.jsx
        ├── GlobeCanvas.jsx
        ├── GlobeSection.jsx
        ├── ExperienceGrid.jsx
        ├── FoodFestivals.jsx
        ├── Planner.jsx
        ├── Contact.jsx
        └── Footer.jsx
```

---

1. package.json

```json
{
  "name": "explore-bharat",
  "private": true,
  "version": "2.0.0",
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
    sourcemap: false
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
    <title>Explore Bharat — A Living Atlas</title>
    <meta
      name="description"
      content="A cinematic, 3D scroll-driven cultural atlas across India's destinations, royal stays, food, and festivals."
    />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@300;400;500;600&display=swap"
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
    region: 'Agra, Uttar Pradesh',
    lat: 27.1751,
    lon: 78.0421,
    tag: 'Mughal Marble',
    color: '#D98E32',
    days: 3,
    summary:
      'A poem in white Makrana marble. Dawn light splits the Yamuna mist while pietra dura inlays shift from rose to pearl.',
    stays: '3 Days · Heritage Walk + Mehtab Bagh',
    image:
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: '02',
    name: 'Jaipur Palaces',
    region: 'Rajasthan',
    lat: 26.9124,
    lon: 75.7873,
    tag: 'Pink Sandstone',
    color: '#C95A3B',
    days: 4,
    summary:
      'Amber Fort ramparts above Maota Lake, Hawa Mahal lattice shadows, and hidden courtyards painted in indigo and saffron.',
    stays: '4 Days · Royal Courtyard Stay',
    image:
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: '03',
    name: 'Kerala Backwaters',
    region: 'Alleppey & Munnar',
    lat: 9.4981,
    lon: 76.3388,
    tag: 'Monsoon Green',
    color: '#3C7A6B',
    days: 5,
    summary:
      'Teak houseboats drifting through coconut canals. Cardamom hills, temple elephants, and rain-washed laterite walls.',
    stays: '5 Days · Kettuvallam + Tea Estate',
    image:
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: '04',
    name: 'Varanasi Ghats',
    region: 'Uttar Pradesh',
    lat: 25.3176,
    lon: 82.9739,
    tag: 'Eternal River',
    color: '#D4652F',
    days: 3,
    summary:
      'One of the oldest living cities. Wooden boats at sunrise, silk looms in narrow lanes, and brass lamps reflecting on the Ganga.',
    stays: '3 Days · Dawn Aarti & Silk Quarter',
    image:
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: '05',
    name: 'Ladakh High Passes',
    region: 'Leh & Nubra Valley',
    lat: 34.1526,
    lon: 77.5771,
    tag: 'Himalayan Cold Desert',
    color: '#5B7C99',
    days: 6,
    summary:
      'Barren ochre mountains, Pangong shifting blues, and monastery courtyards humming with low horns at 11,500 ft.',
    stays: '6 Days · Khardung La & Pangong',
    image:
      'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: '06',
    name: 'Meghalaya Roots',
    region: 'Shillong & Cherrapunji',
    lat: 25.5788,
    lon: 91.8933,
    tag: 'Living Bridges',
    color: '#4F7A52',
    days: 4,
    summary:
      'Ficus elastica roots trained across streams over centuries. Mist-filled canyons, Khasi markets, and waterfalls dropping into cloud.',
    stays: '4 Days · Root Bridge Trek',
    image:
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80'
  }
];

export const EXPERIENCES = [
  {
    code: 'EXP—01',
    title: 'Heritage Palace Stays',
    detail:
      'Restored havelis and mahal suites with frescoed ceilings, antique brass, and private courtyards.',
    duration: '3–5 Nights'
  },
  {
    code: 'EXP—02',
    title: 'Himalayan Passes',
    detail:
      'High-altitude drives from Manali to Leh with acclimatized camps and local mountain guides.',
    duration: '7–9 Nights'
  },
  {
    code: 'EXP—03',
    title: 'Backwater Drift',
    detail:
      'Private Kettuvallams through Kerala palm-fringed canals, spice ports, and quiet village kitchens.',
    duration: '2–4 Nights'
  },
  {
    code: 'EXP—04',
    title: 'Festival Immersion',
    detail:
      'Onam feasts, Rajasthan folk brass bands, and Varanasi evening aarti witnessed from a wooden boat.',
    duration: '4 Nights'
  }
];

export const FOOD_FESTIVALS = [
  {
    title: 'Awadhi Dum Biryani',
    region: 'Lucknow',
    type: 'Cuisine',
    note: 'Sealed handi, saffron milk, kewra water, finished over slow wood embers.'
  },
  {
    title: 'Onam Sadya',
    region: 'Kerala',
    type: 'Festival',
    note: 'Twenty-six dishes served on banana leaf in precise ritual order.'
  },
  {
    title: 'Rajasthani Laal Maas',
    region: 'Jodhpur',
    type: 'Cuisine',
    note: 'Mathania chilies, garlic, smoked ghee, and clay-pot slow fire.'
  },
  {
    title: 'Hornbill Festival',
    region: 'Nagaland',
    type: 'Festival',
    note: 'Naga warrior dances, bamboo log drums, and morung craft traditions.'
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
    duration: 1.15,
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

export function scrollToSection(target) {
  if (lenis) {
    lenis.scrollTo(target, { offset: -40, duration: 1.2 });
  } else {
    const el = typeof target === 'string' ? document.querySelector(target) : target;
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

7. src/lib/motion.js

```js
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initRevealAnimations() {
  const prefersReduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  if (prefersReduced) return () => {};

  const ctx = gsap.context(() => {
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      gsap.fromTo(
        el,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });

    gsap.utils.toArray('[data-reveal-stagger]').forEach((group) => {
      const children = Array.from(group.children);
      if (!children.length) return;

      gsap.fromTo(
        children,
        { y: 44, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: group,
            start: 'top 84%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });
  });

  return () => ctx.revert();
}
```

---

8. src/components/Preloader.jsx

```jsx
import { useEffect, useState } from 'react';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let raf;
    const start = performance.now();
    const duration = 1350;

    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      setProgress(Math.floor(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setHidden(true);
          onComplete?.();
        }, 220);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <div
      className={`preloader ${hidden ? 'is-hidden' : ''}`}
      aria-hidden={hidden}
    >
      <div className="preloader-inner">
        <span className="preloader-label">EXPLORE BHARAT — LIVING ATLAS</span>
        <div className="preloader-bar">
          <span style={{ width: `${progress}%` }} />
        </div>
        <span className="preloader-count">
          {String(progress).padStart(3, '0')} / 100
        </span>
      </div>
    </div>
  );
}
```

---

9. src/components/CustomCursor.jsx

```jsx
import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (!finePointer || prefersReduced) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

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
        'a, button, input, [data-hover]'
      );
      ring.classList.toggle('is-hovering', Boolean(interactive));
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
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  );
}
```

---

10. src/components/Header.jsx

```jsx
import { useEffect, useRef, useState } from 'react';
import { scrollToSection } from '../lib/lenis';

const MODES = ['awake', 'dream', 'retro'];

const LINKS = [
  { label: 'Atlas', href: '#atlas' },
  { label: 'Globe', href: '#globe' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Food', href: '#food' },
  { label: 'Planner', href: '#planner' }
];

export default function Header({ mode, setMode }) {
  const headerRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const onScroll = () => {
      el.classList.toggle('is-scrolled', window.scrollY > 40);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollToSection(href);
  };

  return (
    <header ref={headerRef} className="site-header">
      <a
        href="#top"
        className="logo"
        aria-label="Explore Bharat home"
        onClick={(e) => handleNav(e, '#top')}
      >
        <span className="logo-mark" />
        EXPLORE BHARAT
      </a>

      <nav className="main-nav" aria-label="Primary">
        {LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => handleNav(e, link.href)}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <div className="header-right">
        <div className="mode-switch" role="tablist" aria-label="Reality mode">
          {MODES.map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={mode === m}
              className={`mode-btn ${mode === m ? 'active' : ''}`}
              onClick={() => setMode(m)}
            >
              {m.toUpperCase()}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? 'CLOSE' : 'MENU'}
        </button>
      </div>

      <div className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}>
        <nav className="mobile-nav" aria-label="Mobile Primary">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNav(e, link.href)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
```

---

11. src/components/BharatShard.jsx

```jsx
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const PALETTES = {
  awake: {
    shard: 0x2a2a2a,
    accent: 0xd98e32,
    rim: 0xd98e32,
    cool: 0x6c8cff
  },
  dream: {
    shard: 0xffb347,
    accent: 0xffb347,
    rim: 0x8a7dff,
    cool: 0x56c2ff
  },
  retro: {
    shard: 0xd94e28,
    accent: 0x123e42,
    rim: 0xd94e28,
    cool: 0xf2b866
  }
};

export default function BharatShard({ mode = 'awake' }) {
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

    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const palette = PALETTES[mode] || PALETTES.awake;

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2)
    );
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 6.4);

    scene.add(new THREE.AmbientLight(0xffffff, 0.6));

    const keyLight = new THREE.DirectionalLight(0xffe6c7, 2.4);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(palette.rim, 4.5, 18);
    rimLight.position.set(-4, -2, 3);
    scene.add(rimLight);

    const coolLight = new THREE.PointLight(palette.cool, 2.6, 18);
    coolLight.position.set(3, -3, -4);
    scene.add(coolLight);

    const shardGroup = new THREE.Group();
    scene.add(shardGroup);

    const shardGeo = new THREE.IcosahedronGeometry(1.18, 1);
    const shardMat = new THREE.MeshPhysicalMaterial({
      color: palette.shard,
      metalness: 0.86,
      roughness: 0.16,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      flatShading: true
    });
    const shard = new THREE.Mesh(shardGeo, shardMat);
    shardGroup.add(shard);

    const ringGeo = new THREE.TorusGeometry(1.76, 0.016, 16, 128);
    const ringMat = new THREE.MeshStandardMaterial({
      color: palette.accent,
      metalness: 0.95,
      roughness: 0.2
    });

    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.x = Math.PI * 0.42;
    ring1.rotation.y = Math.PI * 0.18;
    shardGroup.add(ring1);

    const ring2 = new THREE.Mesh(ringGeo, ringMat);
    ring2.rotation.x = -Math.PI * 0.35;
    ring2.rotation.z = Math.PI * 0.3;
    ring2.scale.setScalar(1.12);
    shardGroup.add(ring2);

    const satCount = isMobile ? 5 : 9;
    const satGeo = new THREE.OctahedronGeometry(0.15, 0);
    const satMat = new THREE.MeshPhysicalMaterial({
      color: palette.accent,
      metalness: 0.9,
      roughness: 0.18
    });

    const sats = [];
    for (let i = 0; i < satCount; i++) {
      const mesh = new THREE.Mesh(satGeo, satMat);
      const angle = (i / satCount) * Math.PI * 2;
      const radius = 2.05 + (i % 3) * 0.35;
      mesh.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle * 1.7) * 0.85,
        Math.sin(angle) * radius * 0.5
      );
      mesh.scale.setScalar(0.6 + (i % 3) * 0.35);
      shardGroup.add(mesh);
      sats.push({ mesh, angle, radius, speed: 0.15 + (i % 4) * 0.06 });
    }

    const dustCount = isMobile ? 85 : 170;
    const positions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: palette.accent,
      size: 0.035,
      transparent: true,
      opacity: 0.55
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let scrollY = 0;

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      const cy = e.touches ? e.touches[0].clientY : e.clientY;
      pointer.x = ((cx - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((cy - rect.top) / rect.height - 0.5) * 2;
    };

    const onScroll = () => {
      scrollY = window.scrollY || 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const clock = new THREE.Clock();
    let raf;

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      target.x += (pointer.x - target.x) * 0.05;
      target.y += (pointer.y - target.y) * 0.05;

      shardGroup.rotation.y = t * 0.18 + target.x * 0.55;
      shardGroup.rotation.x = Math.sin(t * 0.35) * 0.12 + target.y * 0.35;

      const scrollFactor = Math.min(scrollY / 800, 1);
      shardGroup.position.y =
        -scrollFactor * 0.52 + Math.sin(t * 0.8) * 0.08;
      shardGroup.scale.setScalar(1 - scrollFactor * 0.16);

      ring1.rotation.z = t * 0.25;
      ring2.rotation.y = -t * 0.2;

      sats.forEach((s, idx) => {
        const a = s.angle + t * s.speed;
        s.mesh.position.x = Math.cos(a) * s.radius;
        s.mesh.position.z = Math.sin(a) * s.radius * 0.6;
        s.mesh.position.y += Math.sin(t * 1.4 + idx) * 0.0015;
        s.mesh.rotation.x += 0.01;
        s.mesh.rotation.y += 0.012;
      });

      dust.rotation.y = t * 0.02;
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
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      shardGeo.dispose();
      shardMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      satGeo.dispose();
      satMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mode]);

  return (
    <div
      ref={mountRef}
      className="bharat-shard"
      aria-label="Interactive 3D Bharat sculpture"
    />
  );
}
```

---

12. src/components/Hero.jsx

```jsx
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import BharatShard from './BharatShard';
import { scrollToSection } from '../lib/lenis';

export default function Hero({ mode, onToggleDream }) {
  const heroRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-title span', {
        y: 90,
        opacity: 0,
        duration: 1.15,
        ease: 'power4.out',
        stagger: 0.12,
        delay: 0.25
      });

      gsap.from('.hero-kicker', {
        opacity: 0,
        y: 24,
        duration: 0.9,
        ease: 'power3.out',
        delay: 0.1
      });

      gsap.from('.hero-meta', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.75
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} id="top" className="hero">
      <div className="hero-3d-layer">
        <BharatShard mode={mode} />
      </div>

      <div className="hero-content">
        <div className="hero-kicker">
          <span>01 — ROYAL INDIA · 3D JOURNEY</span>
          <span>28.6139° N · 77.2090° E</span>
        </div>

        <h1 className="hero-title">
          <span>Explore</span>
          <span>
            <em>Bharat</em>
          </span>
          <span>A Living Atlas</span>
        </h1>

        <div className="hero-meta">
          <p className="hero-lede">
            Six cultural coordinates across deserts, backwaters, and Himalayan
            passes — read calmly in Awake mode or entered in 3D in Dream mode.
          </p>

          <div className="hero-actions">
            <a
              href="#atlas"
              className="btn-primary"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#atlas');
              }}
            >
              Open Atlas ↓
            </a>

            <button
              type="button"
              className="btn-ghost"
              onClick={onToggleDream}
            >
              {mode === 'dream' ? 'Return to Awake' : 'Enter Dream 3D'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
```

---

13. src/components/ScrollYatra.jsx

```jsx
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollYatra() {
  const lineRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const line = lineRef.current;
    const container = containerRef.current;
    if (!line || !container) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1
          }
        }
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="scroll-yatra" aria-hidden="true">
      <div ref={lineRef} className="scroll-yatra-line" />
    </div>
  );
}
```

---

14. src/components/DestinationAtlas.jsx

```jsx
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DESTINATIONS } from '../data/bharat';

gsap.registerPlugin(ScrollTrigger);

export default function DestinationAtlas({
  activeIndex,
  setActiveIndex,
  itinerary,
  toggleItinerary
}) {
  const sectionRef = useRef(null);
  const active = DESTINATIONS[activeIndex];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.dest-row').forEach((row) => {
        gsap.from(row, {
          x: -36,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 88%',
            toggleActions: 'play none none reverse'
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="atlas" className="section atlas-section">
      <div className="section-head" data-reveal>
        <span className="mono-label">02 / CURATED COORDINATES</span>
        <h2>Index of Destinations</h2>
      </div>

      <div className="atlas-grid">
        <div className="destination-list">
          {DESTINATIONS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`dest-row ${idx === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(idx)}
              onMouseEnter={() => setActiveIndex(idx)}
            >
              <span className="dest-id">{item.id}</span>
              <span className="dest-name">{item.name}</span>
              <span className="dest-region">{item.region}</span>
              <span className="dest-tag">{item.tag}</span>
            </button>
          ))}
        </div>

        <div className="destination-card">
          <div className="dest-image-wrap">
            <img
              key={active.id}
              src={active.image}
              alt={active.name}
              loading="lazy"
            />
            <span className="dest-badge">{active.tag}</span>
          </div>

          <div className="dest-card-body">
            <div className="dest-card-top">
              <h3>{active.name}</h3>
              <span className="dest-coords">
                {active.lat.toFixed(2)}°N, {active.lon.toFixed(2)}°E
              </span>
            </div>

            <p>{active.summary}</p>

            <div className="dest-card-foot">
              <span>{active.stays}</span>
              <button
                type="button"
                className="btn-mini"
                onClick={() => toggleItinerary(active.id)}
              >
                {itinerary.includes(active.id)
                  ? '✓ In Itinerary'
                  : '+ Add to Itinerary'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

---

15. src/components/GlobeCanvas.jsx

```jsx
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const INDIA_OUTLINE = [
  [34.5, 74.3], [33.2, 75.4], [32.4, 77.0], [31.2, 78.8], [30.0, 80.2],
  [28.6, 82.2], [27.6, 88.2], [27.8, 92.5], [28.2, 95.8], [27.2, 96.8],
  [25.4, 95.0], [23.8, 93.4], [22.8, 92.6], [21.5, 92.2], [22.4, 89.4],
  [21.4, 87.2], [19.8, 85.8], [17.8, 83.4], [15.8, 80.4], [12.8, 80.2],
  [10.2, 79.4], [8.2, 77.5], [9.2, 76.3], [12.0, 74.8], [15.6, 73.7],
  [19.0, 72.7], [21.2, 72.4], [22.4, 69.2], [23.6, 68.4], [24.8, 70.8],
  [27.0, 71.0], [28.8, 70.6], [30.4, 72.4], [32.2, 74.0], [33.8, 74.3]
];

function latLonToVector3(lat, lon, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = lon * (Math.PI / 180);
  const x = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.cos(theta);
  return new THREE.Vector3(x, y, z);
}

export default function GlobeCanvas({
  destinations,
  activeIndex,
  onSelect
}) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true
      });
    } catch {
      return;
    }

    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const width = container.clientWidth;
    const height = container.clientHeight;

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2)
    );
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 4.5);

    scene.add(new THREE.AmbientLight(0xffffff, 0.85));

    const dir = new THREE.DirectionalLight(0xffe2b8, 1.8);
    dir.position.set(3, 4, 5);
    scene.add(dir);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const R = 1.45;

    const sphereGeo = new THREE.SphereGeometry(R, 48, 48);
    const sphereMat = new THREE.MeshPhongMaterial({
      color: 0x1b2234,
      emissive: 0x0c111d,
      shininess: 25,
      transparent: true,
      opacity: 0.88
    });
    globeGroup.add(new THREE.Mesh(sphereGeo, sphereMat));

    const wireGeo = new THREE.SphereGeometry(R * 1.002, 24, 18);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xd98e32,
      wireframe: true,
      transparent: true,
      opacity: 0.16
    });
    globeGroup.add(new THREE.Mesh(wireGeo, wireMat));

    const outlinePoints = INDIA_OUTLINE.map(([lat, lon]) =>
      latLonToVector3(lat, lon, R * 1.012)
    );

    const outlineGeo = new THREE.BufferGeometry().setFromPoints(outlinePoints);
    const outlineMat = new THREE.LineBasicMaterial({
      color: 0xffb347
    });
    globeGroup.add(new THREE.Line(outlineGeo, outlineMat));

    const dotGeo = new THREE.SphereGeometry(0.014, 8, 8);
    const dotMat = new THREE.MeshBasicMaterial({ color: 0xffd27d });
    outlinePoints.forEach((pt) => {
      const dot = new THREE.Mesh(dotGeo, dotMat);
      dot.position.copy(pt);
      globeGroup.add(dot);
    });

    const centroid = new THREE.Vector3(0, 0, 0);
    outlinePoints.forEach((p) => centroid.add(p));
    centroid.divideScalar(outlinePoints.length);
    centroid.setLength(R * 1.005);

    const fillPositions = [];
    for (let i = 0; i < outlinePoints.length - 1; i++) {
      const a = outlinePoints[i];
      const b = outlinePoints[i + 1];
      fillPositions.push(
        centroid.x, centroid.y, centroid.z,
        a.x, a.y, a.z,
        b.x, b.y, b.z
      );
    }

    const fillGeo = new THREE.BufferGeometry();
    fillGeo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(fillPositions, 3)
    );
    const fillMat = new THREE.MeshBasicMaterial({
      color: 0xd98e32,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    globeGroup.add(new THREE.Mesh(fillGeo, fillMat));

    const markerMeshes = destinations.map((dest, idx) => {
      const pos = latLonToVector3(dest.lat, dest.lon, R * 1.025);
      const markerGeo = new THREE.SphereGeometry(
        idx === activeIndex ? 0.048 : 0.032,
        12,
        12
      );
      const markerMat = new THREE.MeshBasicMaterial({
        color: idx === activeIndex ? 0xffffff : 0xff8c42
      });
      const mesh = new THREE.Mesh(markerGeo, markerMat);
      mesh.position.copy(pos);
      mesh.userData.index = idx;
      globeGroup.add(mesh);
      return mesh;
    });

    let targetRotX = THREE.MathUtils.degToRad(22);
    let targetRotY = -THREE.MathUtils.degToRad(78);

    globeGroup.rotation.x = targetRotX;
    globeGroup.rotation.y = targetRotY;

    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let startX = 0;
    let startY = 0;

    const onPointerDown = (e) => {
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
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
      targetRotX += dy * 0.006;
      targetRotX = Math.max(-1.25, Math.min(1.25, targetRotX));
    };

    const onPointerUp = (e) => {
      if (!isDragging) return;
      isDragging = false;
      const moved = Math.hypot(e.clientX - startX, e.clientY - startY);
      if (moved < 6) {
        const rect = renderer.domElement.getBoundingClientRect();
        const mouse = new THREE.Vector2(
          ((e.clientX - rect.left) / rect.width) * 2 - 1,
          -((e.clientY - rect.top) / rect.height) * 2 + 1
        );
        const raycaster = new THREE.Raycaster();
        raycaster.setFromCamera(mouse, camera);
        const hits = raycaster.intersectObjects(markerMeshes);
        if (hits.length > 0) {
          onSelect(hits[0].object.userData.index);
        }
      }
    };

    const dom = renderer.domElement;
    dom.style.cursor = 'grab';
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    let raf;
    const animate = () => {
      raf = requestAnimationFrame(animate);

      globeGroup.rotation.x +=
        (targetRotX - globeGroup.rotation.x) * 0.08;
      globeGroup.rotation.y +=
        (targetRotY - globeGroup.rotation.y) * 0.08;

      markerMeshes.forEach((m, idx) => {
        if (idx === activeIndex) {
          const s = 1.25 + Math.sin(performance.now() * 0.005) * 0.2;
          m.scale.setScalar(s);
        } else {
          m.scale.setScalar(1);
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
      sphereGeo.dispose();
      sphereMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      outlineGeo.dispose();
      outlineMat.dispose();
      dotGeo.dispose();
      dotMat.dispose();
      fillGeo.dispose();
      fillMat.dispose();
      if (container.contains(dom)) container.removeChild(dom);
    };
  }, [destinations, activeIndex, onSelect]);

  return (
    <div className="globe-wrap">
      <div ref={mountRef} className="globe-canvas" />
      <div className="globe-hint">
        DRAG TO ORBIT · TAP MARKER · LOCKED ON INDIA
      </div>
    </div>
  );
}
```

---

16. src/components/GlobeSection.jsx

```jsx
import GlobeCanvas from './GlobeCanvas';
import { DESTINATIONS } from '../data/bharat';

export default function GlobeSection({ activeIndex, setActiveIndex }) {
  const active = DESTINATIONS[activeIndex];

  return (
    <section id="globe" className="section globe-section">
      <div className="section-head" data-reveal>
        <span className="mono-label">03 / INTERACTIVE 3D GLOBE</span>
        <h2>Draggable Bharat Globe</h2>
        <p className="section-note">
          Starts facing India (22°N, 78°E) with no auto-spin and a rough
          outline. Drag to rotate.
        </p>
      </div>

      <div className="globe-grid">
        <div className="globe-stage" data-reveal>
          <GlobeCanvas
            destinations={DESTINATIONS}
            activeIndex={activeIndex}
            onSelect={setActiveIndex}
          />
        </div>

        <div className="globe-info" data-reveal>
          <span className="mono-label">FOCUS POINT</span>
          <h3>{active.name}</h3>
          <p className="mono-sub">{active.region}</p>
          <p>{active.summary}</p>

          <div className="stat-grid">
            <div>
              <strong>22.0°N</strong>
              <span>Center Lat</span>
            </div>
            <div>
              <strong>78.0°E</strong>
              <span>Center Lon</span>
            </div>
            <div>
              <strong>0 RPM</strong>
              <span>Manual Spin</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

---

17. src/components/ExperienceGrid.jsx

```jsx
import { EXPERIENCES } from '../data/bharat';

export default function ExperienceGrid() {
  return (
    <section id="experiences" className="section exp-section">
      <div className="section-head" data-reveal>
        <span className="mono-label">04 / TRAVEL EXPERIENCES</span>
        <h2>Formats for Slow Travel</h2>
      </div>

      <div className="exp-grid" data-reveal-stagger>
        {EXPERIENCES.map((exp) => (
          <article key={exp.code} className="exp-card">
            <div className="exp-top">
              <span className="mono-label">{exp.code}</span>
              <span className="exp-dur">{exp.duration}</span>
            </div>
            <h3>{exp.title}</h3>
            <p>{exp.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
```

---

18. src/components/FoodFestivals.jsx

```jsx
import { FOOD_FESTIVALS } from '../data/bharat';

export default function FoodFestivals() {
  return (
    <section id="food" className="section food-section">
      <div className="section-head" data-reveal>
        <span className="mono-label">05 / FOOD & FESTIVALS</span>
        <h2>Taste & Ritual</h2>
      </div>

      <div className="food-grid" data-reveal-stagger>
        {FOOD_FESTIVALS.map((item) => (
          <div key={item.title} className="food-card">
            <div className="food-meta">
              <span>{item.type}</span>
              <span>{item.region}</span>
            </div>
            <h3>{item.title}</h3>
            <p>{item.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
```

---

19. src/components/Planner.jsx

```jsx
import { DESTINATIONS } from '../data/bharat';

export default function Planner({ itinerary, onRemove }) {
  const selected = itinerary
    .map((id) => DESTINATIONS.find((d) => d.id === id))
    .filter(Boolean);

  const totalDays = selected.reduce((sum, item) => sum + (item.days || 0), 0);

  return (
    <section id="planner" className="section planner-section">
      <div className="section-head" data-reveal>
        <span className="mono-label">06 / ITINERARY PLANNER</span>
        <h2>Your Bharat Route</h2>
      </div>

      <div className="planner-layout" data-reveal>
        <div className="planner-box">
          <p className="planner-summary">
            Selected coordinates:{' '}
            <strong>
              {selected.length > 0
                ? selected.map((d) => d.name).join(' → ')
                : 'None selected yet'}
            </strong>
          </p>

          <p className="planner-days">
            Estimated duration:{' '}
            <strong>{totalDays > 0 ? `${totalDays} Days` : '0 Days'}</strong>
          </p>

          <div className="planner-chips">
            {selected.length === 0 ? (
              <span className="planner-empty">
                Add destinations from the Atlas or Globe section above.
              </span>
            ) : (
              selected.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="planner-chip"
                  onClick={() => onRemove(item.id)}
                >
                  {item.id} · {item.name} ×
                </button>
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

20. src/components/Contact.jsx

```jsx
import { useState } from 'react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSent(true);
    setName('');
    setEmail('');
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section className="section contact-section">
      <div className="section-head" data-reveal>
        <span className="mono-label">07 / EXPEDITION DESK</span>
        <h2>Plan a Private Journey</h2>
      </div>

      <form className="contact-box" onSubmit={handleSubmit} data-reveal>
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit" className="btn-primary">
          {sent ? 'Request Received ✓' : 'Send Expedition Request'}
        </button>
      </form>
    </section>
  );
}
```

---

21. src/components/Footer.jsx

```jsx
export default function Footer({ mode }) {
  return (
    <footer className="footer">
      <span>EXPLORE BHARAT — A LIVING ATLAS</span>
      <span>MODE: {mode.toUpperCase()}</span>
      <span>IN · 2026</span>
    </footer>
  );
}
```

---

22. src/App.jsx

```jsx
import { useState, useEffect } from 'react';
import { initLenis, destroyLenis } from './lib/lenis';
import { initRevealAnimations } from './lib/motion';

import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Header from './components/Header';
import Hero from './components/Hero';
import ScrollYatra from './components/ScrollYatra';
import DestinationAtlas from './components/DestinationAtlas';
import GlobeSection from './components/GlobeSection';
import ExperienceGrid from './components/ExperienceGrid';
import FoodFestivals from './components/FoodFestivals';
import Planner from './components/Planner';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [mode, setMode] = useState('awake');
  const [activeIndex, setActiveIndex] = useState(0);
  const [itinerary, setItinerary] = useState(['01', '03']);

  useEffect(() => {
    if (!loaded) return;

    initLenis();
    const cleanupReveal = initRevealAnimations();

    return () => {
      cleanupReveal();
      destroyLenis();
    };
  }, [loaded]);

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
        className={`app-shell mode-${mode} ${loaded ? 'is-loaded' : ''}`}
        data-mode={mode}
      >
        <Header mode={mode} setMode={setMode} />
        <ScrollYatra />

        <main>
          <Hero mode={mode} onToggleDream={toggleDream} />

          <DestinationAtlas
            activeIndex={activeIndex}
            setActiveIndex={setActiveIndex}
            itinerary={itinerary}
            toggleItinerary={toggleItinerary}
          />

          <GlobeSection
            activeIndex={activeIndex}
            setActiveIndex={setActiveIndex}
          />

          <ExperienceGrid />
          <FoodFestivals />
          <Planner itinerary={itinerary} onRemove={removeItinerary} />
          <Contact />
        </main>

        <Footer mode={mode} />
      </div>
    </>
  );
}
```

---

23. src/styles.css

```css
:root {
  --bg: #eceae4;
  --fg: #121212;
  --muted: #5a5852;
  --border: rgba(18, 18, 18, 0.14);
  --card: rgba(255, 255, 255, 0.45);
  --accent: #d98e32;
  --accent-soft: rgba(217, 142, 50, 0.14);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: 'Inter Tight', system-ui, -apple-system, sans-serif;
  background: #eceae4;
  color: #121212;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}

.app-shell {
  min-height: 100vh;
  background: var(--bg);
  color: var(--fg);
  transition: background 0.55s ease, color 0.55s ease;
  opacity: 0;
  position: relative;
}

.app-shell.is-loaded {
  opacity: 1;
  transition: opacity 0.8s ease, background 0.55s ease, color 0.55s ease;
}

.app-shell[data-mode='dream'] {
  --bg: #0a0b10;
  --fg: #f2efe9;
  --muted: #9a98a8;
  --border: rgba(255, 255, 255, 0.14);
  --card: rgba(20, 22, 34, 0.62);
  --accent: #ffb347;
  --accent-soft: rgba(255, 179, 71, 0.16);
}

.app-shell[data-mode='retro'] {
  --bg: #f3e4c8;
  --fg: #161412;
  --muted: #5b4636;
  --border: rgba(217, 78, 40, 0.25);
  --card: rgba(255, 250, 238, 0.72);
  --accent: #d94e28;
  --accent-soft: rgba(217, 78, 40, 0.15);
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
    display: block;
  }
}

.cursor-dot {
  width: 6px;
  height: 6px;
  background: var(--accent);
}

.cursor-ring {
  width: 34px;
  height: 34px;
  border: 1px solid var(--border);
  transition: width 0.25s ease, height 0.25s ease, border-color 0.25s ease;
}

.cursor-ring.is-hovering {
  width: 54px;
  height: 54px;
  border-color: var(--accent);
}

/* Preloader */
.preloader {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: #121212;
  color: #eceae4;
  display: grid;
  place-items: center;
  transition: opacity 0.6s ease, visibility 0.6s ease;
}

.preloader.is-hidden {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}

.preloader-inner {
  text-align: center;
  font-family: 'DM Mono', monospace;
}

.preloader-label {
  display: block;
  letter-spacing: 0.2em;
  font-size: 0.74rem;
  margin-bottom: 1.2rem;
}

.preloader-bar {
  width: 220px;
  height: 2px;
  background: rgba(255, 255, 255, 0.18);
  margin: 0 auto 1rem;
}

.preloader-bar span {
  display: block;
  height: 100%;
  background: #d98e32;
  transition: width 0.08s linear;
}

.preloader-count {
  font-size: 0.78rem;
  opacity: 0.72;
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
  padding: 1rem 2rem;
  font-family: 'DM Mono', monospace;
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  border-bottom: 1px solid transparent;
  transition: background 0.4s ease, border-color 0.4s ease;
}

.site-header.is-scrolled {
  background: color-mix(in srgb, var(--bg) 82%, transparent);
  backdrop-filter: blur(12px);
  border-bottom-color: var(--border);
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  color: var(--fg);
  text-decoration: none;
  font-weight: 500;
}

.logo-mark {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent);
}

.main-nav {
  display: flex;
  gap: 1.5rem;
}

.main-nav a {
  color: var(--muted);
  text-decoration: none;
  transition: color 0.25s ease;
}

.main-nav a:hover {
  color: var(--fg);
}

.header-right {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.mode-switch {
  display: flex;
  gap: 0.25rem;
  border: 1px solid var(--border);
  padding: 0.2rem;
  border-radius: 999px;
}

.mode-btn {
  border: none;
  background: transparent;
  color: var(--muted);
  font-family: 'DM Mono', monospace;
  font-size: 0.66rem;
  padding: 0.35rem 0.7rem;
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.25s ease;
}

.mode-btn.active {
  background: var(--fg);
  color: var(--bg);
}

.menu-toggle {
  display: none;
  border: 1px solid var(--border);
  background: transparent;
  color: var(--fg);
  font-family: 'DM Mono', monospace;
  font-size: 0.66rem;
  padding: 0.45rem 0.75rem;
  border-radius: 999px;
  cursor: pointer;
}

.mobile-drawer {
  position: fixed;
  top: 64px;
  left: 0;
  right: 0;
  background: var(--bg);
  border-bottom: 1px solid var(--border);
  padding: 1.2rem 1.5rem;
  transform: translateY(-120%);
  opacity: 0;
  pointer-events: none;
  transition: transform 0.35s ease, opacity 0.35s ease;
  z-index: 55;
}

.mobile-drawer.is-open {
  transform: translateY(0);
  opacity: 1;
  pointer-events: auto;
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.mobile-nav a {
  color: var(--fg);
  text-decoration: none;
  font-size: 1rem;
}

/* Scroll Yatra */
.scroll-yatra {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 1px;
  z-index: 1;
  pointer-events: none;
}

.scroll-yatra-line {
  width: 100%;
  height: 100%;
  background: linear-gradient(
    to bottom,
    transparent,
    var(--accent),
    transparent
  );
  transform-origin: top;
  transform: scaleY(0);
}

/* Hero */
.hero {
  position: relative;
  min-height: 92vh;
  display: flex;
  align-items: flex-end;
  padding: 8rem 2rem 4rem;
  overflow: hidden;
}

.hero-3d-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.bharat-shard {
  width: 100%;
  height: 100%;
}

.hero-content {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 1320px;
  margin: 0 auto;
}

.hero-kicker {
  display: flex;
  justify-content: space-between;
  font-family: 'DM Mono', monospace;
  font-size: 0.72rem;
  color: var(--muted);
  margin-bottom: 1.5rem;
  border-top: 1px solid var(--border);
  padding-top: 0.8rem;
}

.hero-title {
  font-size: clamp(3rem, 8vw, 6.8rem);
  font-weight: 400;
  letter-spacing: -0.04em;
  line-height: 0.96;
}

.hero-title span {
  display: block;
  overflow: hidden;
}

.hero-title em {
  font-family: 'Instrument Serif', serif;
  font-style: italic;
  font-weight: 400;
}

.hero-meta {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 2rem;
  margin-top: 2.2rem;
  flex-wrap: wrap;
}

.hero-lede {
  max-width: 460px;
  color: var(--muted);
  line-height: 1.55;
  font-size: 0.98rem;
}

.hero-actions {
  display: flex;
  gap: 0.8rem;
  flex-wrap: wrap;
}

.btn-primary,
.btn-ghost {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 1.3rem;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  transition: transform 0.25s ease, background 0.25s ease;
}

.btn-primary {
  background: var(--fg);
  color: var(--bg);
  border: 1px solid var(--fg);
}

.btn-ghost {
  background: transparent;
  color: var(--fg);
  border: 1px solid var(--border);
}

.btn-primary:hover,
.btn-ghost:hover {
  transform: translateY(-2px);
}

/* Sections */
.section {
  padding: 5.5rem 2rem;
  border-top: 1px solid var(--border);
  max-width: 1320px;
  margin: 0 auto;
}

.section-head {
  margin-bottom: 2.5rem;
}

.mono-label {
  font-family: 'DM Mono', monospace;
  font-size: 0.7rem;
  letter-spacing: 0.1em;
  color: var(--muted);
  display: block;
  margin-bottom: 0.6rem;
}

.section-head h2 {
  font-size: clamp(2rem, 4vw, 3.2rem);
  font-weight: 400;
  letter-spacing: -0.03em;
}

.section-note {
  color: var(--muted);
  margin-top: 0.5rem;
  max-width: 540px;
}

/* Atlas */
.atlas-grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 2rem;
  align-items: start;
}

.destination-list {
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--border);
}

.dest-row {
  display: grid;
  grid-template-columns: 42px 1.4fr 1.2fr auto;
  gap: 0.8rem;
  align-items: baseline;
  text-align: left;
  padding: 1rem 0.4rem;
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--border);
  color: var(--fg);
  cursor: pointer;
  transition: background 0.25s ease, padding-left 0.25s ease;
}

.dest-row.active,
.dest-row:hover {
  background: var(--accent-soft);
  padding-left: 0.85rem;
}

.dest-id,
.dest-region,
.dest-tag {
  font-family: 'DM Mono', monospace;
  font-size: 0.7rem;
  color: var(--muted);
}

.dest-name {
  font-size: 1.15rem;
  font-weight: 500;
}

.destination-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 16px;
  overflow: hidden;
}

.dest-image-wrap {
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
}

.dest-image-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.6s ease;
}

.destination-card:hover .dest-image-wrap img {
  transform: scale(1.04);
}

.dest-badge {
  position: absolute;
  left: 1rem;
  bottom: 1rem;
  background: rgba(10, 10, 12, 0.78);
  color: #fff;
  font-family: 'DM Mono', monospace;
  font-size: 0.68rem;
  padding: 0.35rem 0.7rem;
  border-radius: 999px;
}

.dest-card-body {
  padding: 1.5rem;
}

.dest-card-top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 0.8rem;
  gap: 1rem;
  flex-wrap: wrap;
}

.dest-card-top h3 {
  font-size: 1.6rem;
  font-weight: 400;
}

.dest-coords {
  font-family: 'DM Mono', monospace;
  font-size: 0.7rem;
  color: var(--muted);
}

.dest-card-body p {
  color: var(--muted);
  line-height: 1.55;
  margin-bottom: 1.2rem;
}

.dest-card-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
  font-size: 0.85rem;
}

.btn-mini {
  padding: 0.5rem 0.9rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: transparent;
  color: var(--fg);
  cursor: pointer;
  font-size: 0.8rem;
  transition: background 0.25s ease;
}

.btn-mini:hover {
  background: var(--accent-soft);
}

/* Globe */
.globe-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 2rem;
  align-items: center;
}

.globe-wrap {
  position: relative;
  border: 1px solid var(--border);
  border-radius: 18px;
  overflow: hidden;
  background: radial-gradient(
    circle at center,
    rgba(217, 142, 50, 0.12),
    transparent 65%
  );
}

.globe-canvas {
  width: 100%;
  height: 430px;
  touch-action: none;
}

.globe-hint {
  position: absolute;
  left: 1rem;
  bottom: 1rem;
  font-family: 'DM Mono', monospace;
  font-size: 0.65rem;
  color: var(--muted);
}

.globe-info h3 {
  font-size: 1.8rem;
  font-weight: 400;
  margin-bottom: 0.3rem;
}

.mono-sub {
  font-family: 'DM Mono', monospace;
  font-size: 0.75rem;
  color: var(--accent);
  margin-bottom: 1rem;
}

.globe-info p {
  color: var(--muted);
  line-height: 1.55;
}

.stat-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.8rem;
  margin-top: 1.5rem;
  padding-top: 1.2rem;
  border-top: 1px solid var(--border);
}

.stat-grid strong {
  display: block;
  font-size: 0.95rem;
}

.stat-grid span {
  font-family: 'DM Mono', monospace;
  font-size: 0.65rem;
  color: var(--muted);
}

/* Experiences */
.exp-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.2rem;
}

.exp-card {
  padding: 1.4rem;
  border: 1px solid var(--border);
  border-radius: 14px;
  background: var(--card);
  transition: transform 0.3s ease;
}

.exp-card:hover {
  transform: translateY(-4px);
}

.exp-top {
  display: flex;
  justify-content: space-between;
  margin-bottom: 1.6rem;
}

.exp-dur {
  font-family: 'DM Mono', monospace;
  font-size: 0.68rem;
  color: var(--accent);
}

.exp-card h3 {
  font-size: 1.25rem;
  font-weight: 500;
  margin-bottom: 0.5rem;
}

.exp-card p {
  color: var(--muted);
  font-size: 0.9rem;
  line-height: 1.5;
}

/* Food */
.food-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.2rem;
}

.food-card {
  padding: 1.4rem;
  border-top: 2px solid var(--accent);
  background: var(--card);
  border-radius: 0 0 12px 12px;
}

.food-meta {
  display: flex;
  justify-content: space-between;
  font-family: 'DM Mono', monospace;
  font-size: 0.68rem;
  color: var(--muted);
  margin-bottom: 1rem;
}

.food-card h3 {
  font-size: 1.2rem;
  margin-bottom: 0.45rem;
}

.food-card p {
  color: var(--muted);
  font-size: 0.88rem;
  line-height: 1.5;
}

/* Planner */
.planner-summary {
  color: var(--muted);
  margin-bottom: 0.6rem;
}

.planner-days {
  color: var(--muted);
  margin-bottom: 1.2rem;
}

.planner-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.planner-chip {
  border: 1px solid var(--border);
  background: var(--accent-soft);
  color: var(--fg);
  padding: 0.5rem 0.9rem;
  border-radius: 999px;
  font-size: 0.82rem;
  cursor: pointer;
}

.planner-empty {
  color: var(--muted);
  font-size: 0.9rem;
}

/* Contact */
.contact-box {
  max-width: 520px;
  padding: 1.6rem;
  border: 1px solid var(--border);
  border-radius: 16px;
  background: var(--card);
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.contact-box input {
  width: 100%;
  padding: 0.75rem 0.9rem;
  border-radius: 10px;
  border: 1px solid var(--border);
  background: transparent;
  color: var(--fg);
  font-family: inherit;
}

/* Footer */
.footer {
  display: flex;
  justify-content: space-between;
  padding: 1.5rem 2rem;
  border-top: 1px solid var(--border);
  font-family: 'DM Mono', monospace;
  font-size: 0.7rem;
  color: var(--muted);
}

/* Responsive */
@media (max-width: 960px) {
  .main-nav {
    display: none;
  }

  .menu-toggle {
    display: inline-flex;
  }

  .site-header {
    padding: 0.85rem 1rem;
  }

  .atlas-grid,
  .globe-grid {
    grid-template-columns: 1fr;
  }

  .exp-grid,
  .food-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .section {
    padding: 4rem 1.2rem;
  }
}

@media (max-width: 620px) {
  .exp-grid,
  .food-grid {
    grid-template-columns: 1fr;
  }

  .hero {
    padding: 6rem 1.2rem 3rem;
    min-height: 85vh;
  }

  .hero-kicker {
    font-size: 0.64rem;
  }

  .dest-row {
    grid-template-columns: 36px 1.4fr 1fr;
  }

  .dest-tag {
    display: none;
  }

  .globe-canvas {
    height: 330px;
  }

  .footer {
    flex-direction: column;
    gap: 0.4rem;
    padding: 1.2rem 1rem;
  }
}

/* Reduced Motion */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }

  .scroll-yatra,
  .cursor-dot,
  .cursor-ring {
    display: none;
  }
}
```

---

✅ Run & Deploy Checklist

```bash
npm install
npm run dev
```

Production build check:

```bash
npm run build
npm run preview
```

When deploying to Vercel:

· Framework Preset: Vite
· Build Command: npm run build
· Output Directory: dist
· Node version: 18.x or 20.x
