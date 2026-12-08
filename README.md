# Yousecops — Vull & Ransomware Info

[![Version](https://img.shields.io/badge/version-v1.0.0-38bdf8?style=for-the-badge)](MODE_OPERATOIRE.md)
[![Live NVD](https://img.shields.io/badge/NVD_API-v2.0_Live-0e6f8c?style=for-the-badge)](https://services.nvd.nist.gov/)
[![License: MIT](https://img.shields.io/badge/License-MIT-10b981?style=for-the-badge)](LICENSE)

**Yousecops — Vull & Ransomware Info** is a focused, zero-backend Threat & Ransomware Intelligence web platform extracted from YouSecOps (`Threat Intelligence Center` + `Ransomware Intelligence Module`) featuring **1-second automatic real-time synchronization**, **Clear Filters** across all views, and **3 selectable UI themes** (**Nexora Teal** default, **Kings Cyan**, and **Aurora Emerald**).

📖 **Mode Opératoire (FR)**: [MODE_OPERATOIRE.md](MODE_OPERATOIRE.md)

---

## Core Modules

1. **Overview (Executive Dashboard)** — Active tracked threats counter, KEV & Critical exposure SVG arc gauge, live Ransomware pulse card, recent critical alerts (`All / Critical / CISA KEV`), weekly CVE vs Ransomware bar chart, and top targeted sectors breakdown.
2. **Threat Intelligence Center** — Time-windowed (`24h / 7d / 30d / 90d`) CVE feed with CVSS, CISA KEV, EPSS ≥ 0.50 metrics, top recurring affected products, live **NVD API 2.0** synchronization, CSV export, and real-time Threat Intel Console.
3. **Victim Ledger** — Filterable global ransomware victim ledger by date, country, sector, and status (`published`, `negotiating`, `timer`, `decrypted`), paired with Ransomware.live, RansomLook.io, Kaspersky Cybermap, and Ransom-DB telemetry links.
4. **Threat Actors** — 21 ransomware group profiles (`LockBit 3.0`, `RansomHub`, `Akira`, `Play`, `Cl0p`, `Black Basta`, etc.) with interactive **MITRE ATT&CK TTP** modals, aliases, attack history, and CISA/MITRE links.
5. **Defacement Archive** — Zone-H style web defacement mirror ledger with static capture preview modal.

---

## Run Locally

```powershell
cd Yousecops-Vull-Ransomware-Info
python -m http.server 8766 --bind 127.0.0.1
```
Then open **http://127.0.0.1:8766**.
