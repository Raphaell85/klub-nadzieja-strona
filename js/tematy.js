// Archiwum tematów grupy wsparcia - wyszukiwarka i filtr roku.
// Dane: window.TEMATY z js/tematy-data.js (wpisy: d=data, y=rok, t=tytuł, p=punkty, u=link do posta).
(function () {
  var search = document.getElementById('tematySearch');
  var yearSel = document.getElementById('tematyYear');
  var info = document.getElementById('tematyInfo');
  var results = document.getElementById('tematyResults');
  var moreBtn = document.getElementById('tematyMore');
  if (!search || !yearSel || !results || !Array.isArray(window.TEMATY)) return;

  var PAGE = 50;
  var shown = PAGE;
  var filtered = window.TEMATY.slice();

  function norm(s) {
    return (s || '')
      .toLowerCase()
      .replace(/ą/g, 'a').replace(/ć/g, 'c').replace(/ę/g, 'e')
      .replace(/ł/g, 'l').replace(/ń/g, 'n').replace(/ó/g, 'o')
      .replace(/ś/g, 's').replace(/ź/g, 'z').replace(/ż/g, 'z');
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function applyFilter() {
    var q = norm(search.value.trim());
    var y = yearSel.value ? parseInt(yearSel.value, 10) : null;
    filtered = window.TEMATY.filter(function (item) {
      if (y && item.y !== y) return false;
      if (!q) return true;
      var hay = norm(item.t + ' ' + (item.p || []).join(' ') + ' ' + item.d);
      return q.split(/\s+/).every(function (word) { return hay.indexOf(word) !== -1; });
    });
    shown = PAGE;
    render();
  }

  function render() {
    var slice = filtered.slice(0, shown);
    if (info) {
      info.textContent = filtered.length === window.TEMATY.length
        ? 'Wszystkie tematy: ' + filtered.length + ' (od najnowszego).'
        : 'Znaleziono: ' + filtered.length + ' z ' + window.TEMATY.length + ' tematów.';
    }
    if (!slice.length) {
      results.innerHTML = '<p style="color:var(--n500)">Brak tematów dla tego zapytania. Spróbuj innego słowa albo wybierz inny rok.</p>';
    } else {
      results.innerHTML = slice.map(function (item) {
        var points = (item.p || []).length
          ? '<ul style="margin:.5rem 0 0 1.1rem;padding:0;color:var(--n700);font-size:.92rem;line-height:1.55">' +
            item.p.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>'
          : '';
        var link = item.u
          ? ' <a href="' + esc(item.u) + '" target="_blank" rel="noopener" style="font-size:.85rem">Post na Facebooku →</a>'
          : '';
        return '<article style="background:var(--white);border:1px solid var(--border);border-radius:var(--r);padding:1rem 1.1rem;margin-bottom:.7rem">' +
          '<div style="color:var(--n500);font-size:.82rem;font-weight:700">' + esc(item.d) + '</div>' +
          '<h3 style="margin:.25rem 0 0;font-size:1.02rem;line-height:1.4">' + esc(item.t) + '</h3>' +
          points + link + '</article>';
      }).join('');
    }
    if (moreBtn) {
      moreBtn.style.display = filtered.length > shown ? 'block' : 'none';
    }
  }

  search.addEventListener('input', applyFilter);
  yearSel.addEventListener('change', applyFilter);
  if (moreBtn) {
    moreBtn.addEventListener('click', function () {
      shown += PAGE;
      render();
    });
  }
  render();
})();
