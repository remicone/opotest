---
titulo: Electricidad y Reglamento de Baja Tensión (REBT)
temas: Electricidad; Electricidad (REBT); Electrotecnia; Supuesto · Electricidad; Reglamento BT; Protecciones; Supuesto · Redes subterráneas (ITC-BT-07); Máquinas eléctricas; Líneas aéreas; Electricidad (tarifas); Automatización
---
Fórmulas básicas, aparatos de medida, protecciones, la vivienda (ITC-BT-25), la instalación de enlace, las ITC-BT que más salen, alumbrado y motores. REBT: **RD 842/2002**.

## Magnitudes y fórmulas
- **Intensidad** I (amperios): carga que pasa por unidad de tiempo, I = Q/t. **Tensión** V (voltios). **Resistencia** R (ohmios). **Potencia** P (vatios). **Energía** en kWh (1 kWh = 1.000 W durante una hora).
- **Ley de Ohm**: V = I · R; I = V / R. Ej.: 5 A × 46 Ω = 230 V.
- **Potencia**: P = V · I (resistiva). 2.300 W / 230 V = 10 A. PIA o enchufe de 16 A a 230 V: **3.680 W**. IGA para 7.360 W: 32 A.
- Resistencia de un conductor: **R = ρ · L / S** (más sección, menos resistencia; más longitud, más). Conductividad = 1/ρ.
- **Serie**: se suman (3 × 30 Ω = 90 Ω). **Paralelo**: dos iguales = la mitad (10 ‖ 10 = 5 Ω).
- Sentido real de la corriente: de − a + (electrones); convencional: de + a −. La oxidación ocurre en el **ánodo**.
- Prefijos: kilo 10³, mega 10⁶ (1 MW = 1.000.000 W).

## Corriente alterna, trifásica y factor de potencia
- Red española **230/400 V, 50 Hz**: 230 V fase-neutro y 400 V entre fases. El neutro está a 0 V (unido a tierra en el transformador).
- **Trifásica**: P = √3 · U · I · cos φ (U e I de línea). I = S / (√3 · U).
- **Triángulo de potencias**: activa P (W), reactiva Q (VAr), aparente S (VA); S² = P² + Q²; **cos φ = P / S**.
- Corregir el factor de potencia inductivo: **condensadores en paralelo** (baterías de condensadores). Baja la intensidad y las pérdidas; la **potencia activa no cambia**. Pérdidas en línea: 3 · I² · R.
- Método **Aron**: dos vatímetros para potencia trifásica de tres hilos.
- Neutro con cargas desequilibradas: lleva la corriente de desequilibrio (y los armónicos de orden 3).

## Aparatos de medida
| Aparato | Mide | Conexión |
|---|---|---|
| Amperímetro | Intensidad | **En serie** |
| Pinza amperimétrica | Intensidad sin abrir el circuito | Abrazando un conductor |
| Voltímetro | Tensión | **En paralelo** |
| Óhmetro | Resistencia | Sin tensión |
| **Megóhmetro** | Resistencia de **aislamiento** (500 V cc; mínimo 0,5 MΩ en 230/400 V) | — |
| **Telurómetro** | Resistencia de la **toma de tierra** | — |
| Vatímetro / contador | Potencia / energía | — |
| Buscapolos | Localiza la fase (no sustituye a verificar ausencia de tensión) | — |

## Protecciones
- **Magnetotérmico (PIA, IGA)**: sobrecargas (parte térmica, bimetal) y cortocircuitos (parte magnética, bobina). Curvas: **Z** 2,4-3,6 In (electrónica), **B** 3-5 In, **C** 5-10 In (uso general), **D** 10-20 In (motores).
- **Diferencial**: compara la corriente que entra y sale; protege contra **contactos indirectos** (fugas a tierra). **30 mA** = alta sensibilidad (personas); 300 mA, instalaciones. En vivienda, p. ej. 40 A / 30 mA, con intensidad asignada ≥ IGA. Botón **T** de prueba: debe saltar. **Tipo A** detecta además continuas pulsantes (electrónica); AC solo alterna.
- **Fusibles**: **gG** uso general (sobrecarga y cortocircuito), **aM** motores, **gR / aR** semiconductores.
- **Selectividad**: salta solo la protección más cercana al defecto.
- **Sobretensiones transitorias** (rayos): limitador / descargador (ITC-BT-23; categorías I a IV de tensión soportada). **Permanentes** (rotura del neutro): protector POP.
- **ICP**: limitaba la potencia a la contratada (hoy lo hace el contador inteligente). IGA independiente del ICP, de corte omnipolar.
- El conductor de protección (tierra) **nunca** lleva dispositivo de corte. El interruptor siempre corta la **fase**.
- **Clase II** (doble cuadrado): doble aislamiento, sin toma de tierra. **MBTS**: hasta 50 V ca desde fuente de seguridad.
- **IP**: 1.ª cifra sólidos 0-6 (6 = estanco al polvo; 4 = > 1 mm), 2.ª agua 0-8 (4 = salpicaduras). **IK**: impactos (IK10 = 20 J).
- **Cinco reglas de oro** (RD 614/2001): desconectar, prevenir la realimentación (bloquear), **verificar la ausencia de tensión**, poner a tierra y en cortocircuito, señalizar la zona.

