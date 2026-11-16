# Recipe Explorer 🍲

Live: https://recipe-explorer-psi.vercel.app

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
2. Install dependencies: `npm install`
3. Create a `.env` file: `VITE_API_URL=https://dummyjson.com/recipes?limit=50`
4. Run: `npm run dev`
5. Build for production: `npm run build`

## Environment Variables
| Name | Description |
|------|-------------|
| VITE_API_URL | Recipes API endpoint |

## Performance and SEO
Lighthouse improvements: page title and meta description, image dimensions and lazy loading, accessible labels and alt text.
