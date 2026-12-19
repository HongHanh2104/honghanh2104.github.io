---
layout: page
permalink: /publications/
title: Publications
nav: true
nav_order: 0
---

<div class="publication-tools">
  <fieldset class="publication-scope">
    <legend class="sr-only">Show publications</legend>
    <label><input type="radio" name="publication-scope" value="all" checked><span>All</span></label>
    <label><input type="radio" name="publication-scope" id="selected-publications" value="selected"><span>Selected Publications</span></label>
  </fieldset>
  {% include bib_search.liquid %}
</div>

<div class="publications">

{% bibliography %}

<p class="publication-empty" role="status">No matching publications. Try another search or choose All.</p>
</div>
