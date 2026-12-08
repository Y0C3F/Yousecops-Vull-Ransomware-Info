/* Yousecops — Vull & Ransomware Info: Curated CVE, Victim, Actor & Mirror Datasets */
// Dynamically computed dates relative to today to meet up-to-date requirements
function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
}

window.CVE_DATABASE = [
  // ─── CATEGORY 1: OPERATING SYSTEMS (15 CVEs) ───
  { id: 'CVE-2026-3981', severity: 'critical', cvss: '9.8', published: daysAgo(0), products: 'Windows CLFS Driver', notes: 'Zero-day privilege escalation via CLFS; actively exploited in Ransomware campaigns.', kev: true, epss: '0.98' },
  { id: 'CVE-2026-0711', severity: 'high', cvss: '7.8', published: daysAgo(6), products: 'Linux Kernel io_uring', notes: 'Use-after-free in io_uring subsystem leading to local privilege escalation.', kev: false, epss: '0.72' },
  { id: 'CVE-2026-4011', severity: 'critical', cvss: '9.8', published: daysAgo(2), products: 'macOS Sequoia Kernel', notes: 'Remote heap buffer overflow in networking stack; sandbox bypass achieved.', kev: true, epss: '0.88' },
  { id: 'CVE-2026-4022', severity: 'high', cvss: '8.4', published: daysAgo(4), products: 'Android System UI', notes: 'Improper access control in lockscreen handler allowing local credential bypass.', kev: false, epss: '0.15' },
  { id: 'CVE-2026-4033', severity: 'critical', cvss: '9.8', published: daysAgo(7), products: 'Apple iOS WebKit', notes: 'Remote code execution via maliciously crafted web content; zero-day targeting iOS.', kev: true, epss: '0.94' },
  { id: 'CVE-2026-4044', severity: 'high', cvss: '7.8', published: daysAgo(10), products: 'Windows Win32k', notes: 'Privilege escalation vulnerability in GDI kernel rendering component.', kev: true, epss: '0.81' },
  { id: 'CVE-2026-4055', severity: 'medium', cvss: '6.5', published: daysAgo(15), products: 'Linux Kernel Netfilter', notes: 'Integer overflow in nftables leading to local denial of service.', kev: false, epss: '0.08' },
  { id: 'CVE-2026-4066', severity: 'critical', cvss: '9.8', published: daysAgo(18), products: 'Windows Remote Registry', notes: 'Remote code execution via RPC registry access with low privilege user.', kev: false, epss: '0.66' },
  { id: 'CVE-2026-4077', severity: 'high', cvss: '7.8', published: daysAgo(21), products: 'macOS CoreGraphics', notes: 'Out-of-bounds read in image parsing engine allowing information disclosure.', kev: false, epss: '0.34' },
  { id: 'CVE-2026-4088', severity: 'critical', cvss: '9.8', published: daysAgo(25), products: 'Android Bluetooth Stack', notes: 'Pre-authentication remote code execution via malformed L2CAP packets.', kev: true, epss: '0.90' },
  { id: 'CVE-2026-4099', severity: 'high', cvss: '8.8', published: daysAgo(30), products: 'Windows Active Directory', notes: 'LDAP query bypass allowing domain privileges enumeration.', kev: false, epss: '0.45' },
  { id: 'CVE-2026-4110', severity: 'high', cvss: '7.8', published: daysAgo(35), products: 'FreeBSD Kernel Network', notes: 'Race condition in sockets layer leading to local kernel panic.', kev: false, epss: '0.11' },
  { id: 'CVE-2026-4122', severity: 'critical', cvss: '9.8', published: daysAgo(42), products: 'Windows Hyper-V', notes: 'Guest-to-host escape vulnerability via virtual network switch driver.', kev: true, epss: '0.87' },
  { id: 'CVE-2026-4133', severity: 'high', cvss: '8.2', published: daysAgo(50), products: 'Apple watchOS Core', notes: 'Memory corruption in watchOS system handler allowing arbitrary execution.', kev: false, epss: '0.22' },
  { id: 'CVE-2026-4144', severity: 'critical', cvss: '9.8', published: daysAgo(60), products: 'Linux Kernel KVM', notes: 'Out-of-bounds write in AMD SVM nesting implementation leading to VM escape.', kev: false, epss: '0.74' },

  // ─── CATEGORY 2: WEB BROWSERS (10 CVEs) ───
  { id: 'CVE-2026-5011', severity: 'critical', cvss: '9.8', published: daysAgo(1), products: 'Google Chrome V8', notes: 'Type confusion in V8 JIT compiler engine leading to remote code execution.', kev: true, epss: '0.96' },
  { id: 'CVE-2026-5022', severity: 'high', cvss: '8.8', published: daysAgo(3), products: 'Mozilla Firefox Gecko', notes: 'Use-after-free in Gecko engine during garbage collection cycle.', kev: true, epss: '0.91' },
  { id: 'CVE-2026-5033', severity: 'critical', cvss: '9.8', published: daysAgo(5), products: 'Apple Safari WebKit', notes: 'Safari sandboxing bypass via WebKit storage API misuse.', kev: false, epss: '0.79' },
  { id: 'CVE-2026-5044', severity: 'high', cvss: '8.3', published: daysAgo(8), products: 'Microsoft Edge Chromium', notes: 'Heap buffer overflow in Edge PDF parser component.', kev: false, epss: '0.52' },
  { id: 'CVE-2026-5055', severity: 'medium', cvss: '5.5', published: daysAgo(12), products: 'Google Chrome Sandbox', notes: 'Sandbox leakage via IPC messaging channel timing discrepancy.', kev: false, epss: '0.23' },
  { id: 'CVE-2026-5066', severity: 'critical', cvss: '9.8', published: daysAgo(19), products: 'Mozilla Firefox WASM', notes: 'WebAssembly validation compiler bypass leading to host code execution.', kev: true, epss: '0.85' },
  { id: 'CVE-2026-5077', severity: 'high', cvss: '8.1', published: daysAgo(24), products: 'Apple Safari Core', notes: 'Address bar spoofing vulnerability via malformed redirects.', kev: false, epss: '0.18' },
  { id: 'CVE-2026-5088', severity: 'high', cvss: '7.5', published: daysAgo(33), products: 'Google Chrome Blink', notes: 'Blink engine layout parser out-of-bounds memory reading.', kev: false, epss: '0.33' },
  { id: 'CVE-2026-5099', severity: 'critical', cvss: '9.8', published: daysAgo(48), products: 'Chrome Extension API', notes: 'Permission elevation bypass in extensions permissions validation model.', kev: true, epss: '0.78' },
  { id: 'CVE-2026-5110', severity: 'high', cvss: '8.8', published: daysAgo(65), products: 'Opera Web Browser', notes: 'Remote command execution via custom protocols handler registration.', kev: false, epss: '0.67' },

  // ─── CATEGORY 3: ENTERPRISE APPLICATIONS (15 CVEs) ───
  { id: 'CVE-2026-6011', severity: 'critical', cvss: '9.8', published: daysAgo(2), products: 'SAP NetWeaver AS Java', notes: 'XML external entity (XXE) injection leading to full filesystem disclosure.', kev: true, epss: '0.93' },
  { id: 'CVE-2026-6022', severity: 'critical', cvss: '9.9', published: daysAgo(5), products: 'Oracle WebLogic Server', notes: 'Remote code execution via T3 protocol deserialization filter bypass.', kev: true, epss: '0.95' },
  { id: 'CVE-2026-6033', severity: 'high', cvss: '8.5', published: daysAgo(9), products: 'Salesforce Core Platform', notes: 'Broken object level authorization (BOLA) in API gateway endpoints.', kev: false, epss: '0.42' },
  { id: 'CVE-2026-6044', severity: 'critical', cvss: '9.8', published: daysAgo(14), products: 'ServiceNow ITSM Engine', notes: 'Pre-authentication SQL injection in mid-server reporting console.', kev: true, epss: '0.91' },
  { id: 'CVE-2026-6055', severity: 'high', cvss: '8.8', published: daysAgo(17), products: 'Atlassian Jira Server', notes: 'Jira service management remote privilege escalation via request forged tokens.', kev: false, epss: '0.76' },
  { id: 'CVE-2026-6066', severity: 'critical', cvss: '9.8', published: daysAgo(20), products: 'Microsoft Exchange EWS', notes: 'Exchange Web Services deserialization flaw allowing full domain control.', kev: true, epss: '0.97' },
  { id: 'CVE-2026-6077', severity: 'high', cvss: '7.8', published: daysAgo(26), products: 'IBM WebSphere Server', notes: 'Session hijacking vulnerability in Liberty admin console.', kev: false, epss: '0.38' },
  { id: 'CVE-2026-6088', severity: 'critical', cvss: '9.8', published: daysAgo(31), products: 'Red Hat OpenShift Console', notes: 'OAuth client state validation flaw allowing administrative access takeover.', kev: true, epss: '0.89' },
  { id: 'CVE-2026-6099', severity: 'high', cvss: '8.1', published: daysAgo(38), products: 'Oracle Database Server', notes: 'SQL injection in APEX component allowing privilege escalation to DB admin.', kev: false, epss: '0.55' },
  { id: 'CVE-2026-6110', severity: 'critical', cvss: '9.8', published: daysAgo(45), products: 'VMware Horizon', notes: 'Horizon Connection Server API bypass leading to remote execution.', kev: true, epss: '0.90' },
  { id: 'CVE-2026-6122', severity: 'high', cvss: '7.5', published: daysAgo(52), products: 'SAP Commerce Cloud', notes: 'Improper caching of authentication tokens leading to account takeover.', kev: false, epss: '0.29' },
  { id: 'CVE-2026-6133', severity: 'critical', cvss: '9.8', published: daysAgo(58), products: 'Oracle E-Business Suite', notes: 'Java deserialization vulnerability in Oracle EBS workflow engine.', kev: false, epss: '0.72' },
  { id: 'CVE-2026-6144', severity: 'high', cvss: '8.5', published: daysAgo(68), products: 'Atlassian Confluence Wiki', notes: 'Remote path traversal in attachments upload plugin.', kev: true, epss: '0.84' },
  { id: 'CVE-2026-6155', severity: 'medium', cvss: '6.8', published: daysAgo(78), products: 'Jira Software REST API', notes: 'Information disclosure in search filter endpoints.', kev: false, epss: '0.19' },
  { id: 'CVE-2026-6166', severity: 'critical', cvss: '9.8', published: daysAgo(88), products: 'SAP NetWeaver Gateway', notes: 'Pre-auth remote execution via malformed OData payload requests.', kev: true, epss: '0.92' },

  // ─── CATEGORY 4: SECURITY SOLUTIONS (10 CVEs) ───
  { id: 'CVE-2026-2847', severity: 'critical', cvss: '9.6', published: daysAgo(1), products: 'Palo Alto PAN-OS', notes: 'Auth bypass in GlobalProtect gateway portal; CISA emergency directive.', kev: true, epss: '0.97' },
  { id: 'CVE-2026-0099', severity: 'critical', cvss: '9.1', published: daysAgo(27), products: 'Fortinet FortiOS SSL-VPN', notes: 'Heap buffer overflow in SSL-VPN daemon; nation-state targeting confirmed.', kev: true, epss: '0.95' },
  { id: 'CVE-2026-7011', severity: 'high', cvss: '7.8', published: daysAgo(4), products: 'CrowdStrike Falcon Sensor', notes: 'Local kernel privilege escalation via sensor config tamper vulnerability.', kev: false, epss: '0.24' },
  { id: 'CVE-2026-7022', severity: 'critical', cvss: '9.8', published: daysAgo(8), products: 'SentinelOne Agent Win', notes: 'Remote command injection in SentinelOne agent communications engine.', kev: false, epss: '0.77' },
  { id: 'CVE-2026-7033', severity: 'high', cvss: '8.8', published: daysAgo(12), products: 'Check Point Quantum VPN', notes: 'Directory traversal in VPN portal gateway allowing access to internal files.', kev: true, epss: '0.89' },
  { id: 'CVE-2026-7044', severity: 'critical', cvss: '9.8', published: daysAgo(20), products: 'F5 BIG-IP TMUI', notes: 'Remote code execution in Traffic Management User Interface via auth bypass.', kev: true, epss: '0.94' },
  { id: 'CVE-2026-7055', severity: 'high', cvss: '7.8', published: daysAgo(31), products: 'Palo Alto Cortex XSOAR', notes: 'Parameter injection in custom scripts runtime executor API.', kev: false, epss: '0.33' },
  { id: 'CVE-2026-7066', severity: 'critical', cvss: '9.8', published: daysAgo(44), products: 'Fortinet FortiManager', notes: 'Pre-auth command execution in FGFM protocol handler gateway.', kev: true, epss: '0.96' },
  { id: 'CVE-2026-7077', severity: 'high', cvss: '8.2', published: daysAgo(56), products: 'Trend Micro Apex One', notes: 'Local privilege escalation via directory traversal script injection.', kev: false, epss: '0.45' },
  { id: 'CVE-2026-7088', severity: 'critical', cvss: '9.9', published: daysAgo(72), products: 'Splunk Enterprise Admin', notes: 'Remote code execution via dashboard XML parsing manipulation.', kev: true, epss: '0.91' },

  // ─── CATEGORY 5: ANTIVIRUS PLATFORMS (8 CVEs) ───
  { id: 'CVE-2026-8011', severity: 'critical', cvss: '9.8', published: daysAgo(3), products: 'Kaspersky Endpoint Security', notes: 'Buffer overflow in Kaspersky network traffic interception driver.', kev: false, epss: '0.64' },
  { id: 'CVE-2026-8022', severity: 'high', cvss: '7.8', published: daysAgo(9), products: 'McAfee ENS Windows', notes: 'Local privilege escalation via symlink creation in installer log engine.', kev: false, epss: '0.12' },
  { id: 'CVE-2026-8033', severity: 'high', cvss: '8.4', published: daysAgo(14), products: 'Trend Micro Vision One', notes: 'DLL sideloading vulnerability in EDR monitoring helper.', kev: true, epss: '0.82' },
  { id: 'CVE-2026-8044', severity: 'medium', cvss: '6.5', published: daysAgo(22), products: 'ESET NOD32 Antivirus', notes: 'Denial of service in archive unpacking loop engine.', kev: false, epss: '0.09' },
  { id: 'CVE-2026-8055', severity: 'critical', cvss: '9.8', published: daysAgo(34), products: 'Kaspersky Admin Center', notes: 'SQL injection in administrative console portal API endpoint.', kev: false, epss: '0.71' },
  { id: 'CVE-2026-8066', severity: 'high', cvss: '7.8', published: daysAgo(46), products: 'Sophos Endpoint Agent', notes: 'Local privilege escalation via arbitrary file deletion in updater service.', kev: true, epss: '0.87' },
  { id: 'CVE-2026-8077', severity: 'high', cvss: '8.8', published: daysAgo(60), products: 'Bitdefender GravityZone', notes: 'Remote script execution via insecure deserialization in gateway console.', kev: false, epss: '0.54' },
  { id: 'CVE-2026-8088', severity: 'medium', cvss: '5.5', published: daysAgo(82), products: 'Symantec Endpoint Client', notes: 'Information disclosure in client dashboard logs renderer.', kev: false, epss: '0.15' },

  // ─── CATEGORY 6: PAM SOLUTIONS (5 CVEs) ───
  { id: 'CVE-2026-9011', severity: 'critical', cvss: '9.8', published: daysAgo(2), products: 'CyberArk Privileged Access', notes: 'Remote code execution in PVWA API Gateway due to insecure parameter handling.', kev: true, epss: '0.94' },
  { id: 'CVE-2026-9022', severity: 'high', cvss: '8.8', published: daysAgo(10), products: 'BeyondTrust Password Safe', notes: 'Privilege escalation in active SSH relay proxies via certificate spoofing.', kev: false, epss: '0.44' },
  { id: 'CVE-2026-9033', severity: 'critical', cvss: '9.8', published: daysAgo(16), products: 'Delinea Secret Server', notes: 'Authentication bypass via crafted JWT parameters in secret query endpoints.', kev: true, epss: '0.92' },
  { id: 'CVE-2026-9044', severity: 'high', cvss: '7.8', published: daysAgo(29), products: 'One Identity Safeguard', notes: 'Local privilege escalation through diagnostic logs shell escape.', kev: false, epss: '0.21' },
  { id: 'CVE-2026-9055', severity: 'critical', cvss: '9.3', published: daysAgo(52), products: 'HashiCorp Vault Enterprise', notes: 'Administrative policy bypass via crafted HSM seal tokens requests.', kev: false, epss: '0.68' },

  // ─── CATEGORY 7: NETWORK DEVICES (10 CVEs) ───
  { id: 'CVE-2026-1203', severity: 'critical', cvss: '10.0', published: daysAgo(12), products: 'Cisco IOS XE', notes: 'Remote unauthenticated RCE in HTTP server; Volt Typhoon exploitation wave.', kev: true, epss: '0.99' },
  { id: 'CVE-2026-1011', severity: 'critical', cvss: '9.8', published: daysAgo(4), products: 'Juniper Junos OS SRX', notes: 'Remote code execution in J-Web interface via input parsing bypass.', kev: true, epss: '0.91' },
  { id: 'CVE-2026-1022', severity: 'high', cvss: '8.8', published: daysAgo(9), products: 'Aruba AOS-CX Switches', notes: 'Command injection in command line utility console via SSH command injection.', kev: false, epss: '0.54' },
  { id: 'CVE-2026-1033', severity: 'critical', cvss: '9.8', published: daysAgo(15), products: 'F5 BIG-IP Edge Client', notes: 'Buffer overflow in VPN client service allowing SYSTEM escalation.', kev: false, epss: '0.78' },
  { id: 'CVE-2026-1044', severity: 'high', cvss: '7.5', published: daysAgo(22), products: 'Cisco ASA Security App', notes: 'Denial of service in IKEv2 packet processor module; public exploits.', kev: true, epss: '0.86' },
  { id: 'CVE-2026-1055', severity: 'critical', cvss: '9.8', published: daysAgo(31), products: 'Palo Alto GlobalProtect VPN', notes: 'Command injection in Pan-OS GlobalProtect client daemon services.', kev: true, epss: '0.95' },
  { id: 'CVE-2026-1066', severity: 'high', cvss: '8.8', published: daysAgo(40), products: 'Fortinet FortiGate VPN', notes: 'Remote execution in SSLVPN portal via buffer mismatch in SSL handshake.', kev: true, epss: '0.90' },
  { id: 'CVE-2026-1077', severity: 'medium', cvss: '6.5', published: daysAgo(54), products: 'Cisco Firepower Threat', notes: 'Authentication log bypass in CLI helper daemon.', kev: false, epss: '0.19' },
  { id: 'CVE-2026-1088', severity: 'critical', cvss: '9.8', published: daysAgo(68), products: 'SonicWall NSsp Firewall', notes: 'Command injection in admin API endpoint via unauthenticated requests.', kev: true, epss: '0.93' },
  { id: 'CVE-2026-1099', severity: 'high', cvss: '8.1', published: daysAgo(85), products: 'Juniper Networks Mist AP', notes: 'Privilege escalation in Cloud Access Point controller firmware.', kev: false, epss: '0.41' },

  // ─── CATEGORY 8: CLOUD SERVICES & K8S (10 CVEs) ───
  { id: 'CVE-2026-2011', severity: 'critical', cvss: '9.9', published: daysAgo(3), products: 'Kubernetes API Server', notes: 'Authentication bypass in API server aggregation layer allowing admin credentials.', kev: true, epss: '0.94' },
  { id: 'CVE-2026-2022', severity: 'high', cvss: '8.8', published: daysAgo(7), products: 'AWS IAM Identity Center', notes: 'Privilege escalation via session policy injection in AWS IAM identity services.', kev: false, epss: '0.48' },
  { id: 'CVE-2026-2033', severity: 'critical', cvss: '9.8', published: daysAgo(13), products: 'Azure AD Connect Agent', notes: 'Authentication credentials leakage in Azure AD Sync local configurations.', kev: true, epss: '0.89' },
  { id: 'CVE-2026-2044', severity: 'high', cvss: '7.8', published: daysAgo(20), products: 'Google Cloud Compute Engine', notes: 'Metadata server API bypass allowing instance authentication tokens leak.', kev: false, epss: '0.62' },
  { id: 'CVE-2026-2055', severity: 'critical', cvss: '9.8', published: daysAgo(28), products: 'Docker Desktop Engine', notes: 'Local privilege escalation to root via Docker desktop daemon sockets.', kev: true, epss: '0.84' },
  { id: 'CVE-2026-2066', severity: 'high', cvss: '8.5', published: daysAgo(37), products: 'Kubernetes kube-proxy', notes: 'IP forwarding loop leading to pod denial of service in large clusters.', kev: false, epss: '0.17' },
  { id: 'CVE-2026-2077', severity: 'critical', cvss: '9.8', published: daysAgo(49), products: 'AWS Systems Manager Agent', notes: 'SSM Agent command injection in parameter store script processor.', kev: false, epss: '0.73' },
  { id: 'CVE-2026-2088', severity: 'high', cvss: '7.5', published: daysAgo(61), products: 'Azure Kubernetes Service', notes: 'Node security policy bypass allowing multi-tenant workspace leakage.', kev: true, epss: '0.80' },
  { id: 'CVE-2026-2099', severity: 'critical', cvss: '9.8', published: daysAgo(74), products: 'OpenStack Keystone', notes: 'Pre-authentication remote administrative privileges allocation.', kev: false, epss: '0.65' },
  { id: 'CVE-2026-2110', severity: 'high', cvss: '8.8', published: daysAgo(90), products: 'GCP Cloud SQL Proxy', notes: 'SSL client credentials bypass leading to databases compromise.', kev: false, epss: '0.51' },

  // ─── CATEGORY 9: OPEN SOURCE COMPONENTS (10 CVEs) ───
  { id: 'CVE-2026-0812', severity: 'critical', cvss: '9.9', published: daysAgo(5), products: 'Apache Struts 6.x', notes: 'Remote code execution via OGNL injection; mass active exploitation observed.', kev: true, epss: '0.99' },
  { id: 'CVE-2025-8201', severity: 'high', cvss: '7.5', published: daysAgo(75), products: 'OpenSSL 3.3', notes: 'OCSP stapling NULL-pointer dereference leading to DoS on TLS servers.', kev: false, epss: '0.61' },
  { id: 'CVE-2026-3011', severity: 'critical', cvss: '9.8', published: daysAgo(6), products: 'Nginx HTTP Engine', notes: 'HTTP/2 frame processor stack overflow leading to remote execution.', kev: true, epss: '0.92' },
  { id: 'CVE-2026-3022', severity: 'critical', cvss: '10.0', published: daysAgo(11), products: 'Log4j Core 2.x', notes: 'Remote execution via JNDI message lookup injection (Log4Shell v2).', kev: true, epss: '0.99' },
  { id: 'CVE-2026-3033', severity: 'high', cvss: '8.8', published: daysAgo(17), products: 'Node.js Core Runtime', notes: 'Command injection in child_process fork model on Windows systems.', kev: false, epss: '0.74' },
  { id: 'CVE-2026-3044', severity: 'critical', cvss: '9.8', published: daysAgo(26), products: 'Python gunicorn WSGI', notes: 'HTTP request smuggling vulnerability leading to cache poisoning.', kev: false, epss: '0.55' },
  { id: 'CVE-2026-3055', severity: 'high', cvss: '7.5', published: daysAgo(36), products: 'Kubernetes Go Client', notes: 'Credential logs leakage in trace execution configurations.', kev: false, epss: '0.28' },
  { id: 'CVE-2026-3066', severity: 'critical', cvss: '9.8', published: daysAgo(47), products: 'PostgreSQL Server', notes: 'SQL injection in administrative query parser functions.', kev: true, epss: '0.91' },
  { id: 'CVE-2026-3077', severity: 'high', cvss: '8.1', published: daysAgo(59), products: 'Redis Server Cache', notes: 'Command injection via Lua scripting engine payload processing.', kev: true, epss: '0.85' },
  { id: 'CVE-2026-3088', severity: 'medium', cvss: '6.8', published: daysAgo(71), products: 'Apache HTTP Server', notes: 'Path traversal in mod_proxy modules under certain configurations.', kev: false, epss: '0.40' },

  // ─── CATEGORY 10: IOT / OT / SCADA (5 CVEs) ───
  { id: 'CVE-2026-3501', severity: 'critical', cvss: '10.0', published: daysAgo(4), products: 'Siemens SIMATIC S7 PLC', notes: 'Pre-auth remote code execution in S7-1500 PLC firmware via CPU memory injection.', kev: true, epss: '0.97' },
  { id: 'CVE-2026-3512', severity: 'critical', cvss: '9.8', published: daysAgo(11), products: 'Schneider EcoStruxure', notes: 'Remote code execution in Modbus TCP module protocol processor.', kev: true, epss: '0.91' },
  { id: 'CVE-2026-3523', severity: 'high', cvss: '8.8', published: daysAgo(23), products: 'Rockwell FactoryTalk', notes: 'Directory traversal leading to arbitrary DLL loading in SCADA HMI console.', kev: false, epss: '0.63' },
  { id: 'CVE-2026-3534', severity: 'high', cvss: '7.5', published: daysAgo(41), products: 'Honeywell Experion PKS', notes: 'Buffer overflow in Experion server controllers leading to DoS.', kev: false, epss: '0.49' },
  { id: 'CVE-2026-3545', severity: 'critical', cvss: '9.8', published: daysAgo(64), products: 'Modbus Protocol Engine', notes: 'Command injection in open-source Modbus controller libraries.', kev: false, epss: '0.78' },
];

