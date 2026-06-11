# IHINGA AI — Complete Figma Make Prototype Prompt

---

## OVERVIEW

Design a **complete, fully interactive prototype** of **IHINGA AI** — an AI-powered agricultural intelligence platform for Rwanda. The system serves farmers, cooperative leaders, agricultural officers, agronomists, researchers, and admins. It provides real-time climate intelligence, crop monitoring, AI-driven recommendations, marketplace trading, alert management, and district-level surveillance across Rwanda's 30 districts.

**App tagline:** "Agricultural Intelligence for a Climate-Resilient Rwanda"

---

## DESIGN SYSTEM & VISUAL IDENTITY

### Color Palette
| Token | Value | Usage |
|---|---|---|
| **Primary / Forest Green** | `#16a34a` (oklch: `0.55 0.17 145`) | CTAs, active states, crop health indicators |
| **Amber Glow** | `#f59e0b` (warm amber/gold) | AI recommendations, warnings, highlights |
| **Clay / Terracotta** | `#c2410c` (burnt orange) | Error states, drought risk |
| **Sky Blue** | `#0ea5e9` | Rainfall, water metrics |
| **Destructive Red** | `#dc2626` | Critical alerts, high severity |
| **Background (Light)** | `#faf9f7` (warm off-white) | Page background |
| **Background (Dark)** | `#0d1110` (deep forest dark) | Dark mode background |
| **Sidebar** | `#0f1a14` (dark forest) | App sidebar |
| **Card** | `#ffffff` light / `#151f17` dark | Card surfaces |
| **Muted** | `#f4f4f0` / `#1e2920` | Secondary backgrounds |
| **Forest Gradient** | From `#0f2d1a` to `#1a3d25` | Hero banner, AI panels |
| **Sunrise Gradient** | From `#f59e0b` to `#16a34a` | Primary buttons, active nav, badges |

### Typography
- **Display / Headings:** Playfair Display or similar elegant serif — large, editorial headings (h1: 48–72px, h2: 28–36px)
- **Body / UI:** Inter or system sans-serif — clean, readable (14–16px base)
- **Mono:** Used for KPI numbers, codes, timestamps — tabular figures
- **Uppercase tracking:** Used extensively for labels, tags, section headers (`text-[11px] uppercase tracking-widest`)

### Shape Language
- **Border radius:** Extremely rounded — cards use `border-radius: 24px` (rounded-3xl), inputs/pills use `12–16px`, icons use `14–16px`
- **Shadows:** Layered, soft — `shadow-card` (subtle), `shadow-luxe` (premium, deep), `shadow-glow` (green ambient)
- **Glass morphism:** Frosted glass panels (`backdrop-blur + bg-white/5 or bg-black/20`) used in hero, auth, and AI panels
- **Gradients:** Heavy use — linear, radial, mesh gradients for depth and atmosphere

### Animation Principles (describe in prototype)
- Float animations on decorative blobs
- Pulse ring animations on live indicators (green dot)
- Glow pulse on active AI elements
- Smooth hover: `translateY(-2px)` + shadow lift on cards
- Fade-in for alerts and error states
- Sparkline charts animate on load

### Dark / Light Mode
- Both modes must be fully designed
- Light: warm parchment background (`#faf9f7`), dark sidebar, clean white cards
- Dark: deep forest dark (`#0d1110`), glowing amber highlights, dark cards
- Toggle button always present in topbar and on auth pages

---

## APP ARCHITECTURE

### Shell Layout (Authenticated App)
```
┌─────────────────────────────────────────────┐
│ SIDEBAR (280px, sticky, dark forest)        │
│ ┌─────────────────────────────────────────┐ │
│ │ Logo: Leaf icon + "IHINGA AI" + tagline │ │
│ │─────────────────────────────────────────│ │
│ │ Navigation items (role-specific)        │ │
│ │ [Active item has left accent bar +      │ │
│ │  sunrise gradient bg + bold label]      │ │
│ │─────────────────────────────────────────│ │
│ │ Premium badge card (sunrise gradient)   │ │
│ │ User avatar + name + district + role    │ │
│ │ Sign out button                         │ │
│ └─────────────────────────────────────────┘ │
├─────────────────────────────────────────────┤
│ TOPBAR (sticky, blur backdrop)              │
│ [Live indicator] [District dropdown]        │
│ [Search bar: "Ask anything..."]             │
│ [Language EN/RW/FR] [Theme] [Bell] [Avatar] │
├─────────────────────────────────────────────┤
│ MAIN CONTENT AREA                           │
│ (max-width: 1500–1600px, centered)          │
└─────────────────────────────────────────────┘
│ FLOATING VOICE AI BUTTON (bottom-right,    │
│ fixed, sunrise gradient, mic icon)          │
```

### Floating Voice AI
- Fixed bottom-right corner button
- Circular, large (56–64px), sunrise gradient, Mic icon
- On hover: scale up + glow shadow
- On click: expands into small panel showing waveform visualization

---

## ALL PAGES — COMPLETE SPECIFICATIONS

---

### PAGE 1: LANDING PAGE (`/`)
**Public marketing page, no sidebar**

#### Header (Sticky)
- Logo left: green leaf icon in rounded square + "IHINGA AI" bold + tagline
- Nav links: Platform | Intelligence Map | How It Works | Impact
- Right: Moon/Sun toggle + "Sign In" ghost button + "Request Demo" filled green CTA button

