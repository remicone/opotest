---
titulo: Bases de datos y SQL
temas: Bases de datos; Supuesto · SQL Oracle
---
Modelo relacional, normalización, SQL (DDL, DML, DCL, TCL), Oracle y PL/SQL, transacciones, NoSQL y Business Intelligence.

## Modelo relacional y entidad-relación
- **Clave primaria**: identifica cada fila, única y sin nulos (crea un índice). **Clave foránea**: apunta a la clave primaria de otra tabla → **integridad referencial** (ON DELETE CASCADE / SET NULL). **UNIQUE**: sin repetidos (puede admitir NULL).
- Relación **muchos a muchos** → una tabla nueva con las claves de ambas. **Entidad débil**: necesita una entidad fuerte para identificarse.
- **Índice**: acelera las búsquedas (frena un poco las inserciones). **Vista**: consulta almacenada usada como tabla virtual; sirve para restringir el acceso. **Vista materializada**: sí guarda datos.
- Tres niveles de abstracción del SGBD: externo, lógico (conceptual) y físico.
- Álgebra relacional: **selección** (σ, filas), **proyección** (π, columnas), unión, diferencia, producto, join.

## Normalización
- Objetivo: **eliminar redundancias** y anomalías y garantizar la consistencia.
- **1FN**: atributos atómicos, sin grupos repetitivos. **2FN**: 1FN + cada atributo no clave depende de **toda** la clave. **3FN**: 2FN + sin **dependencias transitivas**. **FNBC**: todo determinante es clave candidata.

## SQL: sublenguajes
| Sublenguaje | Sentencias |
|---|---|
| **DDL** (definición) | CREATE, **ALTER** (ADD, MODIFY, DROP columna), **DROP**, **TRUNCATE** |
| **DML** (manipulación) | SELECT, INSERT, **UPDATE**, DELETE |
| **DCL** (control) | **GRANT**, REVOKE |
| **TCL** (transacciones) | **COMMIT**, **ROLLBACK**, SAVEPOINT |
- **DROP TABLE**: borra la tabla entera. **TRUNCATE**: vacía la tabla, conserva la estructura, rápido y sin ROLLBACK. **DELETE**: borra filas (con WHERE; sin él, todas), se puede deshacer.
- **UPDATE tabla SET campo = valor WHERE …** (sin WHERE cambia todas las filas).

## SQL: consultas
- **SELECT DISTINCT**: quita duplicados. **ORDER BY … DESC** (ASC por defecto).
- **WHERE** filtra filas antes de agrupar; **GROUP BY** agrupa; **HAVING** filtra grupos.
- Agregados: **COUNT(\*)** (filas), COUNT(columna) (sin nulos), COUNT(DISTINCT x), SUM, AVG, MAX, MIN.
- **LIKE 'Zar%'**: empieza por Zar (% cualquier secuencia, _ un carácter). **IS NULL** (nunca = NULL). NULL = ausencia de valor; en Oracle la cadena vacía es NULL.
- **INNER JOIN**: solo filas con coincidencia; **LEFT JOIN**: todas las de la izquierda (con NULL si no hay pareja). **UNION** quita duplicados; UNION ALL los mantiene. **Subconsulta**: SELECT anidado (IN, NOT EXISTS…).

## Transacciones
- **ACID**: Atomicidad (todo o nada), Consistencia, Aislamiento, Durabilidad.
- **COMMIT** confirma; **ROLLBACK** deshace hasta el último COMMIT; SAVEPOINT marca un punto intermedio.
- Aislamiento: **READ COMMITTED** evita lecturas sucias; SERIALIZABLE, el más estricto.
- Copia **en caliente**: con la base en marcha (Oracle: RMAN con ARCHIVELOG). **Redo log**: registra los cambios para recuperar tras un fallo.

## Oracle y PL/SQL
- **PL/SQL**: extensión procedimental de SQL de Oracle (variables, bucles, procedimientos, funciones, paquetes, triggers). Excepciones predefinidas o definidas por el usuario.
- **Trigger**: se ejecuta solo ante un evento (BEFORE/AFTER, FOR EACH ROW). **Procedimiento almacenado**: sentencias guardadas en la base.
- **Cursor explícito**: OPEN, FETCH en bucle, CLOSE (o FOR … IN cursor LOOP), para SELECT de varias filas.
- **SEQUENCE**: números únicos con **secuencia.NEXTVAL** (CURRVAL, el actual). **DUAL**: tabla para SELECT SYSDATE FROM DUAL. **DESC tabla**: estructura.
- Memoria: **SGA** (compartida) y **PGA** (de cada proceso). Usuario = esquema: DROP USER … CASCADE borra todos sus objetos.
- **Pool de conexiones**: reutiliza conexiones entre peticiones.

## NoSQL, Big Data y BI
- **NoSQL**: documentos (**MongoDB**, JSON/BSON), clave-valor (Redis), columnares (Cassandra), grafos (Neo4j).
- **Big Data**: Volumen, Velocidad, Variedad (y Veracidad, Valor); Hadoop, Spark.
- **Data Warehouse** alimentado por **ETL** (extraer, transformar, cargar); data marts. **BI** describe lo ocurrido; **Data Mining** busca patrones y predice.
- **SIG/GIS**: datos georreferenciados (vectoriales o ráster).
