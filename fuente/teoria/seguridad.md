---
titulo: Seguridad informática, ENS y virtualización
temas: Seguridad; Supuesto · Seguridad (ENS); Supuesto · Seguridad; Virtualización y cloud; Sistemas y cloud
---
Amenazas y ataques, criptografía, defensas, el Esquema Nacional de Seguridad (ENS) y virtualización y nube.

## Amenazas y ataques
- **Phishing**: suplantar a una entidad de confianza para robar datos (smishing por SMS, vishing por llamada, **spear phishing** dirigido, whaling a directivos). **Ingeniería social**: manipular a las personas.
- **Ransomware**: cifra los datos y pide rescate; defensa: copias desconectadas. **Troyano** (RAT: control remoto), **keylogger** (captura teclas), gusanos, virus.
- **DDoS**: saturar un servicio desde muchos equipos (ataca la **disponibilidad**). **Fuerza bruta**: probar contraseñas (se frena bloqueando cuentas). **Man-in-the-middle**: interceptar la comunicación.
- Web (**OWASP Top 10**): **inyección SQL** (consultas parametrizadas), **XSS** (scripts inyectados; escapar la salida, cookie **HttpOnly**), **CSRF** (tokens anti-CSRF, SameSite).
- **Exploit**: código que aprovecha una vulnerabilidad. **Zero-day**: vulnerabilidad sin parche conocido. **Amenaza**: causa potencial de un incidente.

## Criptografía y certificados
- **Simétrico**: la misma clave para cifrar y descifrar (AES, 3DES); rápido. **Asimétrico**: par de claves pública y privada (**RSA**, curvas elípticas).
- Confidencialidad: se cifra con la **pública del receptor** y él descifra con su privada. **Firma**: el emisor firma con su **clave privada** y se verifica con su pública.
- **Hash** (SHA-256): resumen de longitud fija, no reversible; integridad. Contraseñas: hash lento con sal (**bcrypt**, Argon2).
- Certificados **X.509**; **TLS** autentica el servidor y cifra (HTTPS). **IPsec**: AH (autenticación) y ESP (cifrado). Cifrado **extremo a extremo**.

## Defensas
- **MFA**: dos o más factores (algo que sabes, que tienes, que eres). Contraseñas largas, sin reutilizar.
- **Mínimo privilegio**; **defensa en profundidad** (varias capas); **segmentación** de red (VLAN, cortafuegos).
- **Cortafuegos**; **DMZ**: zona intermedia para servidores expuestos. **IDS** detecta, **IPS** además bloquea. **SIEM**: correlaciona logs y eventos. **EDR**: detecta y responde por comportamiento. **Honeypot**: señuelo.
- **RADIUS**: autenticación AAA en red (Wi-Fi Enterprise, VPN).
- Parches: planificados y pronto, probados antes. Copias **3-2-1**: 3 copias, 2 soportes, 1 fuera.

## Esquema Nacional de Seguridad (ENS)
- **RD 311/2022** (sustituye al RD 3/2010). Interoperabilidad: RD 4/2010.
- **Dimensiones**: **confidencialidad, integridad, trazabilidad, autenticidad y disponibilidad** (C, I, T, A, D). **Trazabilidad**: poder saber quién hizo qué y cuándo.
- **Categorías** del sistema: **básica, media y alta**. Nivel según el perjuicio: limitado → BAJO, **grave → MEDIO**, muy grave → ALTO.
- Requisitos mínimos: organización, **análisis y gestión de riesgos**, gestión de personal, profesionalidad, autorización y control de accesos, protección de instalaciones, mínimo privilegio, integridad y actualización, protección de la información, **registro de actividad**, gestión de incidentes, continuidad, mejora continua.
- Art. 26: **copias de seguridad** y mecanismos de recuperación. Gestión de la configuración segura.
- **CCN-CERT** (del CNI): CERT del sector público; los incidentes se le notifican (herramienta LUCIA). **INCIBE-CERT**: ciudadanos y empresas. **PILAR**: análisis de riesgos (MAGERIT). Seguridad Nacional: Ley 36/2015.

## Virtualización y nube
- **Hipervisor tipo 1** (bare-metal, sobre el hardware): VMware **ESXi**, Hyper-V, KVM. **Tipo 2** (**hosted**, sobre un sistema operativo): VirtualBox, VMware Workstation.
- VMware: **vCenter** (gestión centralizada), **vMotion** (mover una VM encendida entre hosts), Storage vMotion (discos), **HA** (reinicia VM en otro host si uno cae), DRS (reparto de carga), **datastore** (almacenamiento de las VM). **Snapshot**: estado en un momento (no es una copia de seguridad).
- **Contenedor**: comparte el núcleo del anfitrión; más ligero que una VM. **VDI**: escritorios virtuales en el servidor.
- Nube: **IaaS** (infraestructura), **PaaS** (plataforma), **SaaS** (aplicación completa). Modelos: pública, privada, **híbrida** (combinación), multicloud (varios proveedores).
- La nube ofrece **almacenamiento y cómputo** (y aplicaciones) como servicio.
