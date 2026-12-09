---
titulo: Redes y comunicaciones
temas: Redes; Servidores web; Servicios de directorio; Supuesto · Soporte a usuarios
---
Modelos OSI y TCP/IP, dispositivos, direccionamiento IPv4 e IPv6, subredes, puertos, protocolos, VLAN, Wi-Fi y cableado.

## Modelos OSI y TCP/IP
| Capa OSI | Ejemplos |
|---|---|
| 7 Aplicación | HTTP, DNS, SMTP, FTP, SSH |
| 6 Presentación | Formato, cifrado, compresión |
| 5 Sesión | Diálogo entre aplicaciones |
| 4 Transporte | **TCP** (fiable, orientado a conexión, three-way handshake), **UDP** (sin conexión, más rápido: DNS, VoIP, streaming, DHCP) |
| 3 Red | IP, ICMP, **router** |
| 2 Enlace | Ethernet, MAC, **switch** |
| 1 Física | Cables, señales, **hub** |
- El modelo TCP/IP tiene 4 capas (acceso a red, internet, transporte, aplicación). **ARP** está entre las capas 2 y 3: obtiene la MAC de una IP (en IPv6 lo hace **NDP**).
- **Hub**: repite por todos los puertos. **Switch**: reenvía por MAC (capa 2). **Router**: encamina por IP (capa 3).

## Direccionamiento IPv4
- 32 bits en 4 octetos. **MAC**: 48 bits (6 bytes en hexadecimal; los 3 primeros, el fabricante).
- **Privadas** (RFC 1918): 10.0.0.0/8, **172.16.0.0/12** (172.16 a 172.31), **192.168.0.0/16**. **Loopback**: 127.0.0.1. **APIPA**: 169.254.0.0/16.
- Clases antiguas: A (1 byte de red), **B** (2 bytes, 128-191), C (3 bytes).
- **NAT**: traduce privadas a una pública (PAT con puertos).
- **DHCP**: asigna IP, máscara, puerta de enlace y DNS; proceso **DORA** (Discover, Offer, Request, Acknowledge).

## Subredes
- Hosts útiles = 2^(bits de host) − 2 (red y broadcast). **/24** → 254; /25 → 126; /26 → 62; /27 → 30; **/28 → 14**.
- Máscaras: /25 = 255.255.255.**128**; /26 = .192; **/27 = .224**; /28 = .240.
- Una /24 se divide en **4 subredes /26** (2² = 4). Broadcast de 192.168.10.0/24: **192.168.10.255**.

## IPv6
- **128 bits**, 8 grupos de 4 dígitos hexadecimales. Abreviatura: quitar ceros a la izquierda y un solo bloque de ceros con :: (2001:db8::1).
- Loopback **::1**; enlace local fe80::/10; multidifusión ff00::/8. No hay broadcast.

## Puertos y protocolos
| Puerto | Servicio |
|---|---|
| 20/21 | FTP |
| 22 | **SSH**, SFTP |
| 23 | Telnet (sin cifrar) |
| 25 / 587 | SMTP |
| 53 | **DNS** |
| 80 / 443 | HTTP / **HTTPS** (TLS) |
| 110 / 995 | POP3 |
| 143 / 993 | **IMAP** |
| 123 (UDP) | **NTP**: sincronizar la hora |
| 161/162 (UDP) | SNMP (gestión; traps) |
| 3389 | **RDP** (escritorio remoto) |
| 5900 | VNC |
- **DNS**: registros **A** (IPv4), AAAA (IPv6), CNAME (alias), **MX** (correo), TXT (SPF). Consultas con nslookup o dig.
- Transferencia segura: **SFTP** (sobre SSH) o FTPS (TLS). **SMB/CIFS**: compartir en Windows (Samba en Linux); **NFS**: en Unix.
- Enrutamiento dinámico: **OSPF** (estado de enlace, Dijkstra), RIP (vector distancia), BGP. **STP**: evita bucles en capa 2. **LACP** (802.3ad): agregar enlaces.
- Mensajería: XMPP y SIMPLE (abiertos). **QoS**: priorizar voz y vídeo. **Balanceador**: reparte peticiones entre servidores.

## Herramientas de diagnóstico
- **ping** (ICMP Echo); **tracert** (Windows) / traceroute (Linux): ruta; **ipconfig /all** (Windows) / **ip addr** (Linux); netstat: conexiones; **Wireshark** o tcpdump: captura de tráfico; nslookup: DNS.
- Control remoto: RDP, **VNC**, TeamViewer; Telnet y SSH en modo texto.

## VLAN, VPN y Wi-Fi
- **VLAN**: segmentar lógicamente una red física; etiquetado **IEEE 802.1Q**; puerto **trunk** (varias VLAN) o **access** (una). Entre VLAN hace falta un router o switch de capa 3.
- **VPN**: canal cifrado sobre red pública (IPsec, SSL/TLS como OpenVPN, WireGuard).
- Wi-Fi: Wi-Fi 4 = 802.11n; Wi-Fi 5 = 802.11ac; **Wi-Fi 6 = 802.11ax**. Seguridad: WEP (roto) < WPA < WPA2 < **WPA3**. **WPA2-Enterprise**: 802.1X con servidor **RADIUS**.
- **PoE** (802.3af/at/bt): alimenta cámaras y puntos de acceso por el cable de red.
- **LAN**: área limitada; WAN: amplia. **Red SARA**: interconecta las Administraciones públicas.

## Cableado
- Par trenzado: **cat 5e** hasta 1 Gbps; cat 6 10 Gbps solo en tramos cortos; **cat 6A**: 10 Gbps hasta 100 m.
- Norma **T568B**: par naranja en los pines 1 y 2 (en T568A, el verde). Cable cruzado: un extremo A y otro B.
- **Fibra monomodo**: núcleo de unos 9 µm, largas distancias; multimodo: distancias cortas.
- Cableado estructurado: **ANSI/TIA-568** o ISO/IEC 11801. Comprobación con **tester o certificador**.

## Servidores web y directorio
- Códigos HTTP: 2xx éxito (200), 3xx redirección, **4xx error del cliente (404 no encontrado)**, **5xx error del servidor (500)**: si sale un 500, el fallo es del servidor; avisar a sistemas.
- **Apache**: **mod_rewrite** reescribe URL, mod_ssl HTTPS, mod_proxy proxy inverso; **.htaccess**: configuración por directorio. **Tomcat**: contenedor de servlets y JSP.
- **LDAP**: basado en **X.500**; puerto **389** (LDAPS 636). Nombre distinguido: CN=usuario,OU=unidad,O=organización.

## Diagnóstico en soporte
- **ipconfig** (/all para ver el DNS) en Windows; en Linux, ip a y /etc/resolv.conf. **ping** al nombre comprueba DNS y alcance; si responde la IP pero no el nombre → **DNS**. **traceroute** (tracert en Windows): saltos hasta el destino.
- Dos equipos /24 con tercer octeto distinto están en **subredes diferentes**: hace falta un router que las una.
