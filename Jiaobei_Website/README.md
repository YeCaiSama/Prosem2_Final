# The Question the Machine Never Heard

**Yanchang He — Prosem 2 Final Project, 2026**

An interactive website that moves a pair of physical *jiaobei* through photography, training data, machine classification, and interpretation. The project combines hand-painted 3D-printed blocks, their STL geometry, a browser-based 3D environment, and a Google Teachable Machine image classifier.

The participant silently forms a yes-or-no question, casts the two physical blocks, and presents the result to the camera. The classifier can identify the arrangement, but it never receives the question. The work asks why a system-generated response can nevertheless feel personally addressed, and whether meaning comes from the system or from the person who relates its output to a private situation.

## Experience

1. Scroll from the physical world into the cyber world.
2. Form one concise yes-or-no question silently.
3. Select **BEGIN MACHINE DIVINATION** and allow camera access.
4. Cast both physical blocks and hold their final arrangement in view.
5. Keep the image still until the model remains above the 82% confidence threshold.
6. Read the classification, then decide how—or whether—it relates to the unheard question.

The three photographed casts introduce the conventional response structure before the machine interaction:

- **Shengjiao / 圣筊 / Yes** — one flat and one convex face
- **Yinjiao / 阴筊 / No** — two convex faces
- **Xiaojiao / 笑筊 / Re-ask** — two flat faces; an ambiguous or unresolved response

The painted surfaces are the artist's reinterpretation. The convex surface carries an unbroken line and the flat surface broken lines, connecting the physical cast to **heaven / 天**, **earth / 地**, and the **human interpreter / 人**. This is a visual proposition made for the project rather than a claim about traditional jiaobei iconography.

## Classification mapping

The labels exported by the Teachable Machine model are mapped as follows:

- `Yes (1TU 1PING)` → Shengjiao / one flat and one convex
- `No (2TU)` → Yinjiao / two convex
- `Unresolved (2PING)` → Xiaojiao / two flat / re-question
- `Waiting` → no result is triggered

A class must remain above **82% confidence for eight consecutive frames** before the website accepts it. The live class, probability, and threshold remain visible so that classification appears as a constructed process rather than an invisible answer.

## Context and references

The project draws on Suzanne Treister's *HEXEN 2.0*, Lu Yang's virtual worlds and 3D bodies, and Marco Godinho's *The Unknown in Suspense (Crystal Moon Blocks)*. Its research context also includes:

- Stéphanie Homola, “Pursue Good Fortune and Avoid Calamity: The Practice and Status of Divination in Contemporary Taiwan.” [DOI](https://doi.org/10.1179/0737769X13Z.0000000005)
- David Zeitlyn, “Finding Meaning in the Text: The Process of Interpretation in Text-Based Divination.” [DOI](https://doi.org/10.1111/1467-9655.00060)
