# The Question the Machine Never Heard

**Yanchang He — Prosem 2 Final Project, 2026**

An English-first, scroll-driven interactive website that moves a pair of physical *jiaobei* through photography, training data, machine classification, and interpretation. The project combines hand-painted 3D-printed blocks, their STL geometry, a browser-based 3D environment, and a Google Teachable Machine image classifier.

The participant silently forms a yes-or-no question, casts the two physical blocks, and presents the result to the camera. The classifier can identify the arrangement, but it never receives the question. The work asks why a system-generated response can nevertheless feel personally addressed, and whether meaning comes from the system or from the person who relates its output to a private situation.

This version is designed as a desktop and projection experience. It has no audio and is not optimized for mobile screens.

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

## Run locally

The site must be served over `localhost` or HTTPS for camera access. Do not open `index.html` directly with a `file://` URL.

Use VS Code Live Server, or run:

```bash
cd Jiaobei_Website
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in a desktop browser.

Three.js, TensorFlow.js, and the Teachable Machine runtime load from jsDelivr. The STL geometry, photographs, and trained model files are stored locally in this folder.

### Camera troubleshooting

If the camera does not start:

- confirm that the page is running from `localhost` or HTTPS;
- allow camera access in the browser's site settings;
- allow the browser under macOS **Privacy & Security → Camera**;
- close other applications that may be using the camera; and
- reload the page and select **BEGIN MACHINE DIVINATION** again.

A successful connection displays the live feed and prediction confidence in the Cyber World section.

## Classification mapping

The labels exported by the Teachable Machine model are mapped as follows:

- `Yes (1TU 1PING)` → Shengjiao / one flat and one convex
- `No (2TU)` → Yinjiao / two convex
- `Unresolved (2PING)` → Xiaojiao / two flat / re-question
- `Waiting` → no result is triggered

A class must remain above **82% confidence for eight consecutive frames** before the website accepts it. The live class, probability, and threshold remain visible so that classification appears as a constructed process rather than an invisible answer.

## Controls

- `0–3`: preview the waiting state and three outcomes
- `F`: enter or leave fullscreen
- **BEGIN MACHINE DIVINATION**: start or stop camera recognition
- Result buttons: preview Shengjiao, Yinjiao, and Xiaojiao

## Project structure

- `index.html` — six-part scroll narrative and accessible page content
- `css/styles.css` — physical/cyber environments, typography, image layout, and projection-scale composition
- `js/scene3d.js` — STL loading, low-poly rendering, scroll motion, and result poses
- `js/app.js` — chapter state, outcome language, fullscreen, and preview controls
- `js/recognition.js` — camera access, model loading, prediction, and stable detection
- `js/config.js` — result copy and object orientations
- `assets/` — optimized cast photographs and the source STL
- `model/` — local Teachable Machine model, metadata, and weights
- `standalone.html` — archived pre-redesign prototype

## Context and references

The project draws on Suzanne Treister's *HEXEN 2.0*, Lu Yang's virtual worlds and 3D bodies, and Marco Godinho's *The Unknown in Suspense (Crystal Moon Blocks)*. Its research context also includes:

- Carney et al., “Teachable Machine: Approachable Web-Based Tool for Exploring Machine Learning Classification.” [DOI](https://doi.org/10.1145/3334480.3382839)
- Stéphanie Homola, “Pursue Good Fortune and Avoid Calamity: The Practice and Status of Divination in Contemporary Taiwan.” [DOI](https://doi.org/10.1179/0737769X13Z.0000000005)
- Melissa A. Valentine et al., “Constructing a Classification Scheme—and Its Consequences.” [DOI](https://doi.org/10.1145/3687029)
- David Zeitlyn, “Finding Meaning in the Text: The Process of Interpretation in Text-Based Divination.” [DOI](https://doi.org/10.1111/1467-9655.00060)

## Tools and authorship

The image classifier was trained with Google Teachable Machine using photographs selected and labeled by the artist. The website uses Three.js, TensorFlow.js, and the Teachable Machine image runtime. Generative AI assisted with code prototyping, debugging, and language revision; Yanchang He directed the concept, cultural framing, visual system, training data, interaction, and final edits.
