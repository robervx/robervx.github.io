---
title: "Qué atiende la Policía Local, más allá de las multas"
title_es: "¿Qué hace la Policía Local además de poner multas?"
title_en: "What Does Valencia's Local Police Actually Attend to Besides Fines?"
description: "Visualización interactiva de 414.328 intervenciones de la Policía Local de València en 2025, explorable por distrito, hora de la semana y cuatro episodios concretos. Proyecto de la asignatura de Visualización de Datos del Máster de Ciencia de Datos (UOC)."
summary_es: "Una visualización interactiva de las 414.328 intervenciones registradas por la Policía Local de València en 2025: se explora por distrito, se recorre la semana hora a hora y se comparan cuatro episodios con fechas concretas, para ver qué atiende realmente el cuerpo más allá de las multas."
summary_en: "An interactive visualization of the 414,328 interventions recorded by València's Local Police in 2025: explorable by district, walkable hour by hour through the week, and compared across four specific-date episodes, to see what the force actually attends to beyond fines."
status: prototype
status_es: "Prototipo"
status_en: "Prototype"
featured: false
date: 2026-11-15
kicker: "Data Visualization · UOC"
tags: [data-visualization, public-safety, urban-intelligence, interactive-dashboard, javascript, open-data, decision-support]
tag_pills:
  - { label: "Data Visualization", group: data }
  - { label: "Public Safety", group: urban }
  - { label: "Urban Intelligence", group: urban }
  - { label: "JavaScript", group: data }
tech: [html, css, javascript]
repo_url: "https://github.com/robervx/TiposIntervencionxBarrio-2025"
demo_url: "https://robervx.github.io/TiposIntervencionxBarrio-2025/"
---

## Contexto

Este proyecto nace en la asignatura de Visualización de Datos del Máster de Ciencia de Datos de la UOC. La pregunta de partida es sencilla: más allá de las multas, ¿en qué emplea realmente su tiempo la Policía Local? Para responderla se visualizan las **414.328 intervenciones** registradas en València durante 2025, explorables por distrito, recorriendo la semana hora a hora y comparando cuatro episodios con fechas concretas.

Lo dejo aquí tal cual se entregó, como parte del trabajo de la asignatura, más que como un caso cerrado.

<div class="callout">
  <div>
    <strong data-es="Nota sobre los datos" data-en="A note on the data">Nota sobre los datos</strong>
    <span data-es="La jornada operativa comienza a las 06h. Los registros sin distrito asignado cuentan para el conjunto de la ciudad, y la tasa territorial usa el padrón municipal a 1 de enero de 2025. El registro no incluye resultados sancionadores ni la valoración de los ciudadanos atendidos." data-en="The operational day starts at 06:00. Records with no assigned district count toward the city total, and the territorial rate uses the municipal register as of 1 January 2025. The dataset does not include sanction outcomes or citizen satisfaction ratings.">La jornada operativa comienza a las 06h. Los registros sin distrito asignado cuentan para el conjunto de la ciudad, y la tasa territorial usa el padrón municipal a 1 de enero de 2025. El registro no incluye resultados sancionadores ni la valoración de los ciudadanos atendidos.</span>
  </div>
</div>

## Cómo explorarlo

La visualización, publicada aparte en GitHub Pages ([ver demo](https://robervx.github.io/TiposIntervencionxBarrio-2025/)), permite tres lecturas complementarias del mismo conjunto de datos:

- **Por distrito** — qué tipos de intervención concentra cada distrito y cómo se compara con la tasa territorial de la ciudad.
- **Por hora de la semana** — cómo se reparte la carga a lo largo de los siete días, desde que arranca la jornada operativa a las 06h.
- **Por episodio** — una comparación entre cuatro fechas concretas para contrastar jornadas atípicas frente al patrón habitual.

## Fuentes y atribución

El código propio se distribuye bajo Apache License 2.0. La cartografía de distritos del Ajuntament de València se distribuye bajo CC BY 4.0, simplificada para esta visualización. La tipografía DM Sans se distribuye bajo SIL Open Font License 1.1. Los créditos completos y las fuentes de procedencia están en la propia visualización, en "Datos, fuentes y criterios de lectura".
