/** صفحة تفاصيل فعالية: عرض، معرض، خريطة، تقويم، مشاركة، حجز، فعاليات ذات صلة */
(function () {
  if (typeof EVENTS === "undefined") return;

  var params = new URLSearchParams(window.location.search);
  var id = params.get("id");
  var mainEl = document.getElementById("eventDetailMain");
  var notFoundEl = document.getElementById("eventNotFound");
  var relatedEl = document.getElementById("relatedEventsRow");
  var titleEl = document.getElementById("pageEventTitle");
  var alertsEl = document.getElementById("eventActionAlerts");

  function escapeHtml(text) {
    var d = document.createElement("div");
    d.textContent = text;
    return d.innerHTML;
  }

  function escapeAttr(text) {
    return escapeHtml(text).replace(/"/g, "&quot;");
  }

  function showAlert(type, message) {
    if (!alertsEl) return;
    alertsEl.innerHTML =
      '<div class="alert alert-' +
      type +
      ' alert-dismissible fade show mt-3" role="alert">' +
      message +
      '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="إغلاق"></button></div>';
  }

  var ev = id ? getEventById(id) : null;

  if (!ev) {
    if (mainEl) mainEl.classList.add("d-none");
    if (notFoundEl) notFoundEl.classList.remove("d-none");
    if (titleEl) titleEl.textContent = "فعالية غير موجودة";
    return;
  }

  if (titleEl) titleEl.textContent = ev.title;

  var mapEmbedUrl = buildOsmEmbedUrl(ev.mapLat, ev.mapLon, 0.035);
  var gallery = ev.gallery && ev.gallery.length ? ev.gallery : [ev.image];

  var galleryHtml = "";
  gallery.forEach(function (src, i) {
    galleryHtml +=
      '<div class="col-4 col-md-3">' +
      '<img src="' +
      escapeAttr(src) +
      '" class="img-fluid gallery-thumb w-100" alt="" data-gallery-index="' +
      i +
      '" referrerpolicy="no-referrer-when-downgrade" decoding="async">' +
      "</div>";
  });

  if (mainEl) {
    mainEl.innerHTML =
      '<div class="col-lg-7 mb-4">' +
      '<img id="eventMainImage" src="' +
      escapeAttr(ev.image) +
      '" class="img-fluid rounded shadow-sm w-100" alt="' +
      escapeAttr(ev.title) +
      '" referrerpolicy="no-referrer-when-downgrade" decoding="async">' +
      '<h2 class="h4 mt-4 mb-2">' +
      escapeHtml(ev.title) +
      "</h2>" +
      '<p class="lead">' +
      escapeHtml(ev.description) +
      "</p>" +
      '<h3 class="h6 text-muted mt-4">معرض الصور</h3>' +
      '<div class="row g-2 mb-2" id="eventGalleryRow">' +
      galleryHtml +
      "</div>" +
      "</div>" +
      '<div class="col-lg-5 mb-4">' +
      '<div class="card shadow-sm">' +
      '<div class="card-body">' +
      '<span class="badge bg-primary mb-3">' +
      escapeHtml(ev.categoryLabel) +
      "</span>" +
      '<ul class="list-unstyled">' +
      '<li class="mb-2"><strong>التاريخ:</strong> ' +
      escapeHtml(ev.dateDisplay) +
      "</li>" +
      '<li class="mb-2"><strong>المكان:</strong> ' +
      escapeHtml(ev.place) +
      "</li>" +
      "</ul>" +
      '<div class="d-flex flex-wrap gap-2 mt-3">' +
      '<button type="button" class="btn btn-outline-primary btn-sm" id="btnAddCalendar">أضف للتقويم</button>' +
      '<button type="button" class="btn btn-outline-secondary btn-sm" id="btnShare">شارك</button>' +
      '<button type="button" class="btn btn-warning btn-sm text-dark" id="btnBooking" data-bs-toggle="modal" data-bs-target="#bookingModal">حجز مقعد</button>' +
      "</div></div></div>" +
      '<h3 class="h5 mt-4 mb-2">الموقع على الخريطة</h3>' +
      '<iframe class="map-embed-osm shadow-sm" title="خريطة تقريبية لموقع الفعالية" loading="lazy" src="' +
      escapeAttr(mapEmbedUrl) +
      '"></iframe>' +
      '<p class="small text-muted mt-2 mb-0">خريطة تفاعلية من OpenStreetMap (موقع تقريبي).</p>' +
      "</div>";

    var mainImg = document.getElementById("eventMainImage");
    mainEl.querySelectorAll(".gallery-thumb").forEach(function (thumb) {
      thumb.addEventListener("click", function () {
        var s = thumb.getAttribute("src");
        if (mainImg && s) mainImg.setAttribute("src", s);
      });
    });

    var btnCal = document.getElementById("btnAddCalendar");
    if (btnCal) {
      btnCal.addEventListener("click", function () {
        var ics =
          "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//VU Events//AR\r\nBEGIN:VEVENT\r\nUID:" +
          ev.id +
          "@vuevents\r\nDTSTAMP:20260101T120000Z\r\nSUMMARY:" +
          ev.title.replace(/,/g, "\\,") +
          "\r\nDESCRIPTION:" +
          ev.shortDescription.replace(/,/g, "\\,") +
          "\r\nLOCATION:" +
          ev.place.replace(/,/g, "\\,") +
          "\r\nDTSTART;VALUE=DATE:" +
          ev.date.replace(/-/g, "") +
          "\r\nEND:VEVENT\r\nEND:VCALENDAR";
        var blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "event-" + ev.id + ".ics";
        a.click();
        URL.revokeObjectURL(a.href);
        showAlert("success", "تم تنزيل ملف التقويم (.ics) — يمكنك فتحه في تطبيق التقويم.");
      });
    }

    var btnShare = document.getElementById("btnShare");
    if (btnShare) {
      btnShare.addEventListener("click", function () {
        var url = window.location.href;
        if (navigator.share) {
          navigator
            .share({
              title: ev.title,
              text: ev.shortDescription,
              url: url,
            })
            .then(function () {
              showAlert("success", "تمت المشاركة.");
            })
            .catch(function () {
              fallbackCopy(url);
            });
        } else {
          fallbackCopy(url);
        }
      });
    }

    function fallbackCopy(url) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          showAlert("info", "تم نسخ رابط الفعالية إلى الحافظة.");
        });
      } else {
        showAlert("secondary", "انسخ الرابط يدوياً: " + escapeHtml(url));
      }
    }

    var bookingConfirm = document.getElementById("bookingConfirmBtn");
    if (bookingConfirm) {
      bookingConfirm.addEventListener("click", function () {
        var seats = document.getElementById("bookingSeats");
        var n = seats ? parseInt(seats.value, 10) || 1 : 1;
        var modalEl = document.getElementById("bookingModal");
        if (modalEl && typeof bootstrap !== "undefined" && bootstrap.Modal) {
          bootstrap.Modal.getOrCreateInstance(modalEl).hide();
        }
        showAlert(
          "success",
          "تم تسجيل طلبك لعدد " + n + " مقعد/مقاعد."
        );
      });
    }
  }

  if (relatedEl) {
    var related = getRelatedEvents(ev.id, ev.category, 3);
    relatedEl.innerHTML = "";
    if (related.length === 0) {
      relatedEl.innerHTML =
        '<p class="text-muted">لا توجد فعاليات أخرى في نفس التصنيف حالياً.</p>';
    } else {
      related.forEach(function (r) {
        var col = document.createElement("div");
        col.className = "col-md-4 mb-3";
        col.innerHTML =
          '<div class="card event-card shadow-sm h-100 position-relative">' +
          '<img src="' +
          r.image +
          '" class="card-img-top" alt="' +
          escapeAttr(r.title) +
          '" referrerpolicy="no-referrer-when-downgrade" decoding="async">' +
          '<div class="card-body">' +
          '<h4 class="h6 card-title">' +
          escapeHtml(r.title) +
          "</h4>" +
          '<a href="event.html?id=' +
          r.id +
          '" class="stretched-link">عرض التفاصيل</a>' +
          "</div></div>";
        relatedEl.appendChild(col);
      });
    }
  }
})();
