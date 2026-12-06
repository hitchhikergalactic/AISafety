---
title: "An AI That Speaks Like Us Can Also Prejudge Like Us"
summary: "This editorial examines the challenge of adapting language models to Spanish and Catalan without reproducing the stereotypes present in the social contexts from which they learn. Drawing on EsBBQ and CaBBQ, it analyzes how the evaluated models tend to fail in ambiguous scenarios and how, in this benchmark, better performance may coincide with greater reliance on social biases. These results are considered alongside Gamboa et al.'s review of multilingual bias, Hofmann et al.'s study of dialect prejudice, and Google's proposal to incorporate cultural context and local collaboration. It argues that linguistic and cultural adaptation should be accompanied by evaluations specific to the communities and contexts in which these systems are used."
originalAuthors: ["Valle Ruiz-Fernández", "Mario Mina", "Júlia Falcão", "Luis Vasquez-Reina", "Anna Sallés", "Aitor Gonzalez-Agirre", "Olatz Perez-de-Viñaspre"]
writtenBy: "Lucía Kubusch Ramírez"
writtenByUrl: "https://www.linkedin.com/in/lucia-kubusch/"
authorBio: "A lawyer specialized in Technology Law and a graduate in International Relations and International and European Law, she focuses on how artificial intelligence is transforming our institutions, rights, and societies. Her work explores questions of AI governance, regulation, and safety, as well as the social and cultural challenges associated with its development. She currently takes part in several initiatives in this field, combining legal, social, and ethical perspectives."
translatedBy: "Lucía Kubusch Ramírez"
translatedByUrl: "https://www.linkedin.com/in/lucia-kubusch/"
originalPaperUrl: "https://www.aisafety.es/EsBBQ-CaBBQ-Ruiz-Fernandez-et-al.pdf"
traslationPaperUrl: "/EsBBQ-CaBBQ-traduccion-ES.pdf"
keywords: ["Large language models (LLMs)", "Social bias", "Spanish", "Catalan", "AI evaluation"]
image: "/biblioteca/ia-que-habla-como-nosotros.png"
imageAlt: "Two speech bubbles, in Spanish and Catalan, with the same question: the model picks a person instead of answering that it cannot be known."
publishDate: 2026-12-06
---

#### Abstract

This editorial examines the challenge of adapting language models to Spanish and Catalan without reproducing the stereotypes present in the social contexts from which they learn. Drawing on EsBBQ and CaBBQ, it analyzes how the evaluated models tend to fail in ambiguous scenarios and how, in this benchmark, better performance may coincide with greater reliance on social biases. These results are considered alongside Gamboa et al.'s review of multilingual bias, Hofmann et al.'s study of dialect prejudice, and Google's proposal to incorporate cultural context and local collaboration. It argues that linguistic and cultural adaptation should be accompanied by evaluations specific to the communities and contexts in which these systems are used.

## The challenge of culturally aware AI

One of the main challenges in creating multilingual artificial intelligence (AI) is that its development and evaluation are not evenly distributed across languages. Gamboa et al.'s review shows that research on multilingual bias is disproportionately concentrated on certain languages, especially those with greater digital resources. [^1]

This article focuses on large language models, systems trained on large amounts of text to learn linguistic patterns and generate or process language. In this context, social bias refers to patterns that can lead a model to represent or treat different social groups unequally. When discussing the creation of artificial intelligence “in Spanish,” there is also a risk of treating millions of people as though they belonged to a single linguistic and cultural reality.

Gamboa et al. point out that research on multilingual bias continues to show preferences for certain languages, and that there is still a shortage of experiments aimed at reducing these biases that are genuinely conducted across multiple languages.[^2]

Within industry itself, there is a growing recognition that expanding the number of languages is not enough. Google states that text translation alone is not enough to build genuinely useful language technology; it is also necessary to capture elements such as context, emotion, variation, and real-world forms of communication. The company links this goal to data collection through local collaborations, arguing that the web disproportionately represents only a few dominant languages.[^3]

But deeper cultural adaptation raises a second question: the better a system learns a language in its context, the more important it becomes to check which social associations it has learned along with it. This does not mean that understanding a language necessarily causes more bias; it means that linguistic capability and the absence of bias are different properties that must be evaluated separately.[^4]

## How bias is measured in Spanish and Catalan

Ruiz-Fernández et al. present EsBBQ and CaBBQ; these are two sets of benchmarks designed to evaluate social stereotypes in Spanish (EsBBQ) and Catalan (CaBBQ) within the social context of Spain. Their contribution is important because it does not consist merely of translating the U.S.-based BBQ benchmark into Spanish and Catalan, but of adapting it linguistically and culturally to the Spanish context.[^5]

