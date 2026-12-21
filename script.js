// view switch: phone / web
(function () {
  var btns = document.querySelectorAll('.seg-btn');
  var views = document.querySelectorAll('[data-view-panel]');
  btns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var want = btn.dataset.view;
      btns.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      views.forEach(function (v) {
        v.classList.toggle('active', v.dataset.viewPanel === want);
      });
    });
  });
})();
