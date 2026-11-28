# Shaik Fareed - 3D Neon Cybersecurity Portfolio (Vercel Ready)

A responsive, recruiter-focused cybersecurity portfolio built from Shaik Fareed's latest resume with interactive 3D WebGL telemetry and CLI controls.

## Features & Visual Upgrades (Option A)

- **3D Interactive Threat Globe (Three.js):** Real-time WebGL wireframe globe with pulsed global nodes (including Dharmavaram, Hyderabad, and Bengaluru), animated trajectory arcs, and mouse-parallax tilt.
- **Interactive CLI Shell:** Visitors and recruiters can run live commands (`help`, `projects`, `skills`, `achievements`, `experience`, `contact`, `resume`, `theme`, `clear`) directly inside the hero console.
- **Manual + Auto Neon Palette Switcher:** Switch between Cyan, Red, Lime, Gold, and Violet themes in the top telemetry bar or let them auto-rotate.
- **3D Perspective Card Tilt & Specular Glare:** Mouse-tracking tilt physics and neon edge glare across project and skill cards.
- **Cryptographic Text Scramble:** Section headers decode smoothly as they enter the viewport.

## Deploy to Vercel

1. Push this folder to your GitHub repository (`Fareed-sunny/shaik-fareed-portfolio`).
2. Sign in to [vercel.com](https://vercel.com) with GitHub and click **Add New → Project**.
3. Select `shaik-fareed-portfolio`, leave **Framework Preset** as **Other** and **Output Directory** as `.`, and click **Deploy**.
4. `vercel.json` automatically configures clean URLs and security headers (`CSP`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`).

## Local Preview

```bash
python -m http.server 8080
```

Open `http://localhost:8080`.
