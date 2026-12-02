# The Question the Machine Never Heard

**Yanchang He — Prosem 2 Final Project, 2026**

<p align="center">
  <img src="Jiaobei_Website/assets/cast-mixed.jpg" alt="One flat and one convex hand-painted jiaobei in an orange tray" width="720">
</p>

*The Question the Machine Never Heard* is an interactive website built around a pair of hand-painted, 3D-printed *jiaobei* and a camera-based image classifier. It moves a traditional divination structure through photography, 3D modeling, training data, and machine vision.

A participant silently forms a yes-or-no question, casts the two physical blocks, and presents the result to the camera. The classifier recognizes the arrangement, but it never receives the question. The project asks why a system-generated response can still feel personally addressed—and whether meaning comes from the system or from the person who interprets it.

## Repository contents

| Folder | Contents |
| --- | --- |
| [`Jiaobei_Website/`](Jiaobei_Website/) | The scroll-driven website, Three.js scene, photographs, local STL, and integrated Teachable Machine model |
| [`tm-my-image-model/`](tm-my-image-model/) | Original exported Teachable Machine image-classification model |
| [`Jiaobei_3D_Print_Package/`](Jiaobei_3D_Print_Package/) | Printable jiaobei and tray files, editable geometry, previews, validation data, and generation scripts |

## Experience

The website moves from the physical world into the cyber world:

1. Form one concise yes-or-no question silently.
2. Cast both physical jiaobei.
3. Start the camera and hold the final arrangement in view.
4. Wait until the classifier crosses its confidence threshold.
5. Read the result, then decide how—or whether—it relates to the unheard question.

The model recognizes three arrangements:

- **Shengjiao / 圣筊 / Yes** — one flat and one convex face
- **Yinjiao / 阴筊 / No** — two convex faces
- **Xiaojiao / 笑筊 / Re-ask** — two flat faces; an ambiguous or unresolved response

## Run the website locally

Camera access requires `localhost` or HTTPS. From the repository root, run:

```bash
cd Jiaobei_Website
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in a desktop browser and allow camera access when prompted.

For the full interaction guide, controls, model-label mapping, camera troubleshooting, project structure, research references, and authorship notes, see the [`Jiaobei_Website` README](Jiaobei_Website/README.md).

## Tools

- Google Teachable Machine and TensorFlow.js
- Three.js
- HTML, CSS, and JavaScript
- Blender and Python-assisted 3D model generation
- FDM 3D printing and hand-painted physical objects

This version is designed for desktop display and projection. It has no audio and is not optimized for mobile screens.
