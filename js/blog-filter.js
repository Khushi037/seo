/* ShieldWise Blog Category & Search Filter */
(function () {
  'use strict';

  var grid = document.getElementById('blog-grid');
  var pills = document.querySelectorAll('.filter-pill');
  var searchInput = document.getElementById('blog-search');
  var countBanner = document.getElementById('blog-results-count');

  if (!grid || !pills.length) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll('[data-category]'));
  var activeCategory = 'all';

  function applyFilters() {
    var query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    var visible = 0;

    cards.forEach(function (card) {
      var cat = card.getAttribute('data-category') || '';
      var tags = (card.getAttribute('data-tags') || '').toLowerCase();
      var text = (card.textContent || '').toLowerCase();

      var matchesCat = activeCategory === 'all' || cat === activeCategory;
      var matchesQuery = !query || text.indexOf(query) !== -1 || tags.indexOf(query) !== -1;

      if (matchesCat && matchesQuery) {
        card.classList.remove('hidden');
        visible += 1;
      } else {
        card.classList.add('hidden');
      }
    });

    if (countBanner) {
      countBanner.textContent =
        'Showing ' + visible + ' of ' + cards.length + ' cybersecurity awareness articles.';
    }
  }

  pills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      activeCategory = pill.getAttribute('data-filter') || 'all';
      pills.forEach(function (btn) {
        btn.setAttribute('aria-pressed', btn === pill ? 'true' : 'false');
      });
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }
})();
