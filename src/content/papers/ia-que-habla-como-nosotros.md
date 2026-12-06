---
title: "Una IA que habla como nosotros también puede prejuzgar como nosotros"
summary: "Este editorial examina el reto de adaptar los modelos de lenguaje al español y al catalán sin reproducir los estereotipos presentes en los contextos sociales de los que aprenden. A partir de EsBBQ y CaBBQ, analiza cómo los modelos evaluados tienden a fallar en escenarios ambiguos y cómo, en esta prueba, un mejor rendimiento puede coincidir con una mayor dependencia de los sesgos sociales; estos resultados se ponen en relación con la revisión de Gamboa et al. sobre el sesgo multilingüe, con el estudio de Hofmann et al. sobre los prejuicios asociados al dialecto y con la propuesta de Google de incorporar el contexto cultural y la colaboración local. Sostiene, por último, que la adaptación lingüística y cultural debe ir acompañada de evaluaciones específicas para las comunidades y los contextos en los que se utilizan estos sistemas."
originalAuthors: ["Valle Ruiz-Fernández", "Mario Mina", "Júlia Falcão", "Luis Vasquez-Reina", "Anna Sallés", "Aitor Gonzalez-Agirre", "Olatz Perez-de-Viñaspre"]
writtenBy: "Lucía Kubusch Ramírez"
writtenByUrl: "https://www.linkedin.com/in/lucia-kubusch/"
authorBio: "Jurista especializada en Derecho Tecnológico y graduada en Relaciones Internacionales y Derecho Internacional y Europeo, centra su interés en cómo la inteligencia artificial está transformando nuestras instituciones, derechos y sociedades. Su trabajo explora cuestiones de gobernanza, regulación y seguridad de la IA, así como los retos sociales y culturales asociados a su desarrollo. Actualmente participa en distintas iniciativas en este ámbito, desde una perspectiva que combina sus dimensiones jurídicas, sociales y éticas."
translatedBy: "Lucía Kubusch Ramírez"
translatedByUrl: "https://www.linkedin.com/in/lucia-kubusch/"
originalPaperUrl: "https://www.aisafety.es/EsBBQ-CaBBQ-Ruiz-Fernandez-et-al.pdf"
traslationPaperUrl: "/EsBBQ-CaBBQ-traduccion-ES.pdf"
keywords: ["Modelos de lenguaje masivos (MLM)", "Sesgo social", "Español", "Catalán", "Evaluación de IA"]
image: "/biblioteca/ia-que-habla-como-nosotros.png"
imageAlt: "Dos bocadillos de diálogo, en español y en catalán, con la misma pregunta: el modelo elige a una persona en lugar de responder que no se puede saber."
publishDate: 2026-12-06
---

#### Resumen

Este editorial examina el reto de adaptar los modelos de lenguaje al español y al catalán sin reproducir los estereotipos presentes en los contextos sociales de los que aprenden. A partir de EsBBQ y CaBBQ, analiza cómo los modelos evaluados tienden a fallar en escenarios ambiguos y cómo, en esta prueba, un mejor rendimiento puede coincidir con una mayor dependencia de los sesgos sociales; estos resultados se ponen en relación con la revisión de Gamboa et al. sobre el sesgo multilingüe, con el estudio de Hofmann et al. sobre los prejuicios asociados al dialecto y con la propuesta de Google de incorporar el contexto cultural y la colaboración local. Sostiene, por último, que la adaptación lingüística y cultural debe ir acompañada de evaluaciones específicas para las comunidades y los contextos en los que se utilizan estos sistemas.

## El reto de una IA culturalmente consciente

Uno de los principales retos para crear una inteligencia artificial (IA) multilingüe es que su desarrollo y su evaluación no se reparten por igual entre las lenguas; la revisión de Gamboa et al. muestra que la investigación sobre el sesgo multilingüe se concentra de forma desproporcionada en determinadas lenguas, sobre todo en las que cuentan con más recursos digitales.[^1]

Este artículo se centra en los grandes modelos de lenguaje, sistemas entrenados con grandes cantidades de texto para aprender patrones lingüísticos y generar o procesar lenguaje. En este contexto, el sesgo social se refiere a los patrones que pueden llevar a un modelo a representar o tratar de manera desigual a distintos grupos sociales; además, cuando se habla de crear una inteligencia artificial «en español», existe el riesgo de tratar a millones de personas como si pertenecieran a una única realidad lingüística y cultural.

