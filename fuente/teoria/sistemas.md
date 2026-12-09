---
titulo: Sistemas operativos (Linux y Windows Server)
temas: Sistemas operativos; Gestión de servicios TI; Dispositivos móviles
---
Comandos y ficheros de Linux, permisos, servicios, y la administración de Windows y Active Directory.

## Linux: directorios y ficheros
- **/etc**: configuración; /bin: binarios esenciales (sin subdirectorios, según el FHS); /home: carpetas de usuarios; /var/log: registros; /tmp: temporales.
- **/etc/passwd**: cuentas de usuario; **/etc/shadow**: contraseñas cifradas; **/etc/hosts**: nombres locales; **/etc/fstab**: sistemas de ficheros que se montan al arrancar.
- Distribuciones: Debian, Ubuntu, Red Hat, Fedora, Arch… **Solaris** no es Linux (es Unix). Entornos gráficos: **KDE**, GNOME, XFCE. **wine**: ejecutar programas de Windows.

## Linux: permisos y usuarios
- **chmod** con cifras: r = 4, w = 2, x = 1. **755** = rwx r-x r-x; **640** = rw- r-- ---.
- **chown**: cambia el propietario (usuario:grupo); chgrp, el grupo. **passwd**: contraseña. **usermod -aG sudo usuario**: añadir a un grupo.
- **sudo** o **su -c**: ejecutar como root. Root puede hacerlo prácticamente todo.
- **SUID**: el ejecutable corre con los permisos del propietario (s en los permisos; ej. passwd).
- **ln -s**: enlace simbólico (sin -s, enlace duro, mismo inodo).

## Linux: comandos
| Comando | Hace |
|---|---|
| pwd / cd / ls | Directorio actual / cambiar / listar |
| **ps aux**, **top**, htop | Procesos |
| **kill -9 PID** | SIGKILL, terminar a la fuerza (kill solo: SIGTERM 15) |
| **grep** | Buscar líneas con un patrón |
| **find /home -name "*.pdf"** | Buscar ficheros |
| **df -h** / du -sh / **free -h** | Espacio en discos / de un directorio / memoria |
| **tail -f** | Seguir un log en tiempo real |
| **tar -czf** | Crear archivo comprimido con gzip (x para extraer) |
| **rsync** | Sincronizar copiando solo cambios |
| **ssh-keygen** | Crear par de claves para SSH |
| **ip addr** | Interfaces y direcciones (antes ifconfig) |
| \| (tubería) | La salida de un comando a la entrada de otro; > redirige a fichero |
- Paquetes: **apt** (Debian, Ubuntu), yum/dnf (Red Hat, Fedora), pacman (Arch).
- Servicios con systemd: **systemctl start/stop/restart/status/enable**; registros con **journalctl**. Tareas programadas: **cron** (crontab -e). Impresión: **CUPS** (puerto 631; ficheros PPD en /etc/cups/ppd).
- Proceso: unidad de ejecución; sesión: el conjunto de procesos de un inicio de sesión.

## Windows: herramientas
- **Registro**: base de datos jerárquica de configuración (regedit); WOW6432Node: rama para programas de 32 bits.
- **Visor de eventos** (eventvwr.msc), **Administrador de tareas** (Ctrl + Mayús + Esc), **Administración de discos** (diskmgmt.msc; diskpart en comandos), **modo seguro**.
- Comandos: **ipconfig /all**, ipconfig /renew, netstat, tasklist, **sfc /scannow** (reparar archivos del sistema, con DISM), chkdsk, **robocopy** (copias robustas), **net user** (cuentas locales), net share, net use, **gpupdate /force**.
- **PowerShell**: intérprete y lenguaje de scripts; cmdlets Verbo-Sustantivo (**Get-Service**, Restart-Service, Get-Process).
- **NTFS**: permisos y ficheros grandes (FAT32 limita a 4 GB). **BitLocker**: cifrado de volúmenes (con TPM; guardar la clave de recuperación).
- Ejecutables en C:\Windows\System32 y %ProgramFiles%.

## Active Directory y dominios
- **Dominio**: autenticación y administración **centralizadas**; en un **grupo de trabajo** cada equipo gestiona sus cuentas.
- Unir un equipo: resolver el dominio por **DNS** y credenciales con permiso.
- **Unidades organizativas (OU)**: organizar objetos y aplicar **GPO**. Dominios en árboles y bosques.
- **GPO**: configuración centralizada de usuarios y equipos (gpmc.msc). **Carpetas redirigidas**: Documentos y Escritorio en un servidor.
- Grupos: ámbito **local de dominio, global y universal**; tipo de seguridad o de distribución.
- Autenticación: **Kerberos** (relojes sincronizados); NTLM por compatibilidad. **ADUC**: consola de usuarios y equipos. **LDAP**: protocolo de directorio.
- Roles: **WSUS** (actualizaciones centralizadas), **WDS** (instalar sistemas por red con PXE).

## Gestión de servicios TI (ITIL) y móviles
- **Incidente**: interrupción del servicio (restaurar cuanto antes). **Problema**: la causa de uno o varios incidentes. **Gestión de cambios**: evaluar, autorizar y planificar (CAB). **CMDB**: base de datos de configuración.
- **SLA**: niveles de servicio comprometidos con el cliente (OLA internos, UC con proveedores). **Ticket**: registrar, priorizar y seguir incidencias (GLPI, OTRS). **Base de conocimiento**: soluciones documentadas.
- Móviles: **Android** sobre el núcleo **Linux**; **MDM** para gestionar móviles corporativos; **PWA**: web instalable que funciona sin conexión; **MTP**: transferencia por ficheros sin bloquear el dispositivo.
