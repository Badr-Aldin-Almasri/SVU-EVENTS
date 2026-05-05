/** صفحة قائمة الفعاليات: عرض، بحث، فلترة بالتصنيف والتاريخ والمكان */
(function () {
  if (typeof EVENTS === "undefined") return;

  var grid = document.getElementById("eventsGrid");
  var searchInput = document.getElementById("eventSearch");
  var categorySelect = document.getElementById("eventCategory");
  var dateInput = document.getElementById("eventDate");
  var placeSelect = document.getElementById("eventPlace");
  var countLabel = document.getElementById("eventsCount");

  function escapeHtml(text) {
    var d = document.createElement("div");
    d.textContent = text;
    return d.innerHTML;
  }

  function escapeAttr(text) {
    return escapeHtml(text).replace(/"/g, "&quot;");
  }

  function renderCard(ev) {
    var col = document.createElement("div");
    col.className = "col-md-6 col-lg-4 mb-4 event-card-wrap";
    col.dataset.category = ev.category;
    col.dataset.date = ev.date;
    col.dataset.place = ev.place;
    col.dataset.search = (
      ev.title +
      " " +
      ev.place +
      " " +
      ev.shortDescription +
      " " +
      ev.categoryLabel
    ).toLowerCase();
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
      '<p class="card-text text-muted small">' +
      escapeHtml(ev.shortDescription) +
      "</p>" +
      '<ul class="list-unstyled small mb-3">' +
      "<li><strong>التاريخ:</strong> " +
      escapeHtml(ev.dateDisplay) +
      "</li>" +
      "<li><strong>المكان:</strong> " +
      escapeHtml(ev.place) +
      "</li>" +
      "</ul>" +
      '<a href="event.html?id=' +
      ev.id +
      '" class="btn btn-primary mt-auto">التفاصيل</a>' +
      "</div></div>";
    return col;
  }

  function fillPlaceFilter() {
    if (!placeSelect || typeof getUniquePlaces !== "function") return;
    var places = getUniquePlaces();
    places.forEach(function (p) {
      var opt = document.createElement("option");
      opt.value = p;
      opt.textContent = p;
      placeSelect.appendChild(opt);
    });
  }

  function initGrid() {
    if (!grid) return;
    grid.innerHTML = "";
    EVENTS.slice()
      .sort(function (a, b) {
        return new Date(a.date) - new Date(b.date);
      })
      .forEach(function (ev) {
        grid.appendChild(renderCard(ev));
      });
    applyFilter();
  }

  function applyFilter() {
    var q = (searchInput && searchInput.value.trim().toLowerCase()) || "";
    var cat = (categorySelect && categorySelect.value) || "all";
    var dateVal = (dateInput && dateInput.value) || "";
    var placeVal = (placeSelect && placeSelect.value) || "all";
    var wraps = grid ? grid.querySelectorAll(".event-card-wrap") : [];
    var visible = 0;
    wraps.forEach(function (el) {
      var matchCat = cat === "all" || el.dataset.category === cat;
      var matchSearch = !q || el.dataset.search.indexOf(q) !== -1;
      var matchDate = !dateVal || el.dataset.date === dateVal;
      var matchPlace = placeVal === "all" || el.dataset.place === placeVal;
      var show = matchCat && matchSearch && matchDate && matchPlace;
      el.classList.toggle("d-none", !show);
      if (show) visible++;
    });
    if (countLabel) countLabel.textContent = String(visible);
  }

  var CATEGORY_STORAGE_KEY = "vu-events-category-pref";

  fillPlaceFilter();
  initGrid();

  if (searchInput) searchInput.addEventListener("input", applyFilter);
  if (categorySelect) {
    categorySelect.addEventListener("change", function () {
      try {
        localStorage.setItem(CATEGORY_STORAGE_KEY, categorySelect.value);
      } catch (err) {}
      applyFilter();
    });
  }
  if (dateInput) dateInput.addEventListener("change", applyFilter);
  if (placeSelect) placeSelect.addEventListener("change", applyFilter);

  var params = new URLSearchParams(window.location.search);
  var urlCat = params.get("category");
  var allowedCats = ["all", "music", "sports", "culture", "family"];
  if (urlCat && categorySelect && allowedCats.indexOf(urlCat) !== -1) {
    categorySelect.value = urlCat;
    applyFilter();
  } else if (categorySelect) {
    try {
      var savedCat = localStorage.getItem(CATEGORY_STORAGE_KEY);
      if (savedCat && allowedCats.indexOf(savedCat) !== -1) {
        categorySelect.value = savedCat;
        applyFilter();
      }
    } catch (err) {}
  }
})();
