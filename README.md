# Yousecops — Vull & Ransomware Info

[![Version](https://img.shields.io/badge/version-v1.0.0-38bdf8?style=for-the-badge)](MODE_OPERATOIRE.md)
[![Live NVD](https://img.shields.io/badge/NVD_API-v2.0_Live-0e6f8c?style=for-the-badge)](https://services.nvd.nist.gov/)
[![Live Sync](https://img.shields.io/badge/Auto--Sync-1s_Real--Time-10b981?style=for-the-badge)](MODE_OPERATOIRE.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-6366f1?style=for-the-badge)](LICENSE)
[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-0ea5e9?style=for-the-badge)](https://y0c3f.github.io/Yousecops-Vull-Ransomware-Info/)

**Yousecops — Vull & Ransomware Info** is a focused, zero-backend **Vulnerability & Ransomware Intelligence Platform** extracted from **YouSecOps** (`Threat Intelligence Center` + `Ransomware Intelligence Module`), featuring **1-second automatic real-time synchronization**, **Clear Filters** across all views, and **3 selectable UI themes** (**Nexora Teal** default, **Kings Cyan**, and **Aurora Emerald**).

📖 **Mode Opératoire (FR)**: [MODE_OPERATOIRE.md](MODE_OPERATOIRE.md)

---

## Project Context & Why It Exists

Vulnerability management and threat intelligence teams often have to correlate **NVD CVE scores**, **CISA Known Exploited Vulnerabilities (KEV)**, **EPSS exploit probabilities**, and **active ransomware extortion claims** across disconnected portals.

**Yousecops — Vull & Ransomware Info** brings these workflows into a unified, client-side intelligence workspace:
- **Live NVD API 2.0 + 1s Auto-Sync**: Fetches real CVE records from NVD while continuously streaming simulated CVE, ransomware victim, and defacement telemetry every second.
- **Actionable Threat Actor Context**: Includes 21 detailed ransomware group profiles (`LockBit 3.0`, `RansomHub`, `Akira`, `Play`, `Cl0p`, `Black Basta`, etc.) with interactive **MITRE ATT&CK TTP** breakdowns.
- **3 Executive UI Themes**: Switch seamlessly between **Nexora Teal**, **Kings Cyan**, and **Aurora Emerald**.

---

## Screenshots

### 1. Nexora Teal Theme (Default — Executive Threat & KEV Overview)
![Yousecops Vull & Ransomware Info Nexora Teal Overview](docs/screenshots/vull-nexora-overview.png)

### 2. Ransomware Victim Ledger & Live Extortion Feed
![Yousecops Vull & Ransomware Info Victim Ledger](docs/screenshots/vull-victim-ledger.png)

### 3. Kings Cyan Theme & Weekly Threat Volume Comparison
![Yousecops Vull & Ransomware Info Kings Cyan Theme](docs/screenshots/vull-kings-cyan.png)

---

## Core Modules (5 Views)

1. **Overview (Executive Dashboard)** — Active tracked threats counter, KEV & Critical exposure SVG arc gauge, live Ransomware pulse card, recent critical alerts (`All / Critical / CISA KEV`), weekly CVE vs Ransomware bar chart, and top targeted sectors breakdown.
2. **Threat Intelligence Center** — Time-windowed (`24h / 7d / 30d / 90d`) CVE feed with CVSS, CISA KEV, EPSS ≥ 0.50 metrics, top recurring affected products, live **NVD API 2.0** synchronization, **Clear Filters**, CSV export, and real-time Threat Intel Console.
3. **Victim Ledger** — Filterable global ransomware victim ledger by date, country, sector, and status (`published`, `negotiating`, `timer`, `decrypted`), paired with Ransomware.live, RansomLook.io, Kaspersky Cybermap, and Ransom-DB telemetry links.
4. **Threat Actors** — 21 ransomware group profiles with interactive **MITRE ATT&CK TTP** modals, aliases, attack history, and CISA/MITRE links.
5. **Defacement Archive** — Zone-H style web defacement mirror ledger with static capture preview modal.

---

## Quick Start

```powershell
git clone https://github.com/Y0C3F/Yousecops-Vull-Ransomware-Info.git
cd Yousecops-Vull-Ransomware-Info
python -m http.server 8766 --bind 127.0.0.1
```

Open **http://127.0.0.1:8766** in your browser.

---

## Contributing & Governance

- [Mode Opératoire (FR)](MODE_OPERATOIRE.md)
- [Contributing Guide](CONTRIBUTING.md)
- [Security Policy](SECURITY.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)
- [MIT License](LICENSE)
