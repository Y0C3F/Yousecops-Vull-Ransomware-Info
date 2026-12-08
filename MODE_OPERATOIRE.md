# Mode Opératoire — Yousecops Vull & Ransomware Info

Guide d'utilisation de **Yousecops — Vull & Ransomware Info** (`v1.0.0`), plateforme de veille sur les vulnérabilités (CVE / CISA KEV / EPSS) et le renseignement Ransomware.

---

## 1. Démarrage Rapide

```powershell
cd Yousecops-Vull-Ransomware-Info
python -m http.server 8766 --bind 127.0.0.1
```
Ouvrez **http://127.0.0.1:8766** dans votre navigateur (ou ouvrez `index.html` directement).

- **Synchronisation automatique (1s)** : le flux en direct (`LIVE SYNC`) et l'import NVD API 2.0 se mettent à jour automatiquement sans action utilisateur.
- **Thèmes visuels** : utilisez le sélecteur en haut à droite pour basculer entre **Nexora Teal** (par défaut), **Kings Cyan** et **Aurora Emerald**.
- **Clear Filters** : chaque vue dispose d'un bouton **Clear Filters** (plus un bouton global en haut) pour réinitialiser instantanément les filtres.

---

## 2. Les 5 Vues de l'Application

### 1. Overview (Tableau de bord exécutif)
- **Active Tracked Threats** : total des CVE et revendications Ransomware suivies, avec boutons **Fetch Live NVD** (interrogation temps réel de `services.nvd.nist.gov/rest/json/cves/2.0`) et **Export CSV**.
- **KEV & Critical Exposure** : jauge semi-circulaire du ratio de vulnérabilités critiques sur 30 jours, compteurs **CISA KEV** et **EPSS ≥ 0.50**.
- **Recent Critical Alerts** : onglets `All`, `Critical`, `CISA KEV` avec liens directs vers NVD.
- **Weekly Comparison & Top Targeted Sectors** : graphique comparatif CVEs vs Ransomware et tuiles cliquables vers les secteurs les plus ciblés.

### 2. Threat Intelligence Center
- Filtrez par fenêtre temporelle (`24h`, `7d`, `30d`, `90d`), gravité (`Critical`, `High`, `Medium`), mot-clé, ou case **KEV Only**.
- Cliquez sur un produit récurrent (`Windows`, `Chrome`, `Linux Kernel`, `OpenSSL`...) pour filtrer instantanément.
- Cliquez sur **Fetch Live NVD** pour importer les 20 derniers CVE critiques depuis l'API NVD 2.0 et suivre l'exécution dans **THREAT INTEL CONSOLE**.

### 3. Victim Ledger (Registre des victimes Ransomware)
- Filtrez par recherche, période (`24h`, `7d`, `30d`, `90d`), **Pays** et **Secteur**.
- Accédez aux sources externes : `Ransomware.live`, `RansomLook.io`, `Kaspersky Cybermap`, `Ransom-DB`.

### 4. Threat Actors (21 groupes Ransomware)
- Cliquez sur la carte d'un groupe (`LockBit 3.0`, `RansomHub`, `Akira`, `Cl0p`, etc.) pour afficher ses **Alias connus**, ses **Techniques MITRE ATT&CK**, son **Historique** et les bulletins **CISA / MITRE**.

### 5. Defacement Archive
- Parcourez l'archive des miroirs de défiguration Web (inspirée de Zone-H) et cliquez sur **Capture Mirror →** pour prévisualiser la capture statique.
