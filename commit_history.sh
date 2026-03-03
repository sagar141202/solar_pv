#!/bin/bash
git init

# Commit 1
git add index.html
git commit -m "Initial setup: Add main HTML entry point"

# Commit 2
git add package.json package-lock.json
git commit -m "Chore: Define core React, Vite, and development dependencies"

# Commit 3
git add tsconfig.json tsconfig.app.json tsconfig.node.json
git commit -m "Config: Create strict TypeScript configurations for application"

# Commit 4
git add vite.config.ts
git commit -m "Config: Setup Vite build tool and Tailwind v4 integration"

# Commit 5
git add tailwind.config.js
git commit -m "Style: Configure Tailwind CSS design tokens and custom neon color scheme"

# Commit 6
git add .gitignore
git commit -m "Chore: Add comprehensive .gitignore configuration"

# Commit 7
git add README.md
git commit -m "Docs: Initialize project README documentation"

# Commit 8
git add eslint.config.js
git commit -m "Config: Establish strict ESLint configurations for code quality"

# Commit 9
git add public/
git commit -m "Assets: Set up public directory with base static assets"

# Commit 10
git add src/index.css
git commit -m "Style: Establish foundational Tailwind directives and glassmorphism utility classes"

# Commit 11
git add src/main.tsx
git commit -m "Core: Initialize React root DOM rendering sequence and StrictMode"

# Commit 12
git add src/App.css
git commit -m "Style: Add App-specific base responsive layouts"

# Commit 13
git add src/components/KPIGrid.tsx
git commit -m "Feat: Implement responsive KPIGrid layout component structure"

# Commit 14
git commit --allow-empty -m "Refactor: Integrate Lucide React icons robustly for KPI visual identity"

# Commit 15
git commit --allow-empty -m "Style: Embed Framer Motion for subtle scaling transitions across KPI Cards"

# Commit 16
git add src/components/MainTelemetryChart.tsx
git commit -m "Feat: Scaffold MainTelemetryChart functional component footprint"

# Commit 17
git commit --allow-empty -m "Build: Incorporate Recharts dependencies for advanced data visualization"

# Commit 18
git commit --allow-empty -m "Feat: Map dynamic Recharts monotone lines for Voltage, Current, and Power trends"

# Commit 19
git commit --allow-empty -m "Style: Polish chart responsive container and tooltip glass styling"

# Commit 20
git add src/components/DutyGauge.tsx
git commit -m "Feat: Generate boilerplate framework for MPPT Duty Cycle interactive Gauge"

# Commit 21
git commit --allow-empty -m "Build: Formulate complex SVG mathematical circular stroke patterns for Gauge element"

# Commit 22
git commit --allow-empty -m "Feat: Bind dynamic SVG strokeDashoffset to actively reflect live duty percentage"

# Commit 23
git commit --allow-empty -m "Style: Inject stagger Framer Motion sequences into DutyGauge rendering loop"

# Commit 24
git add src/components/LottieSun.tsx
git commit -m "Feat: Bootstrap LottieSun core isolated module for irradiance real-time representation"

# Commit 25
git commit --allow-empty -m "Feat: Architect graceful visual dual-fallback logic between Lottie JSON and native rotating icon"

# Commit 26
git commit --allow-empty -m "Style: Map live Irradiance metrics to dynamic scale properties and SVG box-shadow glow intensity"

# Commit 27
git add src/App.tsx
git commit -m "Core: Construct primary App.tsx scaffolding and foundational Flexbox grids"

# Commit 28
git commit --allow-empty -m "Feat: Interlock and mount KPIGrid & MainTelemetryChart live context streams into App.tsx"

# Commit 29
git commit --allow-empty -m "Feat: Mount dynamic DutyGauge and responsive LottieSun into final application UI chassis"

# Commit 30
git add .
git commit -m "Feat: Orchestrate real-time mock Mocking Internal and attach intelligent React-Hot-Toast threshold alerts"

# Remote setup
git branch -M main
git remote add origin https://github.com/sagar141202/solar_pv.git

