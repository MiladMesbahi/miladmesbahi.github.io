---
title: Compliant MEMS micro-mirror system
summary: A high-speed, precision flexure-based micro-mirror.
date: 2024-03-01
group: robotics
draft: true # hidden from the site; delete this line to bring it back
tags: [Compliant mechanisms, FEA]
links:
  - { label: Report (PDF), href: /files/CompliantMechanismReport.pdf }
---

The goal of this project was to design a tiny MEMS mirror that can move straight up and down very quickly and precisely, for things like adaptive optics or laser beam steering. Instead of using hinges or bearings, the motion comes entirely from compliant elements, which in this case are thin flexures that bend elastically.

<div class="slot" data-kind="figure" data-was="FACT.jpg"></div>

Compliant mechanisms are cool because you get motion, guidance, and force transmission from one monolithic structure, so there’s no friction or backlash, and they scale really well to micro sizes. In this design, I used the FACT framework (created by UCLA professor Dr. Jonathan Hopkins) to lay out a six‑wire flexure system that gives a clean piston motion, then paired it with electrostatic parallel‑plate actuators and validated the behavior (stiffness, resonance, and roughly 125 µm travel at >2.5 kHz) through analytical modeling and FEA.
