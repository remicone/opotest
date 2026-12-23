---
titulo: Administración electrónica y protección de datos
temas: Administración electrónica; Supuesto · Administración electrónica; Supuesto · Firma electrónica; Protección de datos
---
Identificación y firma electrónica, servicios comunes de la Administración, interoperabilidad, y el RGPD con la LOPDGDD.

## Idea general y normas
- **Administración electrónica**: **usar las tecnologías de la información para relacionarse con los ciudadanos** sin que tengan que ir a una oficina. {#a-idea}
- La Administración electrónica se apoya en las Leyes 39/2015 y 40/2015. Las desarrolla el **RD 203/2021**, reglamento de actuación del sector público por medios electrónicos. {#a-203}
- **Ley 19/2013**: **transparencia, acceso a la información pública y buen gobierno**. {#a-transp}

## Identificación
- **Sistemas para identificarse** (Ley 39/2015, art. 9.2): **certificados electrónicos cualificados, clave concertada (como Cl@ve)** u otros que la Administración considere válidos. {#i-sistemas}
- **Cl@ve**: **sistema común de identificación de las Administraciones, con claves concertadas**: Cl@ve Móvil (antes, Cl@ve PIN) y Cl@ve Permanente, con usuario y contraseña. No exige certificado. {#i-clave}
- **Cl@ve Móvil**: sustituyó a Cl@ve PIN. **Se confirma el acceso desde el móvil, sin recordar contraseña**: código QR, aviso en la aplicación Cl@ve o un PIN por SMS. {#i-pin}
- **Certificado cualificado de persona física**: lo emite **un prestador cualificado de servicios de confianza**. {#i-prest}
- El certificado de persona física más usado es el de **la Fábrica Nacional de Moneda y Timbre (FNMT-RCM)**. El DNI electrónico también lleva certificados. {#i-fnmt}
- **Registro Electrónico de Apoderamientos** (Ley 39/2015, art. 6): **inscribe las representaciones** que los interesados otorgan para actuar ante la Administración. {#i-apoder}

## Firma electrónica
- **Reglamento eIDAS** (UE 910/2014): norma europea de **identificación electrónica y servicios de confianza**. {#f-eidas}
- **Firma electrónica cualificada** (eIDAS, art. 25.2): **la única que vale lo mismo que la manuscrita**. Usa un certificado cualificado y un dispositivo cualificado. {#f-cualif}
- **Formatos**: **XAdES, basado en XML**; PAdES, dentro del PDF; CAdES, binario. {#f-formatos}
- **@firma**: **plataforma que valida y firma para las Administraciones**. {#f-afirma}
- **AutoFirma**: **aplicación para firmar documentos desde el equipo del usuario**. {#f-autofirma}
- **Sello electrónico** (Ley 40/2015, arts. 40 y 42): **identifica a la Administración y garantiza la autenticidad de sus actuaciones automatizadas**. {#f-sello}
- **Código Seguro de Verificación (CSV)**: permite **comprobar la autenticidad e integridad del documento en la sede electrónica**. {#f-csv}
- **Actuación administrativa automatizada** (Ley 40/2015, art. 41): se hace **íntegramente por medios electrónicos, sin intervención directa de un empleado público**. {#f-autom}

## Sede, punto de acceso y servicios comunes
- **Sede electrónica** (Ley 40/2015, art. 38): **dirección electrónica cuya titularidad es de una Administración y donde se hacen trámites con garantías**. {#s-sede}
- **Punto de Acceso General**: la puerta de entrada a la Administración del Estado, **administracion.gob.es**. {#s-pag}
- **Carpeta Ciudadana**: permite **consultar en un solo punto expedientes, notificaciones y datos** que tienen las Administraciones. {#s-carpeta}
- **DEHú**: **Dirección Electrónica Habilitada única; reúne las notificaciones electrónicas** de distintas Administraciones. {#s-dehu}
- **SIR**, Sistema de Interconexión de Registros: **intercambia asientos registrales entre Administraciones**. {#s-sir}
- **FACe**: **punto general de entrada de facturas electrónicas** del Estado. Las entidades locales pueden adherirse. {#s-face}
- **Plataforma de Intermediación de Datos (PID)**: la Administración **consulta los datos del ciudadano en vez de pedírselos**. {#s-pid}

## Expediente, copias y archivo
- **Expediente administrativo** (Ley 39/2015, art. 70): **conjunto ordenado de documentos y actuaciones que sirven de antecedente y fundamento a la resolución**. {#e-exped}
- El expediente electrónico debe llevar **un índice numerado y autenticado** de todos los documentos. {#e-indice}
- Según la norma técnica de interoperabilidad, el índice del expediente electrónico **va firmado y garantiza la integridad del expediente**. {#e-firmado}
- **Copia auténtica** (art. 27): **la misma validez y eficacia que el original**. {#e-copia}
- **Documentos en papel** (art. 16.5): la oficina de registro **los digitaliza, los incorpora al expediente y devuelve los originales**. {#e-papel}
- **Archivo electrónico único** (art. 17): guarda **los documentos electrónicos de procedimientos finalizados**. {#e-archivo}

## Interoperabilidad y seguridad
- **Esquema Nacional de Interoperabilidad (ENI)**, RD 4/2010: **criterios para que los sistemas de las Administraciones puedan intercambiar información y servicios**. {#n-eni}
- **Ley 40/2015, art. 156.1**: el **ENI** es el conjunto de **criterios y recomendaciones** de seguridad, conservación y normalización de la información, los formatos y las aplicaciones. El ENS está en el apartado 2. {#n-156}
- **Dimensiones** (RD 4/2010, art. 6): **organizativa, semántica y técnica**. El ENI trata aparte la dimensión temporal, que es la conservación. {#n-dimens}
- **Normas Técnicas de Interoperabilidad**: **desarrollan el ENI** (documento, expediente, digitalización, copiado auténtico…). {#n-nti}
- **Licencia recomendada** para reutilizar aplicaciones (art. 16): **EUPL**, la licencia pública de la Unión Europea. {#n-eupl}
- **Esquema Nacional de Seguridad (ENS)**: **RD 311/2022**. Sustituyó al RD 3/2010. {#n-ens}
- **CTT, Centro de Transferencia de Tecnología** (portal del Gobierno de España, art. 158 Ley 40/2015): **está a disposición de todas las administraciones** y busca **un repositorio común de software y servicios para reutilizarlos** y **una base de conocimiento común sobre soluciones de administración electrónica**. Todo eso es cierto a la vez. {#i26-ctt}

## Protección de datos: normas y autoridad
- **RGPD**: Reglamento (UE) 2016/679. La ley española que lo adapta es **la LO 3/2018, de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD)**. {#p-ley}
- **Título V de la LO 3/2018**: **responsable y encargado del tratamiento**. Orden: I disposiciones generales, II principios, III derechos, IV tratamientos concretos. {#p-titulo5}
- **Lo que la LO 3/2018 no aplica** (art. 2.2): a los tratamientos **excluidos del RGPD por su art. 2.2**, a los de **personas fallecidas** (salvo el art. 3) y a los sometidos a la normativa de **materias clasificadas**. Todas valen. {#i26-ambito}
- **Encargado del tratamiento** (LO 3/2018, art. 33): su acceso a los datos para prestar un servicio al responsable **no se considera comunicación de datos**; si usa los datos para sus propias finalidades, **pasa a ser responsable**; al acabar, **el responsable decide** si los datos se destruyen, se devuelven o pasan a un nuevo encargado; y el encargado **puede conservarlos bloqueados** mientras puedan derivarse responsabilidades. {#i26-encarg}
- **Autoridad de control en España**: **la Agencia Española de Protección de Datos (AEPD)**. {#p-aepd}
- **Presidencia de la AEPD** (art. 48.2): la auxilia **un Adjunto en el que puede delegar sus funciones**. {#p-adjunto}
- **Transferencias internacionales de datos** (art. 40): se rigen por **el RGPD, la LO 3/2018 con sus normas de desarrollo, y las circulares de la AEPD y de las autoridades autonómicas**. Valen todas. {#p-transf}
- **Antigua LOPD de 1999** (derogada): se inscribían los datos de los ficheros necesarios para los derechos de **información, acceso, rectificación, cancelación y oposición**. Hoy no existe esa inscripción. {#p-lopd}

## Principios y bases para tratar datos
- **Tratamiento** (RGPD, art. 5.1.a): **lícito, leal y transparente**. {#b-licito}
- **Minimización**: solo los datos **adecuados, pertinentes y limitados a lo necesario**. {#b-minim}
- **Exactitud** (LO 3/2018, art. 4): el dato inexacto no se imputa al responsable si lo obtuvo del afectado, de un registro público, de un intermediario o por portabilidad, y tomó medidas para corregirlo. **La «materia clasificada» no está entre esas excepciones**: ahí sí se le imputa. {#b-exact}
- **El tratamiento es lícito** (RGPD, art. 6) con una de estas bases: consentimiento, contrato, **obligación legal**, **intereses vitales**, interés público o interés legítimo. {#b-bases}
- **Las habituales en la Administración**: **cumplir una obligación legal y ejercer poderes públicos o una misión de interés público**. {#b-admin}
- **Consentimiento** (art. 4.11): **libre, específico, informado e inequívoco**. Ni el silencio ni las casillas premarcadas valen. {#b-consent}
- **Menores** (LO 3/2018, art. 7): pueden consentir **a partir de los 14 años**. {#b-14}
- **Categorías especiales** (RGPD, art. 9): **salud, origen étnico, opiniones políticas, religión, afiliación sindical**, datos genéticos y biométricos, vida u orientación sexual. {#b-categ}
- **Tratarlas está prohibido, salvo excepciones**; los datos de salud entran aquí. {#b-prohib}
- **Biometría de empleados** (huella para fichar): es **categoría especial; exige una base jurídica reforzada y un análisis de proporcionalidad**. {#b-biom}
- **Videovigilancia** (LO 3/2018, art. 22): **carteles visibles e imágenes guardadas un mes como máximo**, salvo para acreditar hechos ante la autoridad. {#b-video}

## Derechos de las personas
- **Información por capas** (LO 3/2018, art. 11): la básica es **identidad del responsable, finalidad y posibilidad de ejercer los derechos**. **Las fuentes de los datos solo se añaden si no se obtuvieron del afectado**. {#d-info}
- **Derecho de acceso** (art. 13): si el responsable trata muchos datos y la petición no concreta, **puede pedir al afectado que especifique los datos o actividades antes de darle la información**. {#d-acceso}
- **Supresión** («derecho al olvido»): obtener **la eliminación de los datos**. {#d-supres}
- **Portabilidad** (RGPD, art. 20): **recibir los datos en un formato estructurado, de uso común y lectura mecánica, y pasarlos a otro responsable**. {#d-portab}
- Los demás derechos son rectificación, limitación y oposición.
- **Plazo de respuesta** (art. 12.3): **un mes, prorrogable dos más** si es complejo. {#d-plazo}
- **Personas fallecidas** (LO 3/2018, art. 3): familiares y herederos pueden acceder, salvo que el fallecido o una ley lo prohíban. Aun así, **los herederos siempre acceden a los datos patrimoniales del causante**. {#d-fallec}

## Obligaciones del responsable
- **Registro de actividades de tratamiento** (RGPD, art. 30): **debe llevarlo el responsable**. {#r-registro}
- En las Administraciones, el inventario **es público y accesible por medios electrónicos** (LO 3/2018, art. 31.2). {#r-publico}
- **Delegado de Protección de Datos** (art. 37): **obligatorio para las autoridades y los organismos públicos**. {#r-dpd}
- **Brecha de seguridad** (art. 33): se notifica a la AEPD en **72 horas** desde que se conoce. {#r-72}
- **Evaluación de impacto (EIPD)** (art. 35): obligatoria si el tratamiento entraña **probablemente un alto riesgo para los derechos de las personas**. {#r-eipd}
