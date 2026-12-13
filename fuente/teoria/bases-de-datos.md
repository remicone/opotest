---
titulo: Bases de datos y SQL
temas: Bases de datos; Supuesto · SQL Oracle
---
Modelo relacional, normalización, SQL (DDL, DML, DCL, TCL), Oracle y PL/SQL, transacciones, NoSQL y Business Intelligence.

## Modelo relacional y entidad-relación
- **Clave primaria**: **identifica de forma única cada fila y no admite nulos**. {#m-pk}
- **Clave foránea** (o ajena): **garantiza la integridad referencial entre tablas**, porque apunta a la clave primaria de otra. {#m-fk}
- **Integridad referencial**: **la clave foránea apunta siempre a un registro existente, o es NULL**. {#m-integ}
- **UNIQUE**: **impide valores repetidos en la columna**. Puede admitir NULL. {#m-unique}
- **NULL**: **ausencia de valor o valor desconocido**. Se busca con IS NULL, nunca con `=`. {#m-null}
- **Relación muchos a muchos**: se convierte en **una tabla nueva con las claves de las dos entidades**. {#m-nm}
- **Entidad débil**: **necesita una entidad fuerte para identificarse**. {#m-debil}
- **Índice**: **acelera las búsquedas y consultas**. A cambio, frena un poco las inserciones. {#m-indice}
- **Vista**: **consulta almacenada que se usa como una tabla virtual**. {#m-vista}
- **Utilidad de las vistas**: **restringen el acceso, para que cada usuario vea solo ciertas filas o columnas**. {#m-vistaseg}
- **Niveles de un SGBD**: externo, lógico y físico. En el **lógico** **se definen las estructuras de datos que forman la base de datos**. {#m-niveles}
- **Álgebra relacional**: **la proyección elige columnas**; la selección elige filas. {#m-proy}

## Normalización
- **Objetivo**: **eliminar redundancias y garantizar la consistencia** de los datos. {#n-obj}
- **1FN**: **todos los atributos son atómicos**, sin grupos repetidos. {#n-1}
- **2FN**: **1FN y cada atributo no clave depende de la clave completa**, no de una parte. {#n-2}
- **3FN**: **2FN y ninguna dependencia transitiva de un atributo no clave sobre la clave primaria**. {#n-3}
- **FNBC** (Boyce-Codd): **todo determinante es clave candidata**. {#n-bc}

## SQL: definir tablas y permisos
- **DDL**, definición de datos: **CREATE**, ALTER, DROP y TRUNCATE. **CREATE TABLE es DDL**. {#d-ddl}
- **ALTER es DDL**; INSERT es DML y GRANT, DCL. {#d-alter}
- **DCL**, control de permisos: **GRANT** y REVOKE. {#d-dcl}
- **GRANT**: **concede permisos**; REVOKE los retira. {#d-grant}
- **DROP TABLE**: **elimina la tabla completa, con estructura y datos**. {#d-drop}
- **TRUNCATE TABLE**: **borra todas las filas y mantiene la estructura, de forma rápida**. En Oracle no se deshace. {#d-truncate}
- **ALTER TABLE … ADD**: **añade una columna a una tabla que ya existe**. {#d-add}
- **Añadir una clave ajena**: se altera la tabla hija, **`ALTER TABLE CALIFICACION ADD CONSTRAINT FK1 FOREIGN KEY (C_ID_ALUMNO) REFERENCES ALUMNO (A_ID_ALUMNO)`**. {#d-addfk}

## SQL: consultar
- **DISTINCT**: **elimina las filas duplicadas del resultado**. {#c-distinct}
- **`COUNT(DISTINCT ciudad)`**: **número de ciudades distintas**. {#c-countd}
- **COUNT**: **número de filas**. `COUNT(columna)` no cuenta los nulos. {#c-count}
- **ORDER BY nombre DESC**: **orden descendente**. El ascendente (ASC) es el normal. {#c-order}
- **LIKE 'Zar%'**: valores que **empiezan por «Zar»**. El % vale por cualquier texto y el _ por un carácter. {#c-like}
- **GROUP BY**: **agrupa filas con valores iguales para aplicar funciones de agregado**. {#c-group}
- **HAVING**: **filtra los grupos, después del GROUP BY**. WHERE filtra filas antes de agrupar. {#c-having}
- **INNER JOIN**: **solo las filas con coincidencia en las dos tablas**. {#c-inner}
- **LEFT OUTER JOIN**: todas las filas de la izquierda, **también las que coinciden**. Decir que las excluye es **incorrecto**. {#c-left}
- **UNION**: **combina los resultados y quita los duplicados**. UNION ALL los deja. {#c-union}
- **Subconsulta**: **un SELECT dentro de otra sentencia**. {#c-sub}

## Transacciones
- **ACID**: **atomicidad, consistencia, aislamiento y durabilidad**. {#t-acid}
- **COMMIT**: **confirma definitivamente los cambios**. {#t-commit}
- **ROLLBACK**: **deshace los cambios no confirmados desde el último COMMIT**. {#t-rollback}
- **READ COMMITTED**: nivel de aislamiento que **evita las lecturas sucias**, es decir, leer datos sin confirmar. {#t-read}
- **Pool de conexiones**: **gestiona conexiones a la base de datos para que las usen las aplicaciones web**, sin abrir una cada vez. {#t-pool}

## Oracle: administración
- **Memoria**: **SGA**, compartida, y **PGA**, privada de cada proceso. {#o-sga}
- **Redo log**: registra los cambios y **protege de perder la integridad si falla la corriente o el disco**. {#o-redo}
- **Copia en caliente**: **con la base de datos en funcionamiento**. La copia en frío obliga a pararla. {#o-caliente}
- **DESCRIBE (o DESC)**: **estructura de una tabla**. Ejemplo: **`desc producto;`**. {#o-desc}
- **DUAL**: tabla para **hacer SELECT de expresiones sin una tabla real**. `SELECT SYSDATE FROM DUAL`. {#o-dual}
- **SEQUENCE**: **genera números únicos consecutivos**, útiles como clave primaria. {#o-seq}
- **Siguiente valor de la secuencia**: **SQ1.NEXTVAL**. El actual, SQ1.CURRVAL. {#o-nextval}
- **Tipos de objeto que son vistas**: **VIEW y MATERIALIZED VIEW**. La segunda sí guarda los datos. {#o-matview}

## PL/SQL
- **PL/SQL**: **extensión procedimental de SQL de Oracle**, con variables, bucles y procedimientos. {#p-plsql}
- **Procedimiento almacenado**: **sentencias guardadas en la base de datos que se ejecutan con una llamada**. {#p-proc}
- **Trigger (disparador)**: **bloque que se ejecuta solo ante un evento**, como INSERT, UPDATE o DELETE. {#p-trigger}
- **Cursor explícito**: **OPEN, FETCH en bucle y CLOSE**, o bien un `FOR … IN cursor LOOP`. {#p-cursor}
- **SELECT que devuelve varias filas**: hace falta un cursor o BULK COLLECT. Es **incorrecto** decir que basta **un SELECT en el bloque de ejecución cargado en una tabla**. {#p-varias}
- **Excepciones**: **predefinidas o definidas por el usuario**. {#p-excep}

## Supuesto: tablas PRODUCTO y PROVEEDOR
- **Ver una columna**: **`select ciudad from proveedor;`**. Con DISTINCT no se repetirían. {#s-ciudad}
- **Filtrar filas**: **`select nombre from producto where color = 'VERDE';`**. {#s-verde}
- **Borrar filas**: **`delete from producto where color = 'ROJO';`**. Sin WHERE se borran todas. {#s-rojo}
- **Insertar**: vale `insert into proveedor values (…)` y vale indicar antes las columnas. **Las dos formas son correctas**; «insert new row» no existe. {#s-insert}
- **UPDATE**: **modifica filas existentes**. ALTER cambia la estructura, no los datos. {#s-updatedef}
- **Corregir un dato**: **`update proveedor set paginaweb = '…' where id_proveedor = 4;`**. {#s-update}
- **Crear una vista**: **`create view proveedores_para_ventas as select nombre, telefono from proveedor;`**. {#s-view}
- **Dar permiso de lectura**: **`grant select on proveedores_para_ventas to ventas;`**. {#s-grant}
- **Unir dos tablas**: **`where a.id_proveedor = b.id_proveedor and stock > 0`**. El stock está en PRODUCTO y el nombre, en PROVEEDOR. {#s-join}
- **Borrar un esquema entero**: **`drop user compras cascade;`**, con un usuario con privilegios suficientes. {#s-dropuser}

## Supuesto: tablas ALUMNO y CALIFICACION
- **Alumnos sin calificaciones**: valen tres formas, **la unión antigua con `(+)`, el LEFT JOIN filtrando por NULL y NOT EXISTS**. Las tres son correctas. {#s-sincal}
- **Clases con su media, sin repetir**: valen **`SELECT DISTINCT`** y **`GROUP BY A_CLASE`**. Las dos son correctas. {#s-media}

## NoSQL, Big Data y BI
- **MongoDB**: **NoSQL orientada a documentos (JSON/BSON)**. Redis es de clave-valor, Cassandra de columnas y Neo4j de grafos. {#b-mongo}
- **Big Data**: **volumen, velocidad y variedad**, más veracidad y valor. {#b-bigdata}
- **ETL**: **extraer, transformar y cargar los datos en un almacén de datos (Data Warehouse)**. {#b-etl}
- **Business Intelligence y Data Mining**: se distinguen por **la finalidad del análisis: el BI informa y la minería de datos predice**. {#b-bi}
- **SIG (GIS)**: trabaja con **datos georreferenciados**, asociados a una posición en el territorio. {#b-sig}
