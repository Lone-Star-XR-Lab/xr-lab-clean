# XR Lab Cleaning Card

A printable one-page cleaning card for Meta Quest 3 headsets in the XR Lab.

The page is built as a static HTML/CSS card with four after-use steps:

1. Wipe the face pad
2. Wipe the back pad
3. Clean lenses with microfiber cloth only
4. Plug in the battery strap

## Files

- `index.html` - page content and step text
- `styles.css` - print layout, colors, spacing, and typography
- `script.js` - shows placeholder boxes if an image is missing
- `images/` - step photos used by the card

## Editing The Card

To update the wording, edit the step titles, bullet points, callouts, or footer text in `index.html`.

To replace a photo, save the new image with the same filename:

- `images/step1-face-pad.jpg`
- `images/step2-back-pad.jpg`
- `images/step3-lenses.jpg`
- `images/step4-battery-cable.jpg`

If an image is missing or fails to load, the page will show a placeholder with the expected image path.

## Printing

The card is designed to print on a full 8.5 x 11 inch sheet in landscape orientation.

Recommended browser print settings:

- Paper size: Letter
- Orientation: Landscape
- Margins: None
- Scale: Default or 100%
- Background graphics: On
- Headers and footers: Off

Some printers cannot print fully borderless. If your printer adds a hardware margin, the card may shrink slightly in print preview even though the CSS is set to fill the page.

## Theme

The card uses a white paper background for printing with Dracula-inspired accent colors for step headers, warnings, and borders.
