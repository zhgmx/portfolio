---
title: Pi Web
summary: Run Pi on your server and pick up the same terminal session from your browser.
socialImage: /og/projects/pi-web.png
tech: TypeScript, Bun, Pi
order: 3
---

![Pi Web workspace with a session sidebar and a coding conversation](/projects/pi-web.webp)

A friend and I built Pi Web at [tsukure](https://tsuku.re) so we could leave [Pi](https://pi.dev/) agents running 24/7 and check on them from anywhere. Pi Web uses Pi's own session files, so conversations can be seamlessly picked up even if they started in the terminal.

We host it on our dedicated server, which runs NixOS. Each user has their own systemd service, with separate Pi credentials, sessions, and extensions.
