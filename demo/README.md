# Main page demo

A standalone homepage redesign with three major sections: Hero, Case Studies, and Blog. Serve from the repository root with `python3 -m http.server 8000`, then open `http://localhost:8000/demo/`. This also makes the existing blog articles accessible through their relative links.

Case Studies presents the Alchemist engine and trading data pipeline as service use cases, with expandable implementation notes and source links. Blog features three existing articles. Navigation and “See my work” scroll to the corresponding sections. The hero's “Work with me” remains disabled in this design demo.

All three sections share the current typography, colors, and theme switching. ASCII motion evolves from the hero torus to data streams and a wave field. “Pause motion” pauses all three; reduced motion is respected, and offscreen animations stop. The demo stores its theme separately from the main site. No analytics or contact submission is included.