## Colores, cables y canalizaciones
- **Fases**: marrón, negro, gris. **Neutro**: azul claro. **Protección**: verde-amarillo. Conductores activos: fases y neutro.
- Designación: **RV-K 0,6/1 kV** = aislamiento XLPE (R), cubierta PVC (V), flexible (K). **RZ1-K (AS)**: libre de halógenos, para pública concurrencia. Interior de vivienda: cobre 450/750 V.
- Tubo empotrado para 3 × 2,5 mm²: **20 mm** (ITC-BT-21). Tubos enterrados: 450 N, 750 N en suelos pedregosos o con cargas.
- Empalmes solo en **cajas de registro** con bornes o regletas, nunca dentro del tubo. Regleta que se calienta: apriete flojo o sobrecarga. Regletas en cascada: evitar.
- Sección de línea: comprobar **calentamiento** (intensidad admisible) y **caída de tensión**.

## Vivienda: previsión y circuitos
- Grado **básico**: **5.750 W** a 230 V (IGA 25 A). **Elevado**: **9.200 W** (40 A). Locales y oficinas: 100 W/m², mínimo 3.450 W. Coeficiente de simultaneidad: 10 viviendas → 8,5.
| Circuito | Uso | Sección | PIA |
|---|---|---|---|
| C1 | Iluminación | 1,5 mm² | 10 A |
| C2 | Tomas de uso general y frigorífico | 2,5 mm² | 16 A |
| C3 | Cocina y horno | 6 mm² | 25 A |
| C4 | Lavadora, lavavajillas y termo | 4 mm² | 20 A |
| C5 | Baño y tomas de cocina | 2,5 mm² | 16 A |
- Cuadro general: IGA, diferencial(es) y PIA de cada circuito, a la entrada de la vivienda.
- **Baños (ITC-BT-27)**: volumen 0 interior de bañera o ducha (solo MBTS 12 V); volumen 1 hasta **2,25 m** de altura; volumen 2 a 0,6 m más.
- Encender desde 2 puntos: **dos conmutadores**; desde 3 o más: conmutadores en los extremos y **de cruce** en medio. **Telerruptor**: relé que cambia con cada pulsación. **Crepuscular**: según la luz. **Horario**: a horas fijas. **Detector de presencia**.
- Caída de tensión en vivienda: **3 %** en cualquier circuito; resto de interiores 3 % alumbrado y 5 % otros usos; con transformador propio 4,5 % y 6,5 %.

## Instalación de enlace
- **Acometida** (ITC-BT-11): de la red a la **CGP**; es de la compañía distribuidora.
- **CGP** (ITC-BT-13): fusibles de las fases y borne del neutro. Equipos de medida entre **0,7 y 1,8 m**.
- **LGA** (ITC-BT-14): de la CGP a la centralización de contadores; mínimo **10 mm² Cu o 16 mm² Al**; caída 0,5 % (contadores concentrados) o 1 %.
- **Derivación individual** (ITC-BT-15): mínimo **6 mm² Cu**, más hilo de mando rojo de 1,5 mm²; caída 0,5 %, 1 % o **1,5 %** (un solo usuario).
- ITC-BT-12: esquemas de enlace. ITC-BT-16: contadores. ITC-BT-17: IGA y cuadros.

## Tierras y esquemas de conexión
- Esquemas (ITC-BT-08): **TT** (neutro a tierra y masas a una tierra propia: lo normal en vivienda), **TN** (C, S, C-S: masas al neutro), **IT** (neutro aislado o por impedancia; no corta al primer defecto, vigilante de aislamiento; mejor no distribuir neutro). El «IN» no existe.
- Protección en TT: **Ra · Ia ≤ U**, con U = **50 V** en general y **24 V** en locales húmedos o conductores.
- Electrodos (ITC-BT-18): picas, placas, conductores enterrados, **armaduras de hormigón no pretensadas**. Conductor de tierra de cobre desnudo enterrado: **25 mm²** (16 mm² si está protegido contra la corrosión).
- Conductor de protección: igual a la fase hasta 16 mm²; 16 mm² de 16 a 35; la mitad por encima.
- Revisar las tierras **cada año, en la época más seca**.

