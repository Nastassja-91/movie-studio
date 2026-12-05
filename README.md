
<div align="center">

  <h1>🎬 Movie Studio</h1>

  <p>Discover something extraordinary.</p>

  <img src="https://img.shields.io/badge/React-287E9B?style=flat-square" alt="React" />
  <img src="https://img.shields.io/badge/JavaScript-A18B32?style=flat-square" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Vite-7955CC?style=flat-square" alt="Vite" />
  <img src="https://img.shields.io/badge/CSS3-2563EB?style=flat-square" alt="CSS3" />
  <img src="https://img.shields.io/badge/TMDB-398574?style=flat-square" alt="TMDB" />
  <img src="https://img.shields.io/badge/Git-C24124?style=flat-square" alt="Git" />

  <p>🚧 Under active development</p>

</div>

---

## Project Management

Movie Studio follows a structured project management approach covering scope, schedule, budget, quality, risk management, and incremental product delivery.

- [Project Management Documentation](./docs/project-management/README.md)
- [Project Management Plan — PDF](./docs/project-management/Movie_Studio_Project_Management_Plan.pdf)

The project combines software engineering, Agile-inspired delivery, quality assurance, artificial intelligence, cloud infrastructure, and product management practices.

## Introduction

Movie Studio is a modern movie discovery platform designed to make exploring movies intuitive, immersive, and enjoyable.

Powered by React and The Movie Database (TMDB) API, the application combines a cinematic visual experience with dynamic movie discovery, advanced filtering, and customizable themes.

The project is currently evolving into a personalized movie platform with advanced search, watchlists, and user accounts.

## Table of Contents

- [Preview](#preview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Documentation](#documentation)
- [Roadmap](#roadmap)
- [Testing & Quality Assurance](#testing--quality-assurance)
- [Acknowledgments](#acknowledgments)
- [License](#license)

## Preview

The premium user interface is currently under development.

Application screenshots and a live demo will be available in a future release.

## Features

| Feature | Description |
| --- | --- |
| Movie Discovery | Explore popular, top-rated, and upcoming movies. |
| Advanced Filtering | Filter movies by ratings and release dates. |
| Dynamic Sorting | Sort movies by rating or release date. |
| Theme Customization | Switch between dark and light themes. |
| Live Movie Data | Retrieve movie information from TMDB. |
| Error Handling | Handle failed requests and unavailable movie posters. |

## Technology Stack

| Technology | Purpose |
| --- | --- |
| React | Component-based user interface |
| JavaScript | Application logic |
| Vite | Development and build tooling |
| CSS | Styling and visual design |
| Lodash | Data sorting |
| TMDB API | Movie information and images |
| Git & GitHub | Version control and source code hosting |

## Getting Started

### Prerequisites

- Node.js and npm
- Git
- [TMDB API key](https://www.themoviedb.org/settings/api)

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/Nastassja-91/movie-studio.git
cd movie-studio
```

**2. Install dependencies**

```bash
npm install
```

**3. Configure environment variables**

Create a `.env.local` file in the project root.

```env
VITE_TMDB_API_KEY=your_tmdb_api_key
```

**4. Start the development server**

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### Production Build

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Environment Variables

| Variable | Description |
| --- | --- |
| `VITE_TMDB_API_KEY` | TMDB API key |

Do not commit environment files containing credentials to version control.

Variables prefixed with `VITE_` are exposed to the browser. Production credential protection will be reviewed before deployment.

## Documentation

Additional technical documentation will be introduced as the project evolves, covering:

- Application architecture
- Design system
- API integration
- Development roadmap
- Testing and accessibility
- Authentication and database structure

## Roadmap

- [x] Core React application
- [x] TMDB API integration
- [x] Movie discovery and filtering
- [x] Dark and light themes
- [ ] Premium cinematic UI
- [ ] Advanced movie search
- [ ] Animated loading states
- [ ] Movie details and trailers
- [ ] Favorites and watchlists
- [ ] User authentication and cloud storage
- [ ] Responsive design and accessibility testing
- [ ] Production deployment

## Testing & Quality Assurance

Movie Studio follows a structured testing strategy to ensure
code quality, reliability, and maintainability.

- [Testing Strategy](./docs/testing/README.md)
- [Manual Testing Results](./docs/testing/manual-testing.md)

## Acknowledgments

Movie data and images are provided by [The Movie Database (TMDB)](https://www.themoviedb.org/).

This product uses the TMDB API but is not endorsed or certified by TMDB.

## License

License selection is pending.

---

**Movie Studio — Discover something extraordinary.**