#### Hero Section
- Full-viewport height section
- Background: aerial photo of Rwanda's green terraced hills at golden hour, overlaid with gradient fade (top-to-bottom: dark to transparent)
- Animated data streams: thin horizontal lines drifting left-to-right across background
- **Left column (text):**
  - Live indicator badge: pulsing green dot + "Live climate intelligence for Rwanda" — rounded pill
  - H1: "Agricultural Intelligence for a **Climate-Resilient** Rwanda" — "Climate-Resilient" in primary green
  - Paragraph: "Transform climate uncertainty into confident farming decisions using AI-powered predictions, localized weather intelligence, and actionable recommendations."
  - CTA row: [Explore Platform →] primary green button + [▶ Watch Demo] outline button
  - Trust icons row: 🛰️ Satellite-powered | | 📡 Real-time monitoring
- **Right column (data card — glass morphism):**
  - Card header: Activity icon + "Eastern Province" + "Live · Updated 2m ago" + "Optimal" green badge
  - 3-column metric grid:
    - Climate Risk Score: **Low** (green) / 18/100
    - Rainfall Forecast: **42mm** (sky blue) / Next 7 days
    - Yield Prediction: **+12%** (green) / vs last season
  - Crop Health Index chart: area chart line showing growth trend to 94%
  - AI recommendation bar: green background + leaf icon + "AI recommendation: Optimal window to plant maize opens in 4 days."
  - Floating chips (animated float):
    - Top-left: rain icon + "Rainfall / High likelihood"
    - Bottom-right: shield icon + "Drought risk / Minimal"

#### Trust Section
- 6-column icon strip: e.g., MINAGRI, RAB, Meteo Rwanda, UN FAO, World Bank, etc. logos/names in muted gray
- Label: "Trusted by Rwanda's agricultural institutions"

#### Story Section
- Two columns
- Left: Large editorial heading "412,000 farmers. One intelligence network."
- Right: Stats: 30 Districts | 214 Weather Stations | 4 Provinces | 91% AI Accuracy
- Below: paragraph about platform mission

#### How It Works (3-step)
- Step 1: 🛰️ Satellite + sensor data collection
- Step 2: 🤖 AI model analysis & prediction
- Step 3: 📱 Actionable recommendations delivered to farmers
- Visual: numbered cards with icons, connected by dotted line

#### Features Section
- Grid of 6 feature cards (rounded-3xl, hover lift):
  - 🌦️ Climate Intelligence — "Real-time forecasts for every district"
  - 🌱 Crop Monitoring — "Track every field's health and growth stage"
  - 🤖 AI Assistant — "24/7 advisor in Kinyarwanda, English & French"
  - 🛒 Marketplace — "Trade directly with verified Rwandan growers"
  - 🚨 Early Warnings — "Get alerts before drought or flood strikes"
  - 📊 Reports & Analytics — "Deep yield and profit analytics"

#### Intelligence Map Section
- Full-width section with Rwanda map visualization
- Colored district highlights showing risk levels
- Legend: Low (green) / Watch (amber) / High (clay) / Critical (red)
- Headline: "Every district. Every crop. Every risk."

#### Impact Section
- 4 large animated number counters:
  - 412,000+ Farmers Served
  - 30 Districts Monitored
  - 28% Average Yield Increase
  - 214 Weather Stations
- Dark background section with amber number highlights

#### Technology Section
- Headings: "Powered by the best in agricultural AI"
- Icon + label grid: Satellite Imagery | Soil Sensors | Weather Stations | Machine Learning | Mobile SMS | Kinyarwanda NLP

#### Testimonials Section
- 3 quote cards (carousel)
  - "IHINGA AI told me to delay planting by 4 days — I had the best harvest in 6 years." — Jean Mugabo, Musanze
  - "The drought warning saved our entire cooperative's maize season." — Aline Karemera, Huye Coop
  - "As an officer, I can now coordinate 30 districts from one screen." — Eric Nzeyimana, MINAGRI

#### CTA Section
- Dark forest gradient background
- Headline: "Start farming with intelligence"
- Subheadline: "Join Rwanda's AI agricultural network today — free for farmers."
- Two buttons: [Create Free Account] + [Book a Demo]

#### Footer
- Logo + tagline
- Link columns: Platform | Resources | Company | Legal
- Social icons
- Copyright: "© 2026 IHINGA AI. Building a climate-resilient Rwanda."

---

### PAGE 2: SIGN IN (`/signin`)
**Auth page, no sidebar, full-page layout**

- Background: Rwanda hero aerial photo, `opacity: 0.08`, overlaid with gradient
- Decorative blurred circles (green + forest tones) in corners
- Theme toggle button (top-right)

**Desktop: 2-column layout**
- **Left panel (cinematic):**
  - IHINGA AI logo + wordmark
  - Badge pill: "Secure operator login"
  - H1: "Welcome back to **the network.**" (green highlight)
  - Paragraph: "Stations, satellites and 412,000 fields are waiting for your next decision."
- **Right panel (form card — rounded-3xl):**
  - H2: "Sign in"
  - Subtext: "Sign in to access the platform."
  - **Form fields:**
    - Email/Phone field — mail icon + input
    - Password field — lock icon + input
    - Role dropdown — "Sign in as" label + select: Farmer | Cooperative Leader | Agricultural Officer | Agronomist | Researcher | Admin
  - Error state: clay/red background error banner
  - Submit button: [→ Sign in] — full width, sunrise gradient, rounded-xl
  - Links row: "Forgot password?" (left) | "Create account →" (right)

**Mobile:** Single column, centered card

---

### PAGE 3: SIGN UP (`/signup`)
**Auth page, centered card layout**

- Same background treatment as Sign In
- Logo + "Join the network" tagline
- Card: max-width 672px

