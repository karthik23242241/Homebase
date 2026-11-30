# Homebase AI

A polished apartment-finder demo for employee relocation. The first version uses 20 generated sample listings for each of Hyderabad, Pune, and Bangalore, with no authentication and an explainable match score.

## Run locally

```bash
npm install
npm run dev
```

The frontend runs on the Vite development URL. The optional API can be started separately with:

```bash
npm run server
```

## Deploy to GitHub Pages

The GitHub Actions workflow builds and deploys the site when changes are pushed to `main`.

1. In the GitHub repository, open **Settings → Pages** and set the source to **GitHub Actions**.
2. Push the project, including `.github/workflows/deploy.yml`, to the `main` branch.
3. When the workflow succeeds, the site will be available at `https://karthik23242241.github.io/Homebase/`.

The Vite base path is configured for this repository's project Pages URL in GitHub Actions.

## Current MVP

- City, neighborhood, amenity, budget, and commute filtering
- 60 sample apartment listings across three cities
- Match scores and AI-style recommendation explanations
- Saved homes using local component state
- Apartment detail modal
- Responsive map-style results panel
- Node/Express API endpoint for listing data

Commute is currently a seeded distance/time estimate. A maps provider can be added later without changing the front-end listing experience.

## Local profile and saved homes

Authentication is currently disabled. The app opens directly to apartment search. Profile details and saved homes are stored in this browser's local storage, so they remain after refresh but do not sync to another device or browser. Authentication and cross-device favorites can be added when the hosting and identity provider are chosen.

Apartment listings are sample data. Each sample property includes 1, 2, or 3 BHK rental plans with furnished, semi-furnished, and unfurnished prices. The cost estimator shows estimated rent, maintenance, utilities, and first-month costs for a household size the user enters; occupancy guidance is informational.
