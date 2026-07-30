# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React 19 SPA, Vite 7, Tailwind CSS 3, Lucide React, i18n (Spanish/English)

## Users
[Inferred from codebase evidence & user instruction]
Primary users are OSINT (Open Source Intelligence) researchers, cybersecurity analysts, digital investigators, journalists, and privacy-conscious professionals conducting investigations on targets such as usernames, domains/IPs, social media accounts, images, and geolocation data.

## Product Purpose
[Inferred from codebase evidence & user instruction]
VeriSource is a comprehensive, centralized hub and interactive directory of digital intelligence and OSINT resources. It enables analysts to quickly discover, filter, categorize, favorite, and export specialized tools for digital investigations, complemented by an integrated OSINT AI assistant for dork generation and investigation guidance. Success means zero-friction access to the precise investigation tool needed for any given intelligence vector.

## Positioning
[Inferred from codebase evidence & user instruction]
A privacy-first, bilingual (Spanish/English) OSINT intelligence catalog and AI-guided hub that aggregates hundreds of verified public intelligence resources into categorized workflows with client-side state, instant tagging, and interactive AI assistance.

## Operating Context
[Inferred from codebase evidence & user instruction]
Used in desktop and mobile web browsers during active investigative workflows. Analysts search by keywords or tags (e.g., "dorks", "privacy", "whois", "exif"), bookmark critical tools to local favorites, maintain search history, export toolsets, and consult the built-in AI assistant for query crafting.

## Capabilities and Constraints
- **Capabilities**:
  - Categorized OSINT tool directory (Search Engines, Social Media, Usernames, Domain/IP, Geolocation/Maps, Images/EXIF, Breach Databases, Cyber Threat Intel, Dark Web, Cryptography).
  - Real-time search filter by title, description, and tag.
  - Favorites management persisted in `localStorage`.
  - Search history tracking with clear/restore.
  - Tools export functionality (JSON / Text format).
  - Bilingual i18n support (Spanish / English).
  - Dark / Light mode UI toggle with dark cyber mode as default.
  - Built-in OSINT AI Assistant modal for investigation guidance and query building.
- **Technical Constraints**:
  - Pure client-side Single Page Application (SPA).
  - No required backend server for core tool navigation and search.
  - Client-side persistence using `localStorage`.

## Brand Commitments
- **Name**: VeriSource (VeriSource - Recursos de Inteligencia Digital)
- **Visual Identity**: Dark cyber / security aesthetic (`#0f172a` slate background, `#0ea5e9` cyan/blue highlights, `#22c55e` cyber green accents, glassmorphic cards, typography using Inter & Fira Code).
- **Tone & Voice**: Professional, analytical, ethical, emphasizing responsible public-source investigation.

## Evidence on Hand
- Full web application source code in `src/` (`App.jsx`, `data/osint-data.jsx`, `i18n/`, `components/`).
- `index.html` entry point with dark loading screen and custom metadata.
- Project documentation in `README.md`.

## Product Principles
1. **Speed to Target**: Zero-latency search and filtering so analysts reach the exact tool or dork in seconds.
2. **Privacy First**: All user state (favorites, history, preferences) remains strictly in local storage.
3. **Ethical & Responsible Intel**: Emphasize legal compliance and open-source intelligence standards.
4. **Bilingual Accessibility**: Equal support for Spanish and English OSINT communities.

## Accessibility & Inclusion
- High contrast dark mode tailored for long investigation sessions.
- Custom keyboard shortcut navigation support (`useKeyboardShortcuts`).
- Scannable hierarchy with clear iconography for categories and tags.
