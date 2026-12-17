---
layout: page
title: Interactive Grid of Timgad
subtitle: The urban plan of Timgad, block by block, with house identifiers mapped to the streets.
permalink: /grid/
last_updated: 2026-12-17
---

Timgad was laid out on a strict rectilinear grid, two main streets crossing at right angles with regular square blocks between them. Each block, called an *insula* in Latin, is identified here by a quadrant-based reference that locates it relative to the city's central axes. Individual houses are keyed to the *insula* they sit inside, so that a house identifier like `TIMG.SE.I16.H1` can be traced directly to its place in the city.

The viewer below is the current working version. It is a schematic reference chart, not a scale map, and every block is drawn the same size so the identifiers stay legible. For the city as it actually lies on the ground, with real shapes, real distances, and satellite imagery you can switch on and off, see the [live GIS map](/gis/); the two views share the same identifiers and colour coding. It shows the city grid and the identifiers assigned to each block, based on the standardized system described in the [numbering rationale](#numbering-rationale) below. Block colours follow the three tiers of evidence the database assigns to its houses: blue for blocks with a documented house, pale blue for blocks whose houses are only probable, and grey for blocks whose houses are only possible, with unexcavated blocks outlined in dashes, public buildings in purple and baths in pink, the same colour coding the project uses in its GIS drawings. Every block with a house record clicks through to that record. Small tags mark the houses I have already redrawn in the GIS, graded wall by wall against the satellite imagery and the published plans (*drawn*), and those I have gone on to analyse room by room (*interpreted*), whose results sit on their [catalog](/houses/catalog/) cards; houses whose full record is on their catalog card are marked with a check.

<p style="margin: 2rem 0;">
  <a href="/grid/viewer.html" style="display: inline-block; background: var(--teal); color: white; padding: 0.8rem 1.4rem; border-radius: var(--radius); border: none; font-weight: 600; font-size: 0.95rem;">Open the full-screen grid &rarr;</a>
</p>

<iframe src="/grid/viewer.html" class="grid-viewer-frame" title="Interactive grid of Timgad"></iframe>

<h2 id="how-to-read-it">How to read the grid</h2>

The two main streets are the *cardo maximus*, which runs north to south, and the *decumanus maximus*, which runs east to west. Their intersection divides Timgad into four quadrants (NW, NE, SW, SE), and each *insula* is numbered outward from that intersection within its own quadrant. A house's position is recorded as a quadrant, *insula* number, and optional house suffix for multi-unit *insulae*, so a house can be placed unambiguously on the street grid regardless of its excavation label.

Houses outside the Trajanic walls carry the same quadrant labels with an E- prefix (E-NW, E-NE, E-SW, E-SE). Past the gates the roads leave the city at an angle and bend, the road to Lambaesis most of all, so a line ruled straight out from the grid would cut through the suburbs instead of running between them, and I've filed these houses by the suburb they stand in. E-NW is the north-western suburb, from the Filadelfes Baths down through the ground north of the Capitol, and E-SW runs from the quarter by the Lambaesis gate, out along that road, round the south and west sides of the Capitol and on to the houses south of the city by the Southern Baths. The House of the Hermaphrodite (*Maison de l'Hermaphrodite*), for example, stands just south of the walls and west of the line of the Cardo, so it is filed under E-SW.

This is a working tool rather than a finished publication, and I am still reading the identifiers against the published excavation reports and archival plans. If you spot an error or have a correction, please email [km2133@student.ubc.ca](mailto:km2133@student.ubc.ca).

<h2 id="numbering-rationale">A note on the numbering system</h2>

This project catalogues Timgad's houses with a quadrant-based system, TIMG.{Quadrant}.I{n}.H{n}, anchored to the Cardo and Decumanus Maximus and radiating outward from their intersection. The method is adapted from Giuseppe Fiorelli's Region.Insula.Entrance system at Pompeii, formalized in the 1860s and codified in his *Descrizione di Pompei* (1875), the long-established disciplinary standard for referencing Roman urban architecture.

