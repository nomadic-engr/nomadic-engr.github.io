const filters = document.querySelector('[data-filters]');
if (filters) {
  const search = document.querySelector('#publication-search');
  const type = document.querySelector('#publication-type');
  const year = document.querySelector('#publication-year');
  const count = document.querySelector('[data-result-count]');
  const groups = document.querySelectorAll('[data-year-group]');
  const records = Array.from(document.querySelectorAll('[data-publication]'), element => ({
    element,
    text: element.textContent.toLocaleLowerCase(),
  }));
  function updateResults() {
    const terms = search.value.trim().toLocaleLowerCase().split(/\s+/);
    let visible = 0;
    for (const { element, text } of records) {
      const matches = terms.every(term => text.includes(term)) &&
        (!type.value || element.dataset.type === type.value) &&
        (!year.value || element.dataset.year === year.value);
      element.hidden = !matches;
      if (matches) visible += 1;
    }
    for (const group of groups) {
      group.hidden = !group.querySelector('[data-publication]:not([hidden])');
    }
    count.textContent = visible === 0 ? 'No matching publications.' :
      `${visible} ${visible === 1 ? 'publication' : 'publications'}`;
  }
  filters.hidden = false;
  filters.addEventListener('input', updateResults);
  updateResults();
}