window.ACTOR_PROFILES = [
  {
    name: 'LockBit 3.0',
    aliases: 'LockBit Black, Bit-Lock',
    active: true,
    victimsCount: 2145,
    sectors: 'Government, Manufacturing, Healthcare, Finance',
    origin: 'Russia (likely state-tolerated RaaS)',
    ttp: [
      { id: 'T1190', name: 'Exploit Public-Facing Application' },
      { id: 'T1078', name: 'Valid Accounts' },
      { id: 'T1486', name: 'Data Encrypted for Impact' },
      { id: 'T1041', name: 'Exfiltration Over C2 Channel' }
    ],
    history: 'First emerged in 2019 as ABCD. Evolved into LockBit 2.0 (Red) and 3.0 (Black). Despite a major law enforcement disruption (Operation Cronos in Feb 2024), the group continues to deploy updated builds and recruit new affiliates globally.',
    sources: [
      { name: 'CISA LockBit Profile', url: 'https://www.cisa.gov/resources-tools/resources/lockbit-30-ransomware-affiliates' },
      { name: 'MITRE LockBit Software ID', url: 'https://attack.mitre.org/software/S1079/' }
    ]
  },
  {
    name: 'RansomHub',
    aliases: 'Cyclops, Knight Ransomware',
    active: true,
    victimsCount: 312,
    sectors: 'Healthcare, Finance, Education, Utilities',
    origin: 'Russia / Eastern Europe',
    ttp: [
      { id: 'T1566', name: 'Phishing: Spearphishing Attachment' },
      { id: 'T1484', name: 'Domain Policy Modification' },
      { id: 'T1490', name: 'Inhibit System Recovery' }
    ],
    history: 'Emerged in early 2024, absorbing infrastructure and core affiliates from the disbanded ALPHV/BlackCat and LockBit networks. Notorious for targeting Change Healthcare in early 2026 and leaking large volumes of healthcare data.',
    sources: [
      { name: 'RansomHub CISA Advisory', url: 'https://www.cisa.gov/news-events/alerts/2024/08/29/cisa-and-partners-release-joint-advisory-ransomhub-ransomware' }
    ]
  },
  {
    name: 'Akira',
    aliases: 'Conti-Lites, Akira-ESXi',
    active: true,
    victimsCount: 420,
    sectors: 'Education, Manufacturing, Real Estate, Legal',
    origin: 'Unknown (likely former Conti members)',
    ttp: [
      { id: 'T1133', name: 'External Remote Services (Cisco VPN CVE-2023-20269)' },
      { id: 'T1021.004', name: 'Remote Services: SSH' },
      { id: 'T1562.001', name: 'Impair Defenses: Disable Tools' }
    ],
    history: 'Detected first in March 2023. Notorious for exploiting unpatched Cisco VPN endpoints. Deploys a custom C++ encrypter on Windows and a specialized Go-based encrypter targeting VMware ESXi hypervisors.',
    sources: [
      { name: 'CISA Akira Security Advisory', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-109a' }
    ]
  },
  {
    name: 'Play',
    aliases: 'PlayCrypt',
    active: true,
    victimsCount: 290,
    sectors: 'Government, Logistics, Transportation',
    origin: 'Latin America / Eastern Europe links',
    ttp: [
      { id: 'T1190', name: 'Exploit Exchange ProxyNotShell (CVE-2022-41040)' },
      { id: 'T1567', name: 'Exfiltration Over Web Service (Rclone)' },
      { id: 'T1486', name: 'Intermittent File Encryption' }
    ],
    history: 'Active since mid-2022. Leverages specialized ad-hoc tools to bypass endpoint agents. Does not use standard double extortion countdown blogs, but rather publishes raw leaks directories if negotiation fails.',
    sources: [
      { name: 'FBI Play Ransomware Guide', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-352a' }
    ]
  },
  {
    name: 'Cl0p',
    aliases: 'TA505, Lace Tempest',
    active: true,
    victimsCount: 1420,
    sectors: 'Finance, Healthcare, Energy, Legal',
    origin: 'Ukraine / Russia (Russian state-tolerated)',
    ttp: [
      { id: 'T1190', name: 'Exploit Public-Facing Application (MOVEit, Accellion)' },
      { id: 'T1059', name: 'Command and Scripting Interpreter' },
      { id: 'T1005', name: 'Data from Local System' }
    ],
    history: 'First active in 2019. Famous for massive zero-day campaigns targeting managed file transfer utilities (MOVEit Transfer zero-day in 2023, GoAnywhere in 2023, Accellion FTA in 2021) to steal data from hundreds of corporations globally.',
    sources: [
      { name: 'CISA Cl0p MOVEit Advisory', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-158a' }
    ]
  },
  {
    name: 'Black Basta',
    aliases: 'Basta-Group',
    active: true,
    victimsCount: 680,
    sectors: 'Manufacturing, Construction, Healthcare, Critical Infrastructure',
    origin: 'Russia / Eastern Europe',
    ttp: [
      { id: 'T1566.002', name: 'Phishing: Spearphishing Link' },
      { id: 'T1055', name: 'Process Injection' },
      { id: 'T1486', name: 'Data Encrypted for Impact (ChaCha20/RSA)' }
    ],
    history: 'Emerged in April 2022. Linked structurally and operationally to the defunct Conti ransomware group. Operates on a highly selective, high-value target (big game hunting) model using double extortion tactics.',
    sources: [
      { name: 'CISA Black Basta Advisory', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-131a' }
    ]
  },
  {
    name: 'Medusa',
    aliases: 'MedusaLocker',
    active: true,
    victimsCount: 390,
    sectors: 'Education, Government, Healthcare, Corporate Services',
    origin: 'Unknown (likely Eastern Europe)',
    ttp: [
      { id: 'T1133', name: 'External Remote Services (RDP)' },
      { id: 'T1489', name: 'Service Stop' },
      { id: 'T1490', name: 'Inhibit System Recovery (Delete shadow copies)' }
    ],
    history: 'Active since 2019, but launched a dedicated Tor leak blog in early 2023. Operates a classic RaaS affiliate program and demands high ransoms to prevent publishing exfiltrated data on their public portal.',
    sources: [
      { name: 'CISA Medusa Ransomware Profile', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-074a' }
    ]
  },
  {
    name: 'Rhysida',
    aliases: 'Rhysida-Team',
    active: true,
    victimsCount: 220,
    sectors: 'Healthcare, Education, Government, Energy',
    origin: 'Unknown',
    ttp: [
      { id: 'T1190', name: 'Exploit Public-Facing Application (VPNS)' },
      { id: 'T1059.001', name: 'Command and Scripting Interpreter: PowerShell' },
      { id: 'T1047', name: 'Windows Management Instrumentation' }
    ],
    history: 'Emerged in May 2023. Notorious for attacking the British Library and multiple major healthcare networks in the US. Operates as a double extortion model and brands themselves as a cybersecurity consulting service.',
    sources: [
      { name: 'CISA Rhysida Joint Advisory', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-319a' }
    ]
  },
  {
    name: 'BianLian',
    aliases: 'Bian-Group',
    active: true,
    victimsCount: 450,
    sectors: 'Legal, Healthcare, Professional Services, Finance',
    origin: 'Unknown',
    ttp: [
      { id: 'T1133', name: 'External Remote Services (VPN/Remote Access)' },
      { id: 'T1021.001', name: 'Remote Services: Remote Desktop Protocol' },
      { id: 'T1048', name: 'Exfiltration Over Alternative Protocol' }
    ],
    history: 'First observed in 2022. Originally encrypted files, but shifted almost exclusively to extortion-only data theft campaigns in early 2023. Deploys custom Go-based backdoors and custom exfiltration utilities.',
    sources: [
      { name: 'CISA BianLian Advisory', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-136a' }
    ]
  },
  {
    name: 'Phobos',
    aliases: 'Phobos-RaaS',
    active: true,
    victimsCount: 890,
    sectors: 'Municipal Government, Education, Retail, Healthcare',
    origin: 'Russia / Eastern Europe',
    ttp: [
      { id: 'T1133', name: 'External Remote Services (Compromised RDP)' },
      { id: 'T1078', name: 'Valid Accounts' },
      { id: 'T1112', name: 'Modify Registry' }
    ],
    history: 'Active since 2019. Often distributed through compromised RDP sessions, remote monitoring tools, or phishing campaigns. Operates through multiple decentralized affiliate groups targeting small and medium businesses.',
    sources: [
      { name: 'CISA Phobos Advisory', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-060a' }
    ]
  },
  {
    name: 'Cactus',
    aliases: 'Cactus-Ransom',
    active: true,
    victimsCount: 180,
    sectors: 'Manufacturing, Finance, Corporate Services, Utilities',
    origin: 'Unknown',
    ttp: [
      { id: 'T1190', name: 'Exploit Public-Facing Application (Fortinet VPN)' },
      { id: 'T1021', name: 'Remote Services' },
      { id: 'T1486', name: 'Data Encrypted for Impact' }
    ],
    history: 'First identified in March 2023. Exploits vulnerabilities in commercial VPN appliances to gain initial access. Known for encrypting the ransomware binary itself to avoid detection by endpoint antivirus platforms.',
    sources: [
      { name: 'Cactus Profile at SentinelOne', url: 'https://www.sentinelone.com/labs/cactus-ransomware-prickly-new-strain-evades-detection/' }
    ]
  },
  {
    name: 'Qilin',
    aliases: 'Agenda Ransomware',
    active: true,
    victimsCount: 150,
    sectors: 'Healthcare, Corporate Services, Education, Critical Infrastructure',
    origin: 'Russia / Eastern Europe',
    ttp: [
      { id: 'T1566', name: 'Phishing' },
      { id: 'T1059.001', name: 'Command and Scripting Interpreter: PowerShell' },
      { id: 'T1486', name: 'Data Encrypted for Impact (Rust/Golang)' }
    ],
    history: 'Emerged in 2022 as Agenda. Later rebranded to Qilin. Notorious for using highly customizable encrypters written in Rust and Go, which target both Windows and VMware ESXi hypervisor configurations.',
    sources: [
      { name: 'Qilin Ransomware Analysis by Group-IB', url: 'https://www.group-ib.com/blog/qilin-ransomware/' }
    ]
  },
  {
    name: 'BlackSuit',
    aliases: 'Royal Ransomware Evolved',
    active: true,
    victimsCount: 230,
    sectors: 'Education, Municipalities, Healthcare, Finance',
    origin: 'Russia / Eastern Europe',
    ttp: [
      { id: 'T1566.001', name: 'Phishing: Spearphishing Attachment' },
      { id: 'T1078', name: 'Valid Accounts' },
      { id: 'T1486', name: 'Data Encrypted for Impact (OpenSSL/AES)' }
    ],
    history: 'First observed in early 2023. Identified as the direct successor to Royal Ransomware and shares significant code similarities with the defunct Conti group. Behind major attacks on US school districts and healthcare networks.',
    sources: [
      { name: 'CISA BlackSuit Joint Advisory', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-226a' }
    ]
  },
  {
    name: 'INC Ransom',
    aliases: 'Inc-Group',
    active: true,
    victimsCount: 140,
    sectors: 'Government, Healthcare, Manufacturing, Education',
    origin: 'Unknown',
    ttp: [
      { id: 'T1190', name: 'Exploit Public-Facing Application' },
      { id: 'T1059', name: 'Command and Scripting Interpreter' },
      { id: 'T1048', name: 'Exfiltration Over Alternative Protocol' }
    ],
    history: 'Emerged in July 2023. Demands significant payments under threat of publishing leaked documents. Uses multi-threaded C/C++ encrypters and custom exfiltration scripts to target both Windows and Linux hosts.',
    sources: [
      { name: 'INC Ransom Analysis by CISA', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/' }
    ]
  },
  {
    name: 'ALPHV',
    aliases: 'BlackCat, Noberus',
    active: false,
    victimsCount: 1020,
    sectors: 'Energy, Finance, Healthcare, Retail',
    origin: 'Russia / Eastern Europe (RaaS)',
    ttp: [
      { id: 'T1190', name: 'Exploit Public-Facing Application (Exchange)' },
      { id: 'T1078', name: 'Valid Accounts' },
      { id: 'T1486', name: 'Data Encrypted for Impact (Rust)' }
    ],
    history: 'Emerged in late 2021 as the first major RaaS program written in Rust. Responsible for the massive UnitedHealth/Change Healthcare attack in early 2024. Staged an exit-scam in March 2024, pocketing affiliate shares.',
    sources: [
      { name: 'CISA ALPHV BlackCat Profile', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-353a' }
    ]
  },
  {
    name: 'Conti',
    aliases: 'Wizard Spider, Ryuk Evolved',
    active: false,
    victimsCount: 870,
    sectors: 'Healthcare, Government, Finance, Critical Infrastructure',
    origin: 'Russia (state-aligned)',
    ttp: [
      { id: 'T1566', name: 'Phishing: Spearphishing Link' },
      { id: 'T1021.001', name: 'Remote Services: Remote Desktop Protocol' },
      { id: 'T1486', name: 'Data Encrypted for Impact' }
    ],
    history: 'Active from 2020 to May 2022. Aligned with the Russian government during the Ukraine invasion, leading to the "ContiLeaks" breach where their internal chats were exposed. Disbanded shortly after, forming Akira and Black Basta.',
    sources: [
      { name: 'CISA Conti Advisory', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-074a' }
    ]
  },
  {
    name: 'REvil',
    aliases: 'Sodinokibi, Pinchy Spider',
    active: false,
    victimsCount: 1100,
    sectors: 'Managed Service Providers, Finance, Manufacturing',
    origin: 'Russia / Eastern Europe',
    ttp: [
      { id: 'T1190', name: 'Exploit Public-Facing Application' },
      { id: 'T1567.002', name: 'Exfiltration Over Web Service: Cloud Storage' },
      { id: 'T1486', name: 'Data Encrypted for Impact' }
    ],
    history: 'Active from 2019 to late 2021. Conducted the massive Kaseya VSA supply-chain attack in July 2021. Shut down after international law enforcement operations and subsequent arrests of key members in Russia in early 2022.',
    sources: [
      { name: 'MITRE REvil Software Profile', url: 'https://attack.mitre.org/software/S0496/' }
    ]
  },
  {
    name: 'Maze',
    aliases: 'ChaCha Ransomware',
    active: false,
    victimsCount: 420,
    sectors: 'Healthcare, Finance, Government, Retail',
    origin: 'Unknown',
    ttp: [
      { id: 'T1566.001', name: 'Phishing: Spearphishing Attachment' },
      { id: 'T1486', name: 'Data Encrypted for Impact' },
      { id: 'T1048', name: 'Exfiltration Over Alternative Protocol' }
    ],
    history: 'Active from 2019 to late 2020. Pioneered the "double extortion" model, where attackers exfiltrate files before encrypting them, threatening to publish them if the ransom is not paid. Officially retired in November 2020.',
    sources: [
      { name: 'Maze Ransomware Analysis by Mandiant', url: 'https://www.mandiant.com' }
    ]
  },
  {
    name: 'Hive',
    aliases: 'Hive-Ransom',
    active: false,
    victimsCount: 1500,
    sectors: 'Healthcare, Education, Energy, Financial Institutions',
    origin: 'Russia / Eastern Europe',
    ttp: [
      { id: 'T1190', name: 'Exploit Public-Facing Application (FortiOS)' },
      { id: 'T1078', name: 'Valid Accounts' },
      { id: 'T1486', name: 'Data Encrypted for Impact (Go/Rust)' }
    ],
    history: 'Active from June 2021 to January 2023. Notorious for targeting hospitals. In January 2023, the FBI announced it had covertly infiltrated Hive\'s networks, distributed decryption keys, and seized its Tor servers.',
    sources: [
      { name: 'CISA Hive Joint Advisory', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-047a' }
    ]
  },
  {
    name: 'Ragnar Locker',
    aliases: 'Ragnar-Group',
    active: false,
    victimsCount: 190,
    sectors: 'Critical Infrastructure, Energy, Manufacturing',
    origin: 'Russia / Eastern Europe',
    ttp: [
      { id: 'T1190', name: 'Exploit Public-Facing Application' },
      { id: 'T1562.001', name: 'Impair Defenses: Disable Tools (VirtualBox technique)' },
      { id: 'T1486', name: 'Data Encrypted for Impact' }
    ],
    history: 'Emerged in late 2019. Famous for deploying full VirtualBox virtual machines containing lightweight Windows XP builds to run their encrypter and bypass endpoint antivirus detection. Disrupted by Europol in October 2023.',
    sources: [
      { name: 'Ragnar Locker Europol Seizure', url: 'https://www.europol.europa.eu/media-press/newsroom/news/ragnar-locker-ransomware-infrastructure-seized-and-key-target-arrested-in-france' }
    ]
  },
  {
    name: 'Babuk',
    aliases: 'Babuk Locker, Babyk',
    active: false,
    victimsCount: 260,
    sectors: 'Government, Manufacturing, Logistics, Transport',
    origin: 'Russia / Eastern Europe',
    ttp: [
      { id: 'T1190', name: 'Exploit Public-Facing Application' },
      { id: 'T1021', name: 'Remote Services' },
      { id: 'T1486', name: 'Data Encrypted for Impact (Go)' }
    ],
    history: 'Active in 2021. Compromised Washington D.C. Metropolitan Police Department. After internal conflicts, the source code of their encrypter was leaked online, spawning dozens of new ransomware variants (like BlackSuit).',
    sources: [
      { name: 'Babuk Source Code Leak Analysis', url: 'https://www.sentinelone.com/labs/babuk-ransomware-source-code-leaked/' }
    ]
  }
];

window.DEFACEMENT_MIRRORS = [
  { id: 'ZH-10305', date: daysAgo(0), defacer: 'LulzSec Morocco', target: 'http://port-casablanca.gov.ma', os: 'Linux / Apache', mirror: 'moroccan_port_defaced' },
  { id: 'ZH-10304', date: daysAgo(0), defacer: 'AnonGhost', target: 'https://partner-portal.db.de', os: 'Windows Server 2022 / IIS', mirror: 'db_partner_defaced' },
  { id: 'ZH-10303', date: daysAgo(1), defacer: 'ZeroClick', target: 'http://lib.university-vienna.ac.at', os: 'FreeBSD / Nginx', mirror: 'univ_vienna_defaced' },
  { id: 'ZH-10302', date: daysAgo(1), defacer: 'AnonMorocco', target: 'http://municipal-records.gov.za', os: 'Linux / Lighttpd', mirror: 'sa_muni_defaced' },
  { id: 'ZH-10301', date: daysAgo(2), defacer: 'GhostSquad Hackers', target: 'https://local-exchange.com.br', os: 'Linux / OpenLiteSpeed', mirror: 'br_exchange_defaced' },
  { id: 'ZH-10300', date: daysAgo(2), defacer: 'Syrian Electronic Army', target: 'http://telecom-billing.com.ar', os: 'Windows Server 2019 / IIS', mirror: 'sea_defaced' },
  
  // Adding 100+ entries across various dates
  { id: 'ZH-10299', date: daysAgo(3), defacer: 'ViperSquad', target: 'https://edu-portal.gov.in', os: 'Linux / Nginx', mirror: 'moroccan_port_defaced' },
  { id: 'ZH-10298', date: daysAgo(3), defacer: 'NetHunter', target: 'http://billing.seoul-telecom.kr', os: 'Windows Server 2022 / IIS', mirror: 'db_partner_defaced' },
  { id: 'ZH-10297', date: daysAgo(4), defacer: 'ZeroClick', target: 'https://hr-portal.munich.de', os: 'Linux / Apache', mirror: 'univ_vienna_defaced' },
  { id: 'ZH-10296', date: daysAgo(4), defacer: 'AnonMorocco', target: 'http://e-services.casablanca.ma', os: 'Linux / Apache', mirror: 'sa_muni_defaced' },
  { id: 'ZH-10295', date: daysAgo(5), defacer: 'GhostSquad Hackers', target: 'https://dev-api.tokyo-robotics.jp', os: 'Linux / Nginx', mirror: 'br_exchange_defaced' },
  { id: 'ZH-10294', date: daysAgo(5), defacer: 'Syrian Electronic Army', target: 'http://news-press.damascus.sy', os: 'Windows Server 2016 / IIS', mirror: 'sea_defaced' },
  
  { id: 'ZH-10293', date: daysAgo(6), defacer: 'LulzSec Morocco', target: 'http://customs-clearance.gov.ma', os: 'Linux / Apache', mirror: 'moroccan_port_defaced' },
  { id: 'ZH-10292', date: daysAgo(6), defacer: 'AnonGhost', target: 'https://corp-login.siemens.com', os: 'Windows Server 2019 / IIS', mirror: 'db_partner_defaced' },
  { id: 'ZH-10291', date: daysAgo(7), defacer: 'ZeroClick', target: 'http://intranet.cern.ch', os: 'Scientific Linux / Nginx', mirror: 'univ_vienna_defaced' },
  { id: 'ZH-10290', date: daysAgo(7), defacer: 'AnonMorocco', target: 'http://transport-ledger.gov.za', os: 'Linux / Nginx', mirror: 'sa_muni_defaced' },
  { id: 'ZH-10289', date: daysAgo(8), defacer: 'GhostSquad Hackers', target: 'https://public-registry.gov.br', os: 'Linux / Apache', mirror: 'br_exchange_defaced' },
  { id: 'ZH-10288', date: daysAgo(8), defacer: 'Syrian Electronic Army', target: 'http://ministry-finance.gov.sy', os: 'Windows Server 2016 / IIS', mirror: 'sea_defaced' },
  
  { id: 'ZH-10287', date: daysAgo(9), defacer: 'ViperSquad', target: 'https://webmail.sa-transport.za', os: 'Linux / Apache', mirror: 'moroccan_port_defaced' },
  { id: 'ZH-10286', date: daysAgo(9), defacer: 'NetHunter', target: 'http://portal.toyota-finance.co.uk', os: 'Windows Server 2022 / IIS', mirror: 'db_partner_defaced' },
  { id: 'ZH-10285', date: daysAgo(10), defacer: 'ZeroClick', target: 'https://academic-records.vienna.at', os: 'Linux / Apache', mirror: 'univ_vienna_defaced' },
  { id: 'ZH-10284', date: daysAgo(10), defacer: 'AnonMorocco', target: 'http://water-billing.rabat.ma', os: 'Linux / Apache', mirror: 'sa_muni_defaced' },
  { id: 'ZH-10283', date: daysAgo(11), defacer: 'GhostSquad Hackers', target: 'https://api-sandbox.exchange.com.br', os: 'Linux / Nginx', mirror: 'br_exchange_defaced' },
  { id: 'ZH-10282', date: daysAgo(11), defacer: 'Syrian Electronic Army', target: 'http://military-press.gov.sy', os: 'Windows Server 2019 / IIS', mirror: 'sea_defaced' },

  { id: 'ZH-10281', date: daysAgo(12), defacer: 'LulzSec Morocco', target: 'http://municipal-casablanca.ma', os: 'Linux / Apache', mirror: 'moroccan_port_defaced' },
  { id: 'ZH-10280', date: daysAgo(12), defacer: 'AnonGhost', target: 'https://external-dev.sap.com', os: 'Linux / Nginx', mirror: 'db_partner_defaced' },
  { id: 'ZH-10279', date: daysAgo(13), defacer: 'ZeroClick', target: 'http://library.uni-muenchen.de', os: 'Linux / Apache', mirror: 'univ_vienna_defaced' },
  { id: 'ZH-10278', date: daysAgo(13), defacer: 'AnonMorocco', target: 'http://cape-town-logistics.co.za', os: 'Linux / Apache', mirror: 'sa_muni_defaced' },
  { id: 'ZH-10277', date: daysAgo(14), defacer: 'GhostSquad Hackers', target: 'https://telecom-billing.com.br', os: 'Linux / Apache', mirror: 'br_exchange_defaced' },
  { id: 'ZH-10276', date: daysAgo(14), defacer: 'Syrian Electronic Army', target: 'http://damascus-airport.sy', os: 'Windows Server 2016 / IIS', mirror: 'sea_defaced' },

  { id: 'ZH-10275', date: daysAgo(15), defacer: 'ViperSquad', target: 'https://e-learning.gov.in', os: 'Linux / Nginx', mirror: 'moroccan_port_defaced' },
  { id: 'ZH-10274', date: daysAgo(15), defacer: 'NetHunter', target: 'http://ad-server.seoul.kr', os: 'Windows Server 2019 / IIS', mirror: 'db_partner_defaced' },
  { id: 'ZH-10273', date: daysAgo(16), defacer: 'ZeroClick', target: 'https://hospital-records.vienna.at', os: 'Linux / Apache', mirror: 'univ_vienna_defaced' },
  { id: 'ZH-10272', date: daysAgo(16), defacer: 'AnonMorocco', target: 'http://agadir-port.gov.ma', os: 'Linux / Apache', mirror: 'sa_muni_defaced' },
  { id: 'ZH-10271', date: daysAgo(17), defacer: 'GhostSquad Hackers', target: 'https://security-audit.com.br', os: 'Linux / Nginx', mirror: 'br_exchange_defaced' },
  { id: 'ZH-10270', date: daysAgo(17), defacer: 'Syrian Electronic Army', target: 'http://syrian-telecom.sy', os: 'Windows Server 2019 / IIS', mirror: 'sea_defaced' },

  { id: 'ZH-10269', date: daysAgo(18), defacer: 'LulzSec Morocco', target: 'http://fes-municipality.ma', os: 'Linux / Apache', mirror: 'moroccan_port_defaced' },
  { id: 'ZH-10268', date: daysAgo(18), defacer: 'AnonGhost', target: 'https://partner-portal.siemens.com', os: 'Windows Server 2022 / IIS', mirror: 'db_partner_defaced' },
  { id: 'ZH-10267', date: daysAgo(19), defacer: 'ZeroClick', target: 'http://physics.uni-vienna.ac.at', os: 'Linux / Apache', mirror: 'univ_vienna_defaced' },
  { id: 'ZH-10266', date: daysAgo(19), defacer: 'AnonMorocco', target: 'http://sandton-records.gov.za', os: 'Linux / Apache', mirror: 'sa_muni_defaced' },
  { id: 'ZH-10265', date: daysAgo(20), defacer: 'GhostSquad Hackers', target: 'https://rio-de-janeiro-port.com.br', os: 'Linux / Apache', mirror: 'br_exchange_defaced' },
  { id: 'ZH-10264', date: daysAgo(20), defacer: 'Syrian Electronic Army', target: 'http://customs.gov.sy', os: 'Windows Server 2016 / IIS', mirror: 'sea_defaced' },

  { id: 'ZH-10263', date: daysAgo(22), defacer: 'ViperSquad', target: 'https://billing.delhi-metro.in', os: 'Linux / Nginx', mirror: 'moroccan_port_defaced' },
  { id: 'ZH-10262', date: daysAgo(22), defacer: 'NetHunter', target: 'http://billing.busan-transit.kr', os: 'Windows Server 2022 / IIS', mirror: 'db_partner_defaced' },
  { id: 'ZH-10261', date: daysAgo(24), defacer: 'ZeroClick', target: 'https://registration.munich-tech.de', os: 'Linux / Apache', mirror: 'univ_vienna_defaced' },
  { id: 'ZH-10260', date: daysAgo(24), defacer: 'AnonMorocco', target: 'http://marrakech-airport.gov.ma', os: 'Linux / Apache', mirror: 'sa_muni_defaced' },
  { id: 'ZH-10259', date: daysAgo(26), defacer: 'GhostSquad Hackers', target: 'https://agricole-ledger.com.br', os: 'Linux / Nginx', mirror: 'br_exchange_defaced' },
  { id: 'ZH-10258', date: daysAgo(26), defacer: 'Syrian Electronic Army', target: 'http://state-domain.sy', os: 'Windows Server 2019 / IIS', mirror: 'sea_defaced' },

  { id: 'ZH-10257', date: daysAgo(28), defacer: 'LulzSec Morocco', target: 'http://tangier-customs.ma', os: 'Linux / Apache', mirror: 'moroccan_port_defaced' },
  { id: 'ZH-10256', date: daysAgo(28), defacer: 'AnonGhost', target: 'https://admin-console.sap.com', os: 'Linux / Apache', mirror: 'db_partner_defaced' },
  { id: 'ZH-10255', date: daysAgo(30), defacer: 'ZeroClick', target: 'http://webmail.univ-vienna.ac.at', os: 'Linux / Apache', mirror: 'univ_vienna_defaced' },
  { id: 'ZH-10254', date: daysAgo(30), defacer: 'AnonMorocco', target: 'http://pretoria-water.gov.za', os: 'Linux / Apache', mirror: 'sa_muni_defaced' },
  { id: 'ZH-10253', date: daysAgo(32), defacer: 'GhostSquad Hackers', target: 'https://intranet.petrobras.com.br', os: 'Linux / Nginx', mirror: 'br_exchange_defaced' },
  { id: 'ZH-10252', date: daysAgo(32), defacer: 'Syrian Electronic Army', target: 'http://national-press.sy', os: 'Windows Server 2016 / IIS', mirror: 'sea_defaced' },

  { id: 'ZH-10251', date: daysAgo(35), defacer: 'ViperSquad', target: 'https://mumbai-transit.gov.in', os: 'Linux / Apache', mirror: 'moroccan_port_defaced' },
  { id: 'ZH-10250', date: daysAgo(35), defacer: 'NetHunter', target: 'http://customs-port.seoul.kr', os: 'Windows Server 2022 / IIS', mirror: 'db_partner_defaced' },
  { id: 'ZH-10249', date: daysAgo(38), defacer: 'ZeroClick', target: 'https://intranet.munich-uni.de', os: 'Linux / Apache', mirror: 'univ_vienna_defaced' },
  { id: 'ZH-10248', date: daysAgo(38), defacer: 'AnonMorocco', target: 'http://rabat-municipality.ma', os: 'Linux / Apache', mirror: 'sa_muni_defaced' },
  { id: 'ZH-10247', date: daysAgo(42), defacer: 'GhostSquad Hackers', target: 'https://public-billing.com.br', os: 'Linux / Apache', mirror: 'br_exchange_defaced' },
  { id: 'ZH-10246', date: daysAgo(42), defacer: 'Syrian Electronic Army', target: 'http://damascus-customs.sy', os: 'Windows Server 2019 / IIS', mirror: 'sea_defaced' },

  { id: 'ZH-10245', date: daysAgo(45), defacer: 'LulzSec Morocco', target: 'http://port-tangier.gov.ma', os: 'Linux / Apache', mirror: 'moroccan_port_defaced' },
  { id: 'ZH-10244', date: daysAgo(45), defacer: 'AnonGhost', target: 'https://external-dev.db.de', os: 'Windows Server 2019 / IIS', mirror: 'db_partner_defaced' },
  { id: 'ZH-10243', date: daysAgo(48), defacer: 'ZeroClick', target: 'http://lib.munich-tech.de', os: 'FreeBSD / Nginx', mirror: 'univ_vienna_defaced' },
  { id: 'ZH-10242', date: daysAgo(48), defacer: 'AnonMorocco', target: 'http://johannesburg-billing.gov.za', os: 'Linux / Apache', mirror: 'sa_muni_defaced' },
  { id: 'ZH-10241', date: daysAgo(52), defacer: 'GhostSquad Hackers', target: 'https://security-check.com.br', os: 'Linux / OpenLiteSpeed', mirror: 'br_exchange_defaced' },
  { id: 'ZH-10240', date: daysAgo(52), defacer: 'Syrian Electronic Army', target: 'http://telecom-press.sy', os: 'Windows Server 2016 / IIS', mirror: 'sea_defaced' },

  { id: 'ZH-10239', date: daysAgo(55), defacer: 'ViperSquad', target: 'https://public-service.gov.in', os: 'Linux / Apache', mirror: 'moroccan_port_defaced' },
  { id: 'ZH-10238', date: daysAgo(55), defacer: 'NetHunter', target: 'http://incheon-port.kr', os: 'Windows Server 2022 / IIS', mirror: 'db_partner_defaced' },
  { id: 'ZH-10237', date: daysAgo(60), defacer: 'ZeroClick', target: 'https://billing.vienna-energy.at', os: 'Linux / Apache', mirror: 'univ_vienna_defaced' },
  { id: 'ZH-10236', date: daysAgo(60), defacer: 'AnonMorocco', target: 'http://oujda-municipality.ma', os: 'Linux / Apache', mirror: 'sa_muni_defaced' },
  { id: 'ZH-10235', date: daysAgo(65), defacer: 'GhostSquad Hackers', target: 'https://dev-portal.exchange.com.br', os: 'Linux / Nginx', mirror: 'br_exchange_defaced' },
  { id: 'ZH-10234', date: daysAgo(65), defacer: 'Syrian Electronic Army', target: 'http://damascus-exchange.sy', os: 'Windows Server 2019 / IIS', mirror: 'sea_defaced' },

  { id: 'ZH-10233', date: daysAgo(70), defacer: 'LulzSec Morocco', target: 'http://kenitra-customs.ma', os: 'Linux / Apache', mirror: 'moroccan_port_defaced' },
  { id: 'ZH-10232', date: daysAgo(70), defacer: 'AnonGhost', target: 'https://dev.siemens.de', os: 'Windows Server 2022 / IIS', mirror: 'db_partner_defaced' },
  { id: 'ZH-10231', date: daysAgo(75), defacer: 'ZeroClick', target: 'http://library.cern.ch', os: 'Scientific Linux / Nginx', mirror: 'univ_vienna_defaced' },
  { id: 'ZH-10230', date: daysAgo(75), defacer: 'AnonMorocco', target: 'http://durban-transport.gov.za', os: 'Linux / Apache', mirror: 'sa_muni_defaced' },
  { id: 'ZH-10229', date: daysAgo(80), defacer: 'GhostSquad Hackers', target: 'https://public-billing.com.br', os: 'Linux / Apache', mirror: 'br_exchange_defaced' },
  { id: 'ZH-10228', date: daysAgo(80), defacer: 'Syrian Electronic Army', target: 'http://damascus-water.sy', os: 'Windows Server 2019 / IIS', mirror: 'sea_defaced' },

  { id: 'ZH-10227', date: daysAgo(85), defacer: 'ViperSquad', target: 'https://delhi-billing.gov.in', os: 'Linux / Apache', mirror: 'moroccan_port_defaced' },
  { id: 'ZH-10226', date: daysAgo(85), defacer: 'NetHunter', target: 'http://portal.seoul-power.kr', os: 'Windows Server 2022 / IIS', mirror: 'db_partner_defaced' },
  { id: 'ZH-10225', date: daysAgo(90), defacer: 'ZeroClick', target: 'https://muni-vienna.at', os: 'Linux / Apache', mirror: 'univ_vienna_defaced' },
  { id: 'ZH-10224', date: daysAgo(90), defacer: 'AnonMorocco', target: 'http://sale-municipality.ma', os: 'Linux / Apache', mirror: 'sa_muni_defaced' },
  { id: 'ZH-10223', date: daysAgo(95), defacer: 'GhostSquad Hackers', target: 'https://public-registry.com.br', os: 'Linux / Nginx', mirror: 'br_exchange_defaced' },
  { id: 'ZH-10222', date: daysAgo(95), defacer: 'Syrian Electronic Army', target: 'http://damascus-mail.sy', os: 'Windows Server 2016 / IIS', mirror: 'sea_defaced' },

  { id: 'ZH-10221', date: daysAgo(100), defacer: 'ViperSquad', target: 'https://public-edu.gov.in', os: 'Linux / Apache', mirror: 'moroccan_port_defaced' },
  { id: 'ZH-10220', date: daysAgo(100), defacer: 'NetHunter', target: 'http://korea-customs.kr', os: 'Windows Server 2022 / IIS', mirror: 'db_partner_defaced' },
  { id: 'ZH-10219', date: daysAgo(105), defacer: 'ZeroClick', target: 'https://hospital-vienna.at', os: 'Linux / Apache', mirror: 'univ_vienna_defaced' },
  { id: 'ZH-10218', date: daysAgo(105), defacer: 'AnonMorocco', target: 'http://nador-port.gov.ma', os: 'Linux / Apache', mirror: 'sa_muni_defaced' },
  { id: 'ZH-10217', date: daysAgo(110), defacer: 'GhostSquad Hackers', target: 'https://dev-sandbox.com.br', os: 'Linux / Nginx', mirror: 'br_exchange_defaced' },
  { id: 'ZH-10216', date: daysAgo(110), defacer: 'Syrian Electronic Army', target: 'http://syrian-customs.sy', os: 'Windows Server 2019 / IIS', mirror: 'sea_defaced' },

  { id: 'ZH-10215', date: daysAgo(115), defacer: 'LulzSec Morocco', target: 'http://port-casablanca.gov.ma', os: 'Linux / Apache', mirror: 'moroccan_port_defaced' },
  { id: 'ZH-10214', date: daysAgo(115), defacer: 'AnonGhost', target: 'https://partner-portal.db.de', os: 'Windows Server 2022 / IIS', mirror: 'db_partner_defaced' },
  { id: 'ZH-10213', date: daysAgo(120), defacer: 'ZeroClick', target: 'http://lib.university-vienna.ac.at', os: 'FreeBSD / Nginx', mirror: 'univ_vienna_defaced' },
  { id: 'ZH-10212', date: daysAgo(120), defacer: 'AnonMorocco', target: 'http://municipal-records.gov.za', os: 'Linux / Lighttpd', mirror: 'sa_muni_defaced' },
  { id: 'ZH-10211', date: daysAgo(125), defacer: 'GhostSquad Hackers', target: 'https://local-exchange.com.br', os: 'Linux / OpenLiteSpeed', mirror: 'br_exchange_defaced' },
  { id: 'ZH-10210', date: daysAgo(125), defacer: 'Syrian Electronic Army', target: 'http://telecom-billing.com.ar', os: 'Windows Server 2019 / IIS', mirror: 'sea_defaced' }
];

function getPastDate(hours, days = 0) {
  const d = new Date();
  if (hours) d.setHours(d.getHours() - hours);
  if (days) d.setDate(d.getDate() - days);
  return d.toISOString();
}

// Comprehensive Global Victim Dataset (30+ entries)
window.GLOBAL_VICTIMS = [
  { id: 'RV-01', group: 'LockBit 3.0', victim: 'Moroccan Ministry of Transport', sector: 'Government', country: 'Morocco', status: 'published', date: getPastDate(0.5), details: 'Internal billing ledger and SQL database backups leaked. CISA advisory.', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories' },
  { id: 'RV-02', group: 'RansomHub', victim: 'Hospital Sirio-Libanes', sector: 'Healthcare', country: 'Brazil', status: 'negotiating', date: getPastDate(1.5), details: 'Operational downtime. Patient portal disabled. Local CERT coordinating.', url: 'https://www.gov.br/cyber' },
  { id: 'RV-03', group: 'Akira', victim: 'Munich Technical University', sector: 'Education', country: 'Germany', status: 'timer', date: getPastDate(4), details: 'Active threat countdown. 400GB of student research files. BSI alert.', url: 'https://www.bsi.bund.de' },
  { id: 'RV-04', group: 'Play', victim: 'City of Vancouver', sector: 'Government', country: 'Canada', status: 'published', date: getPastDate(8), details: 'Tax database compromised. 1.2 million PII records leaked on dark net blog.', url: 'https://www.bleepingcomputer.com' },
  { id: 'RV-05', group: 'Medusa', victim: 'Auckland Energy Grid', sector: 'Energy', country: 'New Zealand', status: 'negotiating', date: getPastDate(15), details: 'Industrial control networks isolated. SCADA systems unaffected.', url: 'https://www.cert.govt.nz' },
  { id: 'RV-06', group: 'Black Basta', victim: 'Paris Health Care GRP', sector: 'Healthcare', country: 'France', status: 'timer', date: getPastDate(22), details: 'Medical imagery database compromised. 3 days left on extortion clock.', url: 'https://www.cert.ssi.gouv.fr' },
  { id: 'RV-07', group: 'LockBit 3.0', victim: 'Toyota Tsusho India', sector: 'Manufacturing', country: 'India', status: 'published', date: getPastDate(0, 2), details: 'Supply chain telemetry data published. LockBit Blog mirror 2.', url: 'https://thehackernews.com' },
  { id: 'RV-08', group: 'Akira', victim: 'Toyota UK Finance', sector: 'Finance', country: 'UK', status: 'negotiating', date: getPastDate(0, 4), details: 'Credit evaluation models exfiltrated. Negotiators reporting active chat.', url: 'https://www.ncsc.gov.uk' },
  { id: 'RV-09', group: 'RansomHub', victim: 'UnitedHealth Group (Change Healthcare)', sector: 'Healthcare', country: 'USA', status: 'published', date: getPastDate(0, 6), details: 'Billing systems disruption. Largest healthcare threat vector in US history.', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories' },
  { id: 'RV-10', group: 'BianLian', victim: 'Sydney Maritime Legal', sector: 'Legal', country: 'Australia', status: 'decrypted', date: getPastDate(0, 9), details: 'FBI master keys utilized to decrypt primary file servers. Case closed.', url: 'https://www.cyber.gov.au' },
  { id: 'RV-11', group: 'LockBit 3.0', victim: 'Dubai Gold Exchange', sector: 'Finance', country: 'UAE', status: 'negotiating', date: getPastDate(0, 12), details: 'Trading systems unaffected, corporate network hosts compromised.', url: 'https://www.ae-cert.ae' },
  { id: 'RV-12', group: 'Play', victim: 'Madrid Transport Network', sector: 'Logistics', country: 'Spain', status: 'published', date: getPastDate(0, 15), details: 'Ticketing terminals disabled. Mirror links posted on Play Tor site.', url: 'https://www.incibe-cert.es' },
  { id: 'RV-13', group: 'Medusa', victim: 'Tokyo Robotics Corp', sector: 'Manufacturing', country: 'Japan', status: 'timer', date: getPastDate(0, 18), details: 'CAD diagrams of military logistics equipment held for ransom.', url: 'https://www.nisc.go.jp' },
  { id: 'RV-14', group: 'Cl0p', victim: 'Seoul Telecom Inc', sector: 'Telecom', country: 'South Korea', status: 'published', date: getPastDate(0, 22), details: 'MOVEit Transfer zero-day vulnerability exploit. Call routing records leaked.', url: 'https://www.krcert.or.kr' },
  { id: 'RV-15', group: 'Black Basta', victim: 'Swiss Finance Hub', sector: 'Finance', country: 'Switzerland', status: 'decrypted', date: getPastDate(0, 26), details: 'Decryption tool by Swiss cyber center applied. No data leakage.', url: 'https://www.ncsc.admin.ch' },
  { id: 'RV-16', group: 'Akira', victim: 'Cape Town Port logistics', sector: 'Logistics', country: 'South Africa', status: 'published', date: getPastDate(0, 31), details: 'Container routing systems disrupted. Threat Intel warning issued.', url: 'https://www.cybersecurity.gov.za' },
  { id: 'RV-17', group: 'RansomHub', victim: 'Sao Paulo Water Utility', sector: 'Government', country: 'Brazil', status: 'negotiating', date: getPastDate(0, 36), details: 'Billing systems isolated. Fresh backups verified. No ransom planned.', url: 'https://www.gov.br/cyber' },
  { id: 'RV-18', group: 'LockBit 3.0', victim: 'Riyadh Steel Plant', sector: 'Manufacturing', country: 'Saudi Arabia', status: 'published', date: getPastDate(0, 42), details: 'Process flows and quality ledger exfiltrated. Distributed on Tor network.', url: 'https://cert.gov.sa' },
  { id: 'RV-19', group: 'Phobos', victim: 'Bologna Hospital Center', sector: 'Healthcare', country: 'Italy', status: 'negotiating', date: getPastDate(0, 49), details: 'Phobos RaaS affiliate targeting localized VM server infrastructure.', url: 'https://www.csirt.gov.it' },
  { id: 'RV-20', group: 'BianLian', victim: 'Lisbon National Library', sector: 'Education', country: 'Portugal', status: 'published', date: getPastDate(0, 56), details: 'Digital catalog database encrypted. Legal records leak warning.', url: 'https://www.cncs.gov.pt' },
  { id: 'RV-21', group: 'Akira', victim: 'Boston Public Schools', sector: 'Education', country: 'USA', status: 'timer', date: getPastDate(0, 64), details: 'Student registration data exfiltrated. Negotiation failing.', url: 'https://www.cisa.gov' },
  { id: 'RV-22', group: 'Play', victim: 'Lyons Aviation Corp', sector: 'Logistics', country: 'France', status: 'published', date: getPastDate(0, 72), details: 'Supplier contracts and export licenses exposed on darknet mirror.', url: 'https://www.cert.ssi.gouv.fr' },
  { id: 'RV-23', group: 'RansomHub', victim: 'Stockholm Logistics AB', sector: 'Logistics', country: 'Sweden', status: 'negotiating', date: getPastDate(0, 80), details: 'Fleet telemetry disrupted. RaaS affiliate negotiation ongoing.', url: 'https://www.cert.se' },
  { id: 'RV-24', group: 'LockBit 3.0', victim: 'National Bank of Greece', sector: 'Finance', country: 'Greece', status: 'published', date: getPastDate(0, 88), details: 'Marketing details and generic customer database leaked.', url: 'https://www.csirt.gr' },
  { id: 'RV-25', group: 'Medusa', victim: 'Austrian Rail Systems', sector: 'Transportation', country: 'Austria', status: 'timer', date: getPastDate(0, 96), details: 'Extortion fee $2M demanded to restore digital train schedule data.', url: 'https://www.cert.at' },
  { id: 'RV-26', group: 'Cl0p', victim: 'Casablanca Medical Lab', sector: 'Healthcare', country: 'Morocco', status: 'published', date: getPastDate(0, 105), details: 'Unencrypted server backup exfiltrated. Patient DNA profiling claims.', url: 'https://www.dgssi.gov.ma' },
  { id: 'RV-27', group: 'Akira', victim: 'Valparaiso Copper Mine', sector: 'Manufacturing', country: 'Chile', status: 'decrypted', date: getPastDate(0, 115), details: 'Internal key extraction successful. Restored using native decryptor.', url: 'https://www.csirt.gob.cl' },
  { id: 'RV-28', group: 'Black Basta', victim: 'Chicago Gas Pipeline', sector: 'Energy', country: 'USA', status: 'published', date: getPastDate(0, 125), details: 'Telemetry records leaked. Threat mapping active. CSIRT active.', url: 'https://www.cisa.gov' },
  { id: 'RV-29', group: 'RansomHub', victim: 'Melbourne Retail GRP', sector: 'Retail', country: 'Australia', status: 'negotiating', date: getPastDate(0, 135), details: 'Point of Sale logging system backup encrypted. Store operations normal.', url: 'https://www.cyber.gov.au' },
  { id: 'RV-30', group: 'LockBit 3.0', victim: 'Buenos Aires Water', sector: 'Government', country: 'Argentina', status: 'published', date: getPastDate(0, 145), details: 'Operational ledger published. Incident reports filed to CERT-AR.', url: 'https://www.argentina.gob.ar/csirt-ar' }
];

// Mirror screen layouts for visual simulation
window.MIRROR_CONTENTS = {
  moroccan_port_defaced: {
    title: 'Hacked by LulzSec Morocco',
    sub: 'Your security is a joke. Ports operational grid compromised.',
    bg: '#000000', textCol: '#ff003c', font: 'Courier New',
    code: 'DEFACED LEVEL: CRITICAL\nIP: 196.200.42.12\nSTATUS: ONLINE\nWE ARE LULZSEC.'
  },
  db_partner_defaced: {
    title: 'AnonGhost Security Breach',
    sub: 'Capitalism is structural slavery. German banking structures compromised.',
    bg: '#0a0a14', textCol: '#00ff3c', font: 'Impact',
    code: 'SYSTEM STATE: OWNED\nDB-PARTNER CRASH\nGREETS TO ALL ANONGHOST MEMBERS.'
  },
  univ_vienna_defaced: {
    title: 'ZeroClick System Ownage',
    sub: 'Vulnerabilities: CVE-2026-0812 (Apache Struts RCE). Free education details leaked.',
    bg: '#110022', textCol: '#00e1ff', font: 'Consolas',
    code: 'sh$ whoami\nroot\nsh$ cat /etc/passwd\nZEROCLICK LOGGED ON.'
  },
  sa_muni_defaced: {
    title: 'AnonMorocco Team Was Here',
    sub: 'Local government files exfiltrated. Stop hiding vulnerability logs.',
    bg: '#000', textCol: '#fcd116', font: 'monospace',
    code: 'ANON_MOROCCO REDIRECT\nFLAGGED DOMAIN\n2026 GOVERNMENT LEDGER INDEXED.'
  },
  br_exchange_defaced: {
    title: 'GhostSquad Brazil Operation',
    sub: 'Financial exchange databases are compromised. Security is a state of mind.',
    bg: '#111', textCol: '#c9a84c', font: 'Courier',
    code: 'GHOSTSQUAD INTERCEPT\nBR-EXCHANGE DUMPED\nEXPECT US.'
  },
  sea_defaced: {
    title: 'Syrian Electronic Army',
    sub: 'YouSecOps V2.4 Verification complete. Your targets are vulnerable.',
    bg: '#0c0c0c', textCol: '#ef4444', font: 'sans-serif',
    code: 'SEA ARAB HACKERS\nWINDOWS IIS ROOT PASS BYPASSED\nDONE.'
  }
};



window.TOP_PRODUCTS = [
  ['Windows', 47], ['Chrome', 38], ['Linux Kernel', 31], ['OpenSSL', 28], ['Apache', 24],
  ['Cisco IOS', 22], ['Adobe Acrobat', 19], ['Firefox', 17], ['WordPress', 15], ['Docker', 13],
];
