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
