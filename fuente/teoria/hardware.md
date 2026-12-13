---
titulo: Hardware, almacenamiento y CPD
temas: Hardware y CPD
---
Componentes del ordenador, sistemas de numeración, almacenamiento y RAID, copias de seguridad y centros de proceso de datos.

## Memoria y procesador
- **RAM**: **pierde su contenido al apagar el equipo**. La ROM y la flash lo conservan. {#m-ram}
- **DDR5**: **más velocidad y ancho de banda que la DDR4, y no es compatible con sus placas**. {#m-ddr5}
- **Memoria ECC**: **detecta y corrige errores de bits**. Es la de los servidores. {#m-ecc}
- **DIMM**: formato de los módulos de memoria RAM. **No es un conector de vídeo**; lo son HDMI, DisplayPort, DVI y VGA. {#m-dimm}
- **Caché del procesador**: **memoria muy rápida y pequeña que guarda los datos más usados**. {#m-cache}
- **Frecuencia del procesador**: se mide en **hercios (GHz)**. {#m-ghz}

## Arranque y firmware
- **UEFI**: **firmware que inicializa el hardware y guarda la configuración de arranque en los equipos modernos**. {#a-uefi}
- **UEFI es la interfaz entre el sistema operativo y el firmware que reemplaza a la BIOS**. {#a-bios}
- **Secure Boot**: función **de UEFI** que solo deja arrancar programas firmados. {#a-secure}
- **UEFI utiliza GPT**, que admite discos de más de 2 TB. {#a-gpt}
- **MBR**: **cuatro particiones primarias** como máximo. {#a-mbr}
- **Chip TPM**: **guarda claves criptográficas de forma segura**. {#a-tpm}

## Discos y conexiones
- **HDD**: **puede fallar por sus elementos móviles**, los platos y el cabezal. {#d-hdd}
- **SSD**: **sin partes móviles, más rápido y más resistente a golpes**. {#d-ssd}
- **NVMe**: interfaz que **conecta los SSD directamente al bus PCI Express**. {#d-nvme}
- **USB 3.0**: hasta **5 Gbit/s**. USB 2.0 llega a 480 Mbit/s. {#d-usb3}
- **Thunderbolt 4**: hasta **40 Gbit/s**, por un conector USB-C. {#d-thunder}

## Numeración y unidades
- **Binario 1010**: 8 + 2 = **10**. {#n-bin}
- **Octal**: usa **los dígitos del 0 al 7**. {#n-octal}
- **Hexadecimal FF**: 15 × 16 + 15 = **255**. {#n-ff}
- **Kibibyte (KiB)**: **1.024 bytes**. {#n-kib}

## RAID y almacenamiento en red
- **RAID 0**: reparte los datos sin redundancia. Si falla un disco, se pierde todo.
- **RAID 1**: **espejo, sin paridad**. {#r-1}
- **RAID 5**: datos y paridad repartidos. **Mínimo, tres discos**. {#r-5}
- **RAID 10**: **espejo (RAID 1) y reparto o striping (RAID 0). Mínimo, 4 discos**. {#r-10}
- **NAS y SAN**: **el NAS da almacenamiento por fichero (NFS, SMB); la SAN, por bloque (iSCSI, Fibre Channel)**. {#r-nas}
- **Protocolos para compartir archivos en un NAS**: **NFS y CIFS**. NTFS y FAT son sistemas de archivos. {#r-nfs}
- **iSCSI**: **almacenamiento en bloque a través de una red IP**. {#r-iscsi}

## Copias de seguridad
- **Incremental**: **lo modificado desde la última copia de cualquier tipo**. La diferencial, desde la última completa. {#c-incr}
- **Cinta LTO**: **copias de seguridad y archivado a largo plazo**. {#c-lto}
- **Deduplicación**: **elimina bloques repetidos para ahorrar espacio**. {#c-dedup}
- **RTO**: **tiempo máximo tolerable para recuperar el servicio**. El RPO es cuántos datos se pueden perder. {#c-rto}

## Centro de proceso de datos (CPD)
- **TIA-942**: **estándar que clasifica los CPD en 4 niveles Tier**. {#p-tia}
- **Tier III**: **mantenimiento concurrente**. {#p-tier3}
- **Tier IV**: **tolerante a fallos, con todos los componentes redundantes**. Tier I es básico y Tier II, con componentes redundantes. {#p-tier4}
- **PUE**: **energía total del CPD ÷ energía de los equipos TI**. Cuanto más cerca de 1, mejor. {#p-pue}
- **SAI (UPS)**: **mantiene la alimentación en los cortes y filtra las perturbaciones**. {#p-sai}
- **SAI online (doble conversión)**: **alimenta siempre desde el inversor, sin tiempo de conmutación**. {#p-online}
- **Fuentes «hot-swap»**: **se cambian sin apagar el servidor**. {#p-hotswap}
- **Servidor Blade**: contiene solo **microprocesador, memoria y buses**. El resto lo pone el chasis. {#p-blade}
- **Pasillos fríos y calientes**: **las tomas de aire frío dan a un pasillo y las salidas de aire caliente, a otro**. {#p-pasillos}
- **Suelo técnico**: **lleva el cableado y el aire frío por debajo de los racks**. {#p-suelo}
- **Extinción de incendios**: **gases inertes o agentes limpios** (IG-541, FM-200, Novec). El agua y el polvo dañan los equipos. {#p-gases}
