# Ink and Iron

A vintage Three.js typewriter with a GSAP animated desk and browser-local filing cabinet.

Run `npm ci` and `npm run build`. Open **Ink and Iron.html** or serve **dist/** as a static site. Vercel uses vercel.json. Run `node exports-test.cjs` after building to test downloads with Edge installed.

## Files and privacy

Press Escape to file a letter. Open Files and expand Download under a document for a vintage PNG (ZIP for multiple pages), an image-based PDF, raw Markdown or editable Word DOCX.

Text is saved in localStorage for this browser profile and origin. The app has no cloud storage, account, analytics, or upload endpoint. Site hosting still receives normal page requests. Clearing site data, leaving private browsing or changing browsers or domains can make documents unavailable. People sharing a browser profile can read the same documents. Keep downloaded backups. Your OS may sync a Downloads folder separately.

## Credits

Erika 5 [recording](https://commons.wikimedia.org/wiki/File:WWS_Typewriter.ogg) by Work With Sounds / Konrad Gutkowski, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), sampled and pitch shifted. Special Elite and Courier Prime via Fontsource. Uses Three.js, GSAP, fflate and pdf-lib.
