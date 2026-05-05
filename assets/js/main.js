/** الصفحة الرئيسية: سلايدر الفعاليات البارزة وقائمة أحدث الفعاليات */
(function () {
  if (typeof EVENTS === "undefined") return;

  var featuredIds = [1, 5, 3];
  var carouselInner = document.getElementById("carouselInner");
  var carouselIndicators = document.getElementById("carouselIndicators");
  var latestContainer = document.getElementById("latestEvents");

  function escapeHtml(text) {
    var d = document.createElement("div");
    d.textContent = text;
    return d.innerHTML;
  }

  function escapeAttr(text) {
    return escapeHtml(text).replace(/"/g, "&quot;");
  }

  if (carouselInner && carouselIndicators) {
    var slideIndex = 0;
    featuredIds.forEach(function (id) {
      var ev = EVENTS.find(function (e) {
        return e.id === id;
      });
      if (!ev) return;

      var idx = slideIndex;
      slideIndex += 1;

      var btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("data-bs-target", "#homeCarousel");
      btn.setAttribute("data-bs-slide-to", String(idx));
      btn.setAttribute("aria-label", "شريحة " + (idx + 1));
      if (idx === 0) {
        btn.classList.add("active");
        btn.setAttribute("aria-current", "true");
      }
      carouselIndicators.appendChild(btn);

      var item = document.createElement("div");
      item.className = "carousel-item" + (idx === 0 ? " active" : "");
      item.innerHTML =
        '<img src="' +
        ev.image +
        '" class="d-block w-100" alt="' +
        escapeAttr(ev.title) +
        '" referrerpolicy="no-referrer-when-downgrade" decoding="async">' +
        '<div class="carousel-caption text-end">' +
        "<h3 class=\"h4\">" +
        escapeHtml(ev.title) +
        "</h3>" +
        '<p class="d-none d-md-block">' +
        escapeHtml(ev.shortDescription) +
        "</p>" +
        '<a class="btn btn-light btn-sm mt-2" href="event.html?id=' +
        ev.id +
        '">التفاصيل</a>' +
        "</div>";
      carouselInner.appendChild(item);
    });
  }

  if (latestContainer) {
    var latest = getLatestEvents(3);
    latestContainer.innerHTML = "";
    latest.forEach(function (ev) {
      var col = document.createElement("div");
      col.className = "col-md-6 col-lg-4";
      col.innerHTML =
        '<div class="card event-card shadow-sm h-100">' +
        '<img src="' +
        ev.image +
        '" class="card-img-top" alt="' +
        escapeAttr(ev.title) +
        '" referrerpolicy="no-referrer-when-downgrade" decoding="async">' +
        '<div class="card-body d-flex flex-column">' +
        '<span class="badge bg-secondary mb-2 align-self-start">' +
        escapeHtml(ev.categoryLabel) +
        "</span>" +
        '<h3 class="card-title h5">' +
        escapeHtml(ev.title) +
        "</h3>" +
        '<p class="card-text text-muted small flex-grow-1">' +
        escapeHtml(ev.shortDescription) +
        "</p>" +
        '<p class="small mb-2"><strong>التاريخ:</strong> ' +
        escapeHtml(ev.dateDisplay) +
        "</p>" +
        '<a href="event.html?id=' +
        ev.id +
        '" class="btn btn-primary mt-auto">التفاصيل</a>' +
        "</div></div>";
      latestContainer.appendChild(col);
    });
  }
})();
