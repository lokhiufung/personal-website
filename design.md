---
name: Fisher Lok Precision Calibration Console
description: An evidence-led quantitative engineering portfolio with calibrated signal-path surfaces, cobalt state color, and compact instrument readouts.
colors:
  canvas: "#f5f7fa"
  surface: "#ffffff"
  surface-subtle: "#edf1f6"
  surface-raised: "#ffffff"
  ink: "#111722"
  ink-soft: "#4c586b"
  ink-faint: "#5f6b7e"
  line: "#d4dce7"
  line-strong: "#aeb9c8"
  accent: "#145cff"
  accent-strong: "#0049d8"
  accent-soft: "#e7eeff"
  accent-ink: "#ffffff"
  night: "#0a101b"
  night-raised: "#101a29"
  night-ink: "#f4f7fb"
  night-soft: "#b2bfd0"
  focus: "#0b55f5"
  dark-canvas: "#080c13"
  dark-surface: "#0d141f"
  dark-surface-subtle: "#141e2c"
  dark-surface-raised: "#111a27"
  dark-ink-soft: "#b6c1d0"
  dark-ink-faint: "#8d9bad"
  dark-line: "#253143"
  dark-line-strong: "#3d4b60"
  dark-accent: "#6f98ff"
  dark-accent-strong: "#8badff"
  dark-accent-soft: "#17274a"
  dark-accent-ink: "#08101e"
  dark-focus: "#8badff"
  blog-line: "#344054"
  blog-row-line: "#273346"
  blog-feature-line: "#4a5870"
  blog-link: "#7fa4ff"
  contact-soft: "#eef3ff"
  dark-contact-soft: "#183058"
typography:
  display:
    fontFamily: "Manrope, Helvetica Neue, sans-serif"
    fontSize: "clamp(64px, 8.2vw, 96px)"
    fontWeight: 600
    lineHeight: 0.96
    letterSpacing: "-0.038em"
  section-title:
    fontFamily: "Manrope, Helvetica Neue, sans-serif"
    fontSize: "clamp(48px, 6.4vw, 82px)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.038em"
  headline:
    fontFamily: "Manrope, Helvetica Neue, sans-serif"
    fontSize: "clamp(30px, 3.3vw, 48px)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.032em"
  title:
    fontFamily: "Manrope, Helvetica Neue, sans-serif"
    fontSize: "clamp(28px, 3vw, 42px)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.028em"
  body:
    fontFamily: "Manrope, Helvetica Neue, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "normal"
  lead:
    fontFamily: "Manrope, Helvetica Neue, sans-serif"
    fontSize: "clamp(17px, 1.5vw, 20px)"
    fontWeight: 400
    lineHeight: 1.58
    letterSpacing: "normal"
  label:
    fontFamily: "JetBrains Mono, SFMono-Regular, Consolas, monospace"
    fontSize: 10px
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: "0.08em"
  link:
    fontFamily: "JetBrains Mono, SFMono-Regular, Consolas, monospace"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0.035em"
  nav:
    fontFamily: "Manrope, Helvetica Neue, sans-serif"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "normal"
rounded:
  tag: 6px
  control: 12px
  media: 14px
  square: 0px
spacing:
  control-gap: 10px
  inline: 18px
  content: 24px
  section-gap: 32px
  layout-gap: 48px
  wide-gap: 72px
  container-gutter: "clamp(24px, 5vw, 72px)"
  section-y: "clamp(96px, 11vw, 164px)"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-ink}"
    typography: "{typography.nav}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: 46px
  button-secondary:
    backgroundColor: transparent
    textColor: "{colors.ink}"
    typography: "{typography.nav}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: 46px
  button-tertiary:
    backgroundColor: transparent
    textColor: "{colors.ink-soft}"
    typography: "{typography.nav}"
    rounded: "{rounded.square}"
    padding: "0 10px"
    height: 46px
  navigation:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.nav}"
    height: 72px
  theme-toggle:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    size: 44px
---

# Fisher Lok homepage design

## Overview

The homepage introduces Fisher Lok as a Python trading systems developer. Visitors move from his introduction to three illustrated trading problems, a selection of articles, and a direct email invitation.

Use `index.html`, `assets/css/homepage.css`, and `assets/js/homepage.js` as the reference for homepage changes. The résumé and individual articles have their own layouts.

## Color and type

Use Manrope for headings, body copy, and navigation. JetBrains Mono identifies case numbers, article dates, and reading times. Keep the journal on the theme canvas. Use fine rules to separate entries, muted ink for supporting copy, and cobalt for actions and focus. Preserve both light and dark themes.

## Layout and components

- **Hero.** Set “I build trading systems.” above the first-person introduction. Keep “Work with me” linked to Contact and “See my work” linked to Case Studies.
- **Case previews.** Three numbered cards pair a workflow thumbnail with the trading problem. Each links to its corresponding case. At 760px and below, use a horizontal snapping gallery with previous and next controls.
- **Case details.** Alternate the placement of copy and diagrams on wide screens and stack them on mobile. Captions explain the sequence depicted and identify each image as a workflow illustration.
- **Blog.** Separate articles with horizontal rules. Group subject and date beside the title, excerpt, reading time, and arrow link. On narrow screens, place metadata above the copy.
- **Contact.** Close with “Let’s work together.” and a visible email address linked directly to the visitor’s email app.

## Navigation and motion

Keep the active section visible in the sticky navigation as the visitor scrolls. Anchor destinations must clear the header. The hero and section openings use decorative ASCII motion. Preserve the pause control, reduced-motion support, visible keyboard focus, and accessible labels for icon-only controls.
