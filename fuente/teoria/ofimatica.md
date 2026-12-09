---
titulo: Ofimática, Windows, correo y reprografía
temas: Ofimática; Ofimática y reprografía; Informática básica; Internet y correo; Supuesto · Ofimática
---
Word / Writer, Excel / Calc, Access / Base, Outlook y correo, Windows y atajos, Internet básico, formatos de archivo y fotocopiadora. Los atajos van en la versión **en español** salvo que se diga otra cosa.

## Paquetes y formatos de archivo
| Función | Microsoft Office | LibreOffice / OpenOffice |
|---|---|---|
| Textos | Word (.docx) | Writer (.odt) |
| Hoja de cálculo | Excel (.xlsx) | Calc (.ods) |
| Presentaciones | PowerPoint (.pptx) | Impress (.odp) |
| Bases de datos | Access (.accdb) | Base (.odb) |
| Dibujo | — | Draw |
- **ODF (OpenDocument)**: formato abierto, norma **ISO/IEC 26300**, nativo de LibreOffice. El OOXML (.docx) es el de Microsoft.
- **PDF**: se ve igual en cualquier equipo y es difícil de modificar; **PDF/A** para archivo a largo plazo. Es el formato adecuado para enviar escaneos.
- **ZIP**: comprimir varios archivos en uno. **.vcf**: vCard (contactos). **.dwg**: AutoCAD (.dxf, intercambio). **CAD**: diseño asistido por ordenador.
- 1 byte = 8 bits; **1 KB = 1.024 bytes**; 1 MB = 1.024 KB; 1 GB = 1.024 MB.

## Atajos de teclado
| Atajo | Hace |
|---|---|
| Ctrl + C / X / V | Copiar / cortar / pegar |
| Ctrl + Z / Ctrl + Y | Deshacer / rehacer |
| Ctrl + G (inglés Ctrl + S) | Guardar |
| Ctrl + N / K / S | Negrita / cursiva / subrayado (en español) |
| Ctrl + E | Seleccionar todo (en español; en inglés Ctrl + A) |
| Ctrl + A | Abrir (en español) |
| Ctrl + Intro | Salto de **página** (Mayús + Intro: salto de línea) |
| Ctrl + F | Buscar (navegador) |
| Alt + Ctrl + O | Insertar nota al pie (Word) |
| F5 / Mayús + F5 | Presentación desde el principio / desde la diapositiva actual |
| Windows + E | Explorador de archivos |
| Windows + D | Escritorio |
| Windows + L | Bloquear el equipo |
| Alt + Tab | Cambiar de ventana |
| Alt + F4 | Cerrar la ventana |
| Mayús + Supr | Borrar sin pasar por la Papelera |
| Ctrl + 3 | Contactos (Outlook) |
- El portapapeles de Office guarda hasta **24** elementos.

## Word y Writer
- **Estilos**: conjuntos reutilizables de formato. Con los estilos de título (Título 1, 2…) se genera el **índice / tabla de contenido** (Referencias). En Writer: Insertar > Tabla de contenido e índice.
- **Combinación de correspondencia**: documento modelo + origen de datos (Excel, Access, contactos) para cartas o etiquetas. Regla **Si…Entonces…Sino…** para condiciones.
- **Control de cambios** (pestaña Revisar): marca los cambios de cada persona para aceptarlos o rechazarlos.
- **Secciones**: distinta orientación, márgenes o encabezados en partes del documento. **Primera página diferente** en el encabezado.
- **Vista Esquema**: para crear y ordenar títulos.
- En la última celda de una tabla, **Tab** añade una fila.
- **Contar palabras**: páginas, palabras, caracteres con y sin espacios, párrafos y líneas.
- **Separación silábica**: guiones en palabras que no caben al final de la línea.
- Propiedad Autor: Archivo > Opciones. Formato de títulos de todo el documento: Diseño > Formato del documento. **Lienzo de dibujo** para dibujar.
- No se puede abrir un **.xlsx** en Word ni cambiar el color de la cinta.

## Excel y Calc: lo básico
- Las fórmulas empiezan por **=**. Operadores: + − * / ^ y **&** para unir texto.
- **Celda**: cruce de fila y columna (B3). **Rango**: A1:A5 (dos puntos); celdas sueltas: A1;A5.
- Referencias: **relativa** B2, **absoluta $B$2** (no cambia al copiar; se alterna con F4), **mixtas** $B2 y B$2. Otra hoja: =Hoja2!A2.
- Tecla **Inicio**: principio de la fila; **Ctrl + Inicio**: A1. Rueda hacia atrás: baja filas.
- **Inmovilizar paneles** (Vista): la fila de títulos sigue visible.
- **Autofiltro**: oculta filas que no cumplen (no se pierden). **Formato condicional**: formato según una condición. **Validación de datos**: limita lo que se puede escribir (también con fórmulas).
- **Tabla dinámica**: resumir y agrupar muchos datos (antes Piloto de datos en LibreOffice).
- Gráfico de **dispersión**: puntos con intervalos irregulares. R² de la línea de tendencia: entre 0 y 1.
- Separadores de miles y decimales: los del sistema. Formatos de celda: General, Número, Fecha, Texto, Personalizada…
- Errores: **#DIV/0!** división entre 0; **#¡REF!** referencia no válida; **####** columna estrecha; **Err:509** (Calc) falta un operador.
- Proteger el libro: Archivo > Información > Proteger libro.

