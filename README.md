# The Question the Machine Never Heard

**Yanchang He — Prosem 2 Final Project, 2026**

<p align="center">
  <img src="Jiaobei_Website/assets/cast-mixed.jpg" alt="One flat and one convex hand-painted jiaobei in an orange tray" width="720">
</p>

*The Question the Machine Never Heard* is an interactive website built around a pair of hand-painted, 3D-printed *jiaobei* and teachable machine. It moves a traditional divination structure through photography, 3D modeling, training data, and machine vision.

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
