# Fonts — a manual step

The three families are self-hosted rather than loaded from the Google Fonts
CDN, because linking the CDN sends every visitor's IP address to a third party
and buys nothing in return.

The `.woff2` files are not in this repo. The build environment has no network
access, so they could not be fetched. **The site renders without them** — the
fallback stacks in `src/styles/tokens.css` take over — but the type is a
visible downgrade until these are in place.

Download and drop into this folder, keeping these exact filenames (they are
referenced by `src/styles/fonts.css`):

| File | Source | Notes |
|---|---|---|
| `fraunces-var.woff2` | Fraunces, variable | Needs the `SOFT` and `WONK` axes — take the full variable file, not a static instance |
| `archivo-var.woff2` | Archivo, variable | Weight axis 400–600 is all that is used |
| `plex-mono-400.woff2` | IBM Plex Mono Regular | |
| `plex-mono-500.woff2` | IBM Plex Mono Medium | |

All three are SIL Open Font License.

## Subsetting

The site is English, Latin-1, plus five characters worth checking survive the
subset: `Ø` `♯` `♭` `−` (minus, not hyphen) and `°`. A Latin subset that drops
these will silently break the tuning book and the dimension labels.

`pyftsubset font.ttf --unicodes=U+0000-00FF,U+2212,U+266D,U+266F,U+0152-0153
--flavor=woff2 --layout-features='*' --output-file=font.woff2`

For the variable faces, add `--no-hinting` and keep `fvar`.
