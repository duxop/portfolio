---
id: 0030
title: The on-screen résumé follows the PDF's structure
status: accepted
date: 2026-12-02
needed-by: M6
reversibility: easy
decided-by: shivam
---

## Context

The Résumé buttons open a dialog with the résumé designed for the screen (ADR 0017), coloured from its world (ADR 0024). It had the PDF's words but its own structure: a role line, an "At a glance" band of figures, two columns with Education, Skills and Achievements in a side column, numbered headings, project cards and skill chips.

On 2026-12-02 the owner said the on-screen résumé "is entirely different from the PDF, so the structure should be the same". It can add colour and symbols, but it must still look like the PDF.

## Decision

The on-screen résumé has the PDF's structure (`build-in-public/jobs/resume.tex`):

- **One column**, in the PDF's order: the name and the contact line, then Education, Experience, Projects, Achievements / Competitive Programming and Technical Skills, with the PDF's section names.
- **Each entry as the PDF sets it:** the name on the left and the date on the right, then the role or degree in italics on the left and the place on the right, then the bullets. A project's line is its name, then its summary and stack in italics. ClinicXpert keeps the PDF's globe link to clinicxpert.in. The skills are the PDF's "Group: items" lines.
- **The role line and the "At a glance" band are gone**, because the PDF has neither.

It keeps the screen's character:

- The header has the world's colour wash, and each contact item has its icon in the world's colour.
- Each section title has a small drawn icon and a rule that starts in the world's colour.
- The dates and the bullet dots are in the world's colour. Each project's name and dots are in its own colour (ADR 0024).
- A project's name links to its case study on the site.

## Consequences

- A change to the PDF's structure needs the same change here.
- The figures of the old band (2 systems in production, 7 clinics, 24/7, 955 tests) still show in the bullets, as in the PDF.
