---
titulo: Programación y desarrollo web
temas: Programación; Supuesto · Python; Supuesto · Java y web; Supuesto · HTML y CSS; Internet y web; Análisis y diseño; Supuesto · Desarrollo de aplicaciones; Supuesto · Git y Docker; Accesibilidad y usabilidad; Software libre y licencias; Sistemas de información
---
Conceptos de programación, POO, Python, Java, JavaScript, HTML y CSS, servicios web, Git y contenedores, y el ciclo de vida del software (Métrica v3, Scrum, UML, pruebas).

## Conceptos básicos
- **Compilador**: **traduce el código fuente a un lenguaje que el ordenador entiende** (código máquina o intermedio). {#b-compil}
- **Compilador e intérprete**: el compilador traduce **todo el programa antes de ejecutarlo** (C); el intérprete **traduce y ejecuta instrucción a instrucción** (Python). {#b-interp}
- **Tipado estático y dinámico**: el estático **comprueba los tipos al compilar** (Java, C); el dinámico, al ejecutar (Python, JavaScript). {#b-tipado}
- **Programación estructurada**: usa solo **estructuras de control: secuencia, condición y bucle**. No necesita GOTO. {#b-estruct}
- **Programación funcional**: **evalúa funciones y evita el estado mutable y los efectos secundarios** (Haskell, Lisp, Erlang). {#b-funcional}
- **Recursividad**: **una función se llama a sí misma**. Necesita un caso base para terminar, como en el factorial. {#b-recurs}
- **Pila** (stack): **LIFO, el último en entrar es el primero en salir**. La cola (queue) es FIFO. {#b-pila}
- **Búsqueda binaria** en un vector ordenado: **O(log n)**, porque descarta la mitad en cada paso. La secuencial es O(n). {#b-binaria}
- **Acumulador en un bucle**: suma empieza en 0 y se le añade cada valor. Con 1, 2 y 3 acaba en **6**. {#b-suma}
- **Expresión regular**: **describe patrones de texto para buscar, validar o reemplazar**. Ejemplo: `^\d{8}[A-Z]$`. {#b-regex}
- **Framework**: **librerías y convenciones que dan una estructura base** para construir aplicaciones (Spring, Django, Angular). {#b-framework}
- **IDE**: reúne editor, compilador y depurador. Ejemplos: **Eclipse, IntelliJ IDEA y Visual Studio Code**. {#b-ide}

## Programación orientada a objetos (POO)
- **Clase y objeto**: **la clase es la plantilla; el objeto, una instancia de esa clase** (`new`). {#o-clase}
- **Constructor**: **método especial que se ejecuta al crear el objeto para inicializarlo**. {#o-constr}
- **Encapsulación**: **oculta el estado interno y expone solo una interfaz pública** (`private` con métodos de acceso). {#o-encaps}
- **Ventajas de usar objetos**: **abstracción y encapsulación de datos**. No hacen el programa más rápido por sí mismos. {#o-ventaja}
- **Herencia**: **una clase deriva de otra y reutiliza sus atributos y métodos**. {#o-herencia}
- La POO **sí permite reutilizar código**, con herencia, composición y polimorfismo. Decir lo contrario es **incorrecto**. {#o-reutil}
- **Polimorfismo**: **objetos de clases distintas responden de forma diferente al mismo mensaje o método**. {#o-polim}
- **Sobrescritura (override)**: **la subclase redefine un método de la superclase**. {#o-override}
- **Sobrecarga (overload)**: **mismo nombre y distintos parámetros**, como `mostrar(int x)` y `mostrar(int x, float y)`. {#o-overload}

## Patrones y arquitectura
- **Singleton**: **una única instancia de la clase y un punto de acceso global a ella**. {#q-singleton}
- Observer avisa a los suscriptores de los cambios. Factory Method delega la creación de objetos en las subclases.
- **MVC**: el modelo lleva los datos, la vista los presenta y **el controlador recibe las peticiones y coordina a los dos**. {#q-mvc}
- **Tres capas**: **presentación, lógica de negocio y datos**. {#q-tres}
- **Capa de presentación**: **muestra la interfaz y gestiona la interacción con el usuario**. {#q-present}
- **Capa de datos**: aloja **el componente que accede a la base de datos** (DAO o repositorio). {#q-datos}
- **Cliente-servidor**: la base de datos y la lógica de negocio están **en el servidor**. {#q-cliente}
- **SOA**, arquitectura orientada a servicios: servicios poco acoplados, de modo que **el fallo de uno no afecta a los demás**. {#q-soa}
- **Microservicios**: **servicios pequeños e independientes que se comunican por API**. {#q-micro}

## Java
- **JVM**: ejecuta **bytecode (ficheros .class)**, que genera el compilador javac. {#j-jvm}
- **private**: visible **solo en su clase**. Sin modificador, el paquete; `protected`, el paquete y las subclases; `public`, todos. {#j-private}
- **extends**: palabra para **heredar de una clase**. {#j-extends}
- **implements**: palabra para **usar una interfaz**: `public class Coche implements Vehiculo`. {#j-implem}
- **Interfaz**: **la implementan varias clases, y una clase puede implementar varias interfaces**. {#j-interfaz}
- **Herencia múltiple**: Java **no permite heredar de más de una clase**. {#j-multiple}
- **final**: la variable **no cambia de valor una vez asignada**. Una clase final no se hereda y un método final no se sobrescribe. {#j-final}
- **static**: el atributo **pertenece a la clase y lo comparten todas sus instancias**. {#j-static}
- **`==` entre objetos**: compara referencias. Con dos `new` da **false, porque apuntan a distintas posiciones de memoria**. {#j-igual}
- **equals()**: **compara el contenido** de dos objetos. Es el que se usa con cadenas. {#j-equals}
- **ArrayList**: **cambia de tamaño dinámicamente**; el array, no. {#j-arraylist}
- **do-while**: **garantiza al menos una ejecución**, porque comprueba la condición al final. {#j-dowhile}
- **NullPointerException**: salta al **usar una referencia que apunta a null**. {#j-npe}
- **Comentarios**: **`/* texto */`**, `//` y `/** */` (Javadoc). `<!-- -->` es de HTML, `#` de Python y `--` de SQL. {#j-coment}

## Java: API y servidor
- **JDBC**: **API para conectarse y ejecutar sentencias en bases de datos relacionales**. {#k-jdbc}
- **JNDI**: **API de nombres y directorio**. JMS es de mensajería y JTA, de transacciones. {#k-jndi}
- **EJB**: componentes **del lado del servidor**. Es incorrecto decir que son del cliente. {#k-ejb}
- **JSF, ámbitos de un bean**: request, view, session y application. **response no existe** como ámbito. {#k-ambitos}
- **JSF, message bundles**: **ficheros .properties con los mensajes y textos de pantalla**. {#k-bundles}
- **JSF, `immediate="true"`**: **se salta las validaciones y ejecuta directamente la acción**. {#k-immed}
- **JSF, ActionListener**: **ejecuta la acción y no devuelve nada**. El método de `action` devuelve un texto que decide la navegación. {#k-listener}
- **«No trusted certificate found»** en ClientHandshaker: **la aplicación está llamando a una URL https** y no confía en el certificado de ese servidor. {#k-https}

## Aplicaciones móviles
- **Android nativo**: Google recomienda **Kotlin**; también vale Java. En iOS, Swift. {#m-kotlin}
- **App híbrida**: **un solo código en HTML, CSS y JavaScript, empaquetado con Capacitor o Cordova**. Sirve para Android y para iOS. {#m-hibrida}
- **Emulador**: **simula un dispositivo** para probar la app sin tener el móvil. {#m-emul}
- **ActivityManager**: **interfaz que da acceso a servicios del sistema, como la lista de aplicaciones en ejecución**. {#m-activity}

## Python: lo básico
- **Función**: se define con **def**. {#y-def}
- **Bloques**: los delimita **la indentación (sangría)**. {#y-indent}
- **Excepciones**: se capturan con **try / except**. En Java es try / catch. {#y-try}
- **Tupla** `(1, 2)`: es **inmutable**. Las listas y los diccionarios se pueden modificar. {#y-tupla}
- **Diccionario**: **`{"clave": "valor"}`**. La lista va entre corchetes. {#y-dicc}
- **append()**: **añade un elemento al final** de la lista; `insert()`, en una posición; `extend()`, varios. {#y-append}
- **None**: **ausencia de valor**. {#y-none}
- **int()**: **convierte una cadena en número entero**; `float()`, en decimal; `str()`, en texto. {#y-int}

## Python: qué sale por pantalla
- **`7 // 2` = 3**: división entera. `7 / 2` da 3.5 y `7 % 2`, el resto, 1. {#z-div}
- **`2 ** 3` = 8**: es la potencia. {#z-pot}
- **`len("Zaragoza")` = 8**: cuenta los caracteres. {#z-len}
- **`list(range(5))` = [0, 1, 2, 3, 4]**: empieza en 0 y no incluye el 5. {#z-range}
- **`range(2, 10, 3)` = 2, 5, 8**: inicio, fin sin incluir y paso. {#z-range3}
- **`[x*2 for x in range(3)]` = [0, 2, 4]**: aplica la operación a 0, 1 y 2. {#z-compr}
- **`"abc"[::-1]` = "cba"**: el paso −1 da la vuelta al texto. {#z-slice}
- **find()**: da la posición de la primera aparición, empezando en 0. En el supuesto la letra buscada está en la posición **9**. Si no aparece, devuelve −1. {#z-find}
- **Valor por defecto mutable** (`x=[]`): la lista se crea una sola vez y las llamadas la comparten. Salen **[1] y [1, 1]**. {#z-mutable}
- **`ö` es «ö»**: 'hello' y 'hellö' son distintas, así que `!=` da **True**. {#z-unicode}
- **`^` entre conjuntos**: los elementos que están en uno solo de los dos. Entre {1, 2} y {2, 3, 4} sale **{1, 3, 4}**. {#z-sets}
- **Función recursiva `fun(4, 2)`**: multiplica 2 × 4 × 3 × 2 × 1 = **48**. {#z-fun}

## JavaScript y formatos de datos
- **`===`**: compara **el valor y el tipo, sin conversión**. `1 === '1'` es false; `1 == '1'`, true. {#s-igual}
- **let y const**: las dos tienen ámbito de bloque, pero **const no permite reasignar la variable**. {#s-const}
- **Promise**: **resultado futuro de una operación asíncrona** (`.then`, `async/await`). {#s-promise}
- **AJAX**: **actualiza partes de la página sin recargarla entera**. {#s-ajax}
- **JSON**: **pares clave-valor y listas, en texto**. {#s-json}
- **YAML**: **usa la indentación para estructurar los datos**. Es habitual en ficheros de configuración. {#s-yaml}
- **XML bien formado**: **un único elemento raíz y todas las etiquetas bien cerradas y anidadas**. Es válido si, además, cumple un DTD o un XSD. {#s-xml}

## HTML
- **HTML**: **HyperText Markup Language**. Es un lenguaje de marcado, no de programación. {#h-html}
- **Reparto**: HTML estructura, **CSS da el estilo** y JavaScript, la interactividad. {#h-reparto}
- **HTML5**: añade **etiquetas semánticas que definen mejor los bloques de contenido** y hacen el código más legible. {#h-html5}
- **`<section>`**, con `<header>`, `<nav>`, `<article>`, `<aside>` y `<footer>`, **organiza el contenido de la página**. {#h-section}
- **`<video>`**: **inserta vídeo sin plugins**. {#h-video}
- **`<ol>`**: **lista numerada**. {#h-ol}
- **`<ul>`**: **lista desordenada, con viñetas**. Cada elemento es un `<li>`. {#h-ul}
- **`<br/>`**: **salto de línea**. `<hr/>` dibuja una línea horizontal. {#h-br}
- **`<title>`**: **título que aparece en la pestaña del navegador**. {#h-title}
- **Entidades**: **`&oacute;` es «ó»**, `&ntilde;` es «ñ» y `&nbsp;`, un espacio. {#h-entidad}
- **alt**: **texto alternativo de la imagen, esencial para la accesibilidad**. {#h-alt}
- **title** en una imagen: **texto emergente al pasar el ratón**. {#h-titleimg}
- **`<form method="post">`**: los datos van **en el cuerpo de la petición**. Con GET van en la URL. {#h-post}
- **Supuesto del portal**: el código que empieza por `<html>` y lleva `<head>` y `<body>` es **una página web en HTML**. {#h-portal}
- **Menú hecho con una fila de tabla** (`<tr>`): cada opción es una celda, así que se añade **`<td>Salir</td>`**. {#h-td}

## CSS
- **Selectores**: **`#menu` selecciona el elemento con id menu**; `.menu`, por clase; `menu`, por etiqueta. {#c-id}
- **Especificidad**: gana el más específico, **id > clase > etiqueta**. Con `a#enlace { color: black }` el enlace se ve **negro**. {#c-especif}
- **Modelo de caja**, de dentro afuera: **contenido, padding, border, margin**. {#c-caja}
- **display: flex**: **distribuye y alinea los elementos hijos en fila o en columna**. {#c-flex}
- **display: none**: en CSS, el elemento desaparece **y no ocupa espacio**; el que lo oculta dejando el hueco es `visibility: hidden`. Cuidado: la plantilla provisional de un examen dio por buena **«invisible, pero ocupando espacio en la página»**. {#c-none}
- **Media query**: **aplica estilos según el dispositivo, como el ancho de pantalla**. {#c-media}
- **Diseño responsive**: **se adapta al tamaño de la pantalla de cualquier dispositivo**. {#c-resp}
- **Estilo en línea** (`style="margin: 0 auto; font-size: 20px"`): da **márgenes y tamaño de fuente solo a esa lista**. {#c-linea}
- **`list-style-type: none`**: **quita las viñetas** de las listas; los elementos siguen viéndose. {#c-vinetas}
- **`<link rel="stylesheet">`**: enlaza la hoja de estilos. Sin él, **el HTML se muestra, pero sin los estilos de ese fichero**. {#c-link}
- **text-align: center** centra, **font-weight: normal** quita la negrita y **font-style: italic** pone cursiva. {#c-texto}

## HTTP, API y servicios web
- **POST**: en REST, **crea un recurso nuevo**. GET lee; PUT y PATCH actualizan. {#w-post}
- **DELETE**: **elimina un recurso**. {#w-delete}
- **Código 500**: **error interno del servidor**. Los 2xx son éxito, los 3xx redirección y los 4xx, error del cliente (404, no encontrado). {#w-500}
- **REST**: **patrón de arquitectura que describe cómo se identifican, acceden y manipulan los recursos mediante una API**. No es un protocolo. {#w-rest}
- Una API REST intercambia los datos normalmente en **JSON (o XML)**. {#w-json}
- **SOAP**: protocolo que **intercambia mensajes en XML**. {#w-soap}
- **WSDL**: **describe la interfaz** de un servicio SOAP. {#w-wsdl}
- **UDDI**: **catálogo o registro de servicios web**. {#w-uddi}
- **Cadena de consulta (query string)**: la parte **`?id=5&tipo=a`** de una URL. {#w-query}
- **HTTP/2 y HTTP/3**: aportan **multiplexación de peticiones y mejor rendimiento**. HTTP/3 va sobre QUIC, que usa UDP. {#w-http2}
- **CORS**: **cabeceras con las que un servidor autoriza peticiones desde otros orígenes**. {#w-cors}
- **Cookie**: **fichero pequeño de datos que la web guarda en el navegador**. Las no técnicas piden consentimiento. {#w-cookie}
- **CMS**: **gestor de contenidos para crear y administrar webs sin programar** (WordPress, Drupal). {#w-cms}
- **SPF**: registro DNS que dice **qué servidores pueden enviar correo en nombre del dominio**. {#w-spf}
- **Certificado de sede electrónica**: garantiza **que la web es la auténtica de la Administración y que la comunicación va cifrada**. {#w-sede}
- **httpd.conf**: fichero de Apache con **el puerto de escucha (Listen) y el directorio raíz (DocumentRoot)**. {#w-apache}

## Git
- **Git**: **sistema de control de versiones distribuido**. Subversion y CVS son centralizados. {#g-git}
- Además de Git, son control de versiones Mercurial y BitKeeper. **«VND» no lo es**. {#g-vnd}
- **git commit**: **guarda los cambios en el historial local**. `git push` los envía al remoto. {#g-commit}
- **git pull** = **git fetch seguido de git merge**. {#g-pull}
- **git checkout -b nueva**, o `git switch -c nueva`: **crea una rama y se cambia a ella**. {#g-rama}
- **merge y rebase**: **merge conserva la historia con un commit de fusión; rebase reaplica los commits sobre otra base y la deja lineal**. {#g-rebase}
- **Conflicto de fusión**: **dos ramas cambian las mismas líneas de forma distinta**. {#g-conflicto}
- **Pull request**: **solicitud para revisar e integrar los cambios de una rama en otra**. {#g-pr}
- **.gitignore**: **ficheros y carpetas que Git no debe versionar**. {#g-ignore}
- **git init --bare**: **crea un repositorio vacío para servidor**, sin directorio de trabajo. {#g-bare}
- **Gestión de la configuración**: **controla los cambios en el código fuente y la documentación**. {#g-config}

## Docker, Kubernetes e integración continua
- **FROM** en un Dockerfile: **imagen base**. RUN ejecuta órdenes al construir y CMD, al arrancar. {#d-from}
- **docker ps**: **contenedores en ejecución**; con `-a`, también los parados. {#d-ps}
- **docker commit**: **crea una imagen a partir de un contenedor**. {#d-commit}
- **docker volume create**: **crea un volumen para conservar los datos**. {#d-volume}
- **Docker Compose**: **define y arranca aplicaciones de varios contenedores con un fichero YAML**. {#d-compose}
- **Kubernetes**: **orquesta contenedores**: los despliega, escala y gestiona en varios servidores. {#d-k8s}
- **Integración continua (CI)**: **integrar el código a menudo en un repositorio compartido, con compilación y pruebas automáticas**. {#d-ci}

## Ciclo de vida del software
- **Fases**: análisis, diseño, implementación, **pruebas**, despliegue y mantenimiento. Tras la implementación van **las pruebas**. {#v-fases}
- **Análisis**: **define los requisitos y funcionalidades**, el «qué». El diseño decide el «cómo». {#v-analisis}
- **Modelo en espiral (Boehm)**: **iteraciones con análisis de riesgos en cada vuelta**. {#v-espiral}
- **Modelo iterativo**: **versiones funcionales en ciclos cortos y repetidos**. En la cascada, las fases van una tras otra. {#v-iterativo}
- **Métrica v3**: **metodología de la Administración española para planificar, desarrollar y mantener sistemas de información**. {#v-metrica}
- **Siglas de Métrica v3**: PSI planificación, **EVS estudio de viabilidad**, ASI análisis, DSI diseño, CSI construcción, IAS implantación y MSI mantenimiento. {#v-evs}

## Metodologías ágiles
- **Ágil**: **se centra en la entrega continua y en adaptarse a los cambios**. {#x-agil}
- **Scrum** trabaja en iteraciones cortas, de un mes como máximo, llamadas **sprints**. {#x-sprint}
- **Product Owner**: **maximiza el valor del producto y gestiona el Product Backlog**. {#x-owner}
- **Priorizar las historias de usuario y responder del valor** es cosa del Product Owner, **no del equipo de desarrollo**. {#x-equipo}
- **Sprint Review**: **reunión al final del sprint para revisar lo construido con los interesados**. La Retrospective revisa cómo se ha trabajado. {#x-review}
- **Kanban**: **tablero que muestra el flujo de trabajo y límite del trabajo en curso (WIP)**. {#x-kanban}

## UML y pruebas
- **Diagrama de clases**: **clases con atributos, métodos y relaciones**. {#t-clases}
- **Diagrama de casos de uso**: **actores del sistema y funciones que necesitan**, desde su punto de vista. {#t-casos}
- **Diagrama de secuencia**: **interacción entre objetos ordenada en el tiempo**. {#t-secuencia}
- **Pruebas unitarias**: **unidades pequeñas de código, aisladas** (JUnit, pytest). {#t-unit}
- **Pruebas de aceptación**: las hace **el usuario final para dar su conformidad**. {#t-acept}
- **Pruebas de regresión**: **comprueban que los cambios no han estropeado lo que ya funcionaba**. {#t-regres}
- **Caja negra**: **comprueba entradas y salidas sin mirar el código interno**. La caja blanca sí lo mira. {#t-negra}

## Accesibilidad y usabilidad
- **RD 1112/2018**: **accesibilidad de los sitios web y aplicaciones móviles del sector público**. {#a-rd}
- **WCAG**, cuatro principios: **perceptible, operable, comprensible y robusto**. {#a-wcag}
- **Niveles de conformidad**: **A, AA y AAA**. El sector público debe cumplir el AA. {#a-niveles}
- **Usabilidad**: la web es usable si **el usuario aprende a manejarla de forma rápida y eficiente**. {#a-usab}

## Licencias y sistemas de información
- **GPL**: licencia **copyleft: las obras derivadas se distribuyen con la misma licencia**. MIT y Apache son permisivas. {#l-gpl}
- **Software libre**: tiene licencia, y **su autor conserva los derechos morales sobre el código**. {#l-moral}
- **Gestor documental**: consta de **contenido, metadatos y búsquedas**. {#l-gestor}
- **Sistema de Información Geográfica (SIG)**: guarda los datos en **modelo raster** (celdas) **y vectorial** (puntos, líneas y polígonos). {#l-sig}
