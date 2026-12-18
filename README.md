# Myanmar Zodiac Signs (Mahabote System)

A web application showcasing the Myanmar Zodiac signs based on the day of the week (Sunday to Saturday). This project was built as a hands-on exercise to practice **Dynamic Routing / Dynamic Segments** in Next.js (App Router) while presenting traditional Burmese astrology readings in English.

## Live Demo
- **Live Site:** [Add your Vercel link here](https://your-project-name.vercel.app)
- **Repository:** [Add your GitHub link here](https://github.com/your-username/your-repo-name)

## Features
- **Zodiac Overview:** Displays all days of the week with their corresponding Myanmar Zodiac animal signs.
- **Dynamic Detail Pages:** Clicking on any sign dynamically navigates to its dedicated reading page (e.g., `/signs/1`, `/signs/2`, etc. or `/signs/monday`).
- **Detailed Readings:** Includes each sign's core profile (planet, direction, element), personality traits, strengths, challenges, career & wealth insights, love & relationships, and best matches.
- **Responsive Design:** Styled with standard CSS for a clean layout across desktop and mobile screens.

## What I Learned
Building this project helped me practice and reinforce the following concepts:
- Setting up **Dynamic Segments** (e.g., `[id]` or `[day]`) using Next.js App Router.
- Reading route parameters (`params`) to dynamically fetch and render matching data from a local JavaScript data array.
- Handling edge cases (such as invalid URLs or missing signs) using fallback UI or `notFound()`.
- Structuring reusable UI components and organizing data cleanly in React/Next.js.

## Tech Stack
- **Framework:** Next.js (App Router)
- **Library:** React.js
- **Styling:** Standard CSS / CSS Modules
- **Language:** JavaScript (ES6+)
- **Deployment:** Vercel

## Project Structure
```text
├── app/
│   ├── page.js                # Home page displaying all zodiac signs
│   ├── [id]/                  # Dynamic segment folder
│   │   └── page.js            # Individual zodiac reading page
│   ├── globals.css
│   └── layout.js
├── data/
│   └── signs.js               # Array containing all zodiac sign objects
├── public/                    # Zodiac images (galone.png, tiger.png, etc.)
└── README.md
