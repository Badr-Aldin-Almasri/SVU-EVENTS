/** نموذج اتصل بنا: تحقق من الحقول وتنبيهات Bootstrap */
(function () {
  var form = document.getElementById("contactForm");
  var result = document.getElementById("result");

  if (!form) return;

  var nameInput = document.getElementById("name");
  var emailInput = document.getElementById("email");
  var messageInput = document.getElementById("message");

  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setInvalid(input, message) {
    input.classList.add("is-invalid");
    var fb = input.nextElementSibling;
    if (fb && fb.classList.contains("invalid-feedback")) {
      fb.textContent = message;
    }
  }

  function clearInvalid(input) {
    input.classList.remove("is-invalid");
  }

  function escapeHtml(text) {
    var d = document.createElement("div");
    d.textContent = text;
    return d.innerHTML;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var ok = true;
    var errors = [];

    [nameInput, emailInput, messageInput].forEach(clearInvalid);
    if (result) result.innerHTML = "";

    var name = nameInput.value.trim();
    if (!name) {
      setInvalid(nameInput, "يرجى إدخال الاسم.");
      errors.push("الاسم مطلوب.");
      ok = false;
    }

    var email = emailInput.value.trim();
    if (!email) {
      setInvalid(emailInput, "يرجى إدخال البريد الإلكتروني.");
      errors.push("البريد الإلكتروني مطلوب.");
      ok = false;
    } else if (!emailRe.test(email)) {
      setInvalid(emailInput, "صيغة البريد الإلكتروني غير صحيحة.");
      errors.push("صيغة البريد غير صحيحة.");
      ok = false;
    }

    var message = messageInput.value.trim();
    if (message.length < 10) {
      setInvalid(messageInput, "الرسالة يجب ألا تقل عن ١٠ أحرف.");
      errors.push("الرسالة قصيرة جداً.");
      ok = false;
    }

    if (!ok) {
      if (result) {
        result.innerHTML =
          '<div class="alert alert-danger mt-3" role="alert"><strong>تعذر الإرسال.</strong><ul class="mb-0 mt-2">' +
          errors
            .map(function (x) {
              return "<li>" + escapeHtml(x) + "</li>";
            })
            .join("") +
          "</ul></div>";
      }
      return;
    }

    if (result) {
      result.innerHTML =
        '<div class="alert alert-success mt-3" role="alert">' +
        "<strong>شكراً لتواصلك.</strong> تم التحقق من صحة البيانات المُدخلة." +
        "</div>";
    }
    form.reset();
  });
})();
