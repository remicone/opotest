---
titulo: Programación y desarrollo web
temas: Programación; Supuesto · Python; Supuesto · Java y web; Supuesto · HTML y CSS; Internet y web; Análisis y diseño; Supuesto · Desarrollo de aplicaciones; Supuesto · Git y Docker; Accesibilidad y usabilidad; Software libre y licencias; Sistemas de información
---
Conceptos de programación, POO, Python, Java, JavaScript, HTML y CSS, servicios web, Git y contenedores, y el ciclo de vida del software (Métrica v3, Scrum, UML, pruebas).

## Conceptos básicos
- **Compilador**: traduce todo el programa antes de ejecutarlo (C). **Intérprete**: lo traduce y ejecuta línea a línea (Python). Java compila a **bytecode** (.class) que ejecuta la **JVM**.
- Tipado **estático** (los tipos se comprueban al compilar: Java, C) frente a **dinámico** (en ejecución: Python, JavaScript).
- **Programación estructurada**: secuencia, selección y repetición (Böhm-Jacopini). **Funcional**: funciones sin estado mutable (Haskell, Lisp, Erlang).
- **Recursividad**: una función se llama a sí misma; necesita un caso base (factorial).
- Estructuras de datos: **pila** LIFO; **cola** FIFO. Búsqueda **binaria** en vector ordenado O(log n); secuencial O(n).
- **Expresión regular**: patrones de texto (^\d{8}[A-Z]$).
- **Framework**: librerías y convenciones (Spring, Django, Angular, React). **IDE**: Eclipse, IntelliJ, VS Code.

## Programación orientada a objetos
- **Clase**: plantilla; **objeto**: instancia (new). **Constructor**: inicializa el objeto.
- **Encapsulación**: ocultar el estado interno (private + métodos). **Herencia**: una clase deriva de otra (extends). **Polimorfismo**: objetos distintos responden de forma distinta al mismo mensaje. **Abstracción**.
- **Sobrescritura (override)**: la subclase redefine un método. **Sobrecarga (overload)**: mismo nombre, distintos parámetros.
- Patrones: **Singleton** (instancia única), Observer, Factory Method. **MVC**: modelo (datos), vista (presentación), **controlador** (gestiona peticiones).

## Python
- Bloques por **indentación**; funciones con **def**; excepciones con **try / except** (else, finally).
- Tipos: lista [1, 2] (mutable), **tupla** (1, 2) (**inmutable**), diccionario {"clave": "valor"}, conjunto {1, 2} (sin repetidos; ^ diferencia simétrica). **None**: ausencia de valor (se compara con is).
- Operadores: **//** división entera (7 // 2 = 3), / decimal, % resto, **\*\*** potencia (2 \*\* 3 = 8).
- **range(n)** empieza en 0 y no incluye n; range(2, 10, 3) → 2, 5, 8.
- len("Zaragoza") = 8; "abc"[::-1] = "cba"; find() devuelve la posición desde 0. int(), str(), float(). append() añade al final, insert() en una posición, extend() varios.
- List comprehension: [x*2 for x in range(3)] → [0, 2, 4]. Ojo: un valor por defecto mutable ([]) se crea una sola vez.

## Java
- Modificadores: **private** (la clase), sin modificador (el paquete), **protected** (paquete y subclases), **public**.
- **extends** para heredar (solo una clase); **implements** para interfaces (varias). **final**: no cambia / no se hereda / no se sobrescribe. **static**: de la clase, compartido.
- **==** compara referencias; **equals()** compara contenido (siempre en cadenas). **ArrayList**: tamaño dinámico; el array, fijo.
- **do-while**: se ejecuta al menos una vez. Comentarios // , /* */ y /** */ (Javadoc).
- Excepciones: **NullPointerException** (referencia null), ArithmeticException (dividir enteros por cero).
- APIs: **JDBC** (bases de datos), **JNDI** (nombres y directorios), EJB (componentes de servidor), JSF (ámbitos request, view, session, application; message bundles; immediate="true" se salta validaciones).
- Android: **Kotlin** (y Java); iOS: Swift.

## JavaScript
- **===** compara valor y tipo (1 === '1' es false); == convierte.
- **let** y **const** (ámbito de bloque; const no se reasigna); var, ámbito de función.
- **Promise**: resultado futuro de una operación asíncrona (.then/.catch, async/await). **AJAX**: actualizar parte de la página sin recargarla (fetch).
- **JSON**: pares clave-valor en texto. **YAML**: estructura por indentación (configuración). **XML** bien formado: un solo elemento raíz y etiquetas bien cerradas; válido si cumple un DTD o XSD.

