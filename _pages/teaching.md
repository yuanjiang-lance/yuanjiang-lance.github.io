---
layout: page
permalink: /teaching/
title: Teaching
description: 
nav: true
nav_order: 5
---

### Lab Instructor

<div style="display: flex; justify-content: space-between; align-items: baseline;">
  <span style="font-size: 1.1rem; font-weight: 600;">
    SE 101: Engineering Graphics & Design
  </span>
  <span style="font-size: 1.1rem; font-weight: 600;">
    University of Illinois Urbana–Champaign
  </span>
</div>

<div style="display: flex; justify-content: space-between; align-items: baseline;">
  <span style="font-size: 1.05rem; ">
    Undergraduate Required (2 Lab Sections, 30 Students)
  </span>
  <span style="font-size: 1.05rem">
    Fall 2026
  </span>
</div>

- Instructed freehand engineering sketching, including one- and two-point perspective, isometric and oblique sketches, multiview and section views, auxiliary views, and dimensioning and tolerancing
- Instructed 3D CAD modeling using Autodesk Fusion 360, including part modeling, patterning, drawings, advanced modeling techniques, assemblies, freeform modeling, rendering, and animation
- Guided team design projects involving product selection, hands-on dissection and measurement, task decomposition, and 3D reconstruction; mentored students on challenging modeling problems and evaluated final reports and presentations

<div class="row align-items-center mb-3">
  <div class="col-md-4">
    {% include figure.liquid path="assets/img/2026_SE101_FA26_BBE.jpeg" alt="Fall 2026 SE 101 lab section BBE" class="img-fluid rounded" zoomable=true %}
  </div>
  <div class="col-md-4">
    {% include figure.liquid path="assets/img/2026_SE101_FA26_BBF.jpeg" alt="Fall 2026 SE 101 lab section BBF" class="img-fluid rounded" zoomable=true %}
  </div>
  <div class="col-md-4">
    {% include figure.liquid path="assets/img/2026_SE101_FA26_Design_Project.png" alt="Fall 2026 SE 101 design project" class="img-fluid rounded" zoomable=true %}
  </div>
</div>

### Teaching Assistant

<div style="display: flex; justify-content: space-between; align-items: baseline;">
  <span style="font-size: 1.1rem; font-weight: 600;">
    SE 311: Engineering Design Analysis
  </span>
  <span style="font-size: 1.1rem; font-weight: 600;">
    University of Illinois Urbana–Champaign
  </span>
</div>

<div style="display: flex; justify-content: space-between; align-items: baseline;">
  <span style="font-size: 1.05rem; ">
    Undergraduate Required (100 Students)
  </span>
  <span style="font-size: 1.05rem">
    Spring 2026
  </span>
</div>

- Delivered guest lectures on stress analysis, covering state of stress, stress transformation, principal stresses, and maximum shear stress, with emphasis on engineering applications and analytical problem solving
- Delivered exam review lectures covering elasticity, stress analysis, energy methods, and introductory finite element analysis, reinforcing systematic approaches to solving engineering mechanics problems
- Developed and delivered a virtual Abaqus tutorial for finite element analysis, guiding students through finite element modeling, post-processing, and project completion involving stress analysis and validation against analytical solutions


<div style="display: flex; justify-content: space-between; align-items: baseline;">
  <span style="font-size: 1.1rem; font-weight: 600;">
    SE 411: Reliability Engineering
  </span>
  <span style="font-size: 1.1rem; font-weight: 600;">
    University of Illinois Urbana–Champaign
  </span>
</div>

<div style="display: flex; justify-content: space-between; align-items: baseline;">
  <span style="font-size: 1.05rem; ">
    Undergraduate/Graduate Elective (30 Students)
  </span>
  <span style="font-size: 1.05rem">
    Spring 2025
  </span>
</div>

- Delivered guest lectures on reliability analysis and reliability-based design optimization (RBDO), covering problem formulation, algorithmic implementation, and engineering interpretation
- Designed an RBDO course project and mentored students on modeling, optimization algorithms, and coding implementation
- Led exam review sessions with structured problem-solving tutorials to reinforce core concepts and analytical skills


<div style="display: flex; justify-content: space-between; align-items: baseline;">
  <span style="font-size: 1.1rem; font-weight: 600;">
    SE 450: Decision Analysis 
  </span>
  <span style="font-size: 1.1rem; font-weight: 600;">
    University of Illinois Urbana–Champaign
  </span>
</div>

<div style="display: flex; justify-content: space-between; align-items: baseline;">
  <span style="font-size: 1.05rem; ">
    Undergraduate/Graduate Elective (45 Students)
  </span>
  <span style="font-size: 1.05rem">
    Fall 2024, Fall 2025
  </span>
</div>

- Contributed to instruction by leading discussion sections and providing academic support via office hours
- Delivered exam review lectures covering multivariate decision making, decision trees, and uncertainty-based decision making, with an emphasis on systematic problem formulation and solution strategies


<div style="display: flex; justify-content: space-between; align-items: baseline;">
  <span style="font-size: 1.1rem; font-weight: 600;">
    Rail Vehicle Systems Health Management
  </span>
  <span style="font-size: 1.1rem; font-weight: 600;">
    Tongji University
  </span>
</div>

<div style="display: flex; justify-content: space-between; align-items: baseline;">
  <span style="font-size: 1.05rem; ">
    Undergraduate Required (60 Students, Instructed in English)
  </span>
  <span style="font-size: 1.05rem">
    Spring 2022
  </span>
</div>

- Supported course delivery by assisting lectures and coordinating laboratory components 
- Led laboratory sessions on bearing and gearbox test rigs, covering experimental setup, data acquisition, and signal processing
- Instructed students on vibration-based fault diagnosis using FFT, wavelet transforms, and machine learning methods


### Student Mentoring

<div class="table-responsive">
  <table class="table" aria-label="Student mentoring" style="min-width: 720px; color: inherit;">
    <thead>
      <tr>
        <th scope="col" style="width: 20%;">Name &amp; Degree</th>
        <th scope="col" style="width: 42%;">Research Topic</th>
        <th scope="col" style="width: 18%;">Mentoring Period</th>
        <th scope="col">Next Position</th>
      </tr>
    </thead>
    <tbody>
      {% for student in site.data.mentoring %}
      <tr>
        <th scope="row">{{ student.name | escape }}<br><span class="font-weight-normal">{{ student.degree | escape }}</span></th>
        <td>
          {{ student.topic | escape }}
          {% if student.details and student.details.size > 0 %}
          <details class="mt-1">
            <summary>Mentoring &amp; outcomes</summary>
            <ul class="pl-3 mb-0">
              {% for detail in student.details %}
              <li>{{ detail | escape }}</li>
              {% endfor %}
            </ul>
          </details>
          {% endif %}
        </td>
        <td>{{ student.period | escape }}</td>
        <td>{{ student.next_position | default: "—" | escape }}</td>
      </tr>
      {% endfor %}
    </tbody>
  </table>
</div>

<!-- For now, this page is assumed to be a static description of your courses. You can convert it to a collection similar to `_projects/` so that you can have a dedicated page for each course.

Organize your courses by years, topics, or universities, however you like! -->
