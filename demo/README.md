# Main page demo

A standalone homepage redesign with four major sections: Hero, Case Studies, Blog, and Contact.

## Run the demo locally

Paste this command into Terminal from any directory on this Mac.

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory
```

en [the demo](http://127.0.0.1:8000/demo/).

Case Studies leads with three customer problems: automating a simple trading idea, diagnosing subtle IBKR issues, and trading across day and night sessions. Each has an original SVG workflow illustration, a problem-focused explanation, an intended outcome, and expandable scoping notes. Illustrations describe workflows, not live system screenshots or measured results. The section preserves the Alchemist evidence link and links to the existing IBKR service page. Additional customer-perspective proposals and discovery questions are in `CASE-PROPOSALS.md`. Blog features three existing articles. Navigation and “See my work” scroll to the corresponding sections. “Work with me” and the Case Studies and Blog CTAs link directly to the bottom Contact section, where visitors can email Fisher.

All four sections share the current typography, colors, and theme switching. ASCII motion evolves from the hero torus to data streams and a wave field. “Pause motion” pauses all three; reduced motion is respected, and offscreen animations stop. The demo stores its theme separately from the main site. No analytics or contact submission is included.