## Excel y Calc: funciones
| Función | Devuelve |
|---|---|
| SUMA, PROMEDIO, MAX, MIN | Suma, media, mayor, menor |
| MODA / MEDIANA | Valor más repetido / valor central |
| CONTAR / CONTARA | Celdas con números / no vacías |
| CONTAR.SI / SUMAR.SI | Cuenta / suma las que cumplen una condición |
| SI(prueba; si verdadero; si falso) | Según la condición |
| SI.ERROR(fórmula; alternativa) | Un valor si hay error |
| BUSCARV (CONSULTAV en Calc) | Busca en la **primera columna** y devuelve otra columna (FALSO = exacta). BUSCARH: primera fila |
| REDONDEAR(n; dec) / TRUNCAR(n; dec) | Redondea / corta decimales (el formato solo cambia cómo se ve) |
| COCIENTE / RESTO / ENTERO | Parte entera de la división / resto / redondea hacia abajo |
| CONCAT, CONCATENAR, & | Une textos |
| HOY() / AHORA() | Fecha / fecha y hora |
| DIASEM(fecha; 2) | Día de la semana, 1 = lunes |
| TAN(RADIANES(45)) | 1 (trabaja en radianes) |
- Categoría matemáticas: RAIZ, ENTERO, POTENCIA. Financieras: DDB, RENDTO, CUPON.DIAS.

## Access y bases de datos
- Datos en **tablas**: registros (filas) y campos (columnas). Además: consultas, formularios, informes y macros.
- **SQL**: lenguaje para trabajar con conjuntos de datos.
- Nombre de objeto: hasta **64** caracteres. Campo sin repetidos: **Único** (o clave principal).
- Informes desde **tablas y consultas**. Formularios: de columnas, tabulares, subformularios. Botones con **VBA o macros**.

## Correo electrónico y Outlook
- **SMTP**: enviar (puertos 25 y 587). **POP3**: descargar (110; 995 con SSL). **IMAP**: deja los mensajes en el servidor y sincroniza (143; 993).
- **CC**: copia visible. **CCO**: copia **oculta**, protege las direcciones (protección de datos en envíos masivos). «Responder a todos» no llega a los de CCO.
- **Reenviar**: manda el mensaje con sus adjuntos; responder normalmente no los incluye.
- Dirección de correo: hasta **320** caracteres. Grupos de direcciones para enviar a varios.
- Outlook: pestañas Archivo, Inicio, Enviar y recibir, Carpeta, Vista. «Marcar todos como leídos» en **Carpeta**. Limpieza de buzón: buscar por antigüedad y tamaño, Autoarchivar y vaciar Eliminados. Arrastrar un correo a Tareas crea una tarea.

## Windows
- **Explorador**: Windows + E. Vista **Detalles** para agregar columnas. Alt + ← vuelve a la carpeta anterior. Botón derecho en carpeta: **Restaurar versiones anteriores**.
- Bibliotecas predeterminadas: Documentos, Imágenes, Música, Vídeos (no «Programas»).
- **Liberador de espacio en disco**: borra temporales. **Editor del Registro**: base de datos jerárquica de configuración. **certmgr.msc**: certificados. **Diagnóstico de memoria**: se ejecuta al reiniciar.
- **PowerShell**: automatización de tareas (shell + lenguaje de scripts). **Centro de actividades**: notificaciones.
- Lo borrado en una **memoria USB** no va a la Papelera. Antes de quitarla: **Quitar hardware de forma segura**.
- Sistemas de archivos: **NTFS** (Windows), FAT32, exFAT.
- **Edge** sustituyó a Internet Explorer.

## Internet y redes básicas
- **IP (IPv4)**: 4 octetos (4 números separados por puntos). **DHCP**: da la IP automáticamente. **DNS**: traduce nombres a IP.
- **HTTP** (80) / **HTTPS** (443, seguro). **FTP**: transferencia de ficheros. **IRC**: chat en tiempo real.
- **Proxy**: intermediario (filtrado, caché). **VPN**: protege la conexión y la identidad.
- **Cookies**: ficheros que la web guarda para recordar accesos. Dominio de primer nivel: al final (.es, .com).
- Google: **comillas** para la frase exacta. **JavaScript**: lo interpretan los navegadores.
- **Malware**: programa que daña o se infiltra sin permiso. **Amenaza**: causa potencial de un incidente.
- Periféricos de entrada: teclado, ratón, **cámara web**, escáner.

## Fotocopiadora y papel
- Original en el **cristal de copia**, **boca abajo**. Si sale cortado: original mal colocado.
- **Dúplex**: a doble cara (simplex: una cara). Sin dúplex: volver a meter la hoja a mano.
- **Bypass**: bandeja manual para cartulina, transparencias, sobres o etiquetas.
- Zoom: **A3 → A4 al 71 %**; **A4 → A3 al 141 %**.
- 75 copias por minuto = 75 copias de un mismo original en un minuto.
- Formatos DIN (relación 1 : √2, cada uno es la mitad del anterior): A0 841 × 1.189 (1 m²); A2 420 × 594; A3 297 × 420; **A4 210 × 297**; A5 148 × 210; A6 105 × 148. **A2 = 4 A4**.