## HTML y CSS
- **HTML** estructura (lenguaje de marcado), **CSS** da estilo, **JavaScript** da interactividad.
- Etiquetas: <ol> lista numerada, <ul> con viñetas, <li> elemento, <br/> salto de línea, <hr/> línea, <title> título de la pestaña. HTML5: <video>, <audio>, <canvas> y semánticas <header>, <nav>, <section>, <article>, <aside>, <footer>.
- **alt**: texto alternativo (accesibilidad); **title**: texto emergente. Entidades: &oacute; = ó, &ntilde; = ñ, &nbsp; = espacio.
- Formularios: **POST** envía en el cuerpo; GET en la URL (**query string** ?id=5&tipo=a).
- CSS: **#id**, **.clase**, etiqueta. Gana el selector más específico (id > clase > etiqueta). Modelo de caja: contenido, **padding**, **border**, **margin**. **display: flex** y grid. **display: none** oculta sin ocupar espacio (visibility: hidden sí lo ocupa). **Media queries** → diseño **responsive**.
- Accesibilidad **WCAG**: niveles A, AA y AAA; el sector público debe cumplir AA (RD 1112/2018).

## HTTP y servicios web
- Métodos: **GET** leer, **POST** crear, **PUT/PATCH** actualizar, **DELETE** borrar.
- Códigos: **2xx** éxito (200 OK), **3xx** redirección (301), **4xx** error del cliente (404 no encontrado), **5xx** error del servidor (**500**).
- **REST**: estilo de arquitectura sobre recursos y métodos HTTP, normalmente con JSON. **SOAP**: mensajes XML, interfaz descrita en **WSDL**, registro **UDDI**.
- HTTP/2 y HTTP/3 (sobre QUIC): multiplexación. **CORS**: cabeceras que permiten peticiones entre orígenes. **Cookies**: las no técnicas requieren consentimiento.
- Arquitecturas: **tres capas** (presentación, lógica de negocio, datos); **cliente-servidor**; **SOA** y **microservicios** (servicios pequeños e independientes).
- Apache: configuración en **httpd.conf** (Listen, DocumentRoot). **CMS**: gestor de contenidos. **SPF**, DKIM y DMARC: autenticación del correo.

## Git, contenedores e integración continua
- **Git**: control de versiones **distribuido** (SVN y CVS, centralizados; Mercurial, también distribuido).
- **git pull** = fetch + merge. **git checkout -b** (o switch -c) crea una rama y se cambia a ella. **merge** conserva la historia con un commit de fusión; **rebase** la reescribe. **.gitignore**: lo que no se versiona. **Conflicto**: dos ramas cambian las mismas líneas. **Pull request**: revisión antes de integrar.
- **Docker**: FROM (imagen base), RUN, EXPOSE, CMD/ENTRYPOINT; docker ps (contenedores en marcha), docker images. **Compose**: varios contenedores. **Kubernetes**: orquestación.
- **Integración continua**: integrar a menudo con compilación y pruebas automáticas (Jenkins, GitLab CI, GitHub Actions).

## Ciclo de vida, metodologías y pruebas
- Modelos: cascada, incremental, **espiral** (Boehm: iteraciones con análisis de riesgos).
- **Análisis**: el «qué» (requisitos). **Diseño**: el «cómo».
- **Métrica v3**: Planificación (**PSI**); Desarrollo: **EVS** viabilidad, **ASI** análisis, **DSI** diseño, **CSI** construcción, **IAS** implantación y aceptación; Mantenimiento (**MSI**).
- **Scrum**: **sprints** de 1-4 semanas; **Product Owner** (valor y Product Backlog), **Scrum Master** (facilita), equipo de desarrollo; Daily Scrum, **Sprint Review** (revisar lo construido), Retrospective. **Kanban**: tablero y límite de trabajo en curso.
- **UML**: diagrama de **clases** (estructura), de **casos de uso** (actores y funciones), de **secuencia** (interacción en el tiempo), de actividad, de estados.
- **Pruebas**: unitarias (JUnit, pytest), de integración, de sistema, de **aceptación** (el usuario), de **regresión** (que los cambios no rompan lo anterior). **Caja negra**: entradas y salidas; **caja blanca**: estructura interna.

## Desarrollo de aplicaciones, accesibilidad y licencias
- Fases: análisis → diseño → **implementación** → **pruebas** → despliegue → mantenimiento. **Iterativo**: versiones funcionales en ciclos cortos (la cascada es secuencial).
- **Tres capas**: **presentación** (interfaz), negocio (reglas), **datos** (acceso a la base de datos, DAO). **Gestión de la configuración**: control de versiones y cambios.
- App **híbrida**: un solo código (HTML, CSS, JavaScript) para varias plataformas. Probar en dispositivos: **emulador**.
- Git: **git commit** guarda los cambios en el historial local; **git init --bare**: repositorio de servidor. Docker: **docker volume create** (persistencia), **docker commit** (imagen desde un contenedor).
- Accesibilidad: **RD 1112/2018** (web y apps del sector público); **WCAG**: perceptible, operable, comprensible y robusto. **Usabilidad**: fácil de aprender y usar (eficacia, eficiencia, satisfacción).
- Licencias: **GPL** copyleft (las obras derivadas, con la misma licencia); el software libre también tiene licencia y su autor conserva derechos morales; EUPL de la UE.
- **SIG**: datos **raster** (celdas) y **vectorial** (puntos, líneas, polígonos). Gestor documental: contenido, metadatos y búsquedas.