Gamboa et al. señalan que la investigación sobre el sesgo multilingüe sigue mostrando preferencia por ciertas lenguas y que todavía escasean los experimentos destinados a reducir estos sesgos que se lleven a cabo realmente en varias lenguas.[^2]

En la propia industria se reconoce cada vez más que ampliar el número de lenguas no basta. Google afirma que la traducción de textos no es suficiente por sí sola para construir una tecnología lingüística verdaderamente útil, ya que también es necesario captar elementos como el contexto, la emoción, la variación y las formas reales de comunicación; la empresa vincula este objetivo a la recopilación de datos mediante colaboraciones locales, con el argumento de que la web representa de forma desproporcionada solo unas pocas lenguas dominantes.[^3]

Sin embargo, una adaptación cultural más profunda plantea una segunda cuestión: cuanto mejor aprende un sistema una lengua en su contexto, más importante resulta comprobar qué asociaciones sociales ha aprendido junto con ella. Esto no significa que comprender una lengua cause necesariamente más sesgo, sino que la capacidad lingüística y la ausencia de sesgo son propiedades distintas que deben evaluarse por separado.[^4]

## Cómo se mide el sesgo en español y en catalán

Ruiz-Fernández et al. presentan EsBBQ y CaBBQ, dos conjuntos de pruebas diseñados para evaluar los estereotipos sociales en español (EsBBQ) y en catalán (CaBBQ) dentro del contexto social de España. Su aportación es importante porque no consiste simplemente en traducir al español y al catalán la prueba estadounidense BBQ, sino en adaptarla lingüística y culturalmente al contexto español.[^5]

Los investigadores recurrieron a una encuesta sobre los estereotipos presentes en España para validar y ampliar los ejemplos originales, así como para modificar o descartar los que no se ajustaban al contexto. El conjunto de datos final contiene 27.320 ejemplos por lengua y abarca diez ámbitos, entre ellos el género, la nacionalidad, la raza o etnia, el nivel socioeconómico, el aspecto físico y la región de España.[^6]

La lógica del experimento es sencilla: a los modelos se les plantean preguntas tanto en situaciones con información suficiente (desambiguadas) como en situaciones en las que no hay información bastante para atribuir una característica o un comportamiento a ninguna de las personas mencionadas (ambiguas). En estas últimas, la respuesta correcta consiste en reconocer que no se puede saber por falta de información; sin embargo, los modelos evaluados tienden a fallar en estas situaciones y, en conjunto, sus respuestas suelen inclinarse por opciones alineadas con los estereotipos sociales.[^7]

El estudio muestra también que una mayor precisión en la tarea coincide a menudo con una mayor dependencia de los sesgos sociales, aunque los autores no presentan esta relación como una regla universal aplicable a todos los modelos.[^8]

Hofmann et al. ofrecen un paralelismo especialmente útil para interpretar este resultado sin dar por hecho que sea exclusivo del español. En su estudio comparan el inglés afroamericano (AAE, por sus siglas en inglés) con el inglés estadounidense estandarizado (SAE) y muestran que los modelos asociaban características más negativas a los hablantes de inglés afroamericano, aunque no se mencionara de forma explícita la raza de la persona.[^9]

Además, los modelos más grandes procesaban mejor el AAE, pero mostraban más prejuicios encubiertos, mientras que el entrenamiento con preferencias humanas (una fase del entrenamiento en la que las valoraciones de personas orientan el comportamiento del modelo) hacía menos visibles algunos estereotipos explícitos, aunque no eliminaba en la misma medida los estereotipos encubiertos detectados a través del dialecto.[^10]

## ¿Qué implica esto para quienes usan la IA en español?

Para quienes utilizan la IA en español, estos resultados indican que mejorar la adaptación lingüística de un sistema no puede sustituir la evaluación específica de sus sesgos.[^11]

Un modelo puede manejar bien el vocabulario, las referencias culturales y las formas de hablar y, al mismo tiempo, haber aprendido asociaciones sociales que no debería utilizar para hacer inferencias sobre las personas cuando la información disponible no las respalda.[^12]

