# Recipe Explorer 🍲

**Live demo:** https://recipe-explorer-app-three.vercel.app

A React app to browse, search and filter recipes, save favorites, and submit new recipes with a validated form.

## Features
- Live data from the DummyJSON Recipes API
- Search and cuisine filter
- Favorites using Zustand global state
- Skeleton loaders, empty states and error handling with retry
- Multi-field form with client-side validation
- Responsive on mobile and desktop

## Tech Stack
React (Vite), Tailwind CSS, Zustand, deployed on Vercel

## Setup
1. Clone the repo: `git clone https://github.com/rhaa722-cell/recipe-explorer.git`
2. Go into the folder and install dependencies: `npm install`
3. Copy `.env.example` to `.env` and set the API URL: `VITE_API_URL=https://dummyjson.com/recipes?limit=12`
4. Run the dev server: `npm run dev`
5. Build for production: `npm run build`
6. Preview the production build: `npm run preview`

## Environment Variables
| Name | Description |
|------|-------------|
| VITE_API_URL | Recipes API endpoint |

For deployment, add `VITE_API_URL` in Vercel under Project Settings, Environment Variables, then redeploy.

## Performance and SEO
Lighthouse (PageSpeed Insights, mobile) improvements:

| Category | Before | After |
|----------|--------|-------|
| Performance | 76 | 98 |
| Accessibility | 87 | 87 |
| Best Practices | 100 | 100 |
| SEO | 91 | 91 |

Fixes made:
- Reduced the API response from 50 to 12 recipes, cutting about 7 MB of image data
- Added image width and height, lazy loading for off-screen images, and high priority for the first images
- Added a descriptive page title and meta description
- Added accessible labels (`aria-label`) and meaningful image alt text