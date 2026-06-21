# Uche Esegbue // Frontend Engineer Portfolio

**Live Deployment:** [Insert Live URL Here]

This repository contains my interactive, cinematic developer portfolio built for **Stage 5b of the HNG Internship (Cohort 14)**. Designed with engineering-grade precision, this portfolio focuses on high-fidelity interaction design, performance, and Svelte mastery.

## Architecture Explanation

This project is built using **SvelteKit** and leverages the bleeding-edge reactivity of **Svelte 5** (Runes: `$state`, `$derived`).

*   **Component-Driven UI:** Modular architecture separating complex interactive elements (e.g., `CommandPalette.svelte`, `BackgroundShader.svelte`, `TechAbout.svelte`) from the core routing logic.
*   **Server-Side Logic:** Uses SvelteKit's `+page.server.ts` form actions to securely handle contact transmissions via the Resend API, keeping API keys completely hidden from the client.
*   **State Management:** Global state for UI overlays (like the `Cmd+K` command palette) is cleanly managed using Svelte 5's new `$state` reactivity primitives exported from a dedicated state module.

## Setup Instructions

To run this project locally:

1. **Clone the repository:**
```bash
   git clone [https://github.com/your-username/your-repo-name.git](https://github.com/your-username/your-repo-name.git)
   cd your-repo-name