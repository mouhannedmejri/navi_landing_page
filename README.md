<h1 style="display: flex; align-items: center; gap: 0em; margin: 0;">
  <img src="apps/mobile/assets/images/icon.png" alt="NAVI logo" width="50" height="50" style="display: block;" />
  <span>NAVI</span>
</h1>

> *Adaptive accessibility powered by AI — across web and mobile.*

<p>
  <img src="https://img.shields.io/badge/Expo-54-000020?logo=expo&logoColor=white" alt="Expo" />
  <img src="https://img.shields.io/badge/React_Native-0.81-61DAFB?logo=react&logoColor=black" alt="React Native" />
  <img src="https://img.shields.io/badge/Plasmo-Extension-FF6B35?logo=googlechrome&logoColor=white" alt="Plasmo" />
  <img src="https://img.shields.io/badge/React-18%2F19-61DAFB?logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/FastAPI-0.109%2B-009688?logo=fastapi&logoColor=white" alt="FastAPI" />
  <img src="https://img.shields.io/badge/Mistral_AI-LLM-FF7000?logo=mistralai&logoColor=white" alt="Mistral AI" />
  <img src="https://img.shields.io/badge/Supabase-Auth%20%26%20DB-3FCF8E?logo=supabase&logoColor=white" alt="Supabase" />
  <img src="https://img.shields.io/badge/EU_AI_Act-Aligned-003399?logo=europeanunion&logoColor=white" alt="EU AI Act aligned" />
</p>

NAVI is an AI-powered accessibility platform designed to make digital experiences easier to use for people with different needs and interaction difficulties.

Instead of asking every user to manually configure accessibility settings, NAVI aims to detect potential difficulties from user interaction patterns, build an adaptive user profile, and personalize the interface and experience accordingly.

NAVI is being developed for both web and mobile applications. On the web, it also includes an autonomous agent that can understand the current website context and perform actions on behalf of the user.

We design and operate NAVI in line with the [EU AI Act](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai): human oversight, transparency about AI assistance, privacy-minded data handling (for example redacting sensitive page content before it leaves the device), and accessibility as a core product goal rather than an afterthought.

## 🌐 Landing Page Preview

