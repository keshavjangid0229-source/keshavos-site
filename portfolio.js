'use strict';

const portfolioProjects = [
  {
    "id": "musafiri",
    "name": "Musafiri",
    "mark": "M",
    "color": "#14685b",
    "desc": "An AI travel planner that turns dates, budget and travel style into a day-by-day itinerary.",
    "tags": [
      "Next.js",
      "TypeScript",
      "Supabase"
    ],
    "repo": "https://github.com/keshavjangid0229-source/wayfarer",
    "demo": "https://wayfarer-keshav.vercel.app/",
    "details": "I built a trip planner that brings destination discovery and daily planning into one place. Travellers can choose interests such as trekking or photography and revisit their plans in My Trips.",
    "tryIt": "Explore a destination, set a departure date and budget, then choose a travel style to plan your trip.",
    "image": "musafiri.webp",
    "alt": "Musafiri trip planner over a mountain valley",
    "keywords": "Wayfarer travel itinerary destinations"
  },
  {
    "id": "crimetrics",
    "name": "Crimetrics",
    "mark": "CM",
    "color": "#963427",
    "desc": "An interactive India map and a dashboard for exploring crime trends with synthetic data.",
    "tags": [
      "Next.js",
      "Python",
      "DuckDB",
      "MapLibre"
    ],
    "repo": "https://github.com/keshavjangid0229-source/crimetrics",
    "demo": "https://crimetrics.vercel.app/dashboard/geography",
    "details": "I built a map covering 36 states and union territories, with city search and category breakdowns. The model view compares M03 Drift estimates with simulated national totals. Original research data and model artifacts stay private.",
    "tryIt": "Click Delhi and select Shahdara, or open Model evaluation to compare estimates and sample counts from 2019 to 2023.",
    "image": "crimetrics.webp",
    "alt": "Crimetrics India map with simulated case counts",
    "keywords": "crime analytics India machine learning M03 Drift dashboard"
  },
  {
    id: 'campusgpt', name: 'CampusGPT', mark: 'AI', color: '#4b42a5',
    desc: 'An AI chat app for students with Google sign-in.',
    tags: ['TypeScript', 'Google sign-in', 'Hosted AI'],
    repo: 'https://github.com/keshavjangid0229-source/campusgpt-google',
    demo: 'https://campusgpt-web.vercel.app',
    details: 'The project connects a student-facing chat interface to a hosted AI service. Google sign-in gives users a familiar way to access the app.',
    tryIt: 'Open the live app to see the sign-in flow, or read the source to explore the integration.'
  },
  {
    id: 'bike', name: '3D Interactive Bike Model', mark: '3D', color: '#a84422',
    desc: 'An interactive bike model that you can rotate and inspect in your browser.',
    tags: ['JavaScript', 'Web 3D'],
    repo: 'https://github.com/keshavjangid0229-source/3d-intractive-bike-model',
    demo: 'https://3d-intractive-bike-model.vercel.app',
    details: 'This project explores presenting a product from multiple angles with an interactive 3D scene.',
    tryIt: 'Open the demo and rotate or zoom the model to inspect its details.'
  },
  {
    id: 'desktop', name: 'KeshavOS', mark: 'K', color: '#345a86',
    desc: 'A portfolio that opens projects and tools in an interactive desktop.',
    tags: ['JavaScript', 'CSS', 'React widgets'],
    repo: 'https://github.com/keshavjangid0229-source/keshavos-site',
    demo: '/',
    details: 'KeshavOS brings projects, notes, a terminal, and desktop settings into one browser workspace. On phones, the same apps open in a touch-friendly view.',
    tryIt: 'Search for an app or project, open a window, and change the desktop wallpaper in Settings.'
  }
];

function projectPreview(project) {
  if (!project.image) return '';
  return '<img class="project-preview" src="' + project.image + '" alt="' + project.alt + '" loading="lazy">';
}

function projectLinks(project) {
  return '<a href="' + project.repo + '" target="_blank" rel="noopener">Source code</a>' +
    ' <a href="' + project.demo + '" target="_blank" rel="noopener noreferrer">Live demo</a>';
}