**2-column form grid:**
- Full Name (user icon)
- Email (mail icon)
- Phone number (phone icon)
- District dropdown: Musanze | Kigali | Huye | Rubavu | Nyagatare | Karongi | Gicumbi | Rwamagana
- Sector (map-pin icon) — text input e.g. "Kinigi"
- Role dropdown: Farmer | Cooperative Leader | Agricultural Officer | Agronomist | Researcher | Admin
- Password (lock icon)
- Confirm Password (lock icon)

- Full-width CTA: [→ Create account & verify] — sunrise gradient
- Bottom link: "Already registered? Sign in"

---

### PAGE 4: OTP VERIFICATION (`/otp`)
**Centered single card, 504px max width**

- IHINGA AI logo + link to home
- Card with shield-check icon in green circle
- H2: "Verify it's you"
- Subtext: "We sent a 6-digit code to your phone. Demo code: 000000"
- **6 large input boxes** (each 48×56px), spaced evenly, bordered, centered numbers
  - Empty state: border-border
  - Filled state: border-primary + shadow
  - Error state: border-clay
- Verifying state: spinner + "Verifying…"
- Success overlay: full-card overlay with large checkmark in sunrise gradient circle + "Verified" + "Entering the network…"
- Resend row: "Resend in 00:45" countdown + [↻ Resend code] button (disabled until countdown)

---

### PAGE 5: FORGOT PASSWORD (`/forgot`)
- Simple centered card
- Email input
- Submit: "Send reset link"
- Back to Sign In link

### PAGE 6: RESET PASSWORD (`/reset`)
- New Password + Confirm Password inputs
- Submit button
- Success state

---

### PAGE 7: FARMER DASHBOARD (`/dashboard` — Farmer role)
**Main authenticated dashboard for individual farmers**

#### Hero Welcome Section (full-width banner)
- Full-width card with background Rwanda landscape photo
- Dark forest gradient overlay
- Animated floating amber glow blob (top-right)
- "Good morning, Jean ☀️" — large display font
- "Here's everything your farm needs today." — subtitle
- 3 quick-stat pills floating over the image:
  - 🌱 4 active fields
  - 🌧️ Rain likely Wednesday
  - 💰 RWF 2.4M projected profit

#### KPI Strip (4 cards)
| KPI | Value | Unit | Tone | Delta |
|---|---|---|---|---|
| Climate Risk | Low | — | Forest green | -8% wk |
| Rainfall | 42 | mm | Sky blue | +15% |
| Soil Moisture | 68 | % | Amber | stable |
| Irrigation | Active | — | Clay | 3h left |

Each KPI card:
- Icon (top-right in tinted circle)
- Large bold value + unit
- Caption below (e.g., "Next 7 days")
- Delta badge (green for positive, red for negative)
- Tiny sparkline chart at bottom (8 data points)

#### Main Content: 8-column + 4-column grid

**Left (8 columns):**

**Crop Overview Panel** (rounded-3xl card):
- Header: "Crop overview" + "View all 12" link
- 4-column crop card grid:

Each Crop Card:
- Tall image (crop photo: coffee/maize/tea/beans)
- Crop name + location overlay (bottom)
- Growth stage badge (e.g., "Flowering · week 14")
- Health score bar (color-coded: 90%+ green, 70–90% amber, <70% clay)
- Status chip: Flowering | Vegetative | Harvest | Emerging | Maturing | Planted

Crops shown:
1. Arabica Coffee — Field A, Musanze — Flowering week 14 — Health 92%
2. Maize — Field C, Musanze — Vegetative week 6 — Health 78%
3. Tea — Plot 2, Nyamagabe — Harvest cycle — Health 88%
4. Beans — Field B, Musanze — Emerging day 11 — Health 71%

**Farm Profit Prediction** (2/3 width card):
- Header: "Farm profit prediction" + "+RWF 2.4M vs last season" (right-aligned, green)
- Area + dashed line chart: 8-month projection
  - Solid amber area: actual profit (Jan–Aug, 1.2M to 2.9M RWF)
  - Dashed green line: forecast
  - Axes labeled, grid lines, tooltip on hover

**AI Recommendation Card** (1/3 width, forest gradient, white text):
- "AI recommendation" label + sparkles icon (amber)
- Headline: "Delay maize irrigation by 36 hours."
- Body: "Rainfall probability is 78% Wednesday morning. Holding will save 1,200L and protect root oxygenation."
- Two buttons: [Apply] amber filled + [Dismiss] ghost

**Water Usage Chart** (full-width span):
- Header: "Water usage · Last 14 days · litres" + "12% more efficient" indicator
- Dual line chart: "used" (sky blue solid) vs "ideal" (forest dashed)
- 14 data points (D1–D14), Y axis ~360–480L range

**Right sidebar (4 columns):**

**Farm Score Card** (sunrise gradient):
- Circular progress ring (86/100)
- "AI Farm Score: 86 — Excellent"
- "Top 12% in Northern Province this month."

**Upcoming Tasks Panel**:
- Header: calendar icon + "Upcoming"
- 4 task rows with icon, title, tag, time:
  - 07:00 — Inspect coffee canopy — Field A
  - 10:30 — Irrigate maize zone B — Zone B · 1,800L
  - 14:00 — Cooperative meeting — Musanze hall
  - Tomorrow — Soil sampling — beans (AI suggested)

**Market Prices Panel**:
- Header: banknote icon + "Market prices" + "Today · Kigali"
- 4 rows: Crop name | RWF price | delta badge (green/red)
  - Coffee: RWF 4,200/kg → +3.2%
  - Maize: RWF 480/kg → -1.1%
  - Beans: RWF 850/kg → +0.8%
  - Tea: RWF 1,100/kg → +2.0%

