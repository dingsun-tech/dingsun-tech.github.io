/* DINGSUN case page: the 3D viewer and model load only after a tap on "open 3D". */
(function () {
  var L = {
    id: { floors: ['Fondasi', 'Lt 1', 'Lt 2', 'Lt 3', 'Atap'], sys: [['b', 'Bangunan'], ['p', 'Pipa air'], ['s', 'Pemadam'], ['e', 'Listrik']] },
    en: { floors: ['Found.', '1F', '2F', '3F', 'Roof'], sys: [['b', 'Building'], ['p', 'Water'], ['s', 'Fire'], ['e', 'Electrical']] },
    zh: { floors: ['基础', '一层', '二层', '三层', '屋面'], sys: [['b', '建筑'], ['p', '给排水'], ['s', '消防'], ['e', '电气']] }
  };
  document.querySelectorAll('[data-case3d]').forEach(function (box) {
    var go = box.querySelector('.c3d-go');
    if (!go) return;
    go.addEventListener('click', function () {
      go.disabled = true; box.classList.add('loading');
      var err = function () { box.classList.remove('loading'); box.querySelector('.c3d-err').hidden = false; go.hidden = true; };
      import(new URL('../assets/js/case3d-viewer.js', location.href).href).then(function (m) {
        var img = box.querySelector('img'); if (img) img.hidden = true; go.hidden = true;
        box.querySelector('.c3d-hint').hidden = false;
        m.open(box, box.getAttribute('data-case3d'), L[box.getAttribute('data-lang')] || L.id, err);
      }, err);
    });
  });
})();
