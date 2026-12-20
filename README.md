# Next.js Admin Dashboard with Turso

A product admin dashboard built with Next.js 15 App Router and Turso SQLite database, optimized for Netlify deployment.

## Stack

- **Framework** - [Next.js 15](https://nextjs.org) (App Router)
- **Language** - [TypeScript](https://www.typescriptlang.org)
- **Database** - [Turso](https://turso.tech) (SQLite via HTTP API)
- **Deployment** - [Netlify](https://netlify.com)
- **Styling** - [Tailwind CSS](https://tailwindcss.com)
- **Components** - [Shadcn UI](https://ui.shadcn.com/)

## Architecture

This template uses **Turso's HTTP API directly** (no native bindings), making it fully compatible with Netlify Functions which don't support native Node.js modules.

Key features:
- Pure `fetch` calls to Turso HTTP API
- No ORM required (raw SQL queries)
- Works in serverless environments without native bindings
- Server-side rendering with `force-dynamic`

## Getting Started

### 1. Create a Turso Database

```bash
# Install Turso CLI
brew install tursodatabase/tap/turso

# Login
turso auth login

# Create database
turso db create my-dashboard

# Get database URL
turso db show my-dashboard --url

# Create auth token
turso db tokens create my-dashboard
```

### 2. Set Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Update with your Turso credentials:

```
TURSO_DATABASE_URL=libsql://your-database.turso.io
TURSO_AUTH_TOKEN=your-auth-token
```

### 3. Install Dependencies

```bash
pnpm install
```

### 4. Seed the Database

Start the dev server and hit the seed endpoint:

```bash
pnpm dev
# Then visit http://localhost:3000/api/seed
```

This creates the products table and seeds 10 sample products.

### 5. View the Dashboard

Open http://localhost:3000 to see the dashboard with product data.

## Database Schema

```sql
CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  image_url TEXT NOT NULL,
  name TEXT NOT NULL,
  status TEXT NOT NULL CHECK(status IN ('active', 'inactive', 'archived')),
  price REAL NOT NULL,
  stock INTEGER NOT NULL,
  available_at TEXT NOT NULL
);
```

## Netlify Deployment

1. Push your code to a Git repository
2. Connect to Netlify
3. Set environment variables in Netlify dashboard:
   - `TURSO_DATABASE_URL`
   - `TURSO_AUTH_TOKEN`
4. Deploy

The template works without any special configuration since it uses HTTP API instead of native bindings.

## License

Original additions and modifications for the Turso dashboard use
[MIT + NO CLAUDE (MITNC-1.0)](LICENSE.md). The upstream Vercel template
retains its [MIT license](NOTICE).
