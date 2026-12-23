---
layout: page
permalink: /publications/
title: Publications
description: >
  Categorized in reverse chronological order.<br>
  <sup>#</sup> indicates equal contribution.
nav: true
nav_order: 2
toc:
  sidebar: left
  compact: true
_styles: |
  #toc-sidebar .nav > li > a {
    padding-right: 0;
    font-variant-numeric: tabular-nums;
  }
  @media (min-width: 768px) {
    #toc-sidebar {
      margin-left: -30px;
    }
  }
  @media (max-width: 767.98px) {
    #toc-sidebar {
      position: static;
      visibility: visible;
      height: auto;
      margin-bottom: 1rem;
    }
    #toc-sidebar .nav {
      flex-direction: row;
      flex-wrap: wrap;
    }
  }
---

<!-- _pages/publications.md -->

<!-- Bibsearch Feature -->

<p>
  <a href="https://scholar.google.com/citations?user=CK8UMPkAAAAJ" target="_blank" rel="noopener noreferrer">
    Google Scholar
  </a>
</p>

<!-- Filter by text -->
{% include bib_search.liquid %}

<!-- Filter checkboxes -->
<div id="pub-filters" style="margin-bottom: 1em;">
  <label style="margin-right: 1em;">
    <input type="checkbox" id="filter-journal">
    Journal 
  </label>
  <label>
    <input type="checkbox" id="filter-conference">
    Conference 
  </label>
</div>


<!-- Paper list -->
<div class="publications" id="publication-years">
  {% bibliography %}
</div>


<!-- Filter logic -->
<script>
  const yearHeadings = document.querySelectorAll('#publication-years > h2.bibliography');
  yearHeadings.forEach(heading => {
    heading.id = 'year-' + heading.textContent.trim();
  });

  document.addEventListener("DOMContentLoaded", function () {
    function updateYears() {
      yearHeadings.forEach(heading => {
        const list = heading.nextElementSibling;
        const empty = !list.querySelector('li:not(.unloaded):not(.d-none)');
        heading.classList.toggle('d-none', empty);
        list.classList.toggle('d-none', empty);
        const link = document.querySelector('#toc-sidebar a[href="#' + heading.id + '"]');
        if (link) link.parentElement.classList.toggle('d-none', empty);
      });
    }

    const observer = new MutationObserver(updateYears);
    document.querySelectorAll('#publication-years ol > li').forEach(item => {
      observer.observe(item, { attributes: true, attributeFilter: ['class'] });
    });
    observer.observe(document.getElementById('toc-sidebar'), { childList: true, subtree: true });

    function filterPublications() {
      const showJournal = document.getElementById('filter-journal').checked;
      const showConference = document.getElementById('filter-conference').checked;

      const pubItems = document.querySelectorAll('.publications .publication-entry');

      pubItems.forEach(item => {
        const type = item.dataset.type;

        const hidden = (type === 'article' && showConference && !showJournal) ||
          (type === 'inproceedings' && showJournal && !showConference);
        item.closest('li').classList.toggle('d-none', hidden);
      });
    }

    document.getElementById('filter-journal').addEventListener('change', filterPublications);
    document.getElementById('filter-conference').addEventListener('change', filterPublications);

    filterPublications();  // Initial run
    updateYears();
  });
</script>