[NAVI Landing Page preview](https://navi-dun-mu.vercel.app/)

---

## 💡 Why NAVI?

Digital accessibility is often static: users must know which settings they need, find them, and configure them manually on every product or website.

NAVI explores a more adaptive approach:


|     |                                                    |
| --- | -------------------------------------------------- |
| 👁️ | **Observe** interaction context                    |
| 🎯  | **Detect** possible user difficulties              |
| 📊  | **Build** and update a user profile                |
| 🎛️ | **Adapt** the interface or experience              |
| 🤝  | **Assist** through an autonomous agent when needed |


The goal is to reduce friction and make accessibility more proactive, personalized, and portable across digital experiences.

---

## ✨ Core Features

### 🔍 1. Difficulty Detection

NAVI analyzes user interaction signals to identify potential difficulties during navigation or use of an interface.

Examples may include:

- 🔁 Repeated or unsuccessful interaction attempts
- 🖱️ Difficulty locating or activating interface elements
- 🚧 Navigation friction
- 📉 Interaction patterns that suggest the current interface is not well adapted to the user

> ⚕️ The purpose is **early detection**, not medical diagnosis.

### 👤 2. Adaptive User Profile

NAVI maintains a profile representing the user's accessibility needs and interaction preferences.

This profile can be used to determine which adaptations may improve the experience for that user.

### 🎨 3. Dynamic Interface Adaptation

Based on the user profile and current context, NAVI can adapt the digital experience to make it easier to understand and operate.

The long-term vision is for these adaptations to **follow the user** instead of requiring them to reconfigure accessibility preferences on every website or application.

### 🤖 4. Autonomous Web Agent

NAVI is more than an interface adaptation layer.

Its web experience includes an AI agent capable of:

- 🌐 Understanding the current webpage context
- 🧭 Navigating websites
- 🎛️ Identifying relevant controls and information
- ✋ Performing actions on behalf of the user
- 📋 Helping complete multi-step web tasks

The agent is intended to reduce the amount of manual interaction required from users who may struggle with complex digital interfaces.

### 📱 5. Web + Mobile

NAVI is designed as a cross-platform accessibility solution:


| Platform | Description                                          |
| -------- | ---------------------------------------------------- |
| 🧩       | Browser extension for websites                       |
| 📲       | Mobile application support                           |
| 🔄       | Shared user accessibility profile across experiences |


---

## 🏗️ Architecture & Agents

NAVI Architecture & Agents

The diagram above shows how **detection → profiling → adapted app/extension** feed into the web search journey. The table below maps each agent to its role in the codebase.


|     | Agent       | Role                                     | Code location                                  |
| --- | ----------- | ---------------------------------------- | ---------------------------------------------- |
| 👁️ | **Agent 1** | Auto detection (gestures, tremors, zoom) | Mobile interaction observers / `parsers/`      |
| 🎮  | **Agent 2** | Gamified questionnaire at onboarding     | Mini-games in `apps/mobile`                    |
| 💬  | **Agent 3** | Chat-based preference analysis           | `backends/Agent3/`                             |
| 🧠  | **Agent 4** | Profile building & preset selection      | `profiling.py`, `adaptation.py`, `database.py` |
| 🎯  | **Agent 5** | Need understanding & feasibility         | `backends/Agent5/`, `routers/chat.py`          |
| 🔎  | **Agent 6** | Web search & page analysis               | `Agent6/`, `routers/web.py`                    |
| 🎨  | **Agent 7** | Site/page adaptation                     | `page_adapter.py`, `adaptation.py`             |
| ⚡   | **Agent 8** | Browser automation                       | `browser_planner.py`, `routers/browser.py`     |
| 🗄️ | —           | Profile storage (no dedicated agent)     | Supabase via `database.py`                     |


---

## 🔬 Research — Choice of mini-games

NAVI’s onboarding uses short **serious games** (Agent 2) instead of a long questionnaire. The goal is to observe interaction signals in a low-stress setting and map them to **capability observations** (motor precision, steadiness, reading comfort, visual attention) — never to a medical diagnosis.

On screen the player walks through **three challenges**. Under the hood we still record four measurement envelopes (reading and pattern stay separate in the data contract):

| Challenge (UI) | Measures (data) |
| --- | --- |
| **Suis le chemin** | `follow-path` |
| **Équilibre du verre** (hold a cup of water still) | `tilt-labyrinth` |
| **Défi visuel** | `reading-challenge` + `pattern-detective` |

### Why games (not only forms)?

Peer-reviewed work on serious games and accessibility supports using short interactive tasks to surface motor, sensory, and cognitive needs, and to keep assessment usable for people with disabilities:

| Paper | Relevance to NAVI |
| --- | --- |
| [Web-Based Serious Games and Accessibility: A Systematic Literature Review](https://doi.org/10.3390/app10217859) (Appl. Sci., 2020) | Surveys serious games across **cognitive, motor, and sensory** disabilities — the same three axes our onboarding covers. |
| [A Method to Develop Accessible Online Serious Games for People with Disabilities](https://doi.org/10.3390/su12229584) (Sustainability, 2020) | Argues for building serious games **with** accessibility (sensitivity, control remapping, inclusive design) — aligned with skippable games and large touch targets. |
| [Investigating Visual Perception Impairments through Serious Games and Eye Tracking…](https://doi.org/10.3390/s23041765) (Sensors, 2023) | Shows gamified visual-perception tasks can yield useful screening signals — related to our combined **Défi visuel**. |

Foundational interaction research also guides how we interpret results (e.g. target size and pointing effort → larger hit areas when motor precision is low):

- Fitts, P. M. (1954). *The information capacity of the human motor system in controlling the amplitude of movement.* Psychological Review. [DOI](https://doi.org/10.1037/h0055392)

### How each challenge maps to a research-backed need

| Challenge | What we observe | Adaptation direction |
| --- | --- | --- |
| **Suis le chemin** | Motor precision, smoothness, tremor-like correction patterns | Larger touch targets, wider tolerance, fewer fine gestures |
| **Équilibre du verre** | How steady the user can hold the phone (cup of water / stay-still task via motion sensors) | Prefer calmer motion cues, reduce tilt-heavy interactions, favour tap over continuous motion input |
| **Défi visuel** *(lecture + motifs en un seul parcours)* | Reading time & hesitation, then visual search for the described shape | Larger text / spacing / dyslexia-friendly type; clearer hierarchy, less clutter, stronger focus cues |

Internal design & data contracts (field names, formulas, privacy framing):

- [Mini-games data collection](apps/mobile/mascot_mini_games_docs/mini-games-data-collection-doc.md)
- [Onboarding design spec](apps/mobile/docs/superpowers/specs/2026-07-28-mini-games-onboarding-design.md)
- Challenge wiring: [`miniGamesConfig.js`](apps/mobile/services/miniGamesConfig.js)

> **Note:** Citations above **inform** the design rationale. They are not clinical validation of NAVI’s specific games. Profiles stay at the **symptom / capability** level (e.g. `dragPrecision`), never a named medical condition.

---

## 🔄 How NAVI Works

```
User Interaction
       │
       ▼
Interaction & Context Analysis
       │
       ▼
Difficulty Detection
       │
       ▼
Adaptive User Profile
       │
       ├──────────────► Interface Adaptation
       │
       └──────────────► Autonomous Agent
                             │
                             ▼
                    Website Understanding
                             │
                             ▼
                    User-approved Actions
```

At a high level, NAVI combines **context understanding**, **personalization**, **accessibility adaptation**, and **agentic interaction**.

---

## 📋 Example Use Cases

### 🌐 Adaptive browsing

A user repeatedly struggles with small controls or a visually dense interface. NAVI detects the interaction difficulty and adapts the experience to better match the user's needs.

### 🧭 Easier navigation

Instead of manually navigating several menus, a user can express what they want and let NAVI help identify and reach the relevant part of the website.

### ✅ Action-oriented assistance

A user can ask NAVI to complete a task on a website. The autonomous agent interprets the page, finds the relevant controls, and performs the required steps within the permissions granted by the user.

### 🧳 Portable accessibility preferences

Rather than configuring accessibility settings independently on every website or application, NAVI aims to let user preferences **travel with the user**.

---

## ♿ Accessibility First

NAVI is built around the idea that accessibility should not be treated as an afterthought.


| From                             | Toward                                                                                |
| -------------------------------- | ------------------------------------------------------------------------------------- |
| ⚙️ Static accessibility settings | 🌱 Adaptive experiences that respond to the individual user and their current context |


NAVI is intended to **complement** existing accessibility standards and assistive technologies — not replace them.

---

## 🔒 Privacy, Safety & User Control

Because NAVI can learn from interaction patterns and perform actions on websites, privacy and user control are fundamental to the project.

Important design principles include:

- ✅ Clear user consent
- 👀 Transparent adaptations
- 🔑 Explicit control over agent permissions
- 🔍 Limited and contextual access to webpage information
- ⚠️ User confirmation for sensitive or consequential actions
- ⏹️ The ability to inspect, interrupt, or disable autonomous behavior
- 🛡️ Minimal collection of personal information

> NAVI should **assist** the user without **taking control** away from them.

---

## 📁 Repository structure


| App                       | Path                               | API                                                  |
| ------------------------- | ---------------------------------- | ---------------------------------------------------- |
| 📲 Mobile (Expo)          | `[apps/mobile](apps/mobile)`       | `[backends](backends)` → `:8000`                     |
| 🧩 Web extension (Plasmo) | `[apps/extension](apps/extension)` | `[backends-extension](backends-extension)` → `:8001` |


Each client has its **own backend process and LLM keys** so quotas do not collide.

## 🚀 Quick start

```bash
# Mobile API
cd backends && uvicorn main:app --reload --port 8000

# Extension API (separate .env)
cd backends-extension && uvicorn main:app --reload --port 8001

# Mobile app
cd apps/mobile && npx expo start

# Extension
cd apps/extension && npm run dev
```

## 📚 Documentation


|     | Doc                                                            | Description        |
| --- | -------------------------------------------------------------- | ------------------ |
| 📲  | `[apps/mobile/README.md](apps/mobile/README.md)`               | Mobile file map    |
| 🧩  | `[apps/extension/README.md](apps/extension/README.md)`         | Extension file map |
| ⚙️  | `[backends/README.md](backends/README.md)`                     | Mobile API         |
| 🔌  | `[backends-extension/README.md](backends-extension/README.md)` | Extension API      |
| 🎮  | `[mini-games data collection](apps/mobile/mascot_mini_games_docs/mini-games-data-collection-doc.md)` | Onboarding games & signals |
| 🔬  | [Research — Choice of mini-games](#-research--choice-of-mini-games) | Papers & design rationale |


## ⚖️ License

Apache 2.0 — see [LICENSE](LICENSE).
