---
titulo: Seguridad informática, ENS y virtualización
temas: Seguridad; Supuesto · Seguridad (ENS); Supuesto · Seguridad; Virtualización y cloud; Sistemas y cloud
---
Amenazas y ataques, criptografía, defensas, el Esquema Nacional de Seguridad (ENS) y virtualización y nube.

## Engaños a las personas
- **Phishing**: **suplanta a una entidad de confianza, normalmente por correo o SMS, para que la víctima revele contraseñas o datos**. {#e-phishing}
- **Qué hacer**: **comprobar el dominio del remitente y reenviar el correo al SOC**, el centro de operaciones de seguridad. No se dan las claves. {#e-soc}
- **Spear phishing**: **dirigido a una persona o entidad concreta, con información personalizada**. {#e-spear}
- **Ingeniería social**: **manipula a las personas para que revelen información o hagan algo que compromete la seguridad**. {#e-ingen}

## Programas maliciosos
- **Ransomware**: **cifra los datos de la víctima y pide un rescate**. {#p-ransom}
- **Respuesta al ransomware**: aislar los equipos y **recurrir a las copias de seguridad**. {#p-copias}
- **Troyano**: **permite a un atacante ejecutar comandos o tomar el control remoto**. {#p-troyano}
- **Keylogger**: **captura datos**, registrando lo que se teclea. {#p-keylogger}
- **Exploit**: **código o datos que aprovechan una vulnerabilidad**. {#p-exploit}
- **Zero-day**: **vulnerabilidad desconocida para el fabricante y sin parche**. {#p-zero}

## Ataques a sistemas y webs
- **DDoS**: **satura un servicio con peticiones desde muchos equipos** para que deje de estar disponible. {#a-ddos}
- **Fuerza bruta**: **prueba muchas combinaciones de contraseña hasta acertar**. {#a-bruta}
- **Bloquear la cuenta tras varios fallos** protege **contra la fuerza bruta**. {#a-bloqueo}
- **Man-in-the-middle**: **intercepta, y quizá altera, la comunicación entre dos partes**. {#a-mitm}
- **Inyección SQL**: se evita con **consultas parametrizadas y validación de entradas**. {#a-sqli}
- **XSS**: **inyecta scripts maliciosos que ejecutan los navegadores de otros usuarios**. {#a-xss}
- **Cookie HttpOnly**: **no es accesible desde JavaScript**, lo que frena el robo por XSS. {#a-httponly}
- **CSRF**: **hace que el navegador de un usuario autenticado envíe peticiones no deseadas**. {#a-csrf}
- **OWASP Top 10**: **lista de los riesgos más críticos de las aplicaciones web**. {#a-owasp}

## Criptografía y certificados
- **Cifrado simétrico**: **la misma clave para cifrar y descifrar** (AES, 3DES). {#c-sim}
- **Cifrado asimétrico**: par de claves, pública y privada. El algoritmo típico es **RSA**. {#c-rsa}
- **Descifrar con la clave privada** es del cifrado asimétrico. Decirlo de la criptografía **simétrica es incorrecto**. {#c-trampa}
- **Firma electrónica**: **se firma con la clave privada del emisor y se comprueba con su clave pública**. {#c-firma}
- **Función hash** (SHA-256): **resumen de longitud fija y no reversible**. {#c-hash}
- **Guardar contraseñas**: con **algoritmos lentos y con sal, como bcrypt o Argon2**. {#c-bcrypt}
- **Certificados digitales**: siguen el estándar **X.509**. {#c-x509}
- **Certificado TLS de un servidor web**: **autentica el servidor y cifra la comunicación (HTTPS)**. {#c-tls}
- **IPsec**: **protocolos que aseguran las comunicaciones IP**, base de muchas VPN. {#c-ipsec}
- **Cifrado de extremo a extremo**: **solo el emisor y el receptor pueden descifrar el mensaje**. {#c-e2e}

## Contraseñas y acceso
- **Contraseña segura**: **larga, con mayúsculas, minúsculas, números y símbolos, y sin datos personales**. {#k-segura}
- **Política robusta**: **longitud suficiente, no reutilizarlas y segundo factor**. {#k-politica}
- **Autenticación multifactor (MFA)**: **dos o más factores distintos: algo que sabes, algo que tienes y algo que eres**. {#k-mfa}
- **Mínimo privilegio**: **cada usuario o proceso, solo con los permisos necesarios**. {#k-minimo}
- **RADIUS**: **protocolo que autentica y autoriza usuarios en una red**. {#k-radius}

## Defensas
- **Defensa en profundidad**: **varias capas de seguridad independientes**. {#d-prof}
- **Segmentar la red**: **limita que un ataque pase de una zona a otra**. {#d-segm}
- **DMZ**: **segmento entre la red interna e Internet, con los servidores accesibles desde fuera**. {#d-dmz}
- **IDS e IPS**: el IDS detecta; **el IPS, además, puede bloquear el tráfico malicioso**. {#d-ips}
- **SIEM**: **reúne y correlaciona eventos y registros de muchas fuentes para detectar incidentes**. {#d-siem}
- **EDR**: **vigila el comportamiento de los equipos, detecta amenazas avanzadas y permite responder**. {#d-edr}
- **Honeypot**: **sistema señuelo para atraer y estudiar a los atacantes**. {#d-honeypot}
- **Parches**: **de forma planificada y lo antes posible, probándolos antes en entornos críticos**. {#d-parches}
- **Copias 3-2-1**: **3 copias, en 2 soportes distintos y 1 fuera de las instalaciones**. {#d-321}

## Esquema Nacional de Seguridad (ENS)
- **Norma vigente**: **RD 311/2022**. Sustituyó al RD 3/2010. {#n-311}
- **Objeto**: **asegurar el acceso, la confidencialidad, la integridad, la trazabilidad, la autenticidad, la disponibilidad y la conservación** de los datos y servicios. {#n-objeto}
- **Dimensiones**: **confidencialidad [C], integridad [I], trazabilidad [T], autenticidad [A] y disponibilidad [D]**. {#n-dimens}
- La inicial **[I] es de integridad**. «Información [I]» es **incorrecta**. {#n-i}
- **Trazabilidad**: **las actuaciones de una entidad se pueden imputar exclusivamente a ella**. {#n-traz}
- **Categorías del sistema**: **básica, media y alta**. {#n-categ}
- **Perjuicio y nivel**: limitado, BAJO; **grave (daño significativo), MEDIO**; muy grave, ALTO. {#n-medio}
- **Requisito mínimo**: entre otros, **el análisis y la gestión de riesgos**. La seguridad integral y las líneas de defensa son principios básicos. {#n-requis}
- **Continuidad** (art. 26): **copias de seguridad y mecanismos para seguir funcionando**. No fija cada cuánto se copian. {#n-26}
- **Gestión de la configuración segura**: **registro de versiones actualizadas, configuraciones válidas y procedimientos de actualización**. {#n-config}
- **Seguridad Nacional**: el ENS se encuadra en **la Ley 36/2015**. {#n-36}

## Organismos y gestión de riesgos
- **CCN-CERT**: **referente de ciberseguridad del sector público**, dentro del Centro Criptológico Nacional y del CNI. {#o-ccn}
- **Al CCN-CERT se notifican los incidentes** del sector público. INCIBE-CERT atiende a ciudadanos y empresas. {#o-notif}
- **PILAR**: **herramienta del CCN para el análisis de riesgos** con la metodología MAGERIT. {#o-pilar}
- **Gestión de riesgos**: **identifica y reduce los riesgos que pueden afectar a la disponibilidad y al acceso a los sistemas**. {#o-riesgos}

## Virtualización
- **Hipervisor de tipo 1** (bare-metal): **va directamente sobre el hardware, sin sistema operativo anfitrión**. ESXi, Hyper-V, KVM. {#v-tipo1}
- **Hipervisor de tipo 2**: se llama también **hosted**, porque va sobre un sistema operativo. VirtualBox, VMware Workstation. {#v-tipo2}
- **vCenter Server**: **gestiona de manera centralizada varios hosts ESXi**. {#v-vcenter}
- **vSphere HA**: **reinicia las máquinas virtuales en otro host si falla un servidor**. {#v-ha}
- **vMotion**: **mueve una máquina virtual encendida de un host a otro sin cortar el servicio**. {#v-vmotion}
- **Datastore**: **espacio de almacenamiento donde se guardan las máquinas virtuales**. {#v-datastore}
- **Snapshot**: **guarda el estado de la máquina en un momento, pero no sustituye a una copia de seguridad**. {#v-snapshot}
- **Contenedor**: **comparte el núcleo del sistema anfitrión y es más ligero que una máquina virtual**. {#v-contenedor}
- **VDI**: **los escritorios se ejecutan en máquinas virtuales del CPD y se usan en remoto**. {#v-vdi}

## Nube (cloud)
- **Modelos de servicio**: **SaaS, software; PaaS, plataforma; IaaS, infraestructura**. {#u-modelos}
- **SaaS**: **la aplicación completa, lista para usar**, como el correo web. {#u-saas}
- **Nube híbrida**: **nube privada o infraestructura propia, más nube pública**. {#u-hibrida}
- **Qué ofrece la nube**: **almacenamiento y procesamiento de datos, y acceso remoto a aplicaciones y recursos**. Las dos cosas. {#u-ofrece}
