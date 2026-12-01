# Landing page with jquery-i18next and Locize

The page the blog post
[The progressive guide to jQuery internationalization (i18n) using i18next](https://www.locize.com/blog/jquery-i18next)
builds, in its last step: i18next 27, jquery-i18next 1.3.0, jQuery 4, translations loaded from Locize,
the language switcher filled with the project's translated languages, plurals, dates with the built-in
`datetime` format, context, and the InContext editor.

## Run it

Serve this folder with any static server, for example, in this folder:

```bash
npx http-server -c-1 -p 8080
```

Then open <http://localhost:8080>; append `?incontext=true` to the URL for the InContext editor.

The page loads a demo project that is on the Pro CDN, hence `cdnType: 'pro'` in `js/i18n.js`. For your own
project (Standard CDN, the default), put in its project id and remove that line.

No API key is in the repository. To add new keys while you develop, uncomment `apiKey` and `saveMissing`
in `js/i18n.js` on your machine only; never commit or deploy a key.

Bootstrap 3 provides the CSS. Its JavaScript does not run with jQuery 4, so `js/landing-page.js` covers the
responsive menu and the active menu item with a few lines of jQuery.

## Keys the page no longer uses

jquery-i18next reads the keys from `data-i18n` attributes in the HTML. A code scan such as
[i18next-cli](https://www.i18next.com/cli) reads JavaScript and TypeScript files, so it does not find these
keys: on this page, `i18next-cli extract` would see only the keys read with `$.t` and drop all others from your
translation files. For keys your code does not show, report their usage instead, as
[remove unused keys](https://www.locize.com/docs/best-practices#6-remove-unused-keys) describes.
