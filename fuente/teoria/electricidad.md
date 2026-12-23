---
titulo: Electricidad y Reglamento de Baja Tensión (REBT)
temas: Electricidad; Electricidad (REBT); Supuesto · Cuadros de distribución (ITC-BT-17/28); Electrotecnia; Supuesto · Electricidad; Reglamento BT; Protecciones; Supuesto · Redes subterráneas (ITC-BT-07); Máquinas eléctricas; Líneas aéreas; Electricidad (tarifas); Automatización
---
De lo básico (qué es la corriente y cómo se calcula) a lo que pide el reglamento. El REBT es el **RD 842/2002**: un reglamento corto más las instrucciones técnicas complementarias, las **ITC-BT**, que son las que traen los números.

## Magnitudes y unidades
- **Intensidad (I)**: cantidad de electricidad (carga) que pasa por un conductor en un tiempo determinado. I = Q / t. {#m-int}
- La intensidad se mide en **amperios (A)**; un amperio es un culombio por segundo. {#m-amp}
- **Tensión (V)**: diferencia de potencial entre dos puntos, lo que «empuja» a la corriente. Se mide en **voltios**. {#m-volt}
- Prefijos: **kilo = 1.000** (1 kV = 1.000 voltios) y **mega = 1.000.000** (1 MW = 1.000.000 W). {#m-pref}
- **Sentido de la corriente**: el **real** es el de los electrones, de negativo a positivo; el **convencional**, el de los esquemas, va de positivo a negativo. {#m-sentido}
- **Energía**: potencia por tiempo. Es el trabajo desarrollado y se expresa en **kilovatios hora (kWh)**. El vatio mide potencia, no energía. {#m-energia}
- **1 kWh** es lo que gasta un aparato de **1.000 W funcionando durante una hora**. Uno de 1.000 W en 3 horas gasta **3 kWh**. {#m-kwh}
- **Resistencia (R)**: dificultad que opone un conductor al paso de la corriente, en ohmios. **R = ρ · L / S**: es mayor cuanto más **largo** es el conductor (proporcional a la longitud) y menor cuanto más **sección** tiene (inversamente proporcional). Al aumentar la sección, la resistencia baja. {#m-res}
- **Conductividad** (γ): es lo contrario (la inversa) de la **resistividad** (ρ). γ = 1 / ρ; en el cobre, unos 56 m/Ω·mm². {#m-cond}

## Leyes y cálculos
- **Ley de Ohm**: V = I · R, y de ahí **I = V / R** y R = V / I. {#l-ohm}
  - Ejemplo: 5 A por una resistencia de 46 Ω → V = 5 × 46 = **230 V**.
- **Potencia** (continua o cargas resistivas): **P = V × I**, y de ahí I = P / V. {#l-pot}
  - Calefactor de 2.300 W a 230 V → **10 A** (y al revés: 10 A a 230 V = **2.300 W**).
  - Receptor de 3 kW a 230 V con cos φ = 1 → **13 A**.
- **Cuánto aguanta un enchufe o un PIA de 16 A a 230 V**: 230 × 16 = **3.680 W**. {#l-3680}
- **IGA para 7.360 W a 230 V**: 7.360 / 230 = **32 A**. {#l-32a}
- **Potencia nominal de un receptor**: la que consume conectado a su tensión nominal. Una bombilla de 60 W a 230 V consume una potencia de **60 W**. {#l-nominal}
- **Resistencias en serie**: se suman. Tres de 30 Ω → **90 Ω**. {#l-serie}
- **Resistencias en paralelo**: 1/R = 1/R₁ + 1/R₂. Dos iguales dan la mitad (10 y 10 → **5 Ω**); dos distintas, producto entre suma (6 y 3 → 18/9 = **2 Ω**). {#l-paralelo}
- **Lámparas en serie y en paralelo**: si se funde una lámpara en **serie**, se abre toda esa rama y se apagan las dos; las que están en **paralelo** siguen encendidas. Con A y B (30 W) en serie y C (50 W) en paralelo, si se funde A solo consume C: **50 W**. {#l-rama}
- **Caída de tensión**: monofásica **e = 2 · L · I · cos φ / (γ · S)**; trifásica e = √3 · L · I · cos φ / (γ · S). Entre dos extremos alimentados a la misma tensión, la diferencia es **nula**: la caída se produce de cada extremo a la carga. {#l-cdt}
- **Cómo se elige la sección de una línea**: con dos criterios, el **calentamiento del conductor** (intensidad admisible) y la **caída de tensión**; manda el más exigente y se coge la sección comercial superior. En líneas largas manda la caída. Ejemplo: 15.600 W trifásicos a 300 m dan unos 25 A, poco para el calentamiento, pero por caída salen **25 mm²**. {#l-seccion}
- **Intensidad de cortocircuito al final de una línea** (Guía BT, anexo 3): Icc ≈ 0,8 · U / R, con R la resistencia de los dos conductores (ida y vuelta). 300 m de 25 mm² con ρ = 0,018 → R ≈ 0,43 Ω, y sale del orden de **747 A**. {#l-icc}

## Corriente alterna, trifásica y factor de potencia
- **Frecuencia** de la red en España y en Europa (art. 4 REBT): **50 Hz**. {#a-50}
- **Red de cuatro conductores** (tres fases y neutro): **230 V entre fase y neutro** y 400 V entre fases. {#a-230}
- **Red de tres conductores** (sin neutro): **230 voltios entre fases**. Es la trampa del art. 4: con tres conductores no son 400. {#a-3cond}
- **Tensión del neutro**: está unido a tierra en el transformador, así que es de **cero voltios**. Aun así se trata como conductor activo. {#a-neutro0}
- **Neutro en trifásica**: con cargas equilibradas casi no lleva corriente; con cargas desequilibradas **transporta la corriente de desequilibrio entre fases** (y los armónicos de orden 3, que se suman en él). {#a-deseq}
- **Estrella y triángulo**: en estrella, la tensión de línea es **√3 veces la de fase** (400 = √3 × 230); en triángulo son iguales. {#a-raiz3}
- **Potencia activa trifásica**: **P = √3 · U · I · cos φ**, con U la tensión de línea. {#a-ptri}
  - Motor de 11 kW, 400 V, cos φ 0,85 y rendimiento 0,9: absorbe 11/0,9 = 12,2 kW → I ≈ **21 A**.
- **Intensidad de línea a partir de la aparente**: **I = S / (√3 · U)**. {#a-itri}
  - Transformador de 630 kVA a 400 V → **909 A**.
  - S = 17,5 kVA a 400 V → **25,26 A**; con cos φ = 0,95 (S = 11,05 kVA) → **15,95 A**.
- **Triángulo de potencias**: lo forman la potencia **aparente** (S), la **activa** (P) y la **reactiva** (Q). S² = P² + Q². {#a-triang}
- **Unidades**: la activa se mide en **W**, la reactiva en **var** (voltamperios reactivos) y la aparente en **VA**. {#a-unid}
- **Factor de potencia**: relación entre la **potencia activa y la aparente**, cos φ = P / S; es el **coseno del ángulo de desfase entre tensión e intensidad**. {#a-fp}
  - De ahí S = P / cos φ: 10,5 kW con cos φ 0,6 → **17,5 kVA**.
- **Corregir el factor de potencia** (inductivo, por motores y reactancias): con **condensadores en paralelo**, que **compensan la energía reactiva inductiva**. Bajan la intensidad, las pérdidas y la penalización. {#a-cond}
- Al corregir el factor de potencia, la potencia **activa permanece constante**: solo cambian la reactiva y la aparente. {#a-activa}
- **Batería de condensadores necesaria**: **Qc = P · (tg φ1 − tg φ2)**, con φ1 el ángulo inicial y φ2 el deseado. {#a-qc}
- **Pérdidas en una línea trifásica**: **P = 3 · I² · R**. Con 25,26 A y 0,4 Ω por fase → **765,68 W**. Al depender del cuadrado de I, corregir el factor de potencia las reduce mucho. {#a-perd}
- **Cuándo se factura la reactiva**: en suministros de **más de 15 kW**, si el **factor de potencia es inferior al umbral** (cos φ < **0,95**). {#a-fact}
- **Método Aron**: la **conexión de dos vatímetros** mide la potencia total de una red **trifásica** de tres hilos, aunque esté desequilibrada. {#a-aron}
- **Armónicos**: los causan las **cargas no lineales** (electrónica de potencia, variadores, LED, fuentes conmutadas). Calientan el neutro y los transformadores; se corrigen con filtros. {#a-arm}

## Aparatos de medida
| Aparato | Mide | Cómo se usa |
|---|---|---|
| Amperímetro | Intensidad | **En serie** con la carga: toda la corriente pasa por él (igual un polímetro en amperios) | {#i-amp}
| Voltímetro | Tensión | **En paralelo**, entre los dos puntos | {#i-volt}
| Pinza amperimétrica | Intensidad | Abraza el cable: **sin intercalar un amperímetro en el circuito** ni abrirlo | {#i-pinza}
| Óhmetro | **Resistencia eléctrica** | Siempre sin tensión | {#i-ohm}
| Megóhmetro (medidor de aislamiento) | **Resistencia de aislamiento** | Con 500 V en corriente continua en instalaciones de hasta 500 V | {#i-mega}
| Telurómetro | **Resistencia de la toma de tierra** | Con picas auxiliares clavadas en el terreno | {#i-teluro}
| Destornillador buscapolos | Localiza la **fase** de un enchufe de forma rápida | No basta para dar por buena la ausencia de tensión | {#i-busca}
- **Aislamiento mínimo** (ITC-BT-19): en una instalación de 230/400 V, medido a 500 V en continua, **0,5 MΩ**. En MBTS, 250 V y 0,25 MΩ. {#i-aisl}
- **Rigidez dieléctrica** (ITC-BT-19): se ensaya con una **tensión a frecuencia industrial** (50 Hz) de 2U + 1.000 V, **al menos 1.500 V**. No confundir con el aislamiento, que se mide en corriente continua. {#i-rig}
- **Transformador de intensidad (TI)** de un equipo de medida indirecta: antes de quitarlo con tensión hay que **puentear (cortocircuitar) su secundario**. Si se abre con corriente en el primario aparecen sobretensiones peligrosas. {#i-ti}

## Protecciones
- **Magnetotérmico** (PIA, IGA): protege contra **sobrecargas y cortocircuitos**. La parte térmica (bimetal) actúa por sobrecarga y la magnética (bobina), por cortocircuito. {#p-magn}
  - Si salta nada más rearmarlo, hay **un cortocircuito o una sobrecarga en ese circuito**.
- **Contra sobreintensidades** protegen todos los magnetotérmicos: el **IGA, el ICP y los PIA**. El diferencial, no. {#p-sobre}
- **Diferencial**: compara la corriente que entra con la que sale y corta si hay **fuga a tierra**. Protege contra **contactos indirectos** (tocar una masa que se ha puesto en tensión por un defecto). {#p-dif}
  - Si salta al conectar un aparato, tiene una **derivación a tierra (fuga)**.
- **Sensibilidad** del diferencial de vivienda: **30 mA (0,03 A)**, alta sensibilidad, para personas; el típico es de **40 A y 0,03 A**. Los de 300 mA protegen contra incendios, no a las personas. {#p-30}
- La **intensidad asignada** del diferencial debe ser **superior o igual a la del IGA**, porque él no se protege de las sobrecargas. {#p-difiga}
- **Botón de prueba «T»**: simula una fuga; el diferencial debe **dispararse**. Si no salta, hay que cambiarlo. {#p-test}
- **Tipos de diferencial**: AC, solo alterna; **A, además corrientes alternas con componentes continuas pulsantes** (electrónica); B, también continua lisa. {#p-tipoa}
- **Curvas de disparo magnético**: **Z**, entre 2,4 y 3,6 In (**circuitos electrónicos**); **B**, entre 3 y 5 In; **C**, entre **5 y 10 veces In** (uso general); **D**, entre 10 y 20 In (motores). {#p-curvas}
- **Poder de corte**: la **máxima intensidad de cortocircuito que un interruptor es capaz de interrumpir**. Debe ser al menos la de cortocircuito prevista en ese punto. {#p-pdc}
- **Selectividad**: ante un defecto dispara **solo la protección más próxima aguas arriba**, de modo que **solo se aísla la parte afectada** y el resto sigue funcionando. {#p-selec}
- **Fusible gG**: uso general, contra **sobrecargas y cortocircuitos**. **aM**: motores, solo cortocircuitos. {#p-gg}
- **Fusible gR** (y aR): ultrarrápido, para la protección de **semiconductores**. {#p-gr}
- **Sobretensiones transitorias** (rayos, maniobras): **limitador o descargador de sobretensiones**, en el cuadro general (ITC-BT-23). {#p-trans}
- **Sobretensiones permanentes** (rotura del neutro): **protectores POP**, que desconectan la instalación. {#p-perm}
- **Categorías de sobretensión** (ITC-BT-23): I, electrónica delicada; II, electrodomésticos; **III, instalación fija (interruptores, canalizaciones, cuadros)**; IV, origen de la instalación (contadores). {#p-cat}
- **Conductor de protección (tierra)**: no lleva **ningún dispositivo de corte**; nunca puede interrumpirse. {#p-sincorte}
- **Interruptor de un receptor**: corta siempre **la fase**. Si cortara el neutro, la lámpara apagada seguiría con tensión. {#p-fase}
- **Clase II**: **doble aislamiento**, símbolo del doble cuadrado. No necesita toma de tierra. {#p-clase2}
- **Grado IP** (dos cifras). Primera, **cuerpos sólidos**, **de 0 a 6** (4 = sólidos de más de 1 mm; 6 = **protección total contra el polvo**). Segunda, agua, de 0 a 8 (4 = **salpicaduras**; 5 = chorros). IP44 = sólidos de más de 1 mm y salpicaduras de agua. {#p-ip}
- **Grado IK**: **impactos mecánicos**, de IK00 a IK10 (20 julios). {#p-ik}
- **Las cinco reglas de oro** (RD 614/2001), son **cinco** y en este orden: 1) desconectar; 2) prevenir la realimentación (bloquear); 3) **comprobar la ausencia de tensión**; 4) poner a tierra y en cortocircuito; 5) señalizar la zona. {#p-oro}
- Para cambiar una lámpara: **desconectar el circuito en el cuadro (o el interruptor) y comprobar la ausencia de tensión**; esperar a que se enfríe. {#p-lampara}
- **Autotransformador**: primario y secundario comparten devanado y no hay aislamiento entre ellos, así que no sirve para la **protección por separación eléctrica**. {#p-auto}

## Colores, conductores y canalizaciones
- **Fases**: **negro, marrón o gris**. {#c-fase}
- **Neutro**: **azul claro**. {#c-neutro}
- **Protección (tierra)**: **verde-amarillo**; no se puede usar para otra cosa. {#c-tierra}
- **Conectar un cable en una borna de empalme**: con un **destornillador plano** pequeño. {#c-borna}
- **Conductores activos** en alterna: **los de fase y el neutro, si existe**. El de protección no es activo. {#c-activos}
- **Motores trifásicos**: necesitan las tres fases más el conductor de protección. **No** se pueden alimentar con un cable de fase, neutro y tierra, que es monofásico. {#c-trif}
- Cable **RV-K 0,6/1 kV**: **R, aislamiento de XLPE**; **V, cubierta de PVC**; **K, conductor flexible de clase 5**. RZ1-K (AS) es el libre de halógenos. {#c-rvk}
- **Interior de vivienda** (ITC-BT-26): conductores activos **de cobre, aislados y de 450/750 V como mínimo**. {#c-450}
- **Canalización eléctrica**: conjunto de **uno o varios conductores y los elementos que aseguran su fijación** y su protección. No es solo el tubo. {#c-canal}
- **Tubo empotrado para 3 conductores de 2,5 mm²** (ITC-BT-21): **20 mm**. Para los de 1,5 mm², 16 mm. {#c-tubo}
- **Tubo en superficie** (ITC-BT-21): en alineaciones rectas, la **desviación del eje no será superior al 2 %**; bridas cada 0,50 m como máximo. {#c-superf}
- **Tubos enterrados** (ITC-BT-21): compresión de 450 N en general y **750 N en suelos pedregosos o con cargas pesadas**. {#c-750}
- **Tubo bajo vía de vehículos** (Guía de la ITC-BT-21): **0,6 m de profundidad** y **0,06 m de hormigón** por encima. {#c-vial}
- **Empalmes**: con **bornes o regletas de conexión, dentro de la caja** de registro; nunca dentro del tubo. {#c-empalme}
- **Regleta que se calienta**: **apriete flojo o sobrecarga**. {#c-regleta}
- **Regletas o bases múltiples en cascada**: **deben evitarse**, por riesgo de sobrecarga y calentamiento. {#c-cascada}
- **Bases de enchufe**: son los **elementos terminales** de las líneas. La clavija va en el cable del aparato. {#c-base}
- **Colgar una instalación nueva de un PIA existente** sin comprobar carga, sección, protección y modo de instalación no está bien hecho, aunque el cable sea de 0,6/1 kV o libre de halógenos: **ninguna de esas dos razones es válida**. {#c-colgar}
- **Símbolos**: tres contactos unidos por línea discontinua, **base y clavija multipolares**; flecha hacia tierra, **pararrayos** o descargador; «Wh» con dos registros, **contador de energía activa de doble tarifa**. {#c-simb}

## Vivienda: potencia, circuitos y mecanismos
- **Electrificación básica** (ITC-BT-10 y 25): previsión mínima de **5.750 W a 230 V** (IGA de 25 A). {#v-basica}
- **Electrificación elevada**: mínimo 9.200 W (40 A); por ejemplo, con más de 160 m² útiles, aire acondicionado o calefacción eléctrica. Los grados son solo dos: **electrificación básica y elevada**. {#v-grados}
- El **grado de electrificación** fija el **máximo** (25 A → 5.750 W); la potencia contratada la elige el cliente y puede ser menor. {#v-max}
- **Circuitos de la electrificación básica** (ITC-BT-25, tabla 1). Son cinco: {#v-circ}
  - **C1** iluminación: 1,5 mm², PIA de 10 A.
  - **C2** tomas de uso general y frigorífico: 2,5 mm², 16 A.
  - **C3** cocina y horno: 6 mm², 25 A.
  - **C4** lavadora, lavavajillas y termo: 4 mm², 20 A.
  - **C5** baño y auxiliares de cocina: 2,5 mm², 16 A.
- **C1, iluminación**: **1,5 mm²** y PIA de **10 A**. {#v-c1}
- **C2, tomas de uso general**: **2,5 mm²** y PIA de 16 A. {#v-c2}
- **C3, cocina y horno**: 6 mm² y PIA de **25 A**. {#v-c3}
- **C4, lavadora, lavavajillas y termo**: **4 mm²** y PIA de **20 A** (se puede desdoblar en circuitos de 2,5 mm² y 16 A). {#v-c4}
- **Dónde está el IGA**: en el **cuadro general de mando y protección, a la entrada de la vivienda**, con el diferencial y los PIA. {#v-cuadro}
- **Función del IGA**: protege toda la instalación de **sobrecargas y cortocircuitos**. {#v-iga}
- El IGA es **independiente del ICP** (ITC-BT-17), de corte omnipolar y poder de corte mínimo de 4,5 kA. {#v-igaicp}
- **ICP**: servía para **limitar la potencia demandada a la contratada**; hoy lo hace el contador inteligente. {#v-icp}
- **Por qué se divide en circuitos** (ITC-BT-19): para evitar interrupciones innecesarias, **facilitar verificaciones, ensayos y mantenimientos** y limitar las consecuencias de un fallo. {#v-dividir}
- **Baños** (ITC-BT-27): **volumen 0, interior de la bañera o ducha** (solo MBTS de 12 V). {#v-bano0}
- **Baños, volumen 1**: por encima de la bañera, **hasta 2,25 m sobre el suelo**. El volumen 2 son 0,6 m más alrededor. {#v-bano1}
- **Encender desde dos puntos**: **dos conmutadores**. {#v-conm2}
- **Desde tres o más puntos**: **dos conmutadores** en los extremos y **uno o varios conmutadores de cruce (cruzamiento)** en medio. {#v-conm3}
- **Telerruptor**: **relé biestable que cambia de estado con cada impulso** de los pulsadores. {#v-teler}
- **Interruptor crepuscular**: enciende o apaga **en función de la luminosidad**. {#v-crep}
- **Interruptor horario o programador**: enciende y apaga cargas **a horas determinadas**. {#v-hora}
- **Detector de presencia**: enciende la luz **al detectar movimiento y la apaga tras un tiempo**. {#v-pres}

## Previsión de cargas y caídas de tensión
- **Locales comerciales y oficinas** (ITC-BT-10): **100 W/m², con un mínimo de 3.450 W por local**. Garajes: 10 W/m² con ventilación natural y 20 con forzada. {#q-local}
- **Coeficiente de simultaneidad**: para **10 viviendas, 8,5** (la carga es 8,5 × 5.750 W, no 10 ×). {#q-simul}
- **Caída en el interior de una vivienda** (ITC-BT-19): **3 % para cualquier circuito**. En otras instalaciones interiores, 3 % alumbrado y 5 % el resto. {#q-cdt3}
- **Industria con alta tensión y transformador propio**: **4,5 % para alumbrado** y 6,5 % para los demás usos. {#q-cdt45}
- **Caída de tensión en la derivación individual** (ITC-BT-15): 1 % con los contadores totalmente concentrados, 0,5 % si están concentrados en más de un lugar y **1,5 % para un único usuario sin LGA**. {#q-cdtdi}
- **Caída de tensión en la LGA** (ITC-BT-14), al revés: 0,5 % con contadores totalmente centralizados y 1 % con centralizaciones parciales.
- **Alumbrado exterior** (ITC-BT-09): **3 %** como máximo entre el origen y cualquier punto (menor o igual). {#q-cdt09}

## Instalación de enlace
- **Acometida** (ITC-BT-11): parte de la red de distribución que **alimenta la caja general de protección o unidad funcional equivalente**. Puede ser aérea, subterránea o mixta. {#e-acom}
- La responsable de la acometida es **la compañía eléctrica suministradora** (distribuidora). {#e-resp}
- **Una acometida por edificio**, por regla general (ITC-BT-11). Puede haber más **cuando hagan falta los suministros complementarios** que fija el reglamento (socorro, reserva…). Ni la potencia, ni la caída de tensión ni que sea trifásico lo justifican. {#i26-acom}
- **CGP** (**ITC-BT-13**): es el inicio de la instalación de enlace. Las ITC de enlace van seguidas: 12 esquemas, **13 CGP**, 14 LGA, 15 derivaciones individuales, 16 contadores y 17 cuadros. {#e-itc13}
- Dentro de la CGP: **los fusibles de las tres fases**, que son la **protección de la línea general de alimentación**, **y una conexión amovible del neutro**. {#e-cgp}
- **Cajas de protección y medida**: los equipos de medida, **entre 0,7 y 1,8 m** de altura. {#e-medida}
- **LGA** (ITC-BT-14): une la CGP con la centralización de contadores. Sección mínima **10 mm² en cobre o 16 mm² en aluminio**. {#e-lga}
- **Cables de la LGA**: **de cobre o aluminio, unipolares y aislados, de 0,6/1 kV**. Con aluminio el mínimo es 16 mm², no 10. {#i26-lgacab}
- Los cables de la LGA son **de cobre o aluminio, unipolares y aislados, de 0,6/1 kV**. {#e-lgacable}
- **Derivación individual** (ITC-BT-15): sección mínima **6 mm² de cobre para fases, neutro y protección**, más el hilo de mando rojo de 1,5 mm². {#e-di}

## Puesta a tierra y esquemas TT, TN e IT
- **Qué esquemas hay** (ITC-BT-08): **TT, TN e IT**. La primera letra dice cómo está el neutro (T, a tierra; I, aislado) y la segunda, las masas (T, a tierra; N, al neutro). El **esquema «IN»** **no existe**. {#t-esq}
- **TT**: **neutro a tierra y masas conectadas a una tierra independiente**. Es el de la distribución pública. {#t-tt}
- **IT**: **neutro aislado de tierra (o con una impedancia elevada) y masas a tierra**. No corta al primer defecto, lo avisa un vigilante de aislamiento. {#t-it}
- En el esquema IT se recomienda **no distribuir el neutro**. {#t-itn}
- **Contactos indirectos en TT** (ITC-BT-24): **diferenciales coordinados con la puesta a tierra de las masas**. {#t-ttdif}
- **Condición en TT**: **Ra · Ia ≤ U** (Ra, resistencia de tierra; Ia, corriente de disparo; U, **50 V o 24 V**). {#t-ra}
- **Tensión de contacto máxima** (ITC-BT-18): **50 V** en local seco y **24 V** en locales o emplazamientos **conductores (húmedos)**. {#t-5024}
- **Tensión de contacto**, definición (ITC-BT-01): la que **aparece entre partes accesibles simultáneamente al producirse un fallo de aislamiento**. {#t-contacto}
- **Electrodos** (ITC-BT-18): picas, placas, conductores enterrados y **armaduras de hormigón enterradas, no pretensadas**. Las tuberías de agua o gas no valen. {#t-elec}
- **Conductor de tierra enterrado**, desnudo y sin protección contra la corrosión: **25 mm² de cobre**. Con protección contra la corrosión, 16 mm². {#t-25}
- **Conductor de protección**: igual que la fase **hasta 16 mm²** (fase de 16 → **16 mm²**); 16 mm² para fases de 16 a 35; la mitad por encima. {#t-prot}
- **Revisión de la tierra** (ITC-BT-18): **anualmente, en la época en que el terreno está más seco**, que es cuando su resistencia es peor. {#t-anual}

## El reglamento: ámbito, tensiones, proyecto e inspección
- **Norma vigente**: el REBT es el **RD 842/2002**. El RD 223/2008 es el de líneas de alta tensión y el RD 337/2014, el de instalaciones de alta tensión. {#g-rd}
- **Baja tensión** (art. 2): **igual o inferior a 1.000 V en alterna y 1.500 V en continua**. {#g-1000}
- **Clasificación de tensiones en alterna** (art. 4): muy baja, hasta 50 V; **usual, 50 < Un ≤ 500 V**; especial, de 500 a 1.000 V. {#g-usual}
- **MBTS** (ITC-BT-36): muy baja tensión de seguridad, hasta **50 V en corriente alterna**, desde una fuente de seguridad y sin unir a tierra. {#g-mbts}
- **Proyecto** (ITC-BT-04): edificios de viviendas y locales, cuando superan **100 kW** por caja general de protección; industrias, más de 20 kW. Por debajo, memoria técnica de diseño. {#g-proy}
- **Proyecto sea cual sea la potencia**: locales de **pública concurrencia** y **garajes que requieran ventilación forzada**, entre otros. También **hay que tramitar proyecto** para legalizar sus ampliaciones importantes. {#g-proypc}
- **Inspección periódica** (ITC-BT-05): por organismo de control, **cada 5 años** en pública concurrencia, industrias de más de 100 kW, piscinas de más de 10 kW, quirófanos… {#g-5a}
- **Suministros** (art. 10): normales y **complementarios o de seguridad**, que pueden ser de socorro, de reserva o duplicados. {#g-compl}
- **Desconexión** (ITC-BT-19): se podrá desconectar de la alimentación **toda instalación con origen en un cuadro de mando o de distribución**. {#g-desc}
- **Red tensada** (ITC-BT-01): aquella en que los conductores se instalan **con una tensión mecánica predeterminada**, según tablas de tendido, **con dispositivos de anclaje y suspensión**. {#g-tensada}

## Redes de distribución: aéreas y subterráneas
- **Redes aéreas**: **ITC-BT-06**. {#d-06}
- **Redes subterráneas**: **ITC-BT-07**. {#d-07}
- **Aéreas con conductores aislados**: sección mínima **16 mm² en aluminio** y 10 mm² en cobre. {#d-16al}
- **Cables posados** en fachada: **2,5 m como mínimo** desde el suelo. {#d-25m}
- **Cables posados junto a ventanas**: **0,50 m** a los bordes laterales e inferior, y 0,30 m al superior. {#d-050}
- Con **dos conductores por fase**, el neutro tiene una sección **igual a la de los conductores de fase**. {#d-neutro2}
- **Subterráneas**: cables **conductores de cobre o aluminio, aislados, de 0,6/1 kV**, **enterrados en zanja, directamente o bajo tubo**. Mínimo 6 mm² en cobre y 16 mm² en aluminio. {#d-06kv}
- **Profundidad** hasta la parte inferior del cable: **0,6 m en aceras** y **0,8 m en calzadas**. {#d-prof}
- **Neutro** con fases de 25 mm²: **16 mm²** como mínimo. {#d-neutro16}
- **Intensidad admisible en cables enterrados**: las condiciones tipo son **profundidad** (0,70 m), **resistividad térmica** y **temperatura del terreno** (25 °C). {#d-tipo}
- **Cruzamientos**: los cables eléctricos van, si se puede, **por encima de las canalizaciones de agua**; distancia mínima a **agua o gas, 0,2 m**; a otros cables, 0,25 m con alta tensión y 0,10 m con baja. Las tres afirmaciones son correctas. {#d-cruce}
- **Cuadro de distribución**: lleva en cabecera un **interruptor general de corte omnipolar**. Se conecta a tierra aunque tenga diferenciales. {#d-cabecera}
- **Armarios de distribución**: **todas las líneas de salida dispondrán de una protección adecuada** a su sección. {#d-adu}
- **Flecha** de un vano: f = p · a² / (8 · T). Es **inversamente proporcional a la tensión horizontal** y crece con el peso y con el cuadrado del vano. {#d-flecha}
- **Forro metálico en la base de los apoyos**: **protección antiescalo**, para que nadie trepe. {#d-antiesc}
- Cable **RZ 0,6/1 kV 3×95 Al/54,6 Alm**: trenzado en haz, tres fases de aluminio de 95 mm² y neutro fiador de almelec. {#d-rz}

## Instrucciones para locales y receptores
- **Alumbrado exterior** (ITC-BT-09), sección mínima: 6 mm² en redes subterráneas y 4 mm² en aéreas. Como depende del tipo de red, en la pregunta que no lo dice la plantilla da **ninguna de las anteriores**. {#r-09sec}
- **ITC-BT-09, luminarias**: de clase I o de **clase II**. {#r-09cl}
- **ITC-BT-09, tierra**: resistencia de puesta a tierra **como máximo de 30 ohmios**. {#r-0930}
- **ITC-BT-28**: **locales de pública concurrencia**. {#r-28}
- **Cables en pública concurrencia**: **no propagadores del incendio y con emisión de humos y opacidad reducida** (RZ1-K, ES07Z1-K). {#r-28cab}
- **Fuente centralizada de emergencia**: cables **conformes a la norma UNE-EN 50200 (resistentes al fuego)** y con baja emisión de humos, porque deben seguir funcionando durante el incendio. {#r-50200}
- **Aparatos autónomos de emergencia**: llevan su propia batería, así que su línea no necesita cable resistente al fuego ni de 0,6/1 kV. Por eso **ninguna de las respuestas anteriores es válida**. {#r-autonomos}
- **Alumbrado de seguridad**: entra solo **cuando se produce el fallo del alumbrado general o su tensión baja a menos del 70 %** de la nominal. {#r-70}
- **Suministro de socorro**: **15 % del total contratado** como mínimo. Reserva, 25 %; duplicado, más del 50 %. {#r-15}
- **Tiempos de conmutación**: sin corte, 0 s; muy breve, hasta 0,15 s; **breve, 0,5 s como máximo**; medio, hasta 15 s; largo, más de 15 s. {#r-05s}
- **Ocupación del local**: la ITC da 1 persona por cada 0,8 m²; la **Guía recomienda los valores indicados en el CTE, por ser más precisos**. {#r-ocup}
- **ITC-BT-29**, gases (clase I): **zona 0**, atmósfera explosiva **continua o durante largos periodos**; zona 1, probable; zona 2, improbable o breve. {#r-z0}
- **ITC-BT-29**, polvo combustible: **clase II, zonas 20, 21 y 22**. {#r-z20}
- **Local húmedo** (ITC-BT-30): aquel cuyas condiciones se manifiestan **momentánea o permanentemente** como **condensación en techo y paredes, manchas salinas o moho, aun cuando no aparezcan gotas**. {#r-humedo}
- **Grado en locales húmedos**: **IPX1**. En los mojados, IPX4. {#r-ipx1}
- **Piscinas y fuentes** (ITC-BT-31): en la **zona 0, IPX8**. {#r-ipx8}
- **ITC-BT-33**: instalaciones provisionales y temporales de **obras**. {#r-33}
- **Tomas de corriente en obras**: cada base o grupo de bases, protegido con **dispositivos diferenciales de 30 mA como máximo**. {#r-33dif}
- **ITC-BT-33 completa**: aparamenta a la intemperie **IP45** como mínimo; cada base o grupo de bases con **diferencial de 30 mA**; y en la alimentación de cada aparato, **corte omnipolar en carga**. Las tres. {#i26-bt33}
- **Quirófanos** (ITC-BT-38): esquema **IT médico, con transformador de aislamiento y vigilante de aislamiento**. {#r-38}
- **ITC-BT-40**: **instalaciones generadoras** de baja tensión. {#r-40}
- **Generador conectado a la red**: la **tasa de armónicos debe ser inferior a la establecida en la normativa**. Los cables, al 125 % de la intensidad máxima y caída del 1,5 %. {#r-40arm}
- **Lámparas de descarga** (ITC-BT-44): la línea se calcula para **1,8 veces la potencia en vatios**. {#r-18}
- **Luminarias colgadas de cable flexible**: hasta **5 kg**. {#r-5kg}
- **Un solo motor** (ITC-BT-47): línea para el **125 % de la intensidad a plena carga**. {#r-125}
- **Arranque de motores**: línea y protecciones tienen en cuenta **la intensidad de arranque**, para no disparar al arrancar. {#r-arr}
- **Muebles** (ITC-BT-49): sección mínima de **0,75 mm²**. {#r-49}
- **Recarga de vehículos eléctricos**: **ITC-BT-52**. {#r-52}
- **Recarga en modo 3**: con un **sistema de alimentación específico (SAVE)** con control y protección. El modo 4 es en corriente continua. {#r-modo3}

## Alumbrado y lámparas
- **Fluorescente**: lámpara de **vapor de mercurio a baja presión**; el polvo fluorescente convierte el ultravioleta en luz. {#u-fluor}
- **Vapor de mercurio** (alta presión): **se aumenta la presión del gas** y se obtiene mayor rendimiento que en el fluorescente, según la plantilla. {#u-hg}
- La ventaja de la lámpara de vapor de mercurio era **su buena vida media**; su color y su eficacia son mediocres. {#u-hgvida}
- **Cebador** (o **arrancador**): **da el impulso a la reactancia** para que se produzca la descarga y encienda. Abre el circuito de golpe y **produce una sobretensión en el balasto**. {#u-ceb}
- Fluorescente que parpadea y no enciende: revisar **el cebador (o el propio tubo)**. {#u-parp}
- Fluorescente que hace ruido: **conexión defectuosa (floja) de la reactancia**. {#u-ruido}
- **Balasto o reactancia**: **limita y regula la corriente**. {#u-bal}
- Las lámparas de descarga necesitan reactancia por su **impedancia negativa**: sin ella la corriente crecería hasta destruirlas. {#u-impneg}
- **Condensador del fluorescente**: **compensa (mejora) el factor de potencia**, que la reactancia empeora. {#u-cond}
- **Montaje dúo** (dos tubos, uno con condensador en serie): además, la **eliminación del efecto estroboscópico**, porque los tubos no se apagan a la vez. {#u-duo}
- **Balasto electrónico**, ventaja: trabaja en alta frecuencia y **vale para uno o más tubos**. {#u-elec}
- **Balasto electrónico**, inconveniente: **distorsión armónica en la red**. {#u-elecarm}
- **Casquillo del tubo** fluorescente: **G13** (dos patillas a 13 mm). {#u-g13}
- **Casquillo Edison** (E27, E14, de rosca): lo llevan **ambas**, la **incandescente** y la **compacta de bajo consumo**, y hoy las LED. {#u-edison}
- **Halógena**: es la más **delicada**; no se toca el cuarzo con los dedos, porque la grasa crea puntos calientes. {#u-halog}
- **LED**: 80-100 lm/W frente a 12-15 de la incandescente. Uno de 10 W **consume mucho menos** que los **60-75 W** de la incandescente equivalente. {#u-led}
- El LED lleva un **driver**, la fuente que **adapta la corriente**. {#u-driver}
- **Fluorescentes y bajo consumo**: llevan **mercurio** y van **al punto limpio** (RAEE). {#u-limpio}
- **Arrancador lejos de la lámpara** (equipo de sodio en la arqueta): el más eficaz es el **arrancador independiente de dos hilos**. {#u-arr2}
- **Cableado de los equipos de arranque**: **no utilizar conductores tipo manguera**, porque la capacidad entre hilos debilita los impulsos del arrancador. {#u-mang}
- **Pantalla de un cuarto de calderas**: **estanca**, por la humedad y el polvo. {#u-estanca}

## Motores, generadores y mando
- **Contactor**: lo **acciona un electroimán que abre o cierra circuitos de potencia**. {#n-contac}
- **Contactos principales del contactor**: **gran resistencia mecánica y alta conductividad**, sobre todo en corriente continua, donde el arco cuesta más de apagar. {#n-contactos}
- **Relé térmico**: protege el motor contra **sobrecargas**. El cortocircuito lo cubren los fusibles o el magnetotérmico. {#n-termico}
- **Invertir el giro** de un motor trifásico: **intercambiar dos fases**; **cambia de sentido**. {#n-giro}
- **Velocidad de sincronismo**: n = 60 · f / p (p, pares de polos). A 50 Hz: **3.000, 1.500, 1.000 y 750 rpm**. Con 4 polos (p = 2), **1.500 rpm**. {#n-sinc}
- **Cambiar la velocidad de un asíncrono**: **variando el número de polos magnéticos** o la frecuencia. {#n-polos}
- **Variador de frecuencia**: varía **la frecuencia y la tensión** a la vez, para conservar el flujo. {#n-var}
- **Ahorro en bombas y ventiladores**: la potencia **varía con el cubo de la velocidad**; bajar un 20 % la velocidad ahorra casi la mitad. {#n-cubo}
- **Arranque estrella-triángulo**: la intensidad de arranque se reduce a **un tercio** (y el par también). {#n-yd}
- **Placa 220/380 V**: la tensión mayor corresponde a la conexión **en estrella**. En una red de 380 V se conecta en estrella y ya no admite el arranque estrella-triángulo. {#n-placa}
- **Trifásico en red monofásica**: sí, **con un condensador permanente** (Steinmetz), con menos potencia. {#n-stein}
- **Clases de eficiencia**: IE1 estándar, IE2 alta, **IE3 eficiencia premium**, IE4 súper premium. {#n-ie3}
- **Par motor**: **fuerza por el brazo de palanca**, M = F · r. {#n-par}
- **Pérdidas que dependen de la carga**: las del cobre, **por efecto Joule en los devanados**. Las del hierro y las mecánicas son casi fijas. {#n-joule}
- **Motor síncrono**: **par de arranque nulo**; necesita ayuda para arrancar. {#n-sincr}
- **Motor serie de continua, arranque**: **intensidad de cortocircuito**, porque aún no hay fuerza contraelectromotriz. {#n-serie}
- **Motor serie sin carga**: peligro de **embalamiento**. {#n-embala}
- **Reacción de inducido**: **provoca la desviación de las escobillas**, porque desplaza la línea neutra. {#n-reac}
- **Línea neutra** en un motor: se desplaza **en sentido contrario al giro**; en un generador, a favor. {#n-neutra}
- **Reversibilidad de la máquina de continua**: **puede funcionar como motor o como generador**. {#n-rev}
- **Dinamo**: en las espiras se genera corriente **alterna**; el colector y las escobillas la rectifican. {#n-dinamo}
- **Dinamo serie**: **máquina inestable**; su tensión depende de la carga. {#n-dinserie}
- **Alternador**: el entrehierro de la expansión polar no es constante **para eliminar armónicos y obtener una onda senoidal**. {#n-polar}
- **Grupos electrógenos**: necesarios **en edificios aislados, sin conexión a la red**; los **diésel son más pesados y voluminosos** que los de gasolina. Todas esas afirmaciones son correctas. {#n-grupo}

## Transformadores y baterías
- **Transformador trifásico**, por la forma del núcleo: de columnas o **acorazado**. {#b-acor}
- **Ensayo de vacío**: da las **pérdidas en el hierro**. {#b-vacio}
- **Ensayo de cortocircuito**: se cortocircuita el secundario y se aplica al primario una tensión **reducida** (no la nominal) hasta la intensidad nominal; da las pérdidas en el cobre. Por eso **ninguna de las dos** opciones vale. {#b-corto}
- **Rendimiento máximo**: cuando **las pérdidas en el cobre igualan a las del hierro**. {#b-rend}
- **Intensidad de cortocircuito en el secundario**: depende de **su potencia y su tensión de cortocircuito (ucc)**. Icc ≈ In · 100 / ucc. {#b-ucc}
- **Relé Buchholz** (transformadores en aceite): detecta los gases de defectos internos, como un **salto de chispas dentro del transformador**. {#b-buch}
- **Batería, oxidación**: ocurre **en el ánodo**; la reducción, en el cátodo. {#b-anodo}
- **Ciclos de vida**: número de **ciclos de carga y descarga** que soporta hasta que su **capacidad se reduce al 80 %** de la nominal. Cuanto más profunda la descarga, menos ciclos. {#b-ciclos}
- **Temperatura**: **sí** influye; en las de plomo, cada 8-10 °C de más reducen la vida a la mitad, por corrosión. {#b-temp}
- **Regulador de carga**: **controla la corriente y la tensión, evita la sobrecarga y alarga la vida útil** de la batería (todas son correctas). {#b-reg}
- **Dimensionar baterías**: **las tasas de carga y descarga no deben ser demasiado altas**. {#b-tasas}

## Tarifas, autoconsumo y automatización
- **Peaje 2.0TD** (Circular 3/2020 de la CNMC): **tensión no superior a 1 kV y potencia contratada ≤ 15 kW en todos los periodos**. {#k-20}
- **Peaje 3.0TD**: **tensión no superior a 1 kV y más de 15 kW en alguno de los seis periodos**. 6.1TD y siguientes, alta tensión. {#k-30}
- **Peajes de acceso en baja tensión** (hasta 1 kV): **2.0TD y 3.0TD**. Los 2.0A y 3.0A eran los antiguos, anteriores a la Circular 3/2020. {#i26-bt}
- **Antes de la Circular 3/2020** (RD 1164/2001), por encima de 1 kV se aplicaban las tarifas **3.1A y 6**. {#k-31}
- **Autoconsumo**: **RD 244/2019**, reformado en noviembre de 2026. {#k-244}
- **Gestión técnica de edificios**: protocolos **Modbus, BACnet, LON** y KNX. {#k-modbus}
