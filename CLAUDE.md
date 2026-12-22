# The Rivers Wife website

Website for Elisha Reygle (massage, doula, river tours, Focusing, tai chi, Shamvara art) in Floyd, Virginia.
Plain HTML, hosted free on GitHub Pages at riverswife.com. No build step. Elisha edits it by asking Claude and is not technical: explain changes in plain words.

## Files
- `index.html`: home page. Each section starts with a labelled comment (MASSAGE MENU + PRICES, CLASSES, and so on).
- `massage-booking.html`, `focusing.html`, `river-tours.html`, `festival-volunteering.html`, `doula-contract.html`, `shop.html`, `writing.html`
- `booking.html`: all Calendly calendars together. Not linked from anywhere yet.
- `style.css`: all colors, fonts and layout. Colors are named at the top.
- `script.js`: slideshow, missing-picture boxes, contract PDF.
- `images/`, `fonts/`, `files/`

## Rules
- Change only what was asked. Keep Elisha's wording and voice.
- Class times, prices and locations can appear in more than one place, including Calendly and the flyer image. Point out every place that needs to match.
- Never change the Google Form or Calendly links unless asked. Forms must use `/viewform?embedded=true` inside the iframe.
- New pictures: lowercase names with dashes, in `images/`, under about 500 KB, with alt text.
- Check that changes work on a phone (390px wide).
- Never put home addresses, passwords or client information in this folder. The repository is public.
- Pictures can be .jpg or .png: `script.js` tries the other endings by itself.

## Hidden doula section
Hidden December 2026 because the photos were not approved yet. In `index.html`, three `<template data-hidden="doula">` wrappers hide the menu button, the Birth Support card and the whole section. To bring it back, once Elisha says the photos are approved:
1. Delete each `<template data-hidden="doula">` tag and its matching `</template>`, keeping what is inside.
2. In "Meet Elisha", make "birth doula" a link to `#doula` again.
3. Upload the doula pictures: `service-birth`, `doula-canoe`, `doula-baby-hand`, `doula-newborn`, `doula-candle`, `doula-couple`, `doula-belly-cast`.
Until then, do not put those pictures in this public repository.
