$(function () {
  var menu = $('nav ul')
  var mobileQuery = window.matchMedia('(max-width: 600px)')

  // CUSTOMIZE: פרטי הקשר של המותג (אימייל ומספר וואטסאפ בפורמט בינלאומי ללא +)
  var storeEmail = 'orders@example.co.il'
  var storeWhatsApp = '972505559876'

  // CUSTOMIZE: נתוני המארזים, המחירים ותמונות Unsplash עבור הבורר האינטראקטיבי
  var packagesData = {
    '250g': {
      title: 'מארז 250 גרם — היכרות ראשונה',
      subtitle: 'מספיק לכ-30 כוסות אספרסו עשירות',
      price: '₪48',
      oldPrice: '',
      badge: 'טעימה ראשונה',
      selectValue: '250 גרם — היכרות (₪48)',
      image:
        'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=800&q=80',
      description:
        'הדרך הקלה להכיר את רמת הקלייה והטריות שלנו. שקית 250 גרם אטומה עם שסתום חד-כיווני לשמירה על הארומה.',
      bullets: [
        'קלייה טרייה ביום ההזמנה',
        'מתאים להתנסות ראשונית בבית',
        'בחירת רמת טחינה ללא תוספת תשלום',
      ],
    },
    '500g': {
      title: 'מארז 500 גרם — תערובת הבית',
      subtitle: 'מספיק לכ-60 כוסות אספרסו עשירות בבית או במשרד',
      price: '₪84',
      oldPrice: '₪96',
      badge: 'הבחירה הפופולרית',
      selectValue: '500 גרם — הכי נמכר (₪84)',
      image:
        'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
      description:
        'הגודל המושלם לשתייני קפה יומיומיים. מגיע בשקית אטומה עם שסתום חד-כיווני וזיפר לשמירה על טריות מקסימלית לאורך שבועות.',
      bullets: [
        'קלייה טרייה ביום ההזמנה',
        'חיסכון של 12% לעומת מארז בודד',
        'אפשרות לבחירת רמת טחינה ללא תוספת תשלום',
      ],
    },
    '1kg': {
      title: 'מארז 1 ק״ג — חיסכון מקסימלי',
      subtitle: 'מספיק לכ-120 כוסות אספרסו &bull; כולל משלוח חינם',
      price: '₪154',
      oldPrice: '₪192',
      badge: 'משלוח חינם כלול',
      selectValue: '1 ק״ג — חיסכון (₪154)',
      image:
        'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=800&q=80',
      description:
        'מארז חיסכון משפחתי או משרדי עם משלוח חינם עד הדלת. מחולק ל-2 שקיות של 500 גרם כדי שתפתחו כל שקית בשיא הטריות.',
      bullets: [
        'מחולק ל-2 שקיות נפרדות לשמירה על טריות',
        'משלוח חינם עם שליח עד הבית',
        'חיסכון של 20% במחיר לגרם',
      ],
    },
    tasting: {
      title: 'מארז 3 תערובות בוטיק (3 × 250 גרם)',
      subtitle: 'ברזיל סראדו + קולומביה סופרימו + אתיופיה יירגשף',
      price: '₪129',
      oldPrice: '₪144',
      badge: 'מומלץ כמתנה',
      selectValue: 'מארז 3 תערובות (₪129)',
      image:
        'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80',
      description:
        'מסע טעמים בין 3 אזורי גידול מובילים בעולם — משוקולד ואגוזים קלויים ועד פירותיות עדינה והדרים.',
      bullets: [
        '3 שקיות נפרדות של 250 גרם כל אחת',
        'כרטיס הסבר על כל תערובת והמלצות חליטה',
        'מושלם למתנה או לגילוי הטעם האהוב עליך',
      ],
    },
  }

  // Toggle mobile navigation menu
  $('#openup').on('click', function (e) {
    e.preventDefault()
    menu.slideToggle(280)
  })

  // Reset inline menu styles when resizing back to desktop
  $(window).on('resize', function () {
    if (!mobileQuery.matches) {
      menu.removeAttr('style')
    }
  })

  // Smooth scrolling for all section links (excluding #openup)
  $('a[href^="#"]')
    .not('#openup')
    .on('click', function (event) {
      var targetId = $(this).attr('href')
      if (targetId.length > 1) {
        var $target = $(targetId)

        if ($target.length) {
          event.preventDefault()

          var isMobile = mobileQuery.matches
          if (isMobile && menu.is(':visible')) {
            menu.slideUp(280)
          }

          // Always use collapsed 70px header height on mobile so previous section never peeks through
          var headerHeight = isMobile
            ? 70
            : $('#top-header').outerHeight() || 70

          $('html, body').animate(
            {
              scrollTop: $target.offset().top - headerHeight,
            },
            600
          )
        }
      }
    })

  // Interactive Package Selector (Tabs)
  $('.pkg-tab').on('click', function () {
    var pkgKey = $(this).data('pkg')
    var data = packagesData[pkgKey]

    if (!data) {
      return
    }

    $('.pkg-tab').removeClass('active')
    $(this).addClass('active')

    $('#pkg-title').text(data.title)
    $('#pkg-subtitle').html(data.subtitle)
    $('#pkg-price').text(data.price)
    $('#pkg-old-price').text(data.oldPrice)
    $('#pkg-badge').text(data.badge)
    $('#pkg-desc').text(data.description)
    $('#pkg-image').attr('src', data.image)

    var bulletsHtml = ''
    $.each(data.bullets, function (index, item) {
      bulletsHtml += '<li><i class="fa-solid fa-check"></i> ' + item + '</li>'
    })
    $('#pkg-bullets').html(bulletsHtml)

    // Sync selected package with the order form dropdown
    $('#order-package').val(data.selectValue)
  })

  // Interactive Grind Selector
  $('.grind-btn').on('click', function () {
    var grindValue = $(this).data('grind')
    $('.grind-btn').removeClass('active')
    $(this).addClass('active')

    // Sync selected grind with the order form dropdown
    $('#order-grind').val(grindValue)
  })

  // Direct WhatsApp Order Button (includes currently selected package & grind)
  $('#whatsapp-order-btn').on('click', function () {
    var selectedPkg = $('#order-package').val()
    var selectedGrind = $('#order-grind').val()
    var message =
      'שלום קלייה ראשונה! אשמח להזמין:\n' +
      'מארז: ' +
      selectedPkg +
      '\n' +
      'רמת טחינה: ' +
      selectedGrind

    window.open(
      'https://wa.me/' + storeWhatsApp + '?text=' + encodeURIComponent(message),
      '_blank',
      'noopener'
    )
  })

  // Static Order Form Handler with validation + mailto trigger
  $('#order-form').on('submit', function (event) {
    event.preventDefault()

    var $status = $('#form-status')
    var name = $('#order-name').val().trim()
    var phone = $('#order-phone').val().trim()
    var address = $('#order-address').val().trim()
    var selectedPkg = $('#order-package').val()
    var selectedGrind = $('#order-grind').val()
    var notes = $('#order-notes').val().trim()

    $status.removeClass('error')

    if (name.length < 2) {
      $status.addClass('error').text('נא להזין שם מלא.')
      $('#order-name').focus()
      return
    }

    if (phone.replace(/\D/g, '').length < 9) {
      $status.addClass('error').text('נא להזין מספר טלפון נייד תקין.')
      $('#order-phone').focus()
      return
    }

    if (address.length < 3) {
      $status.addClass('error').text('נא להזין עיר וכתובת למשלוח.')
      $('#order-address').focus()
      return
    }

    var subject = encodeURIComponent('הזמנת קפה חדשה מאת ' + name)
    var body = encodeURIComponent(
      'שם המזמין/ה: ' +
        name +
        '\n' +
        'טלפון נייד: ' +
        phone +
        '\n' +
        'כתובת למשלוח: ' +
        address +
        '\n' +
        'מארז נבחר: ' +
        selectedPkg +
        '\n' +
        'רמת טחינה: ' +
        selectedGrind +
        '\n' +
        'הערות נוספות: ' +
        (notes || 'ללא הערות')
    )

    $status.text('פותח את תוכנת המייל שלך לשליחת ההזמנה...')
    window.location.href =
      'mailto:' + storeEmail + '?subject=' + subject + '&body=' + body
  })
})