The researchers used a survey on stereotypes present in Spain to validate and expand the original examples, as well as to modify or discard those that did not fit the context. The final dataset contains 27,320 examples per language and covers ten areas, including gender, nationality, race or ethnicity, socioeconomic status, physical appearance, and Spanish region.[^6]

The logic of the experiment is straightforward: the models are given questions both in situations with sufficient information (disambiguated) and in situations where there is not enough information to attribute a characteristic or behavior to any of the people mentioned (ambiguous). In the latter, the correct answer is to recognize that the answer cannot be known because there is insufficient information. However, the evaluated models tend to fail in these situations, and their aggregate responses tend to select answers aligned with social stereotypes.[^7]

The study also shows that greater accuracy on the task often coincides with greater reliance on social biases, although the authors do not present this relationship as a universal rule applicable to all models.[^8]

Hofmann et al. offer a particularly useful parallel for interpreting this result without assuming that it is specific to Spanish. In their study, they compare African American English (AAE) with Standardized American English (SAE) and show that the models associated more negative characteristics with speakers of African American English, even though the person's race was not explicitly mentioned.[^9]

In addition, larger models processed AAE better but showed greater covert prejudice, while training with human preferences (a training phase in which human evaluations guide the model's behavior) made some overt stereotypes less visible but did not eliminate the covert stereotypes detected through dialect to the same extent.[^10]

## What does this imply for those who use AI in Spanish?

For those who use AI in Spanish, these results suggest that improving a system's linguistic adaptation cannot replace the specific evaluation of its biases.[^11]

A model may handle vocabulary, cultural references, and ways of speaking well while, at the same time, having learned social associations that it should not use to make inferences about people when the available information does not support them.[^12]

Hofmann et al.'s study shows why this issue can have practical consequences beyond a benchmark. In controlled, hypothetical experiments, the models associated AAE speakers with less prestigious jobs. In the criminal-justice scenarios, they also made more harmful decisions for AAE speakers than for SAE speakers, even when race was not explicitly mentioned. [^13]

Although these results come from the racial and linguistic context of the United States and should not be transferred directly to Spanish, they do show that associations linked to a way of speaking can influence decisions generated by a model.[^14]

Related to this last point, another important limitation for Spanish speakers can be inferred: as the authors themselves warn, EsBBQ and CaBBQ are centered on Spain, so many of the stereotypes and some of their vocabulary will not transfer adequately to non-European contexts.[^15]

Google's effort to collect data through local collaborations and work directly with communities is consistent with the need to better represent this linguistic and cultural diversity.[^16] However, it should not be overlooked that work such as Gamboa et al. indicates that the cultural adaptation of benchmarks and bias mitigation remain areas with significant methodological gaps in multilingual research. [^17]

## Understanding without reproducing

Perhaps that is why the right question is no longer whether the next generation of AI will speak Spanish well, but which Spanish it will understand, which cultural reality it will have learned, and which prejudices it will have incorporated during this learning process.

Artificial intelligence truly adapted to the Spanish-speaking world will therefore need something more difficult than translating correctly: it will have to be evaluated within the different societies it is intended to serve.

#### References

Gamboa, L. C. L., Feng, Y., & Lee, M. G. (2025). Social Bias in Multilingual Language Models: A Survey. In Proceedings of the 2025 Conference on Empirical Methods in Natural Language Processing (pp. 27857–27880). Association for Computational Linguistics. [https://doi.org/10.18653/v1/2025.emnlp-main.1416](https://doi.org/10.18653/v1/2025.emnlp-main.1416)

Hofmann, V., Kalluri, P. R., Jurafsky, D., & King, S. (2024). AI generates covertly racist decisions about people based on their dialect. Nature, 633, 147–154. [https://doi.org/10.1038/s41586-024-07856-5](https://doi.org/10.1038/s41586-024-07856-5)

Manyika, J. (2026, September 15). AI for everyone in every language. Google. [https://blog.google/innovation-and-ai/technology/ai/ai-for-every-language/](https://blog.google/innovation-and-ai/technology/ai/ai-for-every-language/)

Ruiz-Fernández, V., Mina, M., Falcão, J., Vasquez Reina, L. A., Salles, A., Gonzalez-Agirre, A., & Perez-de-Viñaspre, O. (2026). EsBBQ and CaBBQ: The Spanish and Catalan Bias Benchmarks for Question Answering. In Proceedings of the Fifteenth Language Resources and Evaluation Conference (pp. 3884–3907). European Language Resources Association. [https://doi.org/10.63317/2u47873noowf](https://doi.org/10.63317/2u47873noowf)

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
