# Keys And Cruises

Create a rough, functional frontend prototype for a vehicle rental website called DriveEase.

IMPORTANT: Minimize credit usage

I want a basic first version that I can improve manually later. Do not spend time on visual polish, elaborate styling, animations, or repeated redesigns.

Build the minimum viable frontend in one focused pass. Prioritize working page layouts, navigation, and basic interactions over appearance.

Technology

React + Vite + TypeScript

Tailwind CSS

React Router

Lucide icons if already available

Frontend only

I will build the backend manually using Java 21, Spring Boot, and MySQL in VS Code.

Do not create a backend, database, SQL schema, Supabase project, Firebase integration, or any hosted backend service.

Use simple mock data stored in local TypeScript files. Keep the service layer separate so I can connect my REST API later.

Design

Use a basic, clean layout:

White background.

Simple dark text.

One blue accent color.

Basic borders and spacing.

Simple responsive layouts.

Standard buttons, forms, tables, and cards.

Do not use elaborate hero animations, complex image galleries, excessive gradients, advanced effects, or unnecessary decorative elements. Use simple placeholder blocks or a small number of vehicle images.

Create these routes

/ — Home page with navbar, heading, basic vehicle search form, featured vehicles and footer.

/vehicles — Vehicle listing with search, category filter, price and View Details buttons.

/vehicles/:id — Vehicle details with specifications, rental price, date selection and booking button.

/login — Basic login form.

/register — Basic registration form.

/booking/:vehicleId — Booking summary, dates, price calculation and confirmation button.

/booking-confirmation/:id — Demo booking confirmation.

/my-bookings — List of mock customer bookings.

/admin — Basic admin dashboard with vehicle and booking summaries.

/admin/vehicles — Simple vehicle management table and add/edit form.

/admin/bookings — Simple booking management table.

* — Basic not-found page.

Functional requirements

All routes must render and navigation must work.

Display at least six sample vehicles, including cars and bikes.

Vehicle search and category filtering should work.

Vehicle detail links must open the correct vehicle.

Validate pickup and return dates.

Calculate the estimated rental price.

Allow a simulated booking flow.

Include basic mock login and registration interfaces without claiming real authentication.

Admin pages should display mock data.

Every visible button should have a meaningful basic action.

Show a message when an action is simulated rather than processed by a real backend.

Code structure

Use a small, straightforward folder structure:

src/components

src/pages

src/data

src/services

src/types

Create reusable Navbar, Footer, VehicleCard and BookingSummary components.

Define basic TypeScript types for Vehicle and Booking. Keep mock data separate from components.

Prepare a centralized API service placeholder for future Spring Boot integration, but do not implement or call a real backend.

Execution rules

Generate the entire basic prototype in one pass.

Prefer simple, short components over elaborate abstractions.

Do not repeatedly redesign or regenerate working pages.

Do not add optional features beyond this scope.

Do not spend credits on visual refinements.

Fix obvious compilation errors and missing imports.

Run the production build if available and report any remaining errors honestly.

If you cannot finish everything, prioritize a working homepage, vehicle listing, vehicle details and booking flow.

Deliver a simple working prototype, not a finished commercial design. I will manually improve the UI, add features and connect the Java backend later.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/eb9c1063-4f78-59dc-8e79-6059efa863f4).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Run the backend locally

The backend runs with a persistent local H2 database by default, so MySQL is not
required for local development. Use Java 21.

In one terminal, start the API:

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

Check that it is ready at <http://localhost:8080/api/health>. The local database
files are created under `backend/data`.

In a second terminal, start the frontend:

```powershell
npm install
npm run dev
```

Open the localhost URL printed by Vite (normally <http://localhost:5173>). The
frontend talks to `http://localhost:8080/api` by default; override it with
`VITE_API_BASE_URL` if needed.

The seeded demo accounts are `priya@example.com` / `password123` and
`admin@driveease.com` / `admin123`.

To use MySQL instead, create the `driveease` database, set `DB_URL`,
`DB_USERNAME`, and `DB_PASSWORD`, then start the backend with:

```powershell
.\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=mysql"
```

The demo API is intended for local development; it does not yet enforce
authenticated roles for admin endpoints or process real payments.