**Rwandan Proverb Quote Card**:
- Forest-to-amber gradient
- Large quote icon (decorative, amber, 48px)
- "Ubuhinzi ni urufunguzo rw'iterambere." — Farming is the key to development.
- "Rwandan agricultural proverb"

---

### PAGE 8: OFFICER DASHBOARD (`/dashboard` — Officer role)
**National command surface for agricultural officers**

#### Full-Viewport Hero (cinematic)
- Background: Rwanda aerial landscape photo at full opacity
- Dark sidebar-tone gradient overlay from left
- Floating amber glow blob (top-left, animated)

**Left (7 columns):**
- Badge row:
  - Green pulsing dot + "Live Surveillance" pill (glass-dark)
  - "AI confidence 91%" amber pill
  - Satellite icon + "214 stations · 30 districts" text
- H1: "Rwanda **climate operations** command surface" (amber highlight)
- Description: "Real-time district intelligence, vegetation health, and rainfall anomalies — integrated across MINAGRI, RAB, and Meteo Rwanda networks."
- **Interactive Rwanda Map** (SVG, full-width within column)
  - All 30 districts drawn as polygons
  - Color-coded by severity: green (low) → amber (watch) → clay (high) → red (critical)
  - Hover state: district highlights + tooltip shows name + severity score
  - Click state: updates right panel with district detail

**Right sidebar (5 columns):**
Four "OpsStat" cards (glass-dark style, white text):
- 🔺 Districts under warning: **7** · "2 critical · 5 watch"
- 📊 Farmer distress signals: **1,284** · "↑ 18% vs last 24h"
- 🧠 Prediction confidence: **91%** · "Stable · 7-day horizon"
- 🛡️ Intervention readiness: **86%** · "Teams in 24 districts"

**Focus District Card** (glass-dark, rounded-2xl):
- "Focus district" label + province name
- District name (large display) + severity number (amber, large)
- 3-column mini grid: Rain (mm) | NDVI | Wind speed
- Updates when map district is clicked

#### KPI Strip (4 cards, full-width)
| KPI | Value | Tone |
|---|---|---|
| Active Districts | 30 | Forest |
| Rainfall Anomaly | -34% | Sky blue |
| Crop Stress Index | High | Clay |
| Pest Outbreak Risk | 3 | Amber |

#### National Rainfall Anomaly Chart (8-col) + AI Strategic Insight Panel (4-col)

**Chart (8-col):**
- Header: "National rainfall anomaly" + subtitle + 3 legend pills (Baseline green, Observed amber, Anomaly red)
- Area chart: 10 weeks (W1–W10)
  - Dashed green line: baseline (~42–62mm)
  - Filled amber area: observed (dropping from 40 to 26mm)
  - Red line: anomaly (deepening to -36 by W7)

**AI Strategic Panel (4-col, forest gradient):**
- "Officer AI · Strategic" label + brain icon
- 3 insight cards (white/5 bg, hover):
  - "Eastern Province rainfall deficit increasing faster than seasonal baseline."
  - "High maize stress probability detected in Nyagatare within 72h."
  - "Flood risk escalation projected for Nyamasheke in 5–7 days."
  - Each shows: AI confidence % (88%, 90%, 92%)
- "Open AI Intelligence →" amber link

#### District Severity Ranking (7-col) + Live Activity Feed (5-col)

**Ranking Table:**
- Header: "District severity ranking" + "View all 30 →" link
- Top 6 rows showing: rank # | district name + province | gradient severity bar | score + mm/wk
- Bar gradient: green → amber → red based on value

**Live Activity Feed:**
- Header: Radio icon + "Live activity feed" + pulsing green dot + "streaming"
- 7 scrollable activity items, each with:
  - Tinted icon circle (color by severity)
  - Title + location + time
  - Severity badge (Critical | High | Watch | Info | Action)
- Items include: drought signals, irrigation failures, pest clusters, rainfall events, coop reports, intervention deployments

#### Bottom Section: Intervention Readiness (4-col) + Cooperative Yield Chart (8-col)

**Radial chart:** 86% readiness, amber color, "24 districts staffed"

**Bar chart:** Cooperative yield (Jan–Aug), amber bars, Y-axis in tonnes, "+9% YoY" indicator

---

### PAGE 9: CLIMATE INTELLIGENCE (`/climate`)

**Page header:** "Climate Intelligence" + "Rwanda-wide forecasts, district risk maps and seasonal projections — powered by AI."

**KPI Strip (4 cards):**
- Avg. temp: 21.8°C (amber) · +0.4°
- Rainfall: 142mm (sky) · +12%
- Humidity: 71% (forest) · stable
- Wind avg: 9.2 km/h (clay) · NE

**District Risk Map (7-col) + Rainfall Forecast Chart (5-col):**

**District grid:**
- 8 districts in 4-column grid, color-coded tiles:
  - Green (risk <30): Musanze 22%, Huye 18%, Gicumbi 24%
  - Amber (30–50): Kigali 35%, Karongi 27%, Rusizi 31%
  - Red (>50): Nyagatare 58%, Rubavu 41%
- Each tile: district name + drought risk % + "drought risk" label
- Hover: scale-up effect

**Rainfall Forecast Chart:**
- Area chart, 12 months (J–D)
- Solid area: actual rainfall
- Dashed line: AI forecast
- Gradient fill under actual line

