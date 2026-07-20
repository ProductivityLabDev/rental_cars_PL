# DriveLux — Car Rental Management SPA

Frontend-only premium car rental management app built with React, Vite, and TypeScript.

## Stack

- React 18 + Vite + TypeScript
- React Router DOM
- Redux Toolkit + TanStack Query
- Tailwind CSS + shadcn/ui
- Framer Motion, Recharts, React Leaflet
- React Hook Form + Zod
- Axios mock API layer
- React Toastify

## Roles (demo login)

| Role | Email |
|------|--------|
| Customer | alex@customer.com |
| Rental Agent | jordan@agent.com |
| Fleet Manager | sam@fleet.com |
| Admin | admin@drivelux.com |
| Super Admin | super@drivelux.com |

Password: any value with 4+ characters, or use the demo role buttons on Login.

## Scripts

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run preview
npm run check
```

## Structure

```
src/
  pages/public|auth|booking|customer|agent|fleet|admin|super-admin
  components/ui|shared|fleet
  data/mock
  services      # axios mock layer
  store        # auth, booking, wishlist
  layouts
  types
```

No backend required — all data is mock JSON with a mock Axios layer ready for future API swap.
"# rental_cars_PL" 
