# Soft GrowTech — Image Slider

Simple responsive image slider (carousel) built with HTML, CSS and JavaScript.

## Overview
This project demonstrates a lightweight image slider with:
- Multiple slides (images)
- Next / Previous navigation
- Automatic slide advance (configurable interval)
- Pause on hover, keyboard and touch support
- Dot indicators and thumbnails
- Color palette defined in `style.css` (:root variables)

## Files
- `index.html` — markup and slide content
- `style.css` — styles and color variables (palette: #748C1B, #627326, #D8F213, #595959, #0D0D0D)
- `script.js` — slider logic (auto-advance, controls, progress bar)

## Quick Start
1. Open `index.html` in your browser.
2. Or serve the folder locally and open the URL:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Customization
- Change the color palette in the `:root` section of `style.css`.
- Replace slide background images by editing each `.slide .slide-bg` inline `background-image` or point to local files in an `images/` folder.
- Adjust the auto-advance delay by editing `Auto_Delay` in `script.js` (milliseconds).

## Troubleshooting
- If the slider doesn't run, open the browser DevTools Console for errors (missing files, JS runtime errors).
- Ensure `script.js` is loaded after the DOM (it is referenced at the end of `index.html`).

## License
MIT

---
Created for a small image slider demo and palette preview.