**Drought Severity Bar Chart (full-width):**
- All 8 districts on X-axis
- Two grouped bars per district: drought risk (amber) + rainfall (forest)
- Rounded top corners on bars

---

### PAGE 10: CROP MONITORING (`/crops`)

**Header:** "Crop Monitoring" + "Every field, every stage — visualised in one place."

**Section card:** "8 active fields · Hover a card to inspect canopy health."

**4-column responsive grid of crop cards:**

Each card (rounded-3xl, shadow-card, hover: lift + shadow-luxe):
1. Arabica Coffee · A — Flowering w14 — Health 92 — Musanze
2. Maize · C — Vegetative w6 — Health 78 — Musanze
3. Tea · Plot 2 — Harvest — Health 88 — Nyamagabe
4. Beans · B — Emerging d11 — Health 71 — Musanze
5. Arabica Coffee · D — Maturing w22 — Health 85 — Huye
6. Maize · E — Planted d3 — Health 64 — Nyagatare
7. Tea · Plot 5 — Vegetative — Health 81 — Karongi
8. Beans · G — Flowering — Health 76 — Rubavu

**Each crop card contains:**
- Tall photo (200px, object-cover) — hover: zoom-in effect
- Bottom overlay (gradient): field name + location chip
- Growth stage badge (pill)
- Health bar: percentage + color (green ≥85, amber 70–84, clay <70)
- Status chip (color-coded): Flowering (green) | Vegetative (sky) | Harvest (amber) | Emerging (forest) | Maturing (primary) | Planted (muted)

---

### PAGE 11: MARKETPLACE (`/marketplace`)

**Header:** "Marketplace" + "Discover, compare and trade with verified Rwandan growers."

**Live District Prices Section (6-column grid):**
- 6 district tiles (rounded-2xl, secondary bg):
  - Kigali: RWF 3,800 · +1.0%
  - Musanze: RWF 3,920 · +1.3%
  - Huye: RWF 4,040 · +1.6%
  - Rubavu: RWF 4,160 · +1.9%
  - Nyagatare: RWF 4,280 · +2.2%
  - Karongi: RWF 4,400 · +2.5%
- Label: "Updated hourly · RWF per kg"
- Each tile: district name + price (large display) + % change (forest green)

**Product Listings Grid (3-column):**

6 listing cards (rounded-3xl, hover: lift + scale + shadow-luxe):
1. Arabica Coffee · Grade A — Musanze Coop — RWF 4,200/kg — +3.2% ↑
2. White Maize — Nyagatare Farms — RWF 480/kg — -1.1% ↓
3. Highland Tea Leaves — Nyamagabe Estate — RWF 1,100/kg — +2.0% ↑
4. Climbing Beans — Huye Cooperative — RWF 850/kg — +0.8% ↑
5. Robusta Coffee — Kayonza Farmers — RWF 3,100/kg — +1.6% ↑
6. Yellow Maize — Bugesera Coop — RWF 460/kg — -0.4% ↓

**Each listing card:**
- 160px photo (hover: zoom 110%)
- Product name (display font)
- Seller name (muted small)
- Price (large, RWF format)
- Trend indicator (TrendingUp green / TrendingDown red icon + %)
- [🛍️ Buy] button — sunrise gradient, bottom-right

---

### PAGE 12: AI ASSISTANT (`/ai`)

**Header:** "AI Assistant" + "Your always-on agricultural co-pilot, fluent in Kinyarwanda, English and French."

**8-col chat + 4-col suggestions layout:**

**Chat Window (8-col, 640px tall card):**
- **Chat header:**
  - Bot avatar: sunrise gradient rounded-xl + Bot icon (white)
  - "IHINGA AI" display name
  - "Online · context: 4 fields" — green pulsing dot + text
- **Message thread (scrollable):**
  - AI message (left-aligned): secondary bg rounded-2xl, rounded-bl-sm
    - "Muraho Jean! I've reviewed your fields this morning. How can I help your farm today?"
  - User message (right-aligned): sunrise gradient bg, white text, rounded-br-sm
    - "When should I irrigate my maize?"
  - AI response with detailed recommendation about delaying 36 hours, saving 1,200L
  - Typing indicator: 3 bouncing dots (animated)
- **Input bar (bottom):**
  - Mic button (secondary bg rounded-xl)
  - Text input: "Ask about crops, weather, markets…"
  - Send button: sunrise gradient + send icon

**Quick Suggestions Panel (4-col, forest gradient, white text):**
- "✨ Quick suggestions" header
- 4 suggestion buttons (white/5 bg, full-width, text-left):
  - "When should I irrigate my maize?"
  - "What's the best fertilizer for coffee in Musanze?"
  - "Predict my bean harvest for next month"
  - "How do I prevent leaf rust on my coffee?"
- Clicking any sends that message to the chat

---

### PAGE 13: AI INTELLIGENCE (`/intelligence`)
**Officer/Researcher — Advanced predictive models**

**Page header:** "AI Intelligence" + subtitle + badge pill: "Model · IHINGA-CLIMATE-v3"

**Strategic Insight Banner (forest gradient, full-width):**
- Animated amber glow blob (top-right) + chart-4 glow blob (bottom-left)
- "Strategic insight" pill (glass-dark)
- H2 (large): "Eastern Province rainfall deficit is widening **2.3× faster** than the 10-year seasonal baseline."
- Paragraph: "Probability of escalation to a drought emergency reaches 78% within 9 days unless mitigation in Nyagatare and Gatsibo is initiated."
- Right: Radial confidence chart showing **91%** with "model certainty" label