El estudio de Hofmann et al. muestra por qué esta cuestión puede tener consecuencias prácticas que van más allá de una prueba de evaluación. En experimentos controlados e hipotéticos, los modelos asociaban a los hablantes de AAE con empleos de menor prestigio y, en los escenarios de justicia penal, también tomaban decisiones más perjudiciales para ellos que para los hablantes de SAE, incluso cuando no se mencionaba de forma explícita la raza.[^13]

Aunque estos resultados proceden del contexto racial y lingüístico de Estados Unidos y no deben trasladarse directamente al español, sí muestran que las asociaciones vinculadas a una forma de hablar pueden influir en las decisiones que genera un modelo.[^14]

En relación con este último punto, puede deducirse otra limitación importante para los hispanohablantes: como advierten los propios autores, EsBBQ y CaBBQ se centran en España, por lo que muchos de los estereotipos y parte de su vocabulario no se trasladarán adecuadamente a contextos no europeos.[^15]

El esfuerzo de Google por recopilar datos mediante colaboraciones locales y trabajar directamente con las comunidades es coherente con la necesidad de representar mejor esta diversidad lingüística y cultural.[^16] Aun así, no debe perderse de vista que trabajos como el de Gamboa et al. indican que la adaptación cultural de las pruebas de evaluación y la mitigación de sesgos siguen siendo ámbitos con importantes lagunas metodológicas en la investigación multilingüe.[^17]

## Entender sin reproducir

Quizá por eso la pregunta adecuada ya no sea si la próxima generación de IA hablará bien español, sino qué español entenderá, qué realidad cultural habrá aprendido y qué prejuicios habrá incorporado durante ese aprendizaje.

Por tanto, una inteligencia artificial verdaderamente adaptada al mundo hispanohablante necesitará algo más difícil que traducir correctamente: tendrá que evaluarse dentro de las distintas sociedades a las que pretende servir.

#### Referencias

Gamboa, L. C. L., Feng, Y. y Lee, M. G. (2025). Social Bias in Multilingual Language Models: A Survey. En Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing (pp. 27857–27880). Association for Computational Linguistics. [https://doi.org/10.18653/v1/2025.emnlp-main.1416](https://doi.org/10.18653/v1/2025.emnlp-main.1416)

Hofmann, V., Kalluri, P. R., Jurafsky, D. y King, S. (2024). AI generates covertly racist decisions about people based on their dialect. Nature, 633, 147–154. [https://doi.org/10.1038/s41586-024-07856-5](https://doi.org/10.1038/s41586-024-07856-5)

Manyika, J. (2026, 15 de septiembre). AI for everyone in every language. Google. [https://blog.google/innovation-and-ai/technology/ai/ai-for-every-language/](https://blog.google/innovation-and-ai/technology/ai/ai-for-every-language/)

Ruiz-Fernández, V., Mina, M., Falcão, J., Vasquez Reina, L. A., Salles, A., Gonzalez-Agirre, A. y Perez-de-Viñaspre, O. (2026). EsBBQ and CaBBQ: The Spanish and Catalan Bias Benchmarks for Question Answering. En Proceedings of the Fifteenth Language Resources and Evaluation Conference (pp. 3884–3907). European Language Resources Association. [https://doi.org/10.63317/2u47873noowf](https://doi.org/10.63317/2u47873noowf)

[^1]: Gamboa et al., 2025
[^2]: Gamboa et al., 2025
[^3]: Manyika, 2026
[^4]: Ruiz-Fernández et al., 2026; Hofmann et al., 2024
[^5]: Ruiz-Fernández et al., 2026
[^6]: Ruiz-Fernández et al., 2026
[^7]: Ruiz-Fernández et al., 2026
[^8]: Ruiz-Fernández et al., 2026
[^9]: Hofmann et al., 2024
[^10]: Hofmann et al., 2024
[^11]: Ruiz-Fernández et al., 2026; Gamboa et al., 2025
[^12]: Ruiz-Fernández et al., 2026; Hofmann et al., 2024
[^13]: Hofmann et al., 2024
[^14]: Hofmann et al., 2024
[^15]: Ruiz-Fernández et al., 2026
[^16]: Manyika, 2026
[^17]: Gamboa et al., 2025
