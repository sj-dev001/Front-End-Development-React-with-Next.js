# Portfolio Website - Salim Jamal Salim

A modern, responsive portfolio website built with Next.js, showcasing skills, projects, and contact information for Salim Jamal Salim — a Cloud & Application Support Engineer.

## Features

- Responsive design with mobile-friendly navigation
- Home page with hero section and key skills overview
- About page with personal statement, experience timeline, and education
- Projects page showcasing work with tech stack tags
- Contact page with contact details and form
- CSS Modules for component-scoped styling
- Server-side rendering with Next.js
- SEO-optimized with Next.js Head component

## Tech Stack

- **Framework:** Next.js 14
- **Language:** JavaScript
- **Styling:** CSS Modules
- **Deployment:** Vercel (recommended)

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

### Static Export

```bash
npm run export
```

## Project Structure

```
├── components/         # Reusable UI components
│   ├── Footer.js
│   ├── Layout.js
│   ├── Navbar.js
│   └── ProjectCard.js
├── pages/              # Next.js page routes
│   ├── _app.js
│   ├── index.js        # Home
│   ├── about.js        # About
│   ├── projects.js     # Projects
│   └── contact.js      # Contact
├── public/             # Static assets
│   └── images/
├── styles/             # CSS Modules
│   ├── globals.css
│   ├── About.module.css
│   ├── Contact.module.css
│   ├── Footer.module.css
│   ├── Home.module.css
│   ├── Navbar.module.css
│   └── Projects.module.css
├── next.config.js
├── package.json
└── README.md
```

## Deployment

Deploy to [Vercel](https://vercel.com) (recommended):

1. Push to GitHub
2. Import repository on Vercel
3. Deploy automatically

Or deploy to any static hosting after running `npm run build && npm run export`.
