// Prácticos escritos de Ingeniero Técnico Industrial (Gobierno de Aragón, 3er ejercicio), resueltos por Claude.
// Escribe fuente/practicos/<id>.json. Aragón no publica solución oficial: cada respuesta está comprobada contra el texto consolidado del BOE (diciembre de 2026).
// Formato de cada práctico: { id, op, titulo, origen, url, fecha, tiempo, nota, casos: [{ t, e, q: [{ n, pts, p, s }] }] }
// e (enunciado) y s (solución) en el mismo markdown sencillo de las fichas: párrafos, «- » viñetas, **negrita**, tablas con |.
import fs from 'fs'; import path from 'path';
const RAIZ = path.resolve(import.meta.dirname, '..'), DIR = path.join(RAIZ, 'fuente/practicos');
fs.mkdirSync(DIR, { recursive: true });

const P = [];

// ───────────────────────── 17-02-2022 ─────────────────────────
P.push({
  id: 'ara-iti-2022', op: 'ITI', fecha: '2022-02-17',
  titulo: 'Hotel con caldera de gas natural · aire acondicionado con R-32',
  origen: 'Gobierno de Aragón · ITI · 3er ejercicio · 17-2-2022 · 2 supuestos, 3 h 30 min',
  url: 'https://www.aragon.es/-/ingenieros-tecnicos-industriales.-subgrupo-a2.-oposicion-turno-libre-de-estabilizacion-de-empleo-temporal.-oferta-de-empleo-publico-2018',
  nota: 'Cada pregunta vale 1 punto. El tribunal valora la respuesta, su justificación y que cites la norma y el artículo.',
  casos: [
    {
      t: 'Supuesto 1 · Hotel: cambio de gasóleo a gas natural',
      e: `En un hotel con calefacción de gasóleo se decide cambiar a **gas natural**. Hay que estudiar si la sala de máquinas actual, **bajo el primer sótano** (emplazamiento A), sirve para la nueva caldera de gas natural de **400 kW** de potencia térmica nominal, y se estudian otros dos sitios posibles.

Contesta razonadamente indicando la norma aplicable (ley, reglamento, decreto, orden, instrucción…) y el artículo o apartado en que se basa cada respuesta.`,
      q: [
        { n: '1', pts: '3', p: `Con base en el RITE (RD 1027/2007), ¿qué emplazamientos están permitidos según sus sistemas de ventilación y seguridad? Pueden ser válidos todos, ninguno o algunos.

- **A (actual):** bajo el primer sótano. Se puede lograr la superficie no resistente al exterior; ventilación forzada y sistema de detección y corte de fugas de gas.
- **B:** en el primer sótano. **No** se puede lograr la superficie no resistente al exterior ni a patio; ventilación forzada, detección y corte de fugas, y extracción de aire activada por la detección.
- **C:** sobre el primer sótano, sala de **40 m²**. Se logra la superficie no resistente y ventilación natural directa por orificios: área libre mínima **4.000 cm²**; orificio de entrada con su parte superior a **30 cm del suelo**; orificio en otra pared con su lado inferior a **25 cm del techo** y **500 cm²**; además, detección y corte de fugas.`,
          s: `Es un hotel que ya existe y se reforma la sala, así que manda la **IT 1.3.4.1.2.8 del RITE** («Medidas específicas para edificación existente»), junto con la IT 1.3.4.1.2.3 (salas con generadores a gas) y la IT 1.3.4.1.2.7 (ventilación).

**A · No permitido.**
- IT 1.3.4.1.2.3.1: las salas con calderas de gas van «en un nivel igual o superior al semisótano o primer sótano».
- IT 1.3.4.1.2.8.4, para reformas: «No está permitida la ubicación de salas de máquinas con calderas a gas en niveles inferiores a semisótano o primer sótano; en las reformas de salas por debajo de ese nivel se deberá habilitar un nuevo local».
- Da igual que tenga ventilación forzada y detección: el problema es la planta.

**B · Permitido.**
- Está en el primer sótano, que es el nivel más bajo admitido.
- En obra nueva haría falta la superficie de baja resistencia (IT 1.3.4.1.2.3.2), pero en reformas de edificios existentes la IT 1.3.4.1.2.8.3 dice: si no se logra la superficie no resistente, «se realizará una ventilación forzada y se instalará un sistema de detección y corte de fugas de gas». Es justo lo que se propone.
- La extracción activada por la detección (IT 1.3.4.1.2.7.5) se exige con gases más pesados que el aire; el gas natural es más ligero, así que aquí es una mejora, no un requisito.

**C · Permitido.** Lo compruebo con la IT 1.3.4.1.2.7.2 (ventilación natural directa por orificios):
- Área libre mínima: 5 cm²/kW × 400 kW = **2.000 cm²** ≤ 4.000 cm² → cumple.
- Entrada de aire con su parte superior a menos de 50 cm del suelo: está a 30 cm → cumple.
- Orificio superior con su lado inferior a menos de 30 cm del techo: está a 25 cm → cumple.
- Superficie del orificio superior: 10 · A = 10 × 40 = **400 cm²** ≤ 500 cm² → cumple.
- Tiene además la superficie de baja resistencia (IT 1.3.4.1.2.3.2) y la detección y corte de fugas.

**Conclusión:** valen **B y C**; **A no**.` },
        { n: '2', pts: '1', p: 'El proyecto de cambio de combustible y reforma de la sala se visa el 15-7-2022 y la obra acaba el 15-12-2022. ¿Hace falta certificado de eficiencia energética del edificio? En su caso, ¿de qué fases consta?',
          s: `**Sí, hace falta, y consta de dos fases.**
- Norma: **RD 390/2021** (procedimiento básico de certificación energética), en vigor desde el 3-6-2021, así que se aplica a un proyecto de julio de 2022.
- Art. 3.1.d).1º: se certifican las reformas con «sustitución, instalación o renovación de las instalaciones térmicas tal que necesite la realización o modificación de un proyecto» según el art. 15 del RITE.
- Una caldera de 400 kW necesita proyecto (RITE, art. 15: más de 70 kW), así que el caso está dentro.
- Además, el hotel seguramente ya está obligado por el art. 3.1.e).4º (residencial público de más de 500 m²).
- Art. 9.1: para los casos del art. 3.1.d), la certificación tiene **dos fases**:
  - **Certificado de proyecto**, hecho con el proyecto de ejecución e incorporado a él (art. 9.2).
  - **Certificado de obra terminada**, hecho con lo realmente ejecutado; se compara con el de proyecto (art. 9.3).
- Los firma un técnico competente y se registran en el órgano competente de la comunidad autónoma.` },
        { n: '3', pts: '1', p: 'Determina la dotación de instalaciones de protección contra incendios en la sala de máquinas.',
          s: `**Primero, el riesgo del local.**
- Al ser edificio (hotel, uso residencial público) se aplica el **CTE DB-SI**.
- DB-SI 1, tabla 2.1: una sala de calderas de 200 < P ≤ 600 kW es **local de riesgo especial medio**. Con 400 kW, es medio.
- El RITE (IT 1.3.4.1.2.2) remite además a la sección SI-1 del CTE.

**Dotación (DB-SI 4, tabla 1.1, zonas de riesgo especial):**
- Un **extintor 21A-113B en el exterior del local**, junto a la puerta de acceso. Puede servir a varios locales.
- En el **interior**, los extintores necesarios para que el recorrido real hasta alguno (contando el de fuera) **no pase de 15 m**, por ser riesgo medio (en riesgo alto serían 10 m).
- Al ser caldera de gas, la sala lleva además el **sistema de detección de fugas y corte automático del gas** (RITE IT 1.3.4.1.2.3.4 y 5; ITC-ICG 07). No es protección contra incendios en sentido estricto, pero conviene citarlo.
- El resto (detección y alarma, BIE…) depende de la superficie y la altura del hotel entero, no de la sala.` },
        { n: '4', pts: '1', p: 'Obligaciones reglamentarias del titular cuando el tanque enterrado de gasóleo de 30.000 litros quede en desuso y vaya a ponerse fuera de servicio.',
          s: `Norma: **ITC MI-IP 06** («Procedimiento para dejar fuera de servicio los tanques de almacenamiento de productos petrolíferos líquidos»), aprobada por el **RD 1416/2006**.
- Se aplica a todos los tanques de productos petrolíferos que pasen a estar en desuso. Solo se excluyen los de clase C o D de hasta 1.000 litros; este tiene 30.000 (art. 1).
- **Anular el tanque** según el anexo I (art. 2). En un tanque enterrado son 11 pasos:
  1. Trabajos previos.
  2. Apertura de la boca de hombre.
  3. Desgasificación.
  4. Limpieza y extracción de residuos.
  5. Acceso al interior.
  6. Limpieza interior.
  7. Gestión de los residuos.
  8. Medición de atmósfera explosiva (por debajo del 20 % del LIE) e inspección visual.
  9. Rellenado con material inerte, o extracción del tanque.
  10. Sellado.
  11. Consolidación del terreno.
- Las tuberías siguen un procedimiento similar.
- **Quién lo hace:** una **empresa reparadora** habilitada (art. 3). Al terminar emite un **certificado** de que ha seguido el anexo I y ha gestionado los residuos según la normativa (modelo en el anexo II).
- **Regularizar (art. 4):** el titular presenta ante el órgano competente de la comunidad autónoma:
  - la documentación de las operaciones;
  - el certificado de la empresa reparadora o del director facultativo;
  - el documento de control y seguimiento de los residuos peligrosos.
- **Responsabilidad (art. 5):** es del titular. Si el tanque tiene o ha tenido fugas, se aplica además la normativa de suelos contaminados (hoy Ley 7/2022 y RD 9/2005).
- Si quiere dar al tanque otro uso, lo comunica a la comunidad autónoma tras los pasos 1 a 8 (art. 3).` },
        { n: '5a', pts: '1', p: 'En la inspección periódica de un ascensor del hotel el resultado es «condicionado»: el limitador de velocidad no funciona bien, defecto grave. Se cambia el limitador por otro de **distinto tipo**. ¿Es una operación de simple mantenimiento?',
          s: `**No. Es una modificación importante.**
- La ITC AEM 1 «Ascensores» (hoy **RD 355/2024**, art. 9.1.b).8º) llama «modificaciones importantes» al «cambio o sustitución, **por tipo distinto**, de… el limitador de velocidad».
- Si fuera del mismo tipo, sería mantenimiento o reparación.
- Consecuencias:
  - La puede hacer el instalador, el fabricante o una empresa conservadora (art. 10.1).
  - El ascensor no puede estar en servicio mientras se hace (art. 10.2).
  - Hay que acreditar la conformidad por uno de los procedimientos del art. 10.3, por ejemplo la verificación por unidad del anexo III.

⚠️ En 2022 regía la ITC AEM 1 del RD 88/2013, que ya consideraba modificación el cambio de limitador por otro de tipo distinto.` },
        { n: '5b', pts: '1', p: 'El cambio se hace en un mes y el titular comunica enseguida la subsanación al organismo de control. ¿Cómo debe actuar el organismo de control?',
          s: `Norma: ITC AEM 1 (RD 355/2024), **art. 13.9.b)**, «Desfavorable con defectos graves».
- Con defecto grave, el organismo de control da en el certificado un **plazo de subsanación** de como máximo 6 meses desde la visita. Además pone la etiqueta «CONDICIONADA» en la cabina.
- Si el titular, o la conservadora en su nombre, comunica la subsanación **antes de que acabe el plazo**, el organismo de control **hace una nueva visita de inspección en 30 días** desde la comunicación, sin pasarse nunca del plazo máximo del certificado.
- Si en esa segunda visita todo está bien, el resultado es favorable y cambia la etiqueta. Si vuelve a ser desfavorable, se actúa como con un defecto muy grave (apartado 9.c: fuera de servicio).
- Aquí el titular comunicó al mes, dentro del plazo: el organismo de control debe volver en 30 días como mucho.
- Como el cambio de limitador es una **modificación importante** (pregunta anterior), en esa visita comprueba también que la modificación tiene acreditada su conformidad.` },
        { n: '6', pts: '1', p: 'El hotel tiene un vehículo de colección matriculado por primera vez hace 20 años. ¿Qué requisitos necesita para ser vehículo histórico?',
          s: `**Por antigüedad no puede: hacen falta 30 años, y este tiene 20.**

**Norma vigente: RD 892/2024**, Reglamento de Vehículos Históricos, en vigor desde el 1-10-2024. Art. 3:
- **3.1:** se clasifican como históricos los vehículos que cumplan **todo** esto:
  - fabricados o matriculados por primera vez hace **30 años como mínimo**;
  - que su tipo haya **dejado de producirse**;
  - que estén en su **estado original**, sin cambios fundamentales en motor, frenos, dirección, suspensión o carrocería, y bien conservados.
- **3.2:** sin la antigüedad, solo entran los incluidos en el **Inventario General de Bienes Muebles del Patrimonio Histórico**, los declarados **Bien de Interés Cultural** o los de **interés especial** por haber sido de una personalidad relevante o haber intervenido en un acontecimiento histórico, acreditado documentalmente.

Con 20 años, solo podría ser histórico por el art. 3.2.

⚠️ En el examen de 2022 regía el **RD 1247/1995**. Pedía también 30 años (art. 1.1), pero su art. 1.3 admitía los «vehículos de colección» por su singularidad o escasez. Por esa vía sí podía estudiarse. El reglamento de 2024 ya no recoge esa categoría.` },
        { n: '7', pts: '1', p: 'Fuente ornamental con luminarias subacuáticas: grado de protección mínimo contra la penetración del agua.',
          s: `**IPX8.**
- Norma: REBT, **ITC-BT-31** («Piscinas y fuentes»), apartado de fuentes, «Protección contra la penetración del agua en los equipos eléctricos»:
  - volumen 0 (dentro del vaso): **IPX8**;
  - volumen 1: **IPX5**.
- Una luminaria subacuática está sumergida, en el volumen 0, así que necesita IPX8 (inmersión prolongada).
- La misma ITC pide además:
  - protección por MBTS de hasta 12 V en alterna (o diferencial de 30 mA, o separación eléctrica);
  - equipos inaccesibles sin herramienta;
  - luminarias conformes a la UNE-EN 60598-2-18.` },
      ],
    },
    {
      t: 'Supuesto 2 · Aire acondicionado con R-32 en una vivienda',
      e: `Instalación nueva de aire acondicionado para refrigerar solo el **salón** de una vivienda (**25 m²**, altura **2,7 m**), con **4 kg de R-32**. Es un único sistema **no sellado herméticamente**: una unidad con compresor y condensador en el **exterior** y una unidad **interior de pared**.

Indica razonadamente, citando el artículo o apartado de la norma, lo que se pide en cada pregunta (todas según el vigente Reglamento de seguridad para instalaciones frigoríficas, salvo la 9).`,
      q: [
        { n: '1', pts: '1', p: 'Clasificación del local (el salón) según su accesibilidad.', s: `**Categoría A, de acceso general.**
- Norma: RSIF (RD 552/2019), **art. 7.1.a)**: son de categoría A los locales donde no se controla el número de personas y puede entrar cualquiera sin conocer las precauciones de seguridad.
- Una vivienda es el caso típico. El propio reglamento, en el ejemplo 1 del apéndice 5 de la IF-04, clasifica como categoría A el dormitorio de una residencia privada.` },
        { n: '2', pts: '1', p: 'Tipo de sistema de refrigeración según su emplazamiento.', s: `**Tipo 2.**
- RSIF, **art. 6.2**: el tipo 2 es el sistema con «los compresores, recipientes y condensadores situados en una sala de máquinas no ocupada por personas o al aire libre», aunque los enfriadores, tuberías y válvulas estén en espacios ocupados.
- Aquí el compresor y el condensador están fuera y la unidad interior (el evaporador) en el salón.
- Por su forma de enfriar, además, es un **sistema directo** (art. 6.1.a): el evaporador enfría directamente el aire del salón.` },
        { n: '3', pts: '1', p: 'Clasificación del refrigerante por su toxicidad.', s: `**Categoría A (baja toxicidad).**
- La clase de seguridad del R-32 es **A2L** (IF-02, apéndice 1, tabla A).
- La primera letra es la toxicidad (A = baja, B = alta). Así lo dice el apéndice 2 de la IF-04, apartado b.` },
        { n: '4', pts: '1', p: 'Límite de toxicidad del refrigerante.', s: `**0,30 kg/m³.**
- IF-04, apéndice 2, apartado b: se toma el **mayor** entre el ATEL/ODL y el límite práctico de la tabla A de la IF-02.
- Para el R-32: límite práctico 0,061 kg/m³ y ATEL/ODL 0,30 kg/m³ → se toma **0,30 kg/m³**.
- El reglamento usa el mismo valor en su ejemplo 4 del apéndice 5 de la IF-04.` },
        { n: '5', pts: '1', p: 'Carga máxima del sistema por toxicidad, usando el volumen del local.', s: `**20,25 kg.**
- IF-04, apéndice 1, tabla A: toxicidad A, local A, sistema tipo 2 → «límite de toxicidad × volumen del local».
- Volumen del salón: 25 m² × 2,7 m = **67,5 m³**.
- Carga máxima: 0,30 kg/m³ × 67,5 m³ = **20,25 kg**.` },
        { n: '6', pts: '1', p: 'Clase de inflamabilidad del refrigerante.', s: `**2L (ligeramente inflamable).**
- Es lo que va detrás de la «A» en A2L (IF-02, tabla A; IF-04, apéndice 2, apartado d).
- El R-32 figura expresamente en el grupo A2L.` },
        { n: '7', pts: '1', p: 'Límite inferior de inflamabilidad (LII) del refrigerante.', s: `**0,307 kg/m³**, según la columna LII de la IF-02, apéndice 1, tabla A.` },
        { n: '8', pts: '1', p: 'Carga máxima de refrigerante del sistema, sabiendo que por inflamabilidad es de 5,13 kg.', s: `**5,13 kg: los 4 kg de la instalación son admisibles.**
- IF-04, apéndice 2, apartado f: se aplica **la menor** de las dos cargas máximas, la de toxicidad y la de inflamabilidad.
- Toxicidad: 20,25 kg. Inflamabilidad: 5,13 kg (dato).
- Carga máxima: mín(20,25; 5,13) = **5,13 kg**. Como 4 kg ≤ 5,13 kg, se puede.

De dónde salen los 5,13 kg, por si te lo piden calcular:
- Es una unidad de confort, así que se usa el apéndice 3 de la IF-04: m_max = 2,5 × LII^(5/4) × h0 × A^(1/2).
- Con LII = 0,307, h0 = 1,8 m (unidad de pared) y A = 25 m²: 2,5 × 0,2285 × 1,8 × 5 ≈ **5,1 kg**.` },
        { n: '9', pts: '1', p: 'Toneladas equivalentes de CO₂ de los 4 kg de R-32.', s: `**2,7 t CO₂-eq.**
- PCA (potencial de calentamiento atmosférico) del R-32: **675** (IF-02, tabla A).
- 4 kg × 675 = 2.700 kg CO₂-eq = **2,7 t**.
- El cálculo es el del Reglamento (UE) de gases fluorados: carga × PCA.` },
        { n: '10', pts: '1', p: '¿Debe someterse la instalación a inspección periódica?', s: `**No.**
- RSIF art. 26.3: las inspecciones periódicas las hace un organismo de control con la periodicidad de la **IF-14, apartado 3.1**:
  - **Por nivel:** se inspeccionan cada 10 años las de **nivel 2**. El R-32 es de grupo L2, lo que en principio da nivel 2 (art. 8). Pero el art. 11.2 permite a las empresas de nivel 1 hacer los equipos A2L con compresores de hasta 30 kW, y la IF-14 dice que esas instalaciones «se consideran, a efectos de inspecciones, como si fueran de nivel 1». Un split doméstico está claramente por debajo, así que cuenta como nivel 1: sin inspección por nivel.
  - **Por gases fluorados:** se inspecciona cada 5 años a partir de 50 t CO₂-eq. Aquí hay **2,7 t**: sin inspección.
- Sí tiene el mantenimiento y las revisiones de la IF-14 por una empresa frigorista habilitada.` },
      ],
    },
  ],
});