**Rainfall Forecast Envelope Chart (8-col):**
- 14-day area chart (D1–D14)
- Filled amber band: upper confidence bound
- Solid amber line: predicted
- Solid green line: actual (first 7 days only)
- "90% confidence band" annotation

**Anomaly Detection Chart (4-col):**
- 24-hour line chart (0h–23h)
- Red line with dots, two spikes at 17h and 21h
- Warning note: "⚠ 2 anomalies flagged · 17:00 humidity spike, 21:00 wind shear"

**3 Insight Cards (col-span-4 each):**
1. 🧠 Pest spread simulation — Fall armyworm dispersion modelled — AI 84% confidence
2. 📈 Seasonal yield outlook — Coffee +6%, Maize -4%, Beans stable — AI 88% confidence
3. 📊 Environmental trend — NDVI rising in Western Province — AI 92% confidence

---

### PAGE 14: WEATHER ALERTS (`/weather`)

**Header:** "Weather Alerts" + "Real-time advisories tailored to your fields and crops."

**Alert Cards Grid (responsive 3-col):**
4 alert cards with gradient backgrounds:
1. 🌧️ **Heavy rainfall** — High — Musanze · Rubavu — Wed 06:00–12:00 — gradient: destructive
2. 💨 **Strong winds** — Medium — Nyagatare — Tonight 22:00 — gradient: amber
3. ☀️ **UV index high** — Low — Country-wide — Tomorrow 10–14h — gradient: forest
4. ⛈️ **Thunderstorm watch** — Medium — Karongi — Thursday afternoon — gradient: amber

Each card:
- Icon in white card square (top-left)
- Priority badge: "high/medium/low priority" (uppercase)
- Alert title (display font)
- Location + time (muted)
- Advisory text (body)
- Border matches severity gradient

**7-Day Outlook Panel:**
- Header: "7-day outlook · Hyperlocal AI forecast for Musanze"
- 7 day tiles (Mon–Sun):
  - Day name
  - Weather emoji (☀ 🌤 🌧 ⛈ 🌧 🌤 ☀)
  - High temp (22–25°C)
  - Low temp (14–20°C)
  - Hover: bg highlight

---

### PAGE 15: ALERTS & INTERVENTIONS (`/alerts`)
**Officer role — Emergency management**

**National Status Banner (forest gradient):**
- AnimatedBlob: destructive glow (bottom-right)
- Alert triangle icon in destructive circle
- "National status" label
- "2 critical · 5 watch · 12 monitored" — large display
- [Open response room] amber button

**Alert Cards Grid (2-column):**
4 alert cards, styled by severity:

1. 🌧️ **Severe drought escalation** — CRITICAL — Nyagatare · Eastern — 8,400 farmers — Active · 14 days
   - "Cumulative rainfall 34% below baseline. Maize and beans entering acute stress. Deploy emergency irrigation kits."
   - Actions: [Plan intervention →] [Escalate] [Broadcast SMS]

2. 💧 **Flood risk window opening** — CRITICAL — Nyamasheke · Western — 2,100 farmers — 72h horizon
   - "Lake Kivu pressure system intensifying. Pre-position evacuation teams and protect lowland coffee plots."
   - Actions: [Plan intervention →] [Escalate] [Broadcast SMS]

3. 🐛 **Fall armyworm cluster** — HIGH — Kayonza · 3 cells — 640 farmers — Spreading
   - "Pheromone traps confirm outbreak. Distribute biopesticide stock from Rwamagana depot."
   - Actions: [Plan intervention →] [Escalate] [Broadcast SMS]

4. 🛡️ **Soil moisture decline** — WATCH — Gatsibo · Eastern — 1,250 farmers — 5–7 days
   - "Trend below seasonal norm. Schedule advisory broadcasts and prep mobile irrigation."
   - Actions: [Plan intervention →] [Escalate] [Broadcast SMS]

Card color coding:
- Critical: destructive/15 bg, destructive text, destructive/30 border
- High: clay/15 bg, clay text
- Watch: amber-glow/15 bg, amber text

---

### PAGE 16: DISTRICT MONITORING (`/districts`)

**Header:** "District Monitoring" + "Live climate, vegetation and crop-stress intelligence across Rwanda's 30 districts."

**Interactive Rwanda Map (8-col):**
- Full SVG map of Rwanda with all 30 districts as clickable polygons
- Color-coding by severity score (0–100):
  - 0–25: Forest green
  - 26–50: Amber
  - 51–75: Clay
  - 76–100: Destructive red
- Hover: highlight + tooltip (district name + severity)
- Click: updates detail panel

**District Detail Panel (4-col):**
- Shows selected district: "Nyagatare" (default) — "Eastern Province"
- 3-column mini stats:
  - Severity: shield icon + value
  - Rain mm/wk: cloud-rain icon + value
  - NDVI: sun icon + value
- Extra detail rows:
  - Wind: 9 km/h NE
  - Active farmers: 4,128
  - Open alerts: 3 critical / 1 watch

**All Districts Ranking (full-width, 3-column grid):**
- 30 district buttons, each showing:
  - Rank # (monospace, muted)
  - District name + Province
  - Severity score (right-aligned, display font)
- Active state: amber border + amber/5 bg
- Sorted by severity descending

---

### PAGE 17: REPORTS (`/reports`)

**Header:** "Reports" + subtitle + Action buttons: [📄 View] [⬇ Export PDF] — sunrise gradient button

**Yield by Crop Chart (8-col):**
- Multi-line area chart, 8 months (Jan–Aug)
- 3 overlapping gradient fills:
  - Coffee: chart-1 (green)
  - Maize: chart-2 (amber)
  - Beans: chart-3 (clay)
