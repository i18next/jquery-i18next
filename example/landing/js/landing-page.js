// Bootstrap 3's JavaScript does not run with jQuery 4, so these few lines
// cover what the page used from it: the responsive menu and the active menu item.
$(function () {
  // jQuery for page scrolling feature - requires jQuery Easing plugin
  $('a.page-scroll').on('click', function (event) {
    const $anchor = $(this)
    $('html, body')
      .stop()
      .animate(
        {
          scrollTop: $($anchor.attr('href')).offset().top
        },
        1500,
        'easeInOutExpo'
      )
    event.preventDefault()
  })

  // Opens and closes the responsive menu
  const $toggle = $('.navbar-toggle')
  const $menu = $($toggle.attr('data-target'))
  $toggle.on('click', function () {
    $menu.toggleClass('in')
    $toggle.attr('aria-expanded', $menu.hasClass('in'))
  })

  // Closes the responsive menu on menu item click
  $('.navbar-collapse ul li a').on('click', function () {
    $menu.removeClass('in')
    $toggle.attr('aria-expanded', false)
  })

  // Highlight the top nav as scrolling occurs
  const $navLinks = $('.navbar-fixed-top .navbar-right li a')
  $(window).on('scroll', function () {
    const scrollTop = $(window).scrollTop()
    const top = scrollTop + $('.navbar-fixed-top').outerHeight() + 1
    let current = null
    $navLinks.each(function () {
      const $section = $($(this).attr('href'))
      if ($section.length && $section.offset().top <= top) current = this
    })
    // at the bottom of the page, the last item is active (its section may be too short to reach the top)
    if (scrollTop > 0 && scrollTop + $(window).height() >= $(document).height() - 1) {
      current = $navLinks.last()[0]
    }
    $navLinks.parent().removeClass('active')
    if (current) $(current).parent().addClass('active')
  })
})
