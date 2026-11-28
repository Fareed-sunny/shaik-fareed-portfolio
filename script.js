(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  const header = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = [...document.querySelectorAll('.primary-nav a[href^="#"]')];
  const revealItems = document.querySelectorAll('.reveal');
  const sections = [...document.querySelectorAll('main section[id]')];
  const year = document.getElementById('year');
  const threatCount = document.getElementById('threat-count');
  const scrollProgress = document.getElementById('scroll-progress');

  if (year) year.textContent = String(new Date().getFullYear());

  // Apply bold cyber-glitch layer to all main section & card headings
  document.querySelectorAll('.section-heading h2, .project-content h3, .education-card h2, .contact-copy h2').forEach(el => {
    const plain = el.innerText.replace(/\s+/g, ' ').trim();
    el.setAttribute('data-text', plain);
    el.classList.add('cyber-glitch-heading');
  });


  // -------------------------------------------------------------------------
  // 1. NEON PALETTE ENGINE (AUTO + MANUAL SWATCHES)
  // -------------------------------------------------------------------------
  const palettes = [
    { name: 'Cyan', primary: '#00f6ff', soft: '#67fbff', rgb: '0, 246, 255', softRgb: '103, 251, 255', secondary: '#2f7bff', secondaryRgb: '47, 123, 255', success: '#5cff9d', successRgb: '92, 255, 157' },
    { name: 'Red', primary: '#ff243b', soft: '#ff7887', rgb: '255, 36, 59', softRgb: '255, 120, 135', secondary: '#ffd166', secondaryRgb: '255, 209, 102', success: '#5cff9d', successRgb: '92, 255, 157' },
    { name: 'Lime', primary: '#b6ff00', soft: '#d9ff73', rgb: '182, 255, 0', softRgb: '217, 255, 115', secondary: '#00d9ff', secondaryRgb: '0, 217, 255', success: '#ffd166', successRgb: '255, 209, 102' },
    { name: 'Gold', primary: '#ffd166', soft: '#ffe5a3', rgb: '255, 209, 102', softRgb: '255, 229, 163', secondary: '#ff243b', secondaryRgb: '255, 36, 59', success: '#00f6ff', successRgb: '0, 246, 255' },
    { name: 'Violet', primary: '#a855f7', soft: '#cf9cff', rgb: '168, 85, 247', softRgb: '207, 156, 255', secondary: '#00d9ff', secondaryRgb: '0, 217, 255', success: '#ffd166', successRgb: '255, 209, 102' }
  ];
  let paletteIndex = 0;
  let activePalette = palettes[0];
  let autoCycle = !reducedMotion;

  let globeColorCallback = null;

  const applyPalette = idx => {
    paletteIndex = idx;
    activePalette = palettes[paletteIndex];
    root.style.setProperty('--cyan', activePalette.primary);
    root.style.setProperty('--cyan-soft', activePalette.soft);
    root.style.setProperty('--neon-rgb', activePalette.rgb);
    root.style.setProperty('--neon-soft-rgb', activePalette.softRgb);
    root.style.setProperty('--violet', activePalette.secondary);
    root.style.setProperty('--violet-rgb', activePalette.secondaryRgb);
    root.style.setProperty('--green', activePalette.success);
    root.style.setProperty('--green-rgb', activePalette.successRgb);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', activePalette.primary);
    if (typeof globeColorCallback === 'function') globeColorCallback(activePalette);
  };

  applyPalette(0);

  if (!reducedMotion) {
    window.setInterval(() => {
      applyPalette((paletteIndex + 1) % palettes.length);
    }, 3500);
  }

  // -------------------------------------------------------------------------
  // 2. HEADER, SCROLL PROGRESS & NAVIGATION
  // -------------------------------------------------------------------------
  const updateScroll = () => {
    const scrollY = window.scrollY;
    header?.classList.toggle('scrolled', scrollY > 16);
    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
      scrollProgress.style.width = `${pct}%`;
    }
  };
  updateScroll();
  window.addEventListener('scroll', updateScroll, { passive: true });

  menuToggle?.addEventListener('click', () => {
    const isOpen = document.body.classList.toggle('nav-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });

  navLinks.forEach(link => link.addEventListener('click', () => {
    document.body.classList.remove('nav-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Open menu');
  }));

  // -------------------------------------------------------------------------
  // 3. REVEAL OBSERVER & CRYPTOGRAPHIC TEXT SCRAMBLE
  // -------------------------------------------------------------------------
  const scrambleChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#@$%';
  const scrambleElement = el => {
    if (reducedMotion || el.dataset.scrambled === '1') return;
    el.dataset.scrambled = '1';
    const target = el.textContent;
    let iteration = 0;
    const interval = window.setInterval(() => {
      el.textContent = target
        .split('')
        .map((char, idx) => {
          if (char === ' ' || char === '/') return char;
          if (idx < iteration) return target[idx];
          return scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
        })
        .join('');
      iteration += 0.65;
      if (iteration >= target.length) {
        el.textContent = target;
        window.clearInterval(interval);
      }
    }, 28);
  };

  if (!reducedMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          const codeEl = entry.target.querySelector('.scramble-text');
          if (codeEl) scrambleElement(codeEl);
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('visible'));
  }

  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: '-38% 0px -54% 0px' });
    sections.forEach(section => sectionObserver.observe(section));
  }

  // -------------------------------------------------------------------------
  // 4. INTERACTIVE CLI TERMINAL
  // -------------------------------------------------------------------------
  const cliForm = document.getElementById('cli-form');
  const cliInput = document.getElementById('cli-input');
  const cliHistory = document.getElementById('cli-history');
  const terminalOutput = document.getElementById('terminal-output');
  const quickButtons = [...document.querySelectorAll('.cli-quickbar button')];

  const commandResponses = {
    help: [
      { cls: 'accent', text: 'Available commands:' },
      { cls: '', text: '  projects     - List featured security & engineering builds' },
      { cls: '', text: '  skills       - Display VAPT, AppSec, SOC & dev stack' },
      { cls: '', text: '  achievements - Show CTF rank, podiums & TryHackMe labs' },
      { cls: '', text: '  experience   - Summarize Supraja, Cisco & Sunglare roles' },
      { cls: '', text: '  contact      - Show email, phone, LinkedIn & GitHub' },
      { cls: '', text: '  resume       - Open Shaik_Fareed_Resume.pdf in new tab' },
      { cls: '', text: '  clear        - Clear terminal output' }
    ],
    projects: [
      { cls: 'accent', text: '[01] PhishGuard (Jul 2026) — Offline Python SPF/DKIM/DMARC & static attachment triage engine' },
      { cls: 'accent', text: '[02] Web Vulnerability Scanner (2026) — Automated OWASP Top 10 SQLi & XSS scanner' },
      { cls: 'accent', text: '[03] DataZero (Sep–Nov 2025) — Rust & Python NIST SP 800-88 / DoD 5220.22-M sanitization tool' },
      { cls: 'accent', text: '[04] Project Resham (2025–2026) — React & Tailwind handloom provenance & AI try-on platform' }
    ],
    skills: [
      { cls: 'success', text: 'Domains : VAPT, Web AppSec, AppSec, OWASP Top 10, Red Teaming, Incident Response, Digital Forensics, OSINT' },
      { cls: '', text: 'Tools   : Burp Suite, Nmap, Wireshark, Metasploit, Volatility 3, Ghidra, OpenSSL, Cisco Packet Tracer' },
      { cls: '', text: 'Code    : Python, Rust, Java, SQL, MySQL, JavaScript, HTML/CSS, React, Tailwind CSS' }
    ],
    achievements: [
      { cls: 'success', text: '#14 / 771 Teams — SecLeaf Q2 International CTF 2026' },
      { cls: 'accent', text: '1st Place VAPT | 2nd Place SOC | 3rd Place Digital Forensics — Supraja Technologies' },
      { cls: '', text: 'College-Level Winner — Smart India Hackathon 2025 | TryHackMe OWASP Top 10 2025 & Forensics Labs' }
    ],
    experience: [
      { cls: 'accent', text: '• Supraja Technologies (Dec 2025 – Mar 2026) — Cyber Security & Ethical Hacking Intern' },
      { cls: '', text: '• Cisco (Jun 2025 – Aug 2025) — Junior Cyber Security Intern' },
      { cls: '', text: '• Sunglare Technologies Pvt. Ltd (Nov 2023 – May 2024) — Data Engineer Intern' }
    ],
    contact: [
      { cls: 'success', text: 'Email    : shaikfareed54341@gmail.com' },
      { cls: '', text: 'Phone    : +91 8374030403' },
      { cls: '', text: 'LinkedIn : linkedin.com/in/fareed2708' },
      { cls: '', text: 'GitHub   : github.com/Fareed-sunny' }
    ]
  };

  const runCliCommand = raw => {
    if (!cliHistory || !terminalOutput) return;
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      cliHistory.innerHTML = '';
      return;
    }

    const promptLine = document.createElement('p');
    promptLine.innerHTML = `<b>$</b> ${raw.replace(/</g, '&lt;')}`;
    cliHistory.appendChild(promptLine);

    if (cmd === 'resume') {
      const line = document.createElement('div');
      line.className = 'cli-line success';
      line.textContent = '[OPENING] assets/Shaik_Fareed_Resume.pdf ...';
      cliHistory.appendChild(line);
      window.open('assets/Shaik_Fareed_Resume.pdf', '_blank', 'noopener');
    } else if (commandResponses[cmd]) {
      commandResponses[cmd].forEach(item => {
        const line = document.createElement('div');
        line.className = `cli-line ${item.cls}`.trim();
        line.textContent = item.text;
        cliHistory.appendChild(line);
      });
    } else {
      const line = document.createElement('div');
      line.className = 'cli-line warn';
      line.textContent = `Command not found: '${cmd}'. Type 'help' for available commands.`;
      cliHistory.appendChild(line);
    }

    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  };

  cliForm?.addEventListener('submit', e => {
    e.preventDefault();
    if (!cliInput) return;
    runCliCommand(cliInput.value);
    cliInput.value = '';
  });

  quickButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const cmd = btn.dataset.cmd || '';
      runCliCommand(cmd);
    });
  });

  // -------------------------------------------------------------------------
  // 5. 3D PERSPECTIVE TILT CARDS & MAGNETIC BUTTONS
  // -------------------------------------------------------------------------
  let mouseNormX = 0;
  let mouseNormY = 0;

  const floatFields = [...document.querySelectorAll('.float-field')];

  if (window.matchMedia('(pointer: fine)').matches && !reducedMotion) {
    window.addEventListener('pointermove', event => {
      // Exact cursor coordinates (0px offset)
      root.style.setProperty('--mouse-x', `${event.clientX}px`);
      root.style.setProperty('--mouse-y', `${event.clientY}px`);
      mouseNormX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseNormY = (event.clientY / window.innerHeight) * 2 - 1;

      // Subtle magnetic float on visible non-hovered fields based on cursor movement
      floatFields.forEach((field, idx) => {
        if (field.dataset.hovered === '1') return;
        const rect = field.getBoundingClientRect();
        if (rect.bottom < -60 || rect.top > window.innerHeight + 60) return;
        const depth = ((idx % 3) + 1) * 2.2;
        const shiftX = (-mouseNormX * depth).toFixed(2);
        const shiftY = (-mouseNormY * depth).toFixed(2);
        field.style.transform = `translate3d(${shiftX}px, ${shiftY}px, 0)`;
      });
    }, { passive: true });

    document.querySelectorAll('.tilt-card').forEach(card => {
      const maxTilt = Number(card.dataset.tiltMax || 6);
      card.addEventListener('pointerenter', () => {
        card.dataset.hovered = '1';
      });
      card.addEventListener('pointermove', e => {
        card.dataset.hovered = '1';
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const px = x / rect.width;
        const py = y / rect.height;
        const rotY = (px - 0.5) * maxTilt * 2;
        const rotX = (0.5 - py) * maxTilt * 2;
        card.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-6px) scale(1.01)`;
        card.style.setProperty('--glare-x', `${x}px`);
        card.style.setProperty('--glare-y', `${y}px`);
      });

      card.addEventListener('pointerleave', () => {
        card.dataset.hovered = '0';
        card.style.transform = '';
      });
    });

    document.querySelectorAll('.magnetic').forEach(btn => {
      btn.addEventListener('pointermove', e => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }

  if (reducedMotion) return;

  // -------------------------------------------------------------------------
  // 6. 3D WEBGL CYBER THREAT GLOBE (THREE.JS) + 2D PARTICLE NETWORK
  // -------------------------------------------------------------------------
  const globeCanvas = document.getElementById('globe-canvas');
  const mapCanvas = document.getElementById('threat-map');
  const particleCanvas = document.getElementById('cyber-canvas');
  let eventTotal = 2847;

  const init3DGlobe = () => {
    if (!globeCanvas || typeof window.THREE === 'undefined') return false;
    const THREE = window.THREE;

    const renderer = new THREE.WebGLRenderer({ canvas: globeCanvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0.35, 6.4);

    const globeGroup = new THREE.Group();
    globeGroup.position.set(window.innerWidth > 980 ? 2.05 : 0.45, -0.15, 0);
    scene.add(globeGroup);

    const RADIUS = 2.05;

    // Wireframe Geodesic Sphere
    const wireGeo = new THREE.IcosahedronGeometry(RADIUS, 3);
    const wireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(activePalette.primary),
      wireframe: true,
      transparent: true,
      opacity: 0.11
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    globeGroup.add(wireMesh);

    // Outer Orbital Rings
    const ringGeo1 = new THREE.RingGeometry(RADIUS + 0.32, RADIUS + 0.335, 96);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: new THREE.Color(activePalette.primary),
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.18
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.38;
    ring1.rotation.y = Math.PI * 0.15;
    globeGroup.add(ring1);

    const ringGeo2 = new THREE.RingGeometry(RADIUS + 0.58, RADIUS + 0.59, 96);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: new THREE.Color(activePalette.secondary),
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.14
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    globeGroup.add(ring2);

    // Dotted Globe Surface Points (Fibonacci Sphere)
    const dotCount = 1350;
    const dotPositions = new Float32Array(dotCount * 3);
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    for (let i = 0; i < dotCount; i += 1) {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / dotCount);
      dotPositions[i * 3] = RADIUS * Math.sin(phi) * Math.cos(theta);
      dotPositions[i * 3 + 1] = RADIUS * Math.cos(phi);
      dotPositions[i * 3 + 2] = RADIUS * Math.sin(phi) * Math.sin(theta);
    }
    const dotsGeo = new THREE.BufferGeometry();
    dotsGeo.setAttribute('position', new THREE.BufferAttribute(dotPositions, 3));
    const dotsMat = new THREE.PointsMaterial({
      color: new THREE.Color(activePalette.soft),
      size: 0.026,
      transparent: true,
      opacity: 0.45
    });
    const dotsMesh = new THREE.Points(dotsGeo, dotsMat);
    globeGroup.add(dotsMesh);

    // Real-World Cyber Hubs (Lat/Lon -> 3D Vector)
    const hubs = [
      { name: 'Dharmavaram / India', lat: 14.41, lon: 77.72, primary: true },
      { name: 'Hyderabad', lat: 17.38, lon: 78.48 },
      { name: 'Bengaluru', lat: 12.97, lon: 77.59 },
      { name: 'San Francisco', lat: 37.77, lon: -122.41 },
      { name: 'New York', lat: 40.71, lon: -74.0 },
      { name: 'London', lat: 51.5, lon: -0.12 },
      { name: 'Frankfurt', lat: 50.11, lon: 8.68 },
      { name: 'Dubai', lat: 25.2, lon: 55.27 },
      { name: 'Singapore', lat: 1.35, lon: 103.81 },
      { name: 'Tokyo', lat: 35.67, lon: 139.65 },
      { name: 'Sydney', lat: -33.86, lon: 151.2 },
      { name: 'Sao Paulo', lat: -23.55, lon: -46.63 }
    ];

    const latLonToVec3 = (lat, lon, r) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);
      return new THREE.Vector3(
        -(r * Math.sin(phi) * Math.cos(theta)),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta)
      );
    };

    const hubVectors = hubs.map(h => latLonToVec3(h.lat, h.lon, RADIUS + 0.02));
    const hubMatPrimary = new THREE.MeshBasicMaterial({ color: new THREE.Color(activePalette.primary) });
    const hubMatSecondary = new THREE.MeshBasicMaterial({ color: new THREE.Color(activePalette.success) });

    hubVectors.forEach((vec, idx) => {
      const beacon = new THREE.Mesh(
        new THREE.SphereGeometry(hubs[idx].primary ? 0.055 : 0.035, 12, 12),
        hubs[idx].primary ? hubMatSecondary : hubMatPrimary
      );
      beacon.position.copy(vec);
      globeGroup.add(beacon);
    });

    // Animated 3D Threat Arcs
    const activeArcs = [];
    const spawn3DArc = () => {
      let fromIdx = Math.floor(Math.random() * hubVectors.length);
      let toIdx = Math.random() > 0.45 ? 0 : Math.floor(Math.random() * hubVectors.length);
      if (toIdx === fromIdx) toIdx = (fromIdx + 1) % hubVectors.length;

      const start = hubVectors[fromIdx];
      const end = hubVectors[toIdx];
      const mid = start.clone().add(end).multiplyScalar(0.5);
      const dist = start.distanceTo(end);
      mid.normalize().multiplyScalar(RADIUS + 0.25 + dist * 0.28);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const points = curve.getPoints(48);
      const geo = new THREE.BufferGeometry().setFromPoints(points);
      geo.setDrawRange(0, 2);

      const useSec = activeArcs.length % 3 === 0;
      const mat = new THREE.LineBasicMaterial({
        color: new THREE.Color(useSec ? activePalette.secondary : activePalette.primary),
        transparent: true,
        opacity: 0.75
      });

      const line = new THREE.Line(geo, mat);
      globeGroup.add(line);
      activeArcs.push({ line, geo, mat, progress: 0, speed: 0.014 + Math.random() * 0.01, useSec });

      if (activeArcs.length > 9) {
        const old = activeArcs.shift();
        globeGroup.remove(old.line);
        old.geo.dispose();
        old.mat.dispose();
      }

      eventTotal += Math.floor(7 + Math.random() * 28);
      if (threatCount) threatCount.textContent = String(eventTotal).padStart(4, '0');
    };

    // React dynamically to palette switches
    globeColorCallback = pal => {
      wireMat.color.set(pal.primary);
      ringMat1.color.set(pal.primary);
      ringMat2.color.set(pal.secondary);
      dotsMat.color.set(pal.soft);
      hubMatPrimary.color.set(pal.primary);
      hubMatSecondary.color.set(pal.success);
      activeArcs.forEach(arc => {
        arc.mat.color.set(arc.useSec ? pal.secondary : pal.primary);
      });
    };

    // Orient globe initially toward India
    globeGroup.rotation.y = -2.2;
    globeGroup.rotation.x = 0.2;

    let lastArcTime = 0;
    let frameId = 0;

    const animate3D = now => {
      if (now - lastArcTime > 850) {
        spawn3DArc();
        lastArcTime = now;
      }

      globeGroup.rotation.y += 0.0022;
      ring1.rotation.z += 0.0018;
      ring2.rotation.z -= 0.0014;

      // Subtle mouse parallax
      const targetRotX = 0.2 + mouseNormY * 0.14;
      globeGroup.rotation.x += (targetRotX - globeGroup.rotation.x) * 0.04;

      for (let i = activeArcs.length - 1; i >= 0; i -= 1) {
        const arc = activeArcs[i];
        arc.progress += arc.speed;
        const head = Math.min(48, Math.floor(arc.progress * 48));
        const tail = Math.max(0, Math.floor((arc.progress - 0.55) * 48));
        arc.geo.setDrawRange(tail, Math.max(2, head - tail));
        if (arc.progress >= 1.55) {
          globeGroup.remove(arc.line);
          arc.geo.dispose();
          arc.mat.dispose();
          activeArcs.splice(i, 1);
        }
      }

      renderer.render(scene, camera);
      frameId = window.requestAnimationFrame(animate3D);
    };

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      globeGroup.position.x = window.innerWidth > 980 ? 2.05 : 0.45;
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        window.cancelAnimationFrame(frameId);
      } else {
        frameId = window.requestAnimationFrame(animate3D);
      }
    });

    animate3D(performance.now());
    return true;
  };

  // Start 3D globe once Three.js loads (falls back gracefully if offline)
  let has3D = false;
  window.addEventListener('load', () => {
    has3D = init3DGlobe();
    if (has3D && mapCanvas) mapCanvas.style.display = 'none';
  });

  // -------------------------------------------------------------------------
  // 7. AMBIENT PARTICLE NETWORK (AND 2D FALLBACK IF THREE.JS UNAVAILABLE)
  // -------------------------------------------------------------------------
  if (particleCanvas) {
    const pCtx = particleCanvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let particles = [];

    const resizeParticles = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      particleCanvas.width = Math.floor(w * dpr);
      particleCanvas.height = Math.floor(h * dpr);
      particleCanvas.style.width = `${w}px`;
      particleCanvas.style.height = `${h}px`;
      pCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(22, Math.min(54, Math.floor((w * h) / 34000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        r: Math.random() * 1.2 + 0.35,
        a: Math.random() * 0.4 + 0.12
      }));
    };

    const drawParticles = () => {
      pCtx.clearRect(0, 0, w, h);
      const [r, g, b] = activePalette.rgb.split(',').map(Number);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;

        pCtx.beginPath();
        pCtx.fillStyle = `rgba(${r}, ${g}, ${b}, ${p.a})`;
        pCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        pCtx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const o = particles[j];
          const dist = Math.hypot(p.x - o.x, p.y - o.y);
          if (dist < 120) {
            pCtx.beginPath();
            pCtx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(1 - dist / 120) * 0.08})`;
            pCtx.lineWidth = 0.5;
            pCtx.moveTo(p.x, p.y);
            pCtx.lineTo(o.x, o.y);
            pCtx.stroke();
          }
        }
      }
      window.requestAnimationFrame(drawParticles);
    };

    resizeParticles();
    drawParticles();
    window.addEventListener('resize', resizeParticles, { passive: true });
  }
})();
