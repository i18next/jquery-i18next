const getGreetingTime = () => {
  const split_afternoon = 12 // 24hr time to split the afternoon
  const split_evening = 17 // 24hr time to split the evening
  const currentHour = new Date().getHours()

  if (currentHour >= split_afternoon && currentHour <= split_evening) {
    return 'afternoon'
  } else if (currentHour >= split_evening) {
    return 'evening'
  }
  return 'morning'
}

const rerender = () => {
  // start localizing, details:
  // https://github.com/i18next/jquery-i18next#usage-of-selector-function
  $('body').localize()
  $('#footerMessage').localize({ context: getGreetingTime(), date: new Date() })
  $('title').text($.t('head.title'))
  $('meta[name=description]').attr('content', $.t('head.description'))
}

i18next.on('editorSaved', rerender) // render again after a save in the InContext editor

const locizeOptions = {
  projectId: '8d751621-323e-4bda-94c8-7d2368102e62',
  // the demo project is on the Pro CDN (api.locize.app); a new project is on
  // the Standard CDN, the default: remove this line for yours
  // https://www.locize.com/docs/integration/cdn-types-standard-vs-pro
  cdnType: 'pro',
  // to add new keys while you develop (saveMissing below), add an API key with
  // write access, on your machine only: never commit or deploy it
  // apiKey: '<your-api-key>'
}

$(function () {
  const locizeBackend = new i18nextLocizeBackend(locizeOptions, (err, opts, lngs) => {
    if (err) return console.error(err)

    // use plugins and options as needed, for options, detail see
    // https://www.i18next.com
    i18next
      // InContext editor of Locize (opens with ?incontext=true)
      .use(locize.locizePlugin)
      // i18next-locize-backend
      // loads translations from your project, saves new keys to it (saveMissing: true)
      // https://github.com/locize/i18next-locize-backend
      .use(locizeBackend)
      // detect user language
      // learn more: https://github.com/i18next/i18next-browser-languageDetector
      .use(i18nextBrowserLanguageDetector)
      // init i18next
      // for all options read: https://www.i18next.com/overview/configuration-options
      .init({
        ...opts,
        debug: true,
        backend: locizeOptions,
        // saveMissing: true // development only, needs the apiKey above
      })
      .then(() => {
        // for options see
        // https://github.com/i18next/jquery-i18next#initialize-the-plugin
        jqueryI18next.init(i18next, $, { useOptionsAttr: true })

        // fill language switcher
        // with the languages of your Locize project that are translated
        opts.supportedLngs.filter((lng) => lngs[lng]).forEach((lng) => {
          const opt = new Option(lngs[lng].nativeName, lng)
          if (lng === i18next.resolvedLanguage) {
            opt.setAttribute('selected', 'selected')
          }
          $('#languageSwitcher').append(opt)
        })
        let languageChangedCounter = 0
        $('#languageSwitcher').on('change', function () {
          const chosenLng = $(this).val()
          i18next.changeLanguage(chosenLng).then(() => {
            rerender()

            // language changed message
            languageChangedCounter++
            $('#languageChangedNotification').localize({ count: languageChangedCounter })
            if (languageChangedCounter === 1) {
              $('#languageChangedNotification').show()
            }
          })
        })

        rerender()

        $('#loader').hide()
        $('#content').show()
      })
  })
})
