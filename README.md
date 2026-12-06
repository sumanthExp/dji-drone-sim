# DJI Drone Flight Simulator

A browser-based 3D drone flight simulator built with **Three.js + TypeScript + Web Gamepad / WebHID API**, tailored for practicing with a **DJI FPV Remote Controller 3** (and RC 2 / standard gamepads / keyboard).

**Live Demo (GitHub Pages):** https://sumanthexp.github.io/dji-drone-sim/

## Screenshots

### Golden Hour Training Park & Precision Pads
![Golden Hour Training Park](screenshots/01-golden-hour-park.png)

### Pro 3D Technical Course (16 Gates · Climb Chimneys, Power-Dive Shafts & Split-S)
![Pro 3D Technical Course](screenshots/02-pro-technical-course.png)

### Cine Academy — Guided 360° Lighthouse Orbit Shot Coach (FPV View)
![Cine Academy Lighthouse Orbit](screenshots/03-cine-academy-lighthouse.png)

### Snowfall Alpine Weather, ND16 Filter & Animated Pedestrians
![Snowfall Alpine with ND16](screenshots/04-snowfall-alpine.png)

### Indoor Bando Warehouse (Avata 2 Cinewhoop Practice & Mini-Map Radar)
![Indoor Bando Warehouse](screenshots/05-bando-warehouse.png)

### Mountain Ridge & 70m Waterfall Cliff Dive
![Mountain Ridge & Waterfall Dive](screenshots/06-mountain-waterfall.png)

### Night City Skyline (DJI Mini 4 Pro & Neon Canyon)
![Night City Skyline](screenshots/07-night-city-skyline.png)

## Features

- **Real DJI Drone Profiles:** Official speed, climb/descent, thrust-to-weight, wind sensitivity, and battery voltage specs for **DJI Avata 2**, **DJI Neo**, **DJI Mini 4 Pro**, and **DJI FPV / 5" O4 Freestyle**.
- **Official DJI FPV Remote Controller 3 Support:**
  - Auto-detects macOS Raw USB HID (`VID 0x2ca3`, `PID 0x1021`) and Standard GameController mappings.
  - Guided **Auto-Map All 4 Sticks** wizard (auto-detects axes + polarity), Capture Center, Record Min/Max, Mode 1/2/3, Throttle Spring ON/OFF, deadzone, expo & Acro deg/s rates.
  - **Direct USB WebHID** button & switch binding + live Camera Tilt Dial (`-90°` to `+45°`) across all flight modes.
- **Authentic Flight Physics & Controls:**
  - **DJI CSC Rotor Startup & Shutoff:** Hold both sticks down & inward (`↘ ↙`) or outward (`↙ ↘`) to start motors; hold throttle down after landing to stop rotors.
  - **4 Flight Modes:** `CINE`, `NORMAL`, `SPORT`, and full 6-DOF **`ACRO`** (unlimited 360° flips, rolls, Split-S dives) plus **Easy-ACRO Flip** (`F`/`G`/`V`), **Turtle Mode** (`T`), and **Return-to-Home (RTH)** (`H`).
  - Propwash/VRS buffeting, brushless ESC motor inertia, ground effect, translational lift, rotor downwash dust & crash spark particles, and 4-motor harmonic audio.
- **4 Practice Scenarios & Cine Academy:**
  - **Training Park & Precision Pads** (ground, elevated deck, tower rooftop, narrow pillar bullseyes)
  - **FPV Racing Circuit (10 Gates)** with live split/lap/best timers
  - **Pro 3D Technical Course (16 Gates)** with vertical climb chimneys, horizontal power-dive rings, sideways chicanes, corkscrew spiral tower, and double-decker Split-S gate
  - **Cinematic Orbit & Alley** + **Cine Academy** (5 guided cinematic shot lessons with 3D rails, live framing & stick smoothness grading)
- **Weather, Optical ND Filters & Thermal Battery Health:**
  - **Harsh Sun**, **Partly Cloudy**, **Overcast / Fog**, **Light Rain** (3D rain streaks), and **Snowfall / Alpine** (snow-covered terrain & 3D snowflakes), plus adjustable **Outside Temperature (`-20°C` to `+45°C`)** and **Wind Speed / Direction / Gusts**.
  - Interactive **ND Filters (`NO ND` / `ND8` / `ND16` / `ND32` / `ND64`)** that adjust live exposure, glare, and shutter speed (`1/120` 180° rule).
  - Animated pedestrians, joggers, and drone-tracking spectators with proximity safety warnings.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in **Chrome** or **Edge**.

## Build & Test

```bash
npm test
npm run build
```
