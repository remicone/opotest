---
titulo: Hardware, almacenamiento y CPD
temas: Hardware y CPD
---
Componentes del ordenador, sistemas de numeración, almacenamiento y RAID, copias de seguridad y centros de proceso de datos.

## Componentes
- **RAM**: volátil (se borra al apagar); **ROM** y flash no. **DDR5** más rápida que DDR4 (no compatibles). **ECC**: corrige errores de bits (servidores). Formato de módulo: **DIMM**.
- **Caché** del procesador: pequeña y muy rápida (L1, L2, L3). Frecuencia en **GHz**.
- **UEFI**: sustituye a la BIOS; **Secure Boot**; usa particiones **GPT**. **MBR**: máximo 4 particiones primarias (más, con extendida). **TPM**: guarda claves (BitLocker; Windows 11 exige TPM 2.0).
- **SSD**: sin partes móviles, más rápido; **NVMe** directo sobre PCIe. **HDD**: platos y cabezales móviles (más averías mecánicas).
- Buses: USB 2.0 480 Mbit/s; **USB 3.0: 5 Gbit/s**; Thunderbolt 4: 40 Gbit/s. Vídeo: HDMI, DisplayPort, DVI, VGA.
- Servidor **Blade**: solo CPU, memoria y buses; el chasis aporta alimentación, refrigeración y red. Fuentes redundantes **hot-swap**: se cambian en caliente.

## Numeración y unidades
- **Binario** (0-1): 1010 = 8 + 2 = **10**. **Octal** (0-7): permisos de Linux. **Hexadecimal** (0-F): **FF = 255**.
- **1 KiB = 1.024 bytes** (prefijos binarios KiB, MiB, GiB); KB, MB… decimales.

## Almacenamiento y RAID
- **RAID 0**: reparte datos sin redundancia. **RAID 1**: **espejo**. **RAID 5**: datos y paridad repartidos, mínimo **3 discos**. RAID 6: doble paridad. **RAID 10**: espejo + reparto, mínimo 4 discos.
- **NAS**: almacenamiento por **fichero** en red (**NFS**, **CIFS/SMB**). **SAN**: almacenamiento por **bloque** (Fibre Channel, **iSCSI** sobre IP).

## Copias de seguridad
- **Completa**; **incremental**: lo cambiado desde la última copia de cualquier tipo; **diferencial**: lo cambiado desde la última completa.
- Regla **3-2-1**. **Cinta LTO**: archivado barato y desconectado. **Deduplicación**: elimina bloques repetidos.
- **RTO**: tiempo máximo para recuperar el servicio; **RPO**: pérdida de datos máxima tolerable.

## Centro de proceso de datos (CPD)
- **TIA-942** / Uptime Institute: **Tier I** básico; Tier II componentes redundantes; **Tier III mantenimiento concurrente**; **Tier IV tolerante a fallos**.
- **SAI (UPS)**: alimentación ante cortes; el **online (doble conversión)** alimenta siempre desde el inversor, sin corte.
- **Pasillos fríos y calientes**: racks enfrentados por sus tomas de aire. **Suelo técnico** para cableado y aire frío.
- Extinción: **gases inertes o agentes limpios** (no agua). **PUE** = energía total del CPD / energía de los equipos TI (cuanto más cerca de 1, mejor).
