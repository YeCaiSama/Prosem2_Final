# Jiaobei — An Unspoken Question

Complete source for a standalone, English-language visual prototype inspired by jiaobei divination.

## Run

Serve `index.html` from localhost in a modern browser. No package installation or build step is required. Camera recognition loads its runtime libraries from jsDelivr and therefore needs an internet connection on first load.

For live editing, open this folder in VS Code and use the Live Server extension, or run:

```sh
python3 -m http.server 5500 --bind 127.0.0.1
```

Visit `http://localhost:5500`.

`standalone.html` is a separate, self-contained snapshot. Changes to the split files do not automatically update it.

## Structure

- `index.html`: page structure and artwork information.
- `css/styles.css`: visual theme and responsive layout.
- `js/config.js`: English copy and image labels.
- `js/app.js`: procedural Canvas artwork, controls and audio.
- `js/recognition.js`: camera, model loading, label mapping and stable detection.
- `model/`: exported Teachable Machine model, metadata and weights.
- `standalone.html`: self-contained snapshot of the app.
- `README_中文.md`: detailed Chinese instructions and integration notes.

## Controls

- `1`: Affirmation / Shengjiao.
- `2`: Refusal / Yinjiao.
- `3`: Unresolved / Xiaojiao.
- `Space` or `0`: Awaiting. Space activates a focused button using native keyboard behavior; use `0` to reset regardless of button focus.
- Left/right arrows: cycle states.
- `H`: toggle projection view.
- `F`: toggle fullscreen when supported and permitted.
- `Esc`: close information or leave projection view.
- Sound button: optional synthesized ambient audio, off by default.
- Camera button: start or stop Teachable Machine recognition.
- Another image: select a different unresolved image variant.

## Teachable Machine recognition

The exported model is connected with this exact mapping:

- `No (2TU)` → `no`
- `Unresolved (2PING)` → `open`
- `Yes (1TU 1PING)` → `yes`
- `Waiting` → `idle`

Open the site through Live Server or localhost, select **Camera off**, and allow camera access. A result must reach 82% confidence for 8 consecutive frames before changing the scene. Manual preview still works without the camera.

```js
window.oracle.setResult('yes');
window.oracle.setResult('no');
window.oracle.setResult('open');
window.oracle.setResult('idle');
```

Alternatively:

```js
window.dispatchEvent(new CustomEvent('jiaobei:result', {
  detail: { result: 'yes' }
}));
```

Repeated identical states are ignored to avoid animation flicker. Predictions below the confidence threshold do not change the scene; only the explicit `Waiting` class resets it to Awaiting.

The eight unresolved images reference natural imagery associated with the Eight Trigrams. The visual mappings are artistic interpretations, not traditional divination rules. All graphics are procedural; no third-party artwork images, fonts or runtime dependencies are loaded.

## Validation

JavaScript syntax, model label mapping, model asset links, procedural Canvas rendering, state changes, image variations, information dialog logic, projection switching and local static asset links were checked. Physical recognition with the user's camera, browser/device layout and projector output have not been tested.
