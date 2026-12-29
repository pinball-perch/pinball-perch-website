// Sends the Reserve and venue forms to Web3Forms, then shows the thank-you page.
function setupForm(form, thanksPage, makeSubject) {
  var btn = form.querySelector("button[type=submit]"), msg = form.querySelector(".formmsg"), label = btn.textContent;
  function show(text) { msg.textContent = text; msg.hidden = false; }
  function reset() { btn.disabled = false; btn.textContent = label; }
  // The normal captcha box is 303px wide, so use the compact one on very narrow phones.
  var cap = form.querySelector(".h-captcha");
  if (cap.clientWidth < 303) cap.setAttribute("data-size", "compact");
  window.addEventListener("pageshow", reset);
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (btn.disabled) return;
    msg.hidden = true;
    var token = form.querySelector("textarea[name=h-captcha-response]");
    if (token && !token.value) { show("Please check the \u201cI am human\u201d box, then send again."); return; }
    form.elements["subject"].value = makeSubject(form);
    btn.disabled = true; btn.textContent = "Sending...";
    fetch(form.action, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    }).then(function (r) {
      return r.json().then(function (d) { if (!r.ok || !d.success) throw new Error("send failed"); });
    }).then(function () {
      location.href = thanksPage;
    }).catch(function () {
      reset();
      try { if (window.hcaptcha) hcaptcha.reset(); } catch (err) {}
      show("Sorry, that didn\u2019t go through. Please try again, or call or text us at (419) 635-7430.");
    });
  });
}