// ───────────────────────── 13-02-2025 ─────────────────────────
P.push({
  id: 'ara-iti-2025-feb', op: 'ITI', fecha: '2025-02-13',
  titulo: 'Sala de calderas · planta de hidrógeno · nave textil y amoniaco · recarga de coche eléctrico',
  origen: 'Gobierno de Aragón · ITI · 3er ejercicio · febrero de 2025 · 4 supuestos',
  url: 'https://www.aragon.es/-/ingenieros-tecnicos-industriales.-subgrupo-a2.-oposicion-turno-libre-de-estabilizacion-de-empleo-temporal-concurso-oposicion-.-oferta-de-empleo-publico-de-2022',
  nota: 'Puntuación de cada pregunta entre paréntesis. ⚠️ Los incendios industriales se resuelven con el RD 2267/2004, vigente el día del examen; desde el 10-5-2025 rige el RD 164/2025. Si te sale un caso así, comprueba las tablas en el reglamento nuevo.',
  casos: [
    {
      t: 'Supuesto 1 · Edificio administrativo: salón de actos y sala de calderas (RITE)',
      e: `Edificio administrativo del Gobierno de Aragón en **Zaragoza**. Tiene un **salón de actos** acondicionado con una UTA con filtros, y una **sala de máquinas** con calderas de **gas natural** de **700 kW** para todo el edificio. La sala:

- **a)** Está en un **semisótano**. Su techo está a 0,60 m sobre el nivel de la vía pública. Mide 6,4 × 6 m y tiene 2,5 m de alto.
- **b)** Se entra por una puerta cortafuegos de doble hoja con cierre antipánico en el interior.
- **c)** Fuera de la puerta hay un cartel: «Sala de Máquinas. Prohibida la entrada a toda persona ajena al servicio».
- **d)** Dentro, en **carteles de papel sujetos con chinchetas**, figuran: instrucciones de parada con señal de alarma y corte rápido; datos del mantenedor; dirección y teléfono de bomberos y del responsable del edificio; puestos de extinción y extintores; plano con esquema de principio.
- **e)** Hay una válvula de corte automática todo-nada en la alimentación de gas, **ubicada dentro de la sala**. Corta el gas si falla la corriente que la acciona y, si se dispara, se repone a mano.
- **f)** El interruptor general está cerca de la puerta principal, **dentro de la sala**, y no corta la ventilación.
- **g)** Iluminación media de **300 lux** con uniformidad media de **0,4**.
- **h)** Desagüe por gravedad conectado al desagüe general del edificio, que está **1 m por debajo** del nivel de la vía pública.
- **i)** Un acristalamiento de **0,8 × 1,2 m** comunica directamente con el exterior.
- **k)** La toma de ventilación de la sala de calderas **comunica con la sala de máquinas de frío**.`,
      q: [
        { n: '1', pts: '1', p: '¿Qué filtros hacen falta, según el RITE, en la UTA del salón de actos? Justifícalo.', s: `**F5 + F7: prefiltro F5 y filtro final F7.** Si se considerase ODA 1 (aire limpio), bastaría F7.

Paso a paso:
- **Calidad del aire interior (IDA).** RITE, IT 1.1.4.2.2: los **salones de actos** son **IDA 3** (aire de calidad media).
- **Calidad del aire exterior (ODA).** IT 1.1.4.2.4.3. Zaragoza es un entorno urbano con tráfico y partículas, así que lo razonable es **ODA 2**. Hay que justificar la elección; el enunciado no la da.
- **Tabla 1.4.2.5:**

| | IDA 1 | IDA 2 | IDA 3 | IDA 4 |
|---|---|---|---|---|
| ODA 1 | F9 | F8 | F7 | F5 |
| ODA 2 | F7+F9 | F6+F8 | **F5+F7** | F5+F6 |
| ODA 3 | F7+GF+F9 | F7+GF+F9 | F5+F7 | F5+F6 |

- **Dónde va cada filtro:**
  - Los prefiltros van a la entrada del aire exterior y a la del aire de retorno (IT 1.1.4.2.4.4).
  - El filtro final va después de la sección de tratamiento (apartado 5).
  - Los G4 o inferiores solo se admiten como secciones adicionales (apartado 7).
  - Si la UTA tiene recuperador, va protegido con filtro: el que diga el fabricante o, como mínimo, F6 (apartado 8).` },
        { n: '2', pts: '1', p: 'Tipo de control de la calidad del aire interior en el salón de actos. Justifícalo.', s: `**IDA-C6, control directo.**
- RITE, IT 1.2.4.3.3, tabla 2.4.3.2: el IDA-C6 es un sistema controlado por sensores que miden parámetros de calidad del aire, CO₂ o compuestos orgánicos volátiles.
- El apartado 4 lo exige expresamente: «El método IDA-C6 se empleará para locales de ocupación variable, como teatros, cines, **salones de actos**, aulas…».` },
        { n: '3', pts: '1', p: '¿Qué método usarías para el caudal mínimo de aire exterior, y qué valor tomarías en el salón de actos? Justifícalo.', s: `**Método A, indirecto por persona: 8 dm³/s por persona** (28,8 m³/h por persona).
- RITE, IT 1.1.4.2.3: hay cinco métodos posibles.
- El A (tabla 1.4.2.1) vale cuando la actividad metabólica ronda 1,2 met (gente sentada), hay pocas fuentes de contaminación aparte de las personas y no se fuma. Es justo un salón de actos.
- Para **IDA 3** da **8 dm³/s·persona**. El caudal total es 8 × aforo del salón.
- Encaja con el control IDA-C6 de la pregunta anterior: el sistema ajusta el caudal a la ocupación real.
- Alternativa válida: el **método C, por concentración de CO₂**. Para IDA 3 son **800 ppm** por encima del aire exterior (tabla 1.4.2.3), pero la norma lo plantea sobre todo para locales con mucha actividad metabólica.` },
        { n: '4', pts: '2', p: 'Haz un informe, según el RITE, que justifique si son correctas o no las características de la sala de máquinas.', s: `Es una sala de máquinas porque pasa de 70 kW (IT 1.3.4.1.2.1). Al ser de gas se aplican la IT 1.3.4.1.2.2 (características comunes) y la 1.3.4.1.2.3 (salas con generadores a gas).

**Ojo:** un edificio administrativo de la Administración con salón de actos es **institucional / de pública concurrencia**, así que la sala es **de riesgo alto** (IT 1.3.4.1.2.4.a).

| Punto | ¿Correcto? | Por qué |
|---|---|---|
| a) Semisótano, 2,5 m de alto | **Sí** | Las salas de gas van en semisótano o más arriba (IT 1.3.4.1.2.3.1). La altura mínima es 2,50 m (IT 1.3.4.1.2.6.2): justo. |
| b) Puerta con antipánico interior | **Sí** | La puerta debe abrirse fácilmente desde dentro aunque esté cerrada con llave (IT 1.3.4.1.2.2.d). Además, permeabilidad ≤ 1 l/(s·m²) (apartado b). |
| c) Cartel exterior | **Sí** | Es el texto literal de la IT 1.3.4.1.2.2.e. |
| d) Indicaciones en papel con chinchetas | **No** | El contenido está completo (i a v), pero deben estar «visibles y **debidamente protegidas**» (IT 1.3.4.1.2.2.p). Un papel con chinchetas no lo está. |
| e) Válvula de corte dentro de la sala | **No** | Debe estar «**en el exterior de la sala**» (IT 1.3.4.1.2.3.4). Lo de cerrar si falla la energía y reponer a mano sí está bien (apartados 4 y 5). |
| f) Interruptor general dentro, junto a la puerta | **No** | En una sala normal valdría (IT 1.3.4.1.2.2.i), pero en una de **riesgo alto** el interruptor general y el de ventilación van **fuera** de la sala, junto a un acceso (IT 1.3.4.1.2.4). No cortar la ventilación sí es correcto. |
| g) 300 lux, uniformidad 0,4 | **No** | Mínimo 200 lux con uniformidad media **0,5** (IT 1.3.4.1.2.2.k). La iluminación cumple; la uniformidad no. |
| h) Desagüe por gravedad | **No** | El suelo de la sala está a 2,5 − 0,6 = **1,9 m** bajo la calle y el desagüe general a 1 m. El agua no puede subir por gravedad: hace falta **bombeo** (IT 1.3.4.1.2.2.h: «por gravedad o, en caso necesario, por bombeo»). |
| i) Acristalamiento de 0,8 × 1,2 m | **Insuficiente** | La superficie de baja resistencia mecánica tiene que ser V/100 con un mínimo de 1 m² (IT 1.3.4.1.2.3.2). V = 6,4 × 6 × 2,5 = 96 m³, así que hace falta **1 m²**; el vidrio tiene 0,96 m². Solo cumpliría si se le suman la puerta exterior o las rejillas de ventilación (apartado 3). |
| k) Ventilación comunicada con la sala de frío | **No** | «No se permitirá ninguna toma de ventilación que comunique con otros locales cerrados» (IT 1.3.4.1.2.2.f). |

**Conclusión:** hay que corregir d, e, f, g, h, i y k.` },
      ],
    },
    {
      t: 'Supuesto 2 · Planta de hidrógeno verde en un polígono',
      e: `«HIDRÓGENOS ARAGÓN, S.A.U.» proyecta una planta de **producción de hidrógeno** en un polígono industrial de un municipio aragonés **sin ordenanza de ruido**. La energía de los electrolizadores viene solo de una fotovoltaica aislada en la misma parcela.

- Capacidad máxima: **5.000 t/año**, funcionando continuamente todo el año.
- El hidrógeno **no se almacena**: se carga seguido en remolques presurizados, como mucho **dos a la vez de 1,3 t** cada uno. Nunca hay más de dos vehículos dentro.
- Residuos peligrosos (aceites industriales) y no peligrosos (lodos de filtración, **envases de plástico y de cartón**).`,
      q: [
        { n: '1', pts: '1', p: '¿Debe el promotor someter el proyecto a Evaluación de Impacto Ambiental estratégica? Justifícalo.', s: `**No. La evaluación ambiental estratégica es para planes y programas, no para proyectos.**
- Ley 21/2013, de evaluación ambiental, art. 6, y Ley 11/2014 de Aragón, título I: la evaluación **estratégica** se aplica a los planes y programas que adopte una Administración.
- Una planta concreta es un **proyecto**. Lo que le toca es la **evaluación de impacto ambiental de proyectos**.
- Ley 21/2013, **anexo II, grupo 6.i)**: «Instalaciones industriales para la producción de **hidrógeno electrolítico**… a partir de fuentes renovables» → **evaluación de impacto ambiental simplificada**.
- Si se considerase «instalación química integrada» del anexo I sería ordinaria, pero el supuesto específico es el del anexo II.` },
        { n: '2', pts: '1', p: '¿Está sometida a Autorización Ambiental Integrada? Justifícalo.', s: `**Sí, con la norma vigente en el examen.**
- La AAI se exige a las actividades del anejo 1 del **texto refundido de prevención y control integrados de la contaminación (RDL 1/2016)**, recogidas también en la Ley 11/2014 de Aragón.
- Su **epígrafe 4.2.a)**: «Instalaciones químicas para la fabricación de productos químicos inorgánicos como: gases y, en particular, … **el hidrógeno**…».
- «Fabricación» significa a escala industrial y mediante transformación química. La electrólisis del agua lo es, y 5.000 t/año es escala industrial.
- Ese epígrafe **no tiene umbral de capacidad**.

⚠️ La Directiva (UE) 2024/1785, que reforma la de emisiones industriales, pone un umbral de **50 t/día** para el hidrógeno por electrólisis. Esta planta hace 5.000 / 365 ≈ 13,7 t/día. Cuando España la transponga, conviene comprobar si sigue necesitando AAI.` },
        { n: '3', pts: '1', p: '¿Le afecta la normativa de control de los riesgos de accidentes graves (Seveso)? Justifícalo.', s: `**No.**
- Norma: **RD 840/2015**. Anexo I, parte 2, sustancias nominadas: **hidrógeno**, umbral inferior **5 t** y superior **50 t**.
- Cuenta la cantidad máxima que puede haber **a la vez** en el establecimiento. No hay almacenamiento y como mucho hay dos remolques de 1,3 t: **2,6 t**, más lo poco que haya en el proceso.
- 2,6 t < 5 t: no llega ni al nivel inferior.` },
        { n: '4', pts: '1', p: 'Código LER de los envases de plástico y de cartón.', s: `Lista Europea de Residuos (Decisión 2014/955/UE), **capítulo 15 01**, «Envases (incluidos los residuos de envases de la recogida selectiva municipal)»:
- envases de **papel y cartón**: **15 01 01**;
- envases de **plástico**: **15 01 02**.

Son no peligrosos: no llevan asterisco.` },
        { n: '5', pts: '1', p: 'Valores límite máximos de inmisión de ruido aplicables. Justifícalo.', s: `Sin ordenanza municipal se aplica la normativa autonómica (Ley 7/2010 de Aragón, de contaminación acústica) y la estatal básica: **RD 1367/2007**.
- Su **art. 24.1**: toda nueva actividad industrial no puede transmitir al exterior más ruido que los límites de la **tabla B1 del anexo III**.
- Está en un **polígono industrial**, área acústica de tipo **b**, sector de predominio industrial:

| Índice | Día (L_K,d) | Tarde (L_K,e) | Noche (L_K,n) |
|---|---|---|---|
| Tipo b, industrial | **65 dB(A)** | **65 dB(A)** | **55 dB(A)** |

- Como funciona día y noche, el que más condiciona es el de noche: **55 dB(A)**.
- Si el ruido llegara a otras áreas, por ejemplo una residencial (55/55/45), se aplicarían sus límites en ellas.` },
      ],
    },
    {
      t: 'Supuesto 3 · Nave textil QUEFINOHILO y almacén de amoniaco (incendios)',
      e: `QUEFINOHILO S.L. fabrica textiles. Su establecimiento está **a más de 3 m de cualquier otra construcción**.

- **Recinto de 750 m²:** zona de **producción de 500 m²**, que incluye el tratamiento de **apresto**, y zona de **almacenamiento de producto final de 250 m²**. En esta última hay estanterías con **80 m² útiles y 3 m de altura**.
- **Almacén de amoniaco** para el apresto: recinto cerrado de **100 m²** con botellones a presión móviles que suman **4.250 kg**.

Datos: poder calorífico del amoniaco **22 MJ/kg**; Ci = Ra = 1 para el almacén de amoniaco. Indicaciones de peligro del amoniaco: H221 (gas inflamable), H280, H314, **H331** (tóxico por inhalación) y H410.`,
      q: [
        { n: '1', pts: '1', p: 'Carga de fuego del recinto de producción y almacenamiento.', s: `**Qs ≈ 1.040 MJ/m² → riesgo intrínseco medio 3.**

- **Método.** RSCIEI (RD 2267/2004), anexo I, apartado 3.2.2: se suman la parte de producción (qs · S · Ci) y la de almacenamiento (qv · h · s · Ci), se multiplica por Ra y se divide por la superficie.
- **Valores** de la tabla 1.2:
  - «Textiles, apresto» (fabricación): **qs = 300 MJ/m²**, Ra = 1,0.
  - «Textiles» (almacenamiento): **qv = 1.000 MJ/m³**, Ra = 2,0.
- **Ci = 1,0** (tabla 1.1): los textiles son sólidos que empiezan a arder por encima de 200 °C.
- **Ra = 2,0.** Se toma el de la actividad de mayor riesgo si ocupa al menos el 10 % de la superficie. El almacén ocupa 250/750 = 33 %.
- **Cálculo:**
  - Producción: 300 × 500 × 1 = 150.000 MJ.
  - Almacenamiento: 1.000 × 3 × 80 × 1 = 240.000 MJ.
  - Qs = (150.000 + 240.000) × 2,0 / 750 = **1.040 MJ/m²**.
- **Tabla 1.3:** entre 850 y 1.275 MJ/m² es **medio 3**.` },
        { n: '2', pts: '1', p: 'Instalaciones contra incendios necesarias en el almacén de amoniaco.', s: `Al ser gas en botellas a presión móviles, manda la **ITC MIE APQ-5** (RD 656/2017), «Almacenamiento de gases en recipientes a presión móviles».

**1. Categoría del almacén** (APQ-5, art. 3, tabla I):
- Por toxicidad, fila amoniaco (H331): más de 2.500 kg es **categoría 5**. Aquí hay 4.250 kg.
- Por inflamabilidad (H221), en Nm³: 4.250 kg / 0,76 kg/Nm³ ≈ **5.590 Nm³**, más de 3.000 Nm³, también **categoría 5**.

**2. Dotación para categoría 5** (APQ-5, art. 6, tabla VI y sus notas):
- **Extintores (nota 10):** 288B por cada 1.000 Nm³ de gas inflamable, como mínimo 5 extintores de 144B cada uno. 5,59 × 288 ≈ **1.610B**, por ejemplo **12 extintores de 144B**. El agente debe ser compatible con el amoniaco.
- **BIE (nota 11):** nº = 2 + (Q − 2.000)/2.000, redondeando hacia arriba. 2 + (5.590 − 2.000)/2.000 = 3,8, así que **4 BIE**.
- **Pulsadores** de alarma manual y **alumbrado de emergencia** (nota 9).
- Agua suficiente para **enfriar los recipientes** (art. 5).

**3. Por el RSCIEI:**
- El almacén es un sector de 100 m² con Qs = 4.250 × 22 × 1 × 1 / 100 = **935 MJ/m²**, riesgo **medio 3**.
- Por su tamaño solo le exige **extintores**. Las BIE del RSCIEI empiezan en 1.000 m² para el tipo C.` },
        { n: '3', pts: '2', p: 'El industrial solo puede instalar **tres BIE como máximo**. ¿Puede hacerlo manteniendo la capacidad de almacenamiento? Justifícalo solo con la protección contra incendios. Si se puede, ¿cuál es la instalación resultante?', s: `**Sí, bajando el almacén a categoría 4. No hace falta reducir los kilos.**
- En categoría 5 hacen falta 4 BIE (pregunta anterior), así que tal cual no se puede.
- La APQ-5 permite **reducir la categoría** (art. 7 y tabla VII). Para el amoniaco y otros tóxicos (art. 7.2): se puede bajar a la categoría inmediatamente inferior si se aplican **medidas correctoras eficaces, debidamente justificadas**, con **informe favorable de un organismo de control** y **autorización** de la Administración.
- Medidas típicas, las de nivel 1 o 2 del art. 7:
  - sistema fijo de agua pulverizada;
  - muros cortafuegos EI-240 o EI-360;
  - detección automática;
  - vigilancia permanente;
  - red de agua contra incendios reforzada.

**Instalación resultante, categoría 4** (tabla VI):
- **2 BIE** (cumple el máximo de 3);
- **5 extintores de eficacia 144B**;
- pulsadores de alarma y alumbrado de emergencia;
- más las **medidas correctoras** con las que se ha justificado la reducción.` },
        { n: '4', pts: '1', p: 'Nivel de riesgo intrínseco del establecimiento, contando solo los dos recintos, y si cumple la superficie máxima de cada sector.', s: `**Nivel medio 3. Las superficies cumplen.**

- **Configuración:** el establecimiento ocupa un edificio a más de 3 m de cualquier otro, así que es **tipo C** (RSCIEI, anexo I, apartado 2.1).
- **Riesgo del edificio** (anexo I, apartado 3.3): es la media de cada sector ponderada por su superficie.
  - Qe = (1.040 × 750 + 935 × 100) / (750 + 100) = 873.500 / 850 ≈ **1.028 MJ/m²**.
  - Tabla 1.3: es **riesgo medio 3**.
- **Superficie máxima por sector** (anexo II, tabla 2.1): en tipo C y riesgo medio 3 son **5.000 m²**.
  - Recinto textil: 750 m², cumple.
  - Almacén de amoniaco: 100 m², cumple.

⚠️ En el RD 164/2025 vigente, comprueba los valores de las tablas, por si han cambiado.` },
      ],
    },
    {
      t: 'Supuesto 4 · Punto de recarga de coche eléctrico en una vivienda unifamiliar',
      e: `Punto de recarga en una **vivienda unifamiliar** con garaje cerrado de obra. Del cuadro general de mando y protección (CGMP) al cargador hay **40 m**.

- Potencia máxima admisible según el certificado de la instalación: **11.500 W** monofásica a 230 V. Potencia contratada: 5.750 W; el ICP nunca ha saltado. La línea de enlace y la acometida son suficientes.
- Vivienda de **250 m² útiles**: vestíbulo, 4 dormitorios, vestidor, cocina, salón comedor, 2 baños, cuarto de lavado, pasillos y garaje. Un jardín de 400 m² separa la casa del garaje.
- El sistema de carga (**SAVE**) integra protección contra sobreintensidades, **protección contra sobretensiones tipo 3** y **diferencial de 30 mA**. Potencia máxima del cargador **3.680 W**. **No es modo de carga 4.**
- Datos de cálculo: cos φ = 1; conductividad del cobre 58 m/(Ω·mm²); temperatura máxima del aire 40 °C.`,
      q: [
        { n: '1', pts: '0,75', p: 'Justifica si vale la potencia máxima de alimentación con la nueva línea.', s: `**No vale: hay que ampliarla.**
- Es una vivienda unifamiliar con un circuito propio desde su cuadro: **esquema 4a** (ITC-BT-52, apartado 3.1), circuito **C13**.
- En el esquema 4 la previsión de cargas se hace con **simultaneidad 1,0** entre la recarga y el resto de la vivienda (ITC-BT-52, apartado 4.3).
- La vivienda tiene 250 m², más de 160 m², así que es **electrificación elevada**: previsión mínima **9.200 W** (ITC-BT-10 e ITC-BT-25).
- Nueva previsión: 9.200 + 3.680 = **12.880 W**, más que los 11.500 W admisibles (interruptor general de 50 A).
- **Solución:** como la derivación individual es suficiente, subir el **interruptor general (IGA) a 63 A**, que da **14.490 W**, y actualizar el certificado. Si se mantuviera la previsión de 11.500 W para la casa, serían 15.180 W y haría falta un IGA mayor.
- También vale instalar una gestión de carga que limite la recarga, pero el esquema 4a no la exige.` },
        { n: '2', pts: '0,75', p: 'Esquema unifilar actualizado, identificando cada elemento.', s: `El esquema dibujado, de arriba abajo:

- **Contador** (y antes, la caja general de protección / caja de protección y medida).
- **Derivación individual** (existente).
- **CGMP de la vivienda:**
  - **IGA 2P 63 A** (antes 50 A).
  - **Protección contra sobretensiones**: transitorias **tipo 2** + permanentes, junto al origen (ITC-BT-52, apartado 6.4).
  - Diferenciales y magnetotérmicos de los circuitos de la vivienda (C1 a C12, sin cambios).
  - **Nuevo circuito C13 (recarga):** magnetotérmico **2P 16 A curva C** + diferencial **2P 30 mA clase A** (si no se aprovecha el del SAVE).
- **Línea C13:** 40 m, cable de cobre de 2 × 2,5 mm² + protección 2,5 mm², 0,6/1 kV, por fachada.
- **SAVE en el garaje:** su propio diferencial de 30 mA, su protección contra sobretensiones tipo 3 y su base o conector (modo 3).
- **Toma de tierra** de la vivienda, unida al conductor de protección del C13.` },
        { n: '3', pts: '1,5', p: 'Características técnicas de las protecciones que hay que añadir o cambiar (el cuadro tiene sitio).', s: `- **IGA:** pasa de 50 A a **63 A**, 2 polos, poder de corte mínimo 4,5 kA (ITC-BT-17). Así llega a 14.490 W (pregunta 1).
- **Magnetotérmico del C13:** **16 A**, 2 polos, curva C. Es el escalón de 3.680 W de la tabla 1 de la ITC-BT-52 (16 A → 3.680 W, una estación por circuito).
- **Diferencial:** cada punto de conexión, **30 mA** como máximo y **clase A** (ITC-BT-52, apartado 6.1). Puede ir en la instalación fija **o dentro del SAVE**. El SAVE ya lo trae: si es clase A, no hace falta otro en el cuadro. Si se pone uno en el cuadro, que sea selectivo con el del SAVE.
- **Sobretensiones** (ITC-BT-52, apartado 6.4: todos los circuitos protegidos frente a sobretensiones **temporales y transitorias**):
  - **Temporales (permanentes):** protector para hasta 440 V entre fase y neutro, en el CGMP.
  - **Transitorias:** protector **tipo 2** en el CGMP, cerca del origen. Con 40 m hasta el cargador puede hacer falta otro junto a él; el SAVE ya trae uno **tipo 3**, que debe estar **coordinado** con el del cuadro.
- **Contador secundario:** opcional en el esquema 4a (ITC-BT-52, apartado 5.5).` },
        { n: '4', pts: '1', p: 'Calcula la sección y características del cable al SAVE, que irá en superficie por una fachada de la vivienda, sin tubo y sin empotrar.', s: `**Cable de cobre 0,6/1 kV, de 2 × 2,5 mm² + 2,5 mm² de protección, del tipo RZ1-K (AS) o similar.**

1. **Intensidad:** I = P / (U · cos φ) = 3.680 / 230 = **16 A**.
2. **Caída de tensión.** ITC-BT-52, apartado 5: máximo **5 %** desde el origen del circuito hasta el punto de recarga, es decir 0,05 × 230 = 11,5 V. En monofásico:
   - S = 2 · L · I / (γ · e) = 2 × 40 × 16 / (58 × 11,5) = **1,92 mm²**, así que como mínimo 2,5 mm².
   - Comprobación con 2,5 mm²: e = 2 × 40 × 16 / (58 × 2,5) = 8,8 V, el **3,8 %** (menos del 5 %).
3. **Sección mínima:** la ITC-BT-52 pide cobre de **2,5 mm²** como mínimo. Cumple.
4. **Calentamiento:** cable directamente sobre pared (método C), 2 conductores cargados XLPE y 40 °C. Según la ITC-BT-19 / UNE-HD 60364-5-52, el de 2,5 mm² admite unos 30 A, más que 16 A, y el magnetotérmico de 16 A lo protege.
5. **Tipo de cable:**
   - En el esquema 4a el circuito lleva cables del mismo tipo que una derivación individual (ITC-BT-52, apartado 3.1 → ITC-BT-15): **no propagador del incendio y con emisión de humos y opacidad reducida**.
   - Al ir **sin tubo por fachada**, el cable tiene que tener cubierta, ser de **0,6/1 kV** y resistir los rayos UV y la intemperie (ITC-BT-30).
   - Por ejemplo **RZ1-K (AS) 0,6/1 kV 3G2,5** (fase, neutro y protección), grapado a la pared y protegido frente a golpes donde haga falta.` },
      ],
    },
  ],
});

