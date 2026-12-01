# Tantrautsav website colors

The main page uses off-white text on near-black. The festival accent, acid yellow-green, appears in two directions: as text on dark surfaces for emphasis and as a solid background behind dark text for buttons and the scrolling ribbon.

## Shared palette

| CSS variable | Hex | Use |
| --- | --- | --- |
| `--ink` | `#101011` | Page background and text on bright surfaces |
| `--paper` | `#F6F5ED` | Primary text on dark surfaces |
| `--muted` | `#B8B8B0` | Secondary text |
| `--acid` | `#DDFF32` | Buttons, section labels, punctuation and keyboard focus outlines |
| `--line` | `#333432` | Borders and section dividers |

## Combinations by component

| Component | Text or foreground | Background and accents |
| --- | --- | --- |
| College header | Society name in dark olive `#405721`, college name in `#101011` | Warm off-white `#F6F5ED` pill with a `#333432` border |
| Intro screen | `#DDFF32` greeting graphic and `#F6F5ED` text | `#101011` |
| Hero | `#F6F5ED` title and description, `#DDFF32` section label and title period | Video over a `#181D16` base, darkened with translucent `#101011` gradients |
| Teaser control | `#F6F5ED` icon and label, changing to `#DDFF32` on hover | Translucent `#101011BF` |
| Explore and registration buttons | `#101011` text | `#DDFF32` fill, changing to `#F0FF99` on hover |
| Scrolling ribbon | `#101011` lettering | `#DDFF32` band |
| Floating menu | Closed toggle uses `#242424`. Open menu labels use `#F7F1ED`. | Yellow `#FFE862` shell, closed border `#D1BB3B` and dark `#242424` inner surface |
| About section | `#F6F5ED` heading and `#B8B8B0` body text | `#19191B` panel with `#333432` dividers |

## Event timeline

The animated events background combines olive `#577629`, cool white `#F6F8FF`, leaf green `#7BA836` and lime `#84CC16`. The surrounding section uses a `#101011` base and a radial gradient that fades from `#273319` to transparent.

The gallery uses black, white and oak frame finishes. Brass fixtures mix CSS `gold`, `goldenrod` and `darkgoldenrod` with white and black. Labels on the backs of frames pair dark ink (`color-mix(in oklab, black 84%, white)`) with warm paper (`color-mix(in oklab, white 95%, wheat)`).

## Source files

- [Global palette and component styles](src/style.css)
- [Animated event colors](src/main.tsx)
- [Floating menu colors](src/components/ui/liquid-morph-floating-menu.tsx)
- [Gallery frame and label colors](src/components/ui/picture-rail-gallery.tsx)
