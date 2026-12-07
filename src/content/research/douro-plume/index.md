---
title: Mapping the Douro River plume
summary: Multi-agent reinforcement learning for spatiotemporal mapping of dynamic coastal plumes.
date: 2025-10-03
org: GRASP Lab, Penn
tags: [Multi-agent RL, Gaussian processes, AUVs]
featured: 4
paper:
  title: Long-Term Mapping of the Douro River Plume with Multi-Agent Reinforcement Learning
  authors: N. Dal Fabbro, M. Mesbahi, R. Mendes, J. Borges de Sousa, G. Pappas
  venue: ICRA 2026
links:
  - { label: Paper, href: "https://arxiv.org/abs/2510.03534" }
  - { label: PDF, href: /files/Long-Term-Mapping.pdf }
  - { label: Video, href: "https://www.youtube.com/watch?v=PeT4anrqZY4" }
cover: ./Plume.png
---

We study how fleets of AUVs can map the Douro River plume over multiple days while dealing with strong currents, limited batteries, and intermittent communication. Using years of high‑resolution Delft3D simulations of the Douro estuary as our testbed, we combine a Gaussian process salinity model with a multi‑head deep Q‑network that decides, for each AUV, both where to go and how fast to travel. The policy learns to trade off information gain and energy, enabling multi‑robot teams that both reduce mapping error and perform long‑term environmental monitoring.

Our ICRA 2026 work shows consistent gains over single‑robot and multi‑robot baselines across unseen months and years in the dataset. Ongoing work includes extending from 2D surface maps to 3D fields, testing on real LAUVs, replacing the current GP architecture with more scalable learned models, and digging deeper into multi‑agent communication and credit assignment.

<iframe src="https://www.youtube-nocookie.com/embed/PeT4anrqZY4" title="MARL AUV Salinity Mapping" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
