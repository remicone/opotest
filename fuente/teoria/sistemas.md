---
titulo: Sistemas operativos (Linux y Windows Server)
temas: Sistemas operativos; Gestión de servicios TI; Dispositivos móviles
---
Comandos y ficheros de Linux, permisos, servicios, y la administración de Windows y Active Directory.

## Linux: distribuciones y escritorio
- **Distribuciones Linux**: Debian, Ubuntu, Fedora, Red Hat, SUSE, Arch. **Solaris no lo es**: es un Unix de Oracle. {#l-solaris}
- **KDE**: **entorno gráfico de escritorio**, como GNOME o XFCE. {#l-kde}
- **Wine**: ejecuta programas de Windows. Se escribe **`wine notepad.exe`**. {#l-wine}
- **apt**: **gestor de paquetes de Debian y Ubuntu**. Red Hat y Fedora usan yum o dnf; Arch, pacman. {#l-apt}
- **Instalar un paquete en Ubuntu**: **`apt-get install pdfsam`**. {#l-aptget}

## Linux: directorios y ficheros
- **/etc**: **ficheros de configuración del sistema**. /home, carpetas de usuarios; /var/log, registros; /tmp, temporales. {#f-etc}
- **/bin**: binarios esenciales. Según el estándar FHS, **no debe tener subdirectorios**. {#f-bin}
- **/etc/passwd**: **lista de cuentas de usuario**. Las contraseñas cifradas están en /etc/shadow. {#f-passwd}
- **/etc/fstab**: **sistemas de ficheros que se montan al arrancar**. {#f-fstab}
- **/etc/hosts**: **resuelve nombres en el propio equipo, antes de consultar el DNS**. {#f-hosts}

## Linux: usuarios y permisos
- **Permisos con cifras**: lectura (r) 4, escritura (w) 2, ejecución (x) 1. Orden: propietario, grupo y otros.
- **`chmod 755`**: **todo para el propietario; lectura y ejecución para el grupo y otros**. {#u-755}
- **`chmod 640`**: **lectura y escritura para el propietario, lectura para el grupo y nada para otros**. {#u-640}
- **chown**: **cambia el propietario** de un fichero. chgrp cambia el grupo y chmod, los permisos. {#u-chown}
- **SUID**: el ejecutable **corre con los permisos del propietario del fichero**. {#u-suid}
- **`sudo` o `su -c`**: **ejecutan un comando como superusuario sin iniciar sesión como root**. {#u-sudo}
- **Superusuario (root)**: puede hacerlo casi todo, **también configurar la red**. Decir que no puede es falso. {#u-root}
- **passwd**: **cambia la contraseña de un usuario**. {#u-passwd}
- **Añadir a un grupo**: **`usermod -aG sudo usuario`**. La `-a` conserva los grupos que ya tiene. {#u-usermod}

## Linux: comandos
- **pwd**: **ruta del directorio actual**. `cd` cambia de directorio y `ls` lista. {#c-pwd}
- **grep**: **busca líneas que contengan un patrón**. {#c-grep}
- **`find /home -name "*.pdf"`**: **busca ficheros .pdf bajo /home**. {#c-find}
- **`tail -f`**: **muestra las últimas líneas y las que se van añadiendo**. {#c-tail}
- **`ln -s origen enlace`**: **enlace simbólico**. Sin `-s`, enlace duro. {#c-ln}
- **`tar -czf copia.tar.gz /datos`**: **crea un archivo comprimido con gzip**. Con `-xzf` se extrae. {#c-tar}
- **rsync**: **sincroniza ficheros y directorios copiando solo las diferencias**. {#c-rsync}
- **Tubería `|`**: **envía la salida de un comando como entrada de otro**. `>` la guarda en un fichero. {#c-tuberia}
- **`df -h`**: **espacio usado y libre de los sistemas de ficheros**. `du -sh`, lo que ocupa un directorio. {#c-df}
- **`free -h`**: **uso de la memoria RAM y swap**. {#c-free}
- **`ip addr`**: **interfaces de red y sus direcciones**. Sustituye a ifconfig. {#c-ip}
- **ssh-keygen**: **genera el par de claves** para entrar por SSH sin contraseña. {#c-keygen}

## Linux: procesos y servicios
- **Proceso**: **unidad independiente de ejecución**. **Sesión**: **colección de procesos y recursos relacionados**. {#s-proceso}
- **ps o top**: **procesos en ejecución**. {#s-ps}
- **`kill -9 PID`**: **envía SIGKILL y termina el proceso a la fuerza**. Sin `-9` envía SIGTERM. {#s-kill}
- **`systemctl restart nombre`**: **reinicia un servicio** en sistemas con systemd. {#s-systemctl}
- **journalctl**: **consulta los registros del sistema** con systemd. {#s-journal}
- **cron**: **ejecuta tareas programadas periódicamente**. Se editan con `crontab -e`. {#s-cron}
- **CUPS**: **sistema de impresión más extendido en Linux**. {#s-cups}
- **Fichero de cada impresora en CUPS**: **/etc/cups/ppd/PRINTER1.ppd**. {#s-ppd}

## Windows: herramientas gráficas
- **Registro de Windows**: **base de datos jerárquica con la configuración del sistema y las aplicaciones**. Se edita con regedit. {#w-registro}
- **WOW6432Node**: **clave del registro** donde va lo de los programas de 32 bits en un Windows de 64. {#w-wow}
- **Visor de eventos**: **registros del sistema, aplicaciones y seguridad**. {#w-visor}
- **Administrador de tareas**: **procesos y rendimiento**. Se abre con Ctrl + Mayús + Esc. {#w-tareas}
- **Administración de discos (diskmgmt.msc)**: **particiones y discos desde la interfaz gráfica**. {#w-discos}
- **Modo seguro**: **arranca solo con los controladores y servicios mínimos**. {#w-seguro}
- **BitLocker**: **cifra volúmenes completos del disco**. {#w-bitlocker}
- **NTFS**: sistema de archivos con **permisos y ficheros grandes**. FAT32 no pasa de 4 GB por fichero. {#w-ntfs}
- **Programas de 64 bits**: están en **C:\Windows\System32 y %ProgramFiles%**. Los de 32, en SysWOW64 y Program Files (x86). {#w-sys32}
- **Driver (controlador)**: **capa de abstracción entre el software y el hardware**. La tabla de gestión de dispositivos **asigna los recursos**. {#w-driver}

## Windows: comandos
- **PowerShell**: **intérprete de comandos y lenguaje de scripts orientado a objetos**. {#k-power}
- **Get-Service**: **lista los servicios**. Los cmdlets son Verbo-Sustantivo. {#k-getserv}
- **`ipconfig /all`**: **configuración IP completa, con MAC, DNS y DHCP**. {#k-ipconfig}
- **`sfc /scannow`**: **comprueba y repara los archivos protegidos del sistema**. {#k-sfc}
- **robocopy**: **copia robusta o sincronización de directorios**. {#k-robocopy}
- **`net user`**: **gestiona cuentas de usuario locales**. `net share`, recursos compartidos; `net use`, unidades de red. {#k-netuser}
- **`gpupdate /force`**: **aplica de inmediato las directivas de grupo**. {#k-gpupdate}

## Control remoto
- **RDP** (escritorio remoto de Microsoft): puerto **3389**. {#r-rdp}
- **VNC**: **control remoto en modo gráfico**. SSH y Telnet son de texto. {#r-vnc}
- TeamViewer, VNC y AnyDesk son programas de control remoto. **«MyDesk» no lo es**. {#r-mydesk}

## Active Directory y dominios
- **Dominio**: **unifica la autenticación y la autorización de los usuarios**. {#d-dominio}
- **Grupo de trabajo**: **cada equipo gestiona sus propias cuentas**. {#d-grupo}
- **Unir un equipo al dominio**: hay que **resolver el dominio por DNS y tener credenciales con permiso**. {#d-unir}
- **Unidad organizativa (OU)**: **organiza usuarios, equipos y grupos, para aplicarles directivas o delegar su administración**. {#d-ou}
- **Directivas de grupo (GPO)**: **configuración centralizada de usuarios y equipos**. {#d-gpo}
- **Carpetas redirigidas**: **Documentos y Escritorio se guardan en un servidor**. {#d-carpetas}
- **Ámbito de los grupos**: **local de dominio, global y universal**. {#d-ambito}
- **Kerberos**: **protocolo de autenticación por defecto**. {#d-kerberos}
- **ADUC**: **consola para gestionar usuarios y equipos del directorio**. {#d-aduc}
- **Atributos de LDAP**: el estándar **tiene una definición fija**; el personalizado **se define según las necesidades de la organización**. {#d-atrib}
- **WSUS**: **distribuye de manera centralizada las actualizaciones de Microsoft**. {#d-wsus}
- **WDS**: **instala sistemas operativos por red**. {#d-wds}

## Gestión de servicios TI (ITIL)
- **Incidente**: **interrupción del servicio**. **Problema**: **causa raíz de uno o más incidentes**. {#t-incid}
- **Gestión de cambios**: **se evalúan, autorizan y planifican para minimizar su impacto**. {#t-cambios}
- **CMDB**: **base de datos de la configuración, con sus elementos y relaciones**. {#t-cmdb}
- **SLA**: **acuerdo con los niveles de servicio comprometidos** (disponibilidad, tiempo de respuesta). {#t-sla}
- **Ticket**: **registra, prioriza y sigue una incidencia o petición hasta su cierre**. {#t-ticket}
- **Base de conocimiento**: **soluciones documentadas de las incidencias frecuentes**. {#t-conoc}

## Dispositivos móviles
- **Android**: basado en el núcleo **Linux**. {#m-android}
- **MDM**: **gestiona de manera centralizada los móviles corporativos: políticas, aplicaciones y borrado remoto**. {#m-mdm}
- **PWA**: **web que se instala en el dispositivo, funciona sin conexión y envía notificaciones**. {#m-pwa}
- **MTP**: al conectar el móvil por USB, **los ficheros no se bloquean y se usan a la vez desde el ordenador y desde Android**. {#m-mtp}