- Legend, tooltip, axes

**Climate Risk Radial Chart (4-col):**
- Radial bar chart: 28% fill
- Large "28%" center number
- "Low risk" label
- Amber color

**Profit by Month Bar Chart (full-width):**
- Stacked bar chart, 8 months
- 3 stack layers: Coffee (amber) | Maize (forest) | Beans (clay)
- Top rounded corners
- Y-axis in millions RWF

---

### PAGE 18: COOPERATIVES (`/cooperatives`)

**Header:** "Cooperatives" + "Stronger together — discover and join cooperatives near you."

**3-column responsive grid of cooperative cards:**

6 cards:
1. Musanze Coffee Coop — 428 members — Arabica — AI score 92
2. Nyagatare Grain Union — 612 members — Maize · Sorghum — AI score 84
3. Nyamagabe Tea Society — 256 members — Tea — AI score 88
4. Huye Beans Collective — 314 members — Climbing beans — AI score 79
5. Karongi Lakeside Coop — 198 members — Mixed — AI score 81
6. Rubavu Highland Coop — 372 members — Coffee · Potatoes — AI score 86

**Each cooperative card:**
- 2-letter avatar badge (sunrise gradient, rounded-2xl)
- Cooperative name (display font)
- District (map-pin icon + name)
- 3-column stat grid:
  - Members (number)
  - Focus crops (compact text)
  - AI score
- Full-width "Request to join" button (secondary bg)

---

### PAGE 19: EXPERTS (`/experts`)

**Header:** "Experts" + "Book a session with verified Rwandan agronomists."

**3-column grid of expert cards:**

6 experts:
1. Dr. Aline Uwase — Soil Science — 12y exp. — ⭐ 4.9
2. Prof. Eric Habimana — Coffee Agronomy — 18y exp. — ⭐ 5.0
3. Claudine Ingabire — Pest Management — 9y exp. — ⭐ 4.8
4. Jean Bosco Nshuti — Irrigation Systems — 14y exp. — ⭐ 4.9
5. Dr. Marie Mukamana — Tea Production — 11y exp. — ⭐ 4.7
6. Patrick Kagame — Cooperative Strategy — 16y exp. — ⭐ 4.9

**Each expert card (rounded-3xl, hover: lift):**
- 2-letter initials badge (56×56px, sunrise gradient, rounded-2xl, shadow-glow)
- Name (display font)
- Field + years experience (muted small)
- Star rating (amber filled star icon + number)
- [💬 Message] button (secondary bg)

---

### PAGE 20: ACTIVITY TIMELINE (`/timeline`)

**Header:** "Activity Timeline" + "A living journal of every decision and event on your farm."

**Single timeline card (full-width, rounded-3xl):**
- Vertical timeline with left border line
- 6 events with colored icons in circle badges:

1. 07:14 — **Irrigation cycle completed** — Zone A · 1,840L used (12% under plan) — sky blue icon
2. 06:30 — **AI: Coffee canopy +1.4% vigor** — Computed from satellite + ground sensors — amber bot icon
3. Yesterday — **Rain event recorded** — 23mm overnight in Musanze — sky blue rain icon
4. Mon — **Maize Field C planted** — 32 hectares · projected yield 4.1t/ha — forest sprout icon
5. Sun — **Sold 120kg coffee** — RWF 504,000 · Musanze Coop — clay store icon
6. Sat — **Joined Musanze Coop** — Membership #428 — forest users icon

Each event:
- Timestamp (muted, xs)
- Title (display font, large)
- Description (muted body text)
- Colored circle icon badge (ring: 4px white ring) positioned on the border line

---

### PAGE 21: VOICE ASSISTANT (`/voice`)

**Header:** "Voice Assistant" + "Speak in Kinyarwanda, English or French — IHINGA understands."

**Large immersive card (forest gradient, white text):**
- Animated amber glow blob (top-left, floating)
- Animated forest glow blob (bottom-right)

- **Central mic button** (176×176px, rounded-full, sunrise gradient, shadow-luxe):
  - Large microphone icon (64px, strokeWidth 1.8)
  - **Inactive state:** normal appearance
  - **Active/listening state:**
    - Scales to 110%
    - Pulsing glow animation
    - Two concentric animated ping rings (border-amber-glow)

- **Audio waveform visualization** (below button):
  - 32 thin vertical bars, amber/70 color
  - Inactive: all bars height 8px
  - Active: bars animate with sinusoidal heights (20–50px), each bar slightly different speed
  - Represents real-time audio input

- **Status text:**
  - Inactive: "Tap to start listening"
  - Active (Kinyarwanda): "Mbwira uko ubuhinzi bwanjye buhagaze uyu munsi…"
  - Translation: "Translating: How is my farming doing today?"

---

### PAGE 22: SETTINGS (`/settings`)

**Header:** "Settings" + "Tailor IHINGA AI to your farm."

**2-column layout with section cards:**

**Profile (7-col):**
- Avatar: "JM" in sunrise gradient 80×80 rounded-2xl
- Name: Jean Mugabo
- District: Musanze · Northern Province
- Phone: +250 78 *** ***

**Appearance (5-col):**
- Full-width toggle button: shows current mode (Moon + "Cinematic Dark" or Sun + "Elegant Light")
- Custom toggle switch: 48×28px pill, sunrise gradient when on
- Language selector: 3-button group [EN] [RW] [FR] — active: sunrise gradient

**Notifications (7-col):**
- 4 toggle rows:
  - Weather alerts — ON
  - Market price changes — ON
  - AI recommendations — ON
  - Cooperative news — OFF