Adopting a Pompeian method for Timgad requires a word of explanation, because the "African Pompeii" framing imposed on Timgad in its earliest excavation record is one of the things this project pushes back on. Albert Ballu explicitly invoked Fiorelli's Pompeii as a model, but what he actually used in his 1903 report was a walking-order numbering, houses 1 to 31 in the order he came to them, which followed his own route through the site rather than the city's structure. That borrowing, and the habit of calling Timgad the African Pompeii, made the city a colonial copy of an Italian one from the first reports onward. Anissa Yelles's 2024 archival work has since documented this borrowing in detail.

The grid here goes back to Fiorelli's own method instead of Ballu's version of it. Fiorelli numbered Pompeii by its own streets, and at Timgad that means the Cardo and Decumanus Maximus, so every number follows the city's plan and not the route Ballu happened to walk, which is how I step out of his framing while still using a system any Roman archaeologist can read at a glance, without the city having to stand in for Pompeii.

A concordance spreadsheet keeps every TIMG identifier in translation with Ballu 1903, Ballu 1911, Germain 1969, Rebuffat 1969 and 1974, and Wilson 2001. The older numbers all stay in it, so a house cited as Ballu's eighth house or Rebuffat's no. 9 can be found under its TIMG number and back again. I will publish the concordance on this site when it is complete.

<div class="subsection-refs">
  <p>Ballu, Albert. 1897. <em>Les ruines de Timgad (antique Thamugadi)</em>. Paris: Ernest Leroux.</p>
  <p>Ballu, Albert. 1903. <em>Les ruines de Timgad (antique Thamugadi): Nouvelles découvertes</em>. Paris: Ernest Leroux.</p>
  <p>Ballu, Albert. 1911. <em>Les ruines de Timgad (antique Thamugadi): Sept années de découvertes (1903–1910)</em>. Paris: Neurdein.</p>
  <p>Fiorelli, Giuseppe. 1875. <em>Descrizione di Pompei</em>. Naples: Tipografia Italiana.</p>
  <p>Germain, Suzanne. 1969. <em>Les mosaïques de Timgad: Étude descriptive et analytique</em>. Paris: Éditions du Centre National de la Recherche Scientifique.</p>
  <p>Rebuffat, René. 1969. "Maisons à péristyle d'Afrique du Nord: répertoire de plans publiés." <em>Mélanges d'archéologie et d'histoire</em> 81 (2): 659–724.</p>
  <p>Rebuffat, René. 1974. "Maisons à péristyle d'Afrique du Nord: répertoire de plans publiés II." <em>Mélanges de l'École française de Rome: Antiquité</em> 86 (1): 445–499.</p>
  <p>Wilson, Andrew I. 2001. "Timgad and Textile Production." In <em>Economies Beyond Agriculture in the Classical World</em>, edited by David J. Mattingly and John Salmon, 271–296. London: Routledge.</p>
  <p>Yelles, Anissa. 2024. "Archives croisées d'Albert Ballu à Timgad: étude spatiale de la ville et de ses fouilles." <em>Frontière·s</em> 10.</p>
</div>

<h2>Downloading the data</h2>

The grid and the catalog read from the same house table, which lives in the site's public [GitHub repository](https://github.com/kimedher/timgadhouses) and is archived with a DOI on [Zenodo](https://doi.org/10.5281/zenodo.21116238). A documented release of the full dataset as GeoJSON and CSV, under a Creative Commons license, will follow once the current round of redrawing and source-checking is complete. For now, the data is in active flux and the archived copy is a snapshot, not a stable version.

<div class="callout-warn">
  <p><strong>A note on the wet paint.</strong> This grid is a work in progress, and I've published it early on purpose. It pulls straight from the same database as the house catalog, so the blocks update whenever the data does, and right now the data is still moving. Numbers will shift, and some assignments will turn out to be wrong. I would rather fix things in the open than wait for perfect. Once the data settles, I will update this note to reflect its reliability as a stable version for future reference.</p>
</div>

{% include cite-block.html %}
