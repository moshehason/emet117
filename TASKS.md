# EMET task queue

The Copilot loop takes the first unchecked task below, does exactly that one task,
returns the change as a pull request, marks the task, and dispatches the next run.

Format: `- [ ] T-01 | short title | instruction for Copilot | attempts=0`
Statuses: `[ ]` pending, `[x]` done, `[!]` blocked after two failures.

- [ ] T-01 | Robust loading screen | In index.html, if a required data file fails to load or takes longer than 20 seconds, show a clear message with a retry button instead of staying on "loading". Keep it small, do not change gameplay. | attempts=0
- [ ] T-02 | Network error handling | Wrap the data, weather and tile fetches in try/catch so a failed request logs one short warning and the scene keeps running instead of throwing an uncaught error. No other behaviour changes. | attempts=0
- [ ] T-03 | iPhone performance | Reduce per-frame allocations and obvious hot spots for mobile Safari (reuse vectors and objects, avoid new objects inside the animation loop). Keep changes conservative and reversible, do not change visuals. | attempts=0
- [ ] T-04 | Dead code cleanup | Remove unused variables and unreachable code in index.html without changing behaviour. List what was removed in the pull request description. | attempts=0
- [ ] T-05 | Touch controls on phones | Make the on-screen buttons larger and easier to hit on a phone, with a clear pressed state. Visual only, no control logic changes. | attempts=0
- [ ] T-06 | Short README | Add a README.md that explains what the demo is, how to open it locally, and keeps the OpenStreetMap and Mapillary attribution intact. | attempts=0
- [ ] T-07 | Faster models on phones | Run the demo's glTF models and geometry through meshoptimizer's gltfpack so downloads shrink and rendering speeds up on iPhone. Keep the originals in the repo and check the scene looks identical before and after. | attempts=0
- [ ] T-08 | Cheap procedural variation | Use FastNoise Lite (the official fastnoise-lite JS port) to add small procedural variation to facade and ground colour instead of adding new texture files. Put it behind a flag that defaults to off until it is checked on a phone. | attempts=0
- [ ] T-09 | Real physics only if needed | Evaluate jolt-physics (WASM) for collision and simple character movement in a branch, and report the added download size before anything is merged. Do not replace the current movement until the size and frame cost are known. | attempts=0
- [ ] T-10 | Walkable ground for characters | Use recast-navigation with @recast-navigation/three to build a navmesh over the existing building and street geometry so any walking character stays on walkable ground. Report the build time and memory cost on a phone. | attempts=0
- [ ] T-11 | Effect playback for events | Add Effekseer's web runtime (EffekseerForWeb, WebGL/WebGPU) behind a flag and play one small effect at a landmark. Keep it opt-in so the base scene stays light. | attempts=0
- [ ] T-12 | 3D Tiles candidate (scout lead, fit unproven) | 3d-tiles-renderer (NASA-AMMOS/3DTilesRendererJS, Apache-2.0, npm 3d-tiles-renderer 0.5.5) renders OGC 3D Tiles tilesets in three.js with LOD and tile memory tracking. Candidate for real city massing only if a licensed 3D Tiles source exists; it does not extrude vector tiles itself and supplies no facades or city data. | attempts=0