**Security (5-col):**
- 2-step verification: Enabled
- Active sessions: 2 devices
- [Sign out everywhere] — destructive/10 bg, destructive text, full-width

---

## NAVIGATION FLOWS & INTERACTIONS

### Clickable Prototype Flows

**Flow 1: Onboarding**
Landing → Sign Up → OTP Verification → Farmer Dashboard

**Flow 2: Authentication**
Landing → Sign In (select role) → OTP → Role Dashboard

**Flow 3: Farmer journey**
Dashboard → Crops → specific crop detail hover → Marketplace → buy product → AI Assistant → send message

**Flow 4: Officer journey**
Officer Dashboard → map click (district) → detail updates → Alerts → Plan intervention → AI Intelligence

**Flow 5: All sidebar pages**
Each sidebar link navigates to its page

---

## ROLE-BASED SIDEBAR NAVIGATION

### Farmer Sidebar Nav:
- 📊 Dashboard
- 🌦️ Climate Intelligence
- ⚠️ Weather Alerts
- 🌱 Crop Monitoring
- 🛒 Marketplace
- 👥 Cooperatives
- 🎓 Experts
- 🤖 AI Assistant
- 📅 Activity Timeline
- 📄 Reports
- ⚙️ Settings

### Officer Sidebar Nav:
- 📊 Overview (Dashboard)
- 🌦️ Climate Intelligence
- 🗺️ District Monitoring
- 📻 Farmer Activity (Timeline)
- ⚠️ Alerts & Interventions
- 👥 Cooperative Oversight
- 📊 Analytics (Reports)
- 📄 Reports
- 🧠 AI Intelligence
- ⚙️ Settings

### Cooperative Leader Sidebar Nav:
- 📊 Cooperative Hub
- 👥 Members
- 🌱 Shared Fields
- 🛒 Aggregated Sales
- 📅 Member Activity
- 📄 Performance
- 🤖 AI Assistant
- ⚙️ Settings

---

## COMPONENT SPECIFICATIONS

### KPI Card
```
┌──────────────────────────────┐
│ [Icon circle]          [+15%]│ ← delta badge (green/red)
│                              │
│ 42mm                         │ ← large value + unit
│ Rainfall · Next 7 days       │ ← title + caption
│ ▁▂▃▄▅▆▇█                    │ ← sparkline (8pts)
└──────────────────────────────┘
```
- Rounded-3xl
- Border subtle
- Shadow-card
- Icon: 36×36px tinted circle (tone-dependent color)
- Delta: pill badge, top-right

### Section Card
- rounded-3xl bg-card border shadow-card
- Padding: 24px
- Title: display font 20px + subtitle muted 14px
- Optional header action (link or button)

### Page Shell
- Title + subtitle header section
- Optional right-side action area
- Content below in responsive grid

### Rwanda Map Component
- Full SVG with 30 district polygons
- Named provinces: Northern, Southern, Eastern, Western, Kigali City
- Each polygon: hover state + selected state
- Color gradient legend (green → amber → clay → red)

---

## INTERACTIONS TO PROTOTYPE

1. **Sidebar navigation** — click any nav item → navigate to page
2. **Landing CTAs** → route to Sign Up / Sign In
3. **Sign In form** → submit → OTP page → success → Dashboard
4. **Sign Up form** → submit → OTP page → success → Dashboard
5. **OTP inputs** — type digits → auto-advances → success overlay
6. **District map click** → update detail panel (Districts and Officer Dashboard)
7. **AI chat send** → typing indicator → AI response appears
8. **Voice mic button** — tap → active state with waveform animation
9. **Market Buy button** → hover state → feedback
10. **Settings theme toggle** → switches dark/light mode
11. **Cooperative "Request to join"** button → hover state
12. **Alerts "Plan intervention"** → hover/active state
13. **Crop card hover** → image zoom + info reveal
14. **Topbar district dropdown** → change location
15. **Topbar language toggle** → EN → RW → FR cycle

---

## RESPONSIVE BREAKPOINTS

- **Mobile** (375–640px): single column, hamburger menu, bottom navigation
- **Tablet** (641–1024px): 2-column layouts, collapsible sidebar
- **Desktop** (1024px+): full sidebar, multi-column grids
- **Wide** (1440px+): max-width containers, spacious padding

Design all pages at **1440px desktop** first, then show mobile versions for at minimum:
- Landing page
- Sign In page
- Farmer Dashboard
- AI Assistant

---

## ADDITIONAL NOTES FOR FIGMA MAKE

1. **Create a component library** with all reusable components: KpiCard, SectionCard, CropCard, NavItem, Button variants, Badge, Toggle, Input fields
2. **Design tokens:** Set up color tokens, typography scales, spacing, shadow, border-radius as Figma variables
3. **Two complete themes:** Light and Dark — every component must have both
4. **Glassmorphism:** Use Figma's blur + semi-transparent fill for glass panels
5. **Gradients:** Sunrise gradient = amber to green diagonal. Forest gradient = deep dark green radial. Both should be saved as gradient styles.
6. **Iconography:** Use Lucide icons (or equivalent) consistently throughout
7. **Map:** Design the Rwanda map SVG with all 30 districts clearly delineated and labeled
8. **Data visualizations:** Include realistic chart designs using area, line, bar, and radial/donut chart components — show data in meaningful ways
9. **Micro-interactions:** Annotate hover states, active states, and transitions on all interactive elements
10. **Overflow scrolling:** For the live feed, chat window — show scrollable content indicators

---

*This prompt covers 22 pages + component library for the full IHINGA AI platform prototype.*
