---
title: Autonomous pick-and-place system
summary: Robotic block stacking with AprilTag tracking and closed-loop control.
date: 2024-12-01
group: robotics
cover: ./hardware.png
tags: [Manipulation, Computer vision]
links:
  - { label: GitHub, href: "https://github.com/MiladMesbahi/Robot-Arm-Manipulation" }
  - { label: Report (PDF), href: /files/Intro_to_Robo__Final_Project_Group_Report.pdf }
---

This was my first real robotics project at Penn GRASP. I built a vision‑guided pick‑and‑place system on a Franka Emika Panda arm that could spot, track, and stack both stationary and moving blocks. Using AprilTags and OpenCV for real‑time pose estimation, I fed those measurements into a closed‑loop control pipeline with pose correction, pseudoinverse IK, and gripper feedback to confirm successful grasps. In simulation, the system hit near‑perfect success on static blocks (by averaging multiple camera frames and re‑checking tags) and a strong success rate on dynamic blocks grabbed off a rotating platform with carefully timed sweeping motions.

![Pick-and-place hardware setup](./hardware.png)
![Simulated arm stacking blocks](./staticsim.png)
![Simulation environment](./staticsim2.png)
![Simulated arm grasping blocks from a turntable](./dynamicsim.png)