// ───────────────────────── 27-11-2025 ─────────────────────────
P.push({
  id: 'ara-iti-2025-nov', op: 'ITI', fecha: '2025-11-27',
  titulo: 'Autoclave (equipos a presión) · cámara frigorífica · factura eléctrica 6.1TD · línea de 400 kV',
  origen: 'Gobierno de Aragón · ITI · 3er ejercicio · 27-11-2025 (turno de discapacidad) · 4 supuestos',
  url: 'https://www.aragon.es/-/ingenieros-tecnicos-industriales.-subgrupo-a2.-turno-independiente-para-personas-con-discapacidad-fisica-o-sensorial.-oferta-de-empleo-publico-2022',
  nota: 'Puntuación de cada pregunta entre paréntesis. El examen original trae el cartel de los apoyos, la ficha del aislador y el dibujo de la torre: están resumidos en el enunciado del supuesto 4.',
  casos: [
    {
      t: 'Supuesto 1 · Autoclave en una fábrica aeronáutica (equipos a presión)',
      e: `EMPRESA S.A. (Teruel) tiene un **autoclave**: **4 m³**, presión máxima de servicio **8 bar**, presión máxima admisible **10 bar**, presurizado con **vapor de agua**, de 105 a 180 °C.

En una **inspección de oficio** del Gobierno de Aragón, el funcionario revisa el expediente y encuentra:
- **Comunicación de registro** con entrada el **30-12-2024**.
- **Declaración UE** de conformidad (Directiva 2014/68/UE).
- **Certificado de empresa instaladora firmado por un Ingeniero Técnico Industrial**, que dice que la instalación cumple y es segura, con un **anexo** de descripción, cálculos y justificación.
- **Certificado de inspección periódica de nivel C** de un organismo de control, de **23-12-2024**.
- **Declaración responsable del titular**: el equipo se instaló y puso en servicio el **1-6-2017** y se ha usado de forma continua y segura.

El **27-10-2025** se inspecciona la instalación. El funcionario levanta **acta con defectos** y da **10 días para alegaciones**. Pasado el plazo sin respuesta, **incoa el procedimiento**. Pero **antes de notificarse** la resolución que acuerda el inicio y da por pasado el plazo, **entran las alegaciones** del interesado.`,
      q: [
        { n: 'a', pts: '2', p: '¿Es correcta la documentación de la comunicación de registro? Justifícalo solo con la normativa estatal.', s: `**No: es incompleta y, además, llega tarde.** Norma: **Reglamento de equipos a presión (RD 809/2021)**.

**Qué equipo es.**
- Vapor de agua: fluido del **grupo 2**.
- PS · V = 10 bar × 4.000 L = **40.000 bar·L**: **categoría IV** (RD 709/2015, anexo II, cuadro 2).

**¿Necesita proyecto?** Sí.
- Anexo II.1.b): las instalaciones que pueden subir de presión por aporte de calor, «como **autoclaves**», con presión máxima de servicio × volumen de más de **10.000** necesitan **proyecto**.
- Aquí son 8 × 4.000 = **32.000**.

**Revisión de cada documento** (anexo II.4, puesta en servicio):
- **Falta el proyecto de instalación** (anexo II.4.d), firmado por técnico titulado competente, con memoria, presupuesto y planos (anexo II.2). El «anexo» del certificado de la instaladora no es un proyecto.
- **Certificado de dirección técnica o certificado de instalación de una empresa EIP-2** (anexo II.4.a y b). Si la instalación necesita proyecto, el certificado lo firma el técnico titulado de una empresa **EIP-2** y puede sustituir al de dirección técnica si incluye lo del anexo IV. Hay que comprobar que la empresa es **EIP-2 habilitada** y que firman la empresa y su responsable técnico: no basta con que lo firme «un ITI».
- **Declaración UE de conformidad:** correcta (anexo II.4.c).
- **Certificado de nivel C:** solo se exige en **equipos usados** (anexo II.4.c). No sustituye a ningún documento de los que faltan.
- **Declaración responsable del titular:** no sustituye a la documentación. La comunidad autónoma puede cambiar la comunicación por una declaración responsable de que se tiene la documentación (art. 5.1), pero la documentación tiene que existir igualmente.

**Plazo.**
- Para poner en servicio un equipo de categorías I a IV hace falta **acreditarlo antes** ante la comunidad autónoma (art. 5.1).
- Este se puso en servicio en **2017** y se comunicó en **diciembre de 2024**: ha funcionado **siete años sin la puesta en servicio** reglamentaria.` },
        { n: 'b', pts: '2,5', p: 'Inspecciones periódicas: plazos, fechas límite, niveles y quién las hace.', s: `Norma: RD 809/2021, **art. 6** y **anexo III, tabla 1** (recipientes). Este equipo es **IV-2**: categoría IV, fluido del grupo 2.

| Nivel | Qué es | Quién | Cada |
|---|---|---|---|
| **A** | En servicio: documentación e inspección visual (anexo III.2.1) | **Empresa instaladora** de equipos a presión | **3 años** |
| **B** | Fuera de servicio: A + zonas críticas, espesores, accesorios de seguridad, ensayos no destructivos | **Organismo de control** | **6 años** |
| **C** | Fuera de servicio: B + **prueba hidrostática** o sustitutoria | **Organismo de control** | **12 años** |

**Desde cuándo.**
- Los plazos cuentan desde la **fecha de fabricación** o desde la **última inspección periódica**. Si no se conoce la fecha de fabricación, desde el certificado de instalación (art. 6.5).
- Tomando el 1-6-2017, al no darse la fecha de fabricación:
  - **A** antes del 1-6-2020;
  - **B** antes del 1-6-2023, **incumplida** porque no consta ninguna;
  - **C** antes del 1-6-2029.
- La inspección de **nivel C del 23-12-2024** incluye la B y la A, y **reinicia los plazos**. Próximas fechas límite:
  - **Nivel A:** 23-12-2027 (empresa instaladora).
  - **Nivel B:** 23-12-2030 (organismo de control).
  - **Nivel C:** 23-12-2036 (organismo de control).
- Son plazos **máximos**: el organismo de control puede acortarlos (art. 6.5).
- Las fechas de B y C se apuntan en la **placa** del equipo (art. 6.7).
- Los certificados de B y C los presenta el organismo de control a la comunidad autónoma (art. 6.6).` },
        { n: 'c', pts: '1,5', p: '¿Qué procedimiento o procedimientos puede iniciar el órgano de industria ante la situación del último párrafo? Justifícalo.', s: `- **Procedimiento sancionador.**
  - Ley 21/1992, de Industria, título V. Su **art. 31.2.b)** tipifica como **infracción grave** «la puesta en funcionamiento de instalaciones careciendo de la correspondiente autorización o inscripción registral, o sin la previa presentación de los documentos exigidos».
  - Es justo lo del autoclave, que funcionó de 2017 a 2024 sin acreditar la puesta en servicio y sin proyecto.
  - Se tramita con las especialidades del procedimiento sancionador de la **Ley 39/2015** (arts. 63, 64, 85, 89 y 90) y los principios de la **Ley 40/2015** (arts. 25 a 31).
- **Requerimiento de subsanación o de adecuación a la norma.**
  - Ley 21/1992, art. 10.1: las instalaciones deben ajustarse a los reglamentos.
  - Se requiere al titular que presente el proyecto y el certificado correctos, y que corrija los defectos del acta.
- **Paralización y medidas provisionales.** Si los defectos suponen **riesgo grave e inminente**:
  - la Administración puede acordar la **paralización temporal** de la instalación (Ley 21/1992, art. 10.2; RD 809/2021, art. 6.10);
  - y adoptar **medidas provisionales** (Ley 39/2015, art. 56).

El acta con plazo de alegaciones previo funciona como **actuaciones previas** (Ley 39/2015, art. 55) antes de iniciar el procedimiento.` },
        { n: 'd', pts: '1,5', p: '¿Hay que tener en cuenta las alegaciones presentadas fuera de plazo? Justifícalo.', s: `**Sí.**
- **Ley 39/2015, art. 73.3:** a quien no cumple un trámite en plazo «se le podrá declarar decaído en su derecho al trámite correspondiente. No obstante, **se admitirá la actuación del interesado y producirá sus efectos legales, si se produjera antes o dentro del día que se notifique la resolución en la que se tenga por transcurrido el plazo**».
- Las alegaciones entraron **antes** de notificarse la resolución que daba por pasado el plazo. Por tanto se admiten, **producen sus efectos** y hay que valorarlas.
- Además, el art. 76.1 de la misma ley permite alegar en cualquier momento antes del trámite de audiencia.` },
      ],
    },
    {
      t: 'Supuesto 2 · Cámara frigorífica con R-134a en una planta química',
      e: `En una planta de procesamiento de productos químicos se proyecta una **cámara frigorífica de 25,2 m³** con **R-134a** (tetrafluoretano). La cámara está en la **planta calle**. Solo los **compresores, recipientes y condensadores** están **al aire libre**. **No** es un sistema herméticamente sellado.

Determina y razona cada concepto.`,
      q: [
        { n: 'a', pts: '1,5', p: 'Clasificación del local según su accesibilidad.', s: `**Categoría C, de acceso autorizado.**
- RSIF (RD 552/2019), **art. 7.1.c)**: locales a los que solo entran personas autorizadas que conocen las precauciones de seguridad generales y específicas, y donde se fabrican, procesan o almacenan materiales o productos.
- Una planta de procesamiento químico es eso.
- Ojo: el último párrafo del art. 7 dice que **las cámaras frigoríficas no se consideran locales** a efectos de la carga máxima. Lo que se clasifica es el local donde está el sistema, es decir, la planta.` },
        { n: 'b', pts: '1,5', p: 'Tipo de emplazamiento.', s: `**Tipo 2.**
- RSIF, **art. 6.2**: compresores, recipientes y condensadores en sala de máquinas o **al aire libre**; enfriadores (evaporadores), tuberías y válvulas en espacios ocupados.
- Aquí el evaporador está en la cámara, dentro de la planta, y el resto fuera.` },
        { n: 'c', pts: '0,75', p: 'Categoría de toxicidad.', s: `**A (baja toxicidad).**
- El R-134a es **A1** (IF-02, apéndice 1, tabla A).
- La primera letra es la toxicidad (IF-04, apéndice 2, apartado b).` },
        { n: 'd', pts: '0,75', p: 'Límite de toxicidad.', s: `**0,25 kg/m³.**
- IF-04, apéndice 2, apartado b: se toma el **mayor** entre el límite práctico y el ATEL/ODL de la tabla A de la IF-02.
- R-134a: límite práctico **0,25** y ATEL/ODL **0,21** kg/m³, así que se toma **0,25 kg/m³**.` },
        { n: 'e', pts: '0,75', p: 'Clase de inflamabilidad.', s: `**Clase 1: no inflamable.**
- Es el «1» de A1 (IF-04, apéndice 2, apartado d).
- En la tabla A de la IF-02 aparece como «NF».` },
        { n: 'f', pts: '0,75', p: 'Límite inferior de inflamabilidad.', s: `**No tiene.** Es un refrigerante no inflamable (clase 1); en la tabla A de la IF-02 figura como «NF».` },
        { n: 'g', pts: '1,5', p: 'Carga máxima admisible.', s: `**Sin límite de carga.**
- **Por toxicidad** (IF-04, apéndice 1, tabla A): toxicidad A, local C, emplazamiento tipo 2.
  - Si estuviera en plantas superiores sin salidas de emergencia o en sótanos, el límite sería toxicidad × volumen.
  - En los demás casos, como esta **planta calle**: «**Sin límites de carga**».
  - La nota (a) recuerda que, para lo que está al aire libre, hay que respetar el apartado 3.3.2 de la IF-04.
- **Por inflamabilidad:** no se aplica, porque es clase 1 (IF-04, apéndice 2, apartado f).
- Por eso no hay que calcular nada con el volumen de la cámara. Además, el art. 7 dice que las cámaras no cuentan como local para la carga máxima.
- Si te pidieran el dato «toxicidad × volumen» por comparar: 0,25 × 25,2 = 6,3 kg. Aquí no es el límite que se aplica.` },
      ],
    },
    {
      t: 'Supuesto 3 · Revisión de una factura eléctrica 6.1TD (julio de 2025)',
      e: `Te piden revisar una factura del edificio de tu Dirección General con cargos por **excesos de potencia** y por **energía reactiva**.

- Periodo: **1 al 31 de julio de 2025**. Tarifa **6.1TD**. Potencia contratada P1 = … = P6 = **500 kW**.
- Cuartos de hora por encima de 500 kW:
  - P1, **lunes 7-7-2025** a las 12:00: **540 kW**;
  - P1, **martes 8-7-2025** a las 12:30: **530 kW**;
  - P6, **domingo 13-7-2025** a las 14:00: **550 kW**.
- Cobrado por excesos de potencia: **333,29 €**.
- Cobrado por reactiva: P1 = **29,09 €**; P2 a P5 = 0 €; **P6 = 209,85 €**.

| Periodo | P1 | P2 | P3 | P4 | P5 | P6 |
|---|---|---|---|---|---|---|
| Activa (kWh) | 10.000 | 16.000 | 0 | 0 | 0 | 15.000 |
| Reactiva (kVArh) | 4.000 | 5.000 | 0 | 0 | 0 | 12.000 |

Los precios están en la resolución de peajes de acceso vigente en la fecha de los consumos.`,
      q: [
        { n: 'a', pts: '1,75', p: 'Fórmula para calcular el importe del exceso de potencia, y su legislación.', s: `**Legislación**
- **Circular 3/2020 de la CNMC** (metodología de los peajes de transporte y distribución), **art. 9.4.b)**, en la redacción de la **Circular 1/2025**, aplicable desde el 1-4-2025.
- **Precios:** Resolución de la CNMC de 4-12-2024 (peajes de 2025), con el **anexo II** sustituido por la **Resolución de 6-3-2025**, con efectos desde el 1-4-2025.

**Tipo de punto de medida**
- Con 500 kW contratados es **tipo 2**: 450 kW o más (Reglamento de puntos de medida, RD 1110/2007).
- Le toca la fórmula de los tipos 1, 2 y 3, que trabaja con **cuartos de hora**:

**F_PD = Σ (p = 1 a 6) tep_p × √( Σ_j (Pd_j − Pc_p)² )**

- **tep_p:** precio del exceso de potencia del periodo p, en €/kW.
- **Pd_j:** potencia demandada en cada cuarto de hora j del periodo p en que se pasa de la contratada.
- **Pc_p:** potencia contratada en el periodo p.` },
        { n: 'b', pts: '2', p: 'Calcula el exceso de potencia a pagar y su importe. ¿Es correcto lo cobrado?', s: `**Hay que pagar 167,09 €. Lo cobrado (333,29 €) no es correcto.**

**Precios de 6.1TD desde el 1-4-2025** (Resolución de 6-3-2025):
- tep P1 = **3,332942 €/kW**;
- tep P6 = **0,008771 €/kW**.

**Periodos.** Julio es temporada alta en la península.
- Lunes y martes a las 12:00–12:30 caen en **P1**.
- El domingo, todo el día es **P6**.

**Cálculo:**
- **P1:** excesos de 40 kW y 30 kW. √(40² + 30²) = **50 kW**. 50 × 3,332942 = **166,65 €**.
- **P6:** exceso de 50 kW. √(50²) = **50 kW**. 50 × 0,008771 = **0,44 €**.
- **Total: 167,09 €.**

**El error de la factura:** 333,29 € es (50 + 50) × 3,332942. Se aplicó **el precio de P1 también al exceso del domingo**, que es P6 y apenas cuesta. Hay que reclamar **166,20 €**.` },
        { n: 'c', pts: '1,75', p: 'Método para calcular el importe del exceso de energía reactiva, y su legislación.', s: `**Legislación**
- **Circular 3/2020 de la CNMC, art. 9.5.**
- Precios: **anexo III de la Resolución de la CNMC de 4-12-2024** (peajes de 2025).

**Método**
1. Se aplica en **todos los periodos menos el P6**, y solo si la reactiva **pasa del 33 % de la activa** del periodo. Se factura **solo el exceso**: Er − 0,33 · Ea.
2. Se calcula el **cos φ** de cada periodo: cos φ = Ea / √(Ea² + Er²), redondeado a dos decimales.
3. Precio de la reactiva **inductiva**, periodos 1 a 5:

| cos φ | €/kVArh |
|---|---|
| ≥ 0,95 | 0 |
| 0,80 ≤ cos φ < 0,95 | **0,041554** |
| < 0,80 | **0,062332** |

4. Importe = exceso (kVArh) × precio.
5. En P6 solo podría haber cargo por reactiva **capacitiva**, y su precio en 2025 es 0 €/kVArh.` },
        { n: 'd', pts: '2', p: 'Calcula el exceso de reactiva a pagar y su importe. ¿Es correcto lo cobrado?', s: `**Hay que pagar 29,09 €. Lo cobrado (238,94 €) no es correcto: sobran los 209,85 € de P6.**

| Periodo | 33 % de la activa | Reactiva | Exceso | cos φ | Precio | Importe |
|---|---|---|---|---|---|---|
| P1 | 3.300 | 4.000 | **700** | 0,93 | 0,041554 | **29,09 €** |
| P2 | 5.280 | 5.000 | 0 | 0,95 | — | 0 € |
| P3–P5 | — | 0 | 0 | — | — | 0 € |
| P6 | (no se aplica) | 12.000 | — | 0,78 | — | **0 €** |

- **P1:** correcto (29,09 €).
- **P6: incorrecto.** El término de reactiva **no se aplica en el periodo 6** (Circular 3/2020, art. 9.5). Además, la reactiva capacitiva de P6 tiene precio 0.
- **Total correcto: 29,09 €.** Hay que reclamar **209,85 €**.` },
      ],
    },
    {
      t: 'Supuesto 4 · Línea aérea de 400 kV (inspección de puesta en servicio)',
      e: `Plan de Inspección de seguridad industrial de Aragón: comprobar la línea aérea de alta tensión de **400 kV** «SET Moncayo – SET Gúdar».

- Línea **recta**, unos **200 m**, simple circuito dúplex, **3 apoyos** de suspensión metálicos de celosía, **vanos de 100 m**, sobre **campos de cultivo**, terreno **llano**.
- El **segundo apoyo** está a **23,5 m** de la arista exterior de la calzada de una carretera de la **Red de Carreteras del Estado** (vía convencional).
- Altura máxima de la torre **32 m**. Altura útil del fuste (punto de anclaje de la cadena) **HU = 26 m**, igual para las tres fases. **Flecha máxima 6 m.**
- Aislamiento: cadenas de **28 aisladores de vidrio** caperuza y vástago **U160BS**, **paso A = 170 mm** (diámetro 280 mm, línea de fuga 385 mm, 160 kN).
- Conductor LA-510 dúplex, 2 cables de tierra OPGW-48, contaminación nivel III, 745 MVA.
- **Cartel previsto en los apoyos:** un espacio para el **logotipo** de la empresa, un recuadro de **numeración del apoyo, tipo y fabricante** y un recuadro de **«señalización de tensión»**.

Responde según el **RD 223/2008** (Reglamento de líneas de alta tensión) y sus ITC.`,
      q: [
        { n: 'a', pts: '1', p: 'Categoría de la línea según su tensión nominal.', s: `**Categoría especial.**
- RD 223/2008, **art. 3**: «Categoría especial: las de tensión nominal **igual o superior a 220 kV**», además de las de menor tensión que formen parte de la red de transporte.
- Tiene 400 kV.` },
        { n: 'b', pts: '1', p: 'Tensión más elevada de la red.', s: `**Us = 420 kV.**
- Para 400 kV nominales, la tensión más elevada normalizada es **420 kV**: ITC-LAT 07, tabla 15 de distancias de aislamiento y tablas de tensiones normalizadas.
- Es la que se usa para entrar en las tablas de distancias. Para 420 kV: **Del = 2,80 m** y Dpp = 3,20 m.` },
        { n: 'c', pts: '2,5', p: '¿Se cumple la distancia mínima entre los conductores y el terreno exigida para 400 kV? (Sin contar los herrajes superior e inferior de la cadena.)', s: `**Sí: hay 15,24 m y se exigen 8,10 m.**

**Distancia exigida.** ITC-LAT 07, apartado 5.5:
- Altura mínima **Dadd + Del = 5,3 + Del**, con un mínimo de 6 m.
- Del para Us = 420 kV es **2,80 m**: 5,3 + 2,80 = **8,10 m**.
- Sobre **explotaciones agrícolas** el mínimo es 7 m. 8,10 m es mayor, así que manda 8,10 m.

**Distancia real, en el punto más bajo del vano:**
- Longitud de la cadena: 28 aisladores × 0,170 m = **4,76 m**.
- Altura del conductor en el apoyo: 26 − 4,76 = **21,24 m**.
- En el centro del vano, con la flecha máxima de 6 m y terreno llano: 21,24 − 6 = **15,24 m**.

15,24 m ≥ 8,10 m: **cumple**, con margen.` },
        { n: 'd', pts: '1,5', p: '¿El cartel de los apoyos cumple la señalización mínima exigida?', s: `**No del todo: le falta la señal de riesgo eléctrico normalizada.**
- ITC-LAT 07, **apartado 2.4.7** («Numeración, marcado y avisos de riesgo eléctrico»):
  - **Numeración** de cada apoyo, legible desde el suelo: está.
  - **Fabricante y tipo** del apoyo: están.
  - **Aviso de riesgo de peligro eléctrico.** Es solo recomendado en general, pero **obligatorio en líneas de más de 66 kV** y en zonas frecuentadas. Tiene que cumplir la normativa de señalización de seguridad: la señal triangular amarilla de riesgo eléctrico del **RD 485/1997**.
- El cartel solo trae un recuadro de «**señalización de tensión**» (el valor de la tensión). Eso no es la señal de advertencia de riesgo eléctrico normalizada.
- En una línea de 400 kV esa señal es obligatoria: hay que añadirla en todos los apoyos.` },
        { n: 'e', pts: '1,5', p: '¿Es conforme la ubicación de los apoyos respecto a la carretera?', s: `**No.**
- ITC-LAT 07, **apartado 5.7.a)**: en la Red de Carreteras del Estado, los apoyos van «preferentemente **detrás de la línea límite de edificación** y a una distancia a la arista exterior de la calzada **superior a vez y media su altura**».
- **Línea límite de edificación** en una carretera convencional del Estado: **25 m** desde la arista exterior. El apoyo está a 23,5 m: **por delante** de esa línea.
- **Vez y media la altura:** 1,5 × 32 m = **48 m**. 23,5 m < 48 m: **no cumple**.
- Además, al estar dentro de la **zona de afección**, 50 m en carreteras convencionales del Estado, necesita **autorización** del Ministerio (apartado 5.7.c).
- Solo cabría a menor distancia por circunstancias topográficas excepcionales, justificadas y aprobadas (apartado 5.7.d). En un terreno llano de cultivo no se dan.` },
      ],
    },
  ],
});

for (const p of P) {
  for (const c of p.casos) for (const q of c.q) for (const k of ['n', 'pts', 'p', 's']) if (!q[k]) throw new Error(`${p.id} ${c.t} ${q.n}: falta ${k}`);
  fs.writeFileSync(path.join(DIR, p.id + '.json'), JSON.stringify(p, null, 1) + '\n');
  console.log(p.id, p.casos.length, 'supuestos,', p.casos.reduce((s, c) => s + c.q.length, 0), 'preguntas');
}
