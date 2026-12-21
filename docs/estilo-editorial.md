# Estilo editorial para contenido de actualidad (guías y casos)

Referencia para cualquier material de SIMCII sobre hechos de actualidad (contingencias, fiscalizaciones, casos SMA). Modelo de escritura: notas de prensa chilena como BioBioChile ("La cronología del desastre ambiental de Anglo American en el Mapocho", 21-dic-2026) y ADN Radio ("Crisis ambiental del Mapocho: exautoridad de Medio Ambiente advierte que la emergencia era totalmente predecible", 21-dic-2026).

## Cómo se escribe

- **Entrada de noticia.** El primer párrafo cuenta qué pasó, dónde, cuándo y quién, en una o dos frases. Nada de "Esta guía explica…" ni "En este artículo…".
- **Párrafos cortos**: dos o tres frases. Una idea por párrafo.
- **Verbos de acción y sujeto claro**: "La SMA ordenó reducir las descargas", no "Se dictaron medidas".
- **Atribución en la misma frase**: "según los antecedentes que recopiló la SMA", "informó Aguas Andinas", "de acuerdo con el Gobierno de Santiago". La fuente va donde va el dato.
- **Cronologías con subtítulo fechado en negrita**: "**25 de noviembre: una falla eléctrica provocó el primer vertimiento.**" seguido de uno o dos párrafos. Preferir esto a tablas de fechas.
- **Intertítulos (H2) temáticos y concretos**: "Presencia de metales en el agua", "Anglo American descartó riesgo ambiental". No moralejas ("Qué enseña el caso"), no preguntas retóricas.
- **Negritas solo en el dato que importa** dentro de la frase, una o dos por párrafo como máximo. No mini-títulos en negrita al inicio de cada viñeta.
- **Cifras con unidad y comparación**: "cerca de 150 litros por segundo", "casi 94 veces el límite para riego".
- **Postura de la empresa** con verbo neutro: "la compañía atribuyó", "la minera sostuvo".
- **Estado procesal en lenguaje normal, dentro del texto**: "la SMA formuló cargos; la empresa tiene 15 días hábiles para presentar descargos". Nunca un recuadro de descargo legal.

## Prohibido

- Recuadros o párrafos tipo "Actualizado el…", "Resume información pública de…", "Los cargos son una formulación preliminar, no una sanción…", "Situación al…". La fecha va en los metadatos (`dateModified`) y el estado del caso se cuenta en el texto.
- Metatexto: "esta guía", "a continuación", "como se verá", "en resumen".
- Moralejas y aforismos: "La lección vale para…", "X vale lo que valen sus respaldos", "no es un extra".
- Construcciones "no es X, sino Y", tríadas forzadas, rayas (—), remates dramáticos.
- Cualquier rastro del encargo: SEO, impresiones, palabras clave, "como pediste".

## Gráficos e infografías

Estilo de infografía de prensa, no de "dashboard":

- Fondo oscuro igual al sitio (`#1F2024`), sin recuadro blanco. Texto claro (`#EEECE6`), grises (`#A6A39C`) para lo secundario y **un solo color de acento** (rojo `#E5604F`) para lo que importa.
- Títulos que afirman el hallazgo ("El Mapocho llegó a casi 94 veces el límite para riego"), fuente serif para título y anotaciones.
- Sin tarjetas con borde, sin franjas de color, sin círculos numerados de colores, sin leyendas: etiquetas directas sobre el dato.
- Mapas con geografía real (trazados de OpenStreetMap), no esquemas inventados.
- No graficar lo que una frase o una lista dicen mejor (regla Tufte 22). Una cronología se escribe; no se dibuja en columnas de colores.
- Pie con fuente de los datos y "Infografía: SIMCII".
- Skills: `tufte-data-viz` para reglas de gráfico.
