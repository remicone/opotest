---
titulo: Redes y comunicaciones
temas: Redes; Servidores web; Servicios de directorio; Supuesto · Soporte a usuarios
---
Modelos OSI y TCP/IP, dispositivos, direccionamiento IPv4 e IPv6, subredes, puertos, protocolos, VLAN, Wi-Fi y cableado.

## Modelos OSI y TCP/IP
- **El modelo OSI tiene siete capas**: física, enlace, red, transporte, sesión, presentación y aplicación. El modelo TCP/IP las agrupa en cuatro. {#o-siete}

| Capa OSI | Qué hace y ejemplos |
|---|---|
| 7 Aplicación | HTTP, DNS, SMTP, FTP, SSH |
| 6 Presentación | **Conversión de formatos, compresión y cifrado** | {#o-present}
| 5 Sesión | Diálogo entre aplicaciones |
| 4 Transporte | TCP y UDP, de extremo a extremo |
| 3 Red | Direcciones IP. Aquí trabaja **el router** | {#o-router}
| 2 Enlace de datos | Direcciones MAC. Aquí trabaja **el switch (conmutador)** | {#o-switch}
| 1 Física | Cables y señales. Aquí trabaja el hub |
- **Hub** (concentrador): **repite la información por todos sus puertos, sin distinguir el destino**. {#o-hub}
- **TCP**: protocolo de transporte **orientado a conexión y fiable**. Confirma y retransmite. {#o-tcp}
- **UDP**: **sin conexión y sin garantía de entrega, pero con menos sobrecarga**. Lo usan DNS, VoIP y streaming. {#o-udp}
- **ARP**: **averigua la dirección MAC que corresponde a una IP** en la red local. {#o-arp}
- ARP está entre la capa de red y la de enlace: **no es de la capa de aplicación**. {#o-arpcapa}

## Direcciones IPv4
- **Dirección IPv4**: 32 bits, en 4 octetos. **Dirección MAC: 48 bits** (6 bytes en hexadecimal); los 3 primeros identifican al fabricante. {#i-mac}
- **Rangos privados** (RFC 1918): 10.0.0.0/8, 172.16.0.0/12 y **192.168.0.0/16**. Ejemplo: **192.168.1.20**. {#i-privada}
- **Privado de clase B**: de 172.16.0.0 a 172.31.255.255. Ejemplo: **172.20.5.1**. {#i-privB}
- **Clases**: A, 1 byte de red; **B, 2 bytes** (de 128 a 191); C, 3 bytes. {#i-claseB}
- **Loopback**: **127.0.0.1 es el propio equipo**. {#i-loop}
- **169.254.0.0/16** (APIPA): dirección que se pone sola cuando falla el DHCP.
- **NAT**: **traduce las direcciones privadas a una pública** para salir a Internet. {#i-nat}
- **DHCP**: **asigna automáticamente la IP**, la máscara, la puerta de enlace y el DNS. {#i-dhcp}
- **Proceso DORA** del DHCP: **Discover, Offer, Request, Acknowledge**. {#i-dora}

## Subredes
- **Equipos útiles** = 2 elevado a los bits de host, menos 2 (la dirección de red y la de difusión). **/24: 254**. {#s-24}
- **/28**: quedan 4 bits, 16 − 2 = **14 equipos**. /25 son 126; /26, 62; /27, 30. {#s-28}
- **/27 = 255.255.255.224**: el último octeto es 11100000. {#s-27}
- **/25 = 255.255.255.128**: el último octeto es 10000000. {#s-25}
- **De /24 a /26** van 2 bits más: 2² = **4 subredes**. {#s-26}
- **Difusión (broadcast)**: la última dirección. En 192.168.10.0/24, **192.168.10.255**. {#s-bcast}
- **192.168.1.5 y 192.168.2.5 con máscara 255.255.255.0** están en **subredes diferentes**. Hace falta un router que pase el tráfico entre ellas. {#s-dist}

## IPv6
- **128 bits**, en 8 grupos de 4 cifras hexadecimales. {#v-128}
- **Abreviar**: se quitan los ceros a la izquierda y un solo bloque de ceros se cambia por `::`. Queda **2001:db8::1**. {#v-abrev}
- **Loopback**: **::1**. {#v-loop}
- **NDP** (Neighbor Discovery Protocol): **sustituye al ARP**. IPv6 tampoco tiene broadcast. {#v-ndp}

## Puertos
| Puerto | Servicio |
|---|---|
| 20 y 21 | FTP |
| **22** | **SSH** y SFTP | {#p-22}
| 23 | Telnet |
| 25 y 587 | SMTP |
| **53** | **DNS** | {#p-53}
| **80** | **HTTP** | {#p-80}
| 110 y 995 | POP3 |
| **143 y 993** | **IMAP**; el 993, con SSL/TLS | {#p-143}
| **161 y 162 (UDP)** | **SNMP**, gestión de dispositivos; el 162, para los avisos (traps) | {#p-161}
| **389** y 636 | **LDAP sin cifrar**; el 636, cifrado (LDAPS) | {#p-389}
| **443** | **HTTPS** | {#p-443}
| 3389 | RDP, escritorio remoto |

## Protocolos y servicios
- **HTTPS**: cifra la comunicación con **TLS**. SSL es su antecesor y está obsoleto. {#r-tls}
- **Telnet**: **acceso interactivo a un ordenador remoto**, sin cifrar. Hoy se usa SSH. {#r-telnet}
- **SFTP**: **transferencia segura de ficheros**, sobre SSH. FTP y TFTP van sin cifrar. {#r-sftp}
- **CIFS/SMB**: **comparte archivos e impresoras** en Windows. En Linux se usa Samba. {#r-smb}
- **NFS**: **comparte sistemas de archivos en Unix y Linux**. {#r-nfs}
- **NTP**: **sincroniza la hora de los equipos**. {#r-ntp}
- **Registro DNS MX**: **servidores de correo de un dominio**. A es la IPv4, AAAA la IPv6 y CNAME, un alias. {#r-mx}
- **XMPP y SIMPLE**: protocolos de mensajería instantánea **basados en estándares abiertos**. {#r-xmpp}
- **QoS**: **da prioridad a ciertos tipos de tráfico**, como la voz IP. {#r-qos}
- **Balanceador de carga**: **reparte las peticiones entre varios servidores**. {#r-balan}

## Enrutamiento y conmutación
- **OSPF**: enrutamiento dinámico **de estado de enlace**. RIP es de vector distancia y BGP une sistemas autónomos. {#e-ospf}
- **STP** (Spanning Tree): **evita bucles en la capa 2 bloqueando enlaces redundantes**. {#e-stp}
- **LACP (802.3ad)**: **agrupa varios enlaces físicos en uno lógico**. {#e-lacp}
- **VLAN**: **divide de manera lógica una red física en varias redes independientes**. {#e-vlan}
- **IEEE 802.1Q**: **norma del etiquetado de tramas de VLAN**. {#e-8021q}
- **Puerto trunk**: **lleva tráfico etiquetado de varias VLAN**. El de acceso, de una sola. {#e-trunk}

## Tipos de red
- **LAN**: **conecta dispositivos en un área limitada**, como una casa, una oficina o un edificio. {#t-lan}
- **VPN**: **canal cifrado sobre una red pública para entrar en la red corporativa**. {#t-vpn}
- **Red SARA**: **interconecta las Administraciones públicas españolas y las une con las instituciones europeas**. {#t-sara}

## Wi-Fi
- **Wi-Fi 6 = IEEE 802.11ax**. Wi-Fi 5 es 802.11ac y Wi-Fi 4, 802.11n. {#w-ax}
- **Seguridad, de peor a mejor**: WEP (roto), WPA, WPA2 y **WPA3, el más reciente y seguro**. {#w-wpa3}
- Si las opciones no traen WPA2 ni WPA3, la buena es **WPA**: WEP está roto y RADIUS no es un cifrado, sino un servidor de autenticación. {#w-wpa}
- **WPA2-Enterprise**: autentica a cada usuario con **un servidor RADIUS (802.1X)**. {#w-radius}
- **Punto de acceso**: puede llevar **autenticación RADIUS y cifrado WPA2 o WPA3**. Las dos cosas son ciertas. {#w-ap}

## Cableado
- **Categoría 6A**: **10 Gbps hasta 100 m**. La 5e llega a 1 Gbps y la 6 da 10 Gbps solo hasta unos 55 m. {#c-6a}
- **T568B**: **par naranja en los pines 1 y 2**. En T568A va el verde. {#c-568b}
- **Cableado estructurado de edificios**: **ANSI/TIA-568 o ISO/IEC 11801**. {#c-norma}
- **Comprobar un cable**: **tester o certificador**, que miran la continuidad y el mapa de pares. {#c-tester}
- **Fibra monomodo**: **llega mucho más lejos que la multimodo**. Su núcleo es más fino, de unos 9 µm. {#c-mono}
- **PoE**: **alimenta cámaras, puntos de acceso y teléfonos por el mismo cable de red**. {#c-poe}

## Herramientas de diagnóstico
- **ping**: comprueba si un equipo responde. Usa el protocolo **ICMP**. {#d-icmp}
- **ping a una web que no abre**, cuando las demás sí: **dice si su servidor responde**. {#d-ping}
- **tracert**: en Windows, **la ruta de los paquetes hasta un destino**. {#d-tracert}
- **traceroute**: lo mismo **en Linux**. Muestra cada salto y su retraso. {#d-traceroute}
- **ipconfig**: en Windows, **la configuración TCP/IP** del equipo. Es lo primero si se sospecha de la IP. {#d-ipconfig}
- **Qué servidor DNS usa el equipo**: **`ipconfig /all` en Windows o `cat /etc/resolv.conf` en Linux**. {#d-dnsconf}
- **nslookup o dig**: **consultan registros DNS**. {#d-nslookup}
- **Responde la IP, pero no el nombre**: falla **el DNS**. {#d-dnsfalla}
- **Wireshark**: **captura y analiza el tráfico de red**. {#d-wireshark}

## Servidores web
- **Error 500**: **el fallo está en el servidor**. Se avisa al soporte del portal; no es cosa del equipo del usuario ni de la red. {#h-500}
- **Error 404**: **recurso no encontrado**. {#h-404}
- **mod_rewrite**: módulo de Apache que **reescribe URL con reglas**. mod_ssl da HTTPS. {#h-rewrite}
- **.htaccess**: **configura un directorio sin tocar la configuración principal** de Apache. {#h-htaccess}
- **Apache Tomcat**: **contenedor de servlets y JSP**, un servidor de aplicaciones Java ligero. {#h-tomcat}

## Servicios de directorio
- **LDAP** está basado en el estándar de directorio **X.500**. {#l-x500}
- **Nombre distinguido (DN)**: va del objeto a la raíz, **CN=Isalamero,OU=HR,O=Acme**. CN es el nombre común; OU, la unidad organizativa; O, la organización. {#l-dn}