## ITC-BT más preguntadas
| ITC | Trata de |
|---|---|
| 01 / 02 | Terminología / normas UNE |
| 04 | Documentación y puesta en servicio (proyecto en viviendas y locales > 100 kW por CGP) |
| 05 | Verificaciones e inspecciones (periódicas **cada 5 años** en pública concurrencia, industria > 100 kW…) |
| 06 / 07 | Redes **aéreas** / **subterráneas** de distribución |
| 08 | Esquemas de conexión (TT, TN, IT) |
| 09 | **Alumbrado exterior** (caída 3 %, luminarias clase II, tierra ≤ 30 Ω) |
| 10 | Previsión de cargas |
| 18 | Puesta a tierra |
| 19 | Instalaciones interiores: prescripciones generales |
| 21 | Tubos y canales |
| 23 | Sobretensiones |
| 24 | Contactos directos e indirectos |
| 25 / 26 / 27 | Viviendas: circuitos / instalación / baños |
| 28 | **Pública concurrencia** (alumbrado de emergencia, suministro de socorro 15 %, reserva 25 %) |
| 29 | Riesgo de incendio o explosión (gases: zonas 0, 1, 2; polvo: zonas 20, 21, 22) |
| 30 | Locales húmedos (IPX1) y mojados (IPX4) |
| 31 | Piscinas y fuentes (zona 0: IPX8) |
| 33 / 34 | Obras / ferias y stands |
| 36 | Muy baja tensión |
| 38 | Quirófanos (IT médico) |
| 40 | Instalaciones generadoras |
| 44 | Receptores de alumbrado (descarga: 1,8 × potencia; luminarias colgadas hasta 5 kg) |
| 47 | Motores (125 % de la intensidad a plena carga) |
| 49 | Instalaciones en muebles (0,75 mm²) |
| 52 | Recarga de vehículos eléctricos |
- **Baja tensión** (art. 3): hasta **1.000 V ca y 1.500 V cc**. Tensión usual 50-500 V; muy baja ≤ 50 V.
- Servicios de seguridad: sin corte 0 s; corte muy breve ≤ 0,15 s; corte breve ≤ **0,5 s**; corte largo > 0,5 s. Suministros complementarios: socorro, reserva, duplicado.
- **Redes subterráneas (ITC-BT-07)**: cables **0,6/1 kV**, Cu o Al; enterrados a **0,6 m en aceras y 0,8 m en calzadas**; neutro mínimo de 16 mm² con fases de 25 mm². Redes aéreas (ITC-BT-06): conductores aislados de 16 mm² mínimo; cables posados a 2,5 m del suelo.
- Otras normas: alta tensión RD 223/2008 (líneas) y RD 337/2014 (subestaciones); **autoconsumo RD 244/2019**; peajes Circular 3/2020 CNMC (2.0TD: BT hasta 15 kW).

## Alumbrado y lámparas
- **Fluorescente**: vapor de **mercurio a baja presión**. **Cebador**: da el impulso para el encendido. **Balasto (reactancia)**: limita la corriente (las lámparas de descarga tienen impedancia negativa). **Condensador**: corrige el factor de potencia. Montaje dúo: evita el efecto estroboscópico. Casquillo de tubo T8: **G13**. Parpadea: cebador o tubo. Zumbido: reactancia floja.
- **Balasto electrónico**: alta frecuencia, sirve para varios tubos; inconveniente, armónicos.
- Vapor de mercurio: mayor presión que el fluorescente; buena vida media. Sodio (VSAP/VSBP): con arrancador.
- **LED**: 80-100 lm/W (incandescente 12-15); lleva **driver**. **Halógena**: no tocar el cuarzo con los dedos. Casquillos Edison E27 y E14.
- Fluorescentes y bajo consumo llevan mercurio: al **punto limpio** (RAEE).

## Máquinas eléctricas
- **Contactor**: electroimán que abre y cierra circuitos de potencia a distancia. **Relé térmico**: protege el motor contra **sobrecargas**.
- Motor trifásico: intercambiar **dos fases** invierte el giro. Velocidad de sincronismo n = 60 · f / p: 3.000, 1.500, 1.000, 750 rpm. Arranque estrella-triángulo (la tensión mayor de la placa es en estrella). En red monofásica: condensador (Steinmetz).
- Motor **serie** de continua: gran intensidad en el arranque y se **embala** sin carga. Máquina de continua reversible (motor o generador); la dinamo genera alterna en las espiras.
- **Transformador**: ensayo de vacío → pérdidas en el **hierro**; de cortocircuito → pérdidas en el cobre. **Buchholz**: detecta gases por defectos internos. El autotransformador no aísla. Nunca abrir el secundario de un transformador de intensidad: puentearlo.
- **Baterías**: ciclos de vida; el calor acorta su vida; el regulador evita sobrecargas y descargas profundas.
- **Par motor**: M = F · r (N·m); P = M · ω. Pérdidas que dependen de la carga: en el **cobre** (efecto Joule); las del hierro son casi fijas.
- **Dinamo serie**: inestable (la tensión depende de la carga). **Motor síncrono**: par de arranque **nulo** (necesita ayuda para arrancar). Expansión polar variable: onda de f.e.m. senoidal.

## Líneas aéreas, tarifas y automatización
- **Flecha** de un vano: f ≈ p · a² / (8 · T): inversamente proporcional a la **tensión horizontal**. Apoyos con forro **antiescalo** en zonas de pública concurrencia.
- Cable **RZ 0,6/1 kV 3×95 Al/54,6 Alm**: trenzado en haz, tres fases de aluminio de 95 mm² y neutro fiador de almelec.
- Peajes de acceso (Circular CNMC 3/2020): 2.0TD hasta 15 kW, **3.0TD** baja tensión de más de 15 kW, 6.xTD alta tensión.
- Gestión técnica de edificios: protocolos **Modbus, BACnet, LON**, KNX.
