# External Response — A Machine Oracle

An English-first, scroll-driven work that moves two physical jiaobei through photography, training data, machine classification and electronic divination. The site loads the project’s actual STL geometry and reincarnates it as a low-poly digital double.

## Run

Serve the folder with VS Code Live Server or `python3 -m http.server`. Scroll through the work, select **START CAMERA** to begin recognition, and press `F` for fullscreen.

Three.js and the Teachable Machine runtime load from jsDelivr. STL geometry, photographs and model assets are stored locally.

If the camera does not start, confirm that the page is served from localhost rather than opened as `file://`, allow Camera in the browser's site settings and macOS Privacy & Security settings, and close other apps that may be using the camera. A successful connection displays a live monochrome feed in the Cyber World section.

## Classification

- `Waiting` → two floating objects
- `Yes (1TU 1PING)` → Shengjiao / one flat and one convex
- `No (2TU)` → Yinjiao / two convex
- `Unresolved (2PING)` → Xiaojiao / two flat / re-question

A class must remain above 82% confidence for eight consecutive frames. The live class and probability are visible as the ritual’s machine threshold.

## Controls

- `0–3`: preview the four outcomes
- `F`: fullscreen
- Camera buttons: recognition on/off

There is no audio in this version.

## Structure

- `index.html`: six-part scroll narrative
- `css/styles.css`: physical/cyber environments and image-wheel layout
- `js/scene3d.js`: STL rendering, low-poly material, 3D wheel and result poses
- `js/app.js`: scroll state, outcome language and controls
- `js/recognition.js`: camera, model, mapping and stable detection
- `js/config.js`: result copy and object orientations
- `assets/`: source STL and optimized photographs
- `model/`: local Teachable Machine assets
- `standalone.html`: archived pre-redesign snapshot
