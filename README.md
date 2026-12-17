# ShopKart

A full-stack e-commerce application.

## Tech Stack

- Frontend: Next.js, JavaScript, Tailwind CSS
- Backend: Node.js, Express.js
- Database: MongoDB (planned)
- Version Control: Git and GitHub

## Local Setup

Clone the repository:

`git clone https://github.com/YOUR-USERNAME/shopkart.git`

### Frontend

`cd frontend`

`npm ci`

`npm run dev`

Frontend: http://localhost:3000

### Backend

`cd backend`

`npm ci`

Copy `.env.example` to `.env` and configure the required variables.

`npm run dev`

Backend: http://localhost:5000

## Branching Strategy

- main: Production-ready code
- develop: Integration branch
- feature/*: Feature development
- fix/*: Bug fixes
- hotfix/*: Production hotfixes

## Contribution Guidelines

- Create a feature branch from develop.
- Do not push directly to main or develop.
- Test your changes before creating a pull request.
- All changes require review before merging.
- Never commit sensitive credentials or environment variables.