# Bahiza Nurin Bushra — Personal Portfolio & Professional CV

Personal developer portfolio and ATS-conscious printable CV website for **Bahiza Nurin Bushra**, an aspiring Software Developer focused on FinTech, AI-powered applications, and practical web engineering.

## Technology Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 + dedicated ATS print stylesheet (`src/styles/print.css`)
- **Icons:** Lucide React

## Project Structure

```text
├── .github/workflows/deploy.yml   # Automated GitHub Pages build & deployment
├── public/
│   ├── .nojekyll                  # Disables Jekyll processing on GitHub Pages
│   └── favicon.svg                # Minimal BN personal monogram favicon
└── src/
    ├── components/                # Navbar, GeometricMark, Modals, PrintableCV, Footer
    ├── data/portfolio.ts          # Centralized data for CV, projects, skills, and links
    ├── sections/                  # Hero, About & Education, Projects, Skills, Achievements, Experience, Contact
    └── styles/print.css           # Single-column ATS print rules
```

## Local Installation & Development

```bash
# Install dependencies
npm install

# Start development server (http://localhost:3000)
npm run dev

# Type-check with TypeScript
npm run lint

# Build production static files into dist/
npm run build

# Preview production build locally
npm run preview
```

## Updating Portfolio & CV Content

All personal information, LinkedIn URL, education, skills, projects, achievements, leadership roles, and workshops live in a single centralized file:

- `src/data/portfolio.ts`

To enable your LinkedIn link, update `linkedinUrl` inside `PERSONAL_INFO` in `src/data/portfolio.ts`. Optional links (`linkedinUrl`, `githubUrl`, `liveUrl`) remain automatically hidden until a real URL is supplied.

## GitHub Pages Configuration & Deployment

This project is pre-configured for **`https://bahizabushra-art.github.io`** (preferred repository name: `bahizabushra-art.github.io`), and uses relative asset resolution (`base: './'` in `vite.config.ts`) so all assets, fonts, and icons also work cleanly if published under a subpath repository.

1. Create a public repository on GitHub under **`bahizabushra-art`** named **`bahizabushra-art.github.io`**.
2. Push this project to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio and CV release"
   git branch -M main
   git remote add origin https://github.com/bahizabushra-art/bahizabushra-art.github.io.git
   git push -u origin main
   ```
3. In your GitHub repository, open **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **GitHub Actions**.
5. The workflow in `.github/workflows/deploy.yml` will install dependencies, run `npm run build`, and publish the `dist/` directory automatically whenever you push to `main`.
