# Royal Spice — Restaurant Website

A responsive restaurant website for **Royal Spice**, built with HTML, CSS, and vanilla JavaScript. It presents a restaurant menu, lets visitors search and filter dishes, and saves favorites and ratings in the visitor's browser.

## Live demo

**[View the website](https://restaurant-ashen-sigma.vercel.app/)**

## Features

- Responsive home page with restaurant introduction and calls to action
- Menu with 50 dishes, local food images, and prices in Indian rupees
- Search by dish name and filters for vegetarian, meat and seafood, and desserts
- Dish ratings and a personal favorites list saved in browser `localStorage`
- Light and dark appearance preference saved in the browser
- Contact, location, story, favorites, dashboard, and preferences pages
- Responsive navigation and layouts for smaller screens
- Static hosting with GitHub and Vercel

## Pages

| Page | Purpose |
| --- | --- |
| `index.html` | Home page and searchable menu |
| `location.html` | Restaurant story, address, and map |
| `contact.html` | Contact information and opening hours |
| `favorites.html` | Dishes saved in this browser |
| `dashboard.html` | Local favorites count and rating summary |
| `settings.html` | Theme and favorites preferences |

## Run locally

No build step or package installation is required.

1. Clone or download this repository.
2. Open `index.html` in a browser.

For a local web server, open the project folder in Visual Studio Code and use the Live Server extension, or run any static file server from the project root.

## Project structure

```text
.
├── images/          # Menu photography
├── contact.html
├── dashboard.html
├── favorites.html
├── index.html
├── location.html
├── script.js        # Menu data and browser-side interactions
├── settings.html
└── style.css        # Shared styles and responsive layouts
```

## Deployments

The site is deployed on Vercel. When the GitHub repository is connected to the Vercel project, pushes to its configured production branch (currently `main`) can trigger production deployments automatically.

## Notes

- Favorites, ratings, and appearance preferences are stored locally in the current browser. They are not shared between devices or visitors.
- This is a static showcase project; it does not include online ordering, payment processing, account sign-in, or a reservation backend.
- The address, phone number, email, hours, and menu prices currently shown are sample content. Replace them with verified restaurant information before using the site for a real business.
