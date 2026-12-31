# Arm Lab | CSC4702

Where will a robot pen land when its shoulder turns 30° and its elbow bends 60°? Arm Lab explores that question using a planar arm with two links measuring 4 cm and 3 cm.

## Run locally

Download and extract the entire repository. Open `index.html` in Chrome or Edge. Keep the `assets` directory beside it. No build, server or database is required.

## Explore the project

- **Lessons** contains three 3-minute, 12-second videos for junior school, high school and university audiences. Each has chapter links, on-screen explanations and a transcript. Optional read-aloud uses the browser's speech service.
- **Try the arm** lets you change either angle, trace the pen path, inspect a pose matrix and test a prediction.
- **Reflection** explains the teaching choices and lists the references.

## Check the model

The shoulder angle a is measured from the positive x-axis. The elbow angle b is relative to the first link. All controls use degrees.

- x = 4 cos(a) + 3 cos(a + b)
- y = 4 sin(a) + 3 sin(a + b)

| Shoulder | Elbow | Expected tip (cm) |
| ---: | ---: | ---: |
| 0° | 0° | (7, 0) |
| 0° | 90° | (4, 3) |
| 30° | 60° | (3.46, 5.00) |
| 0° | 180° | (1, 0) |

## Files

| Path | Purpose |
| --- | --- |
| `index.html`, `style.css` | Page content and layout |
| `arm.js` | Arm geometry and SVG drawing |
| `app.js` | Controls, navigation, video playback and quiz |
| `lessons.js` | Chapter timings and English text |
| `team.js` | Group roster and matriculation numbers |
| `assets/` | Three local MP4 videos with VP9 video and AAC audio |

## Privacy

Keep this coursework repository private. Before sharing a public version, use a separate copy without student IDs or private Git history and confirm which names may be shared.
