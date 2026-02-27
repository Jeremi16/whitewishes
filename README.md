# White Day Wishes

A serverless next-generation web application to generate, customize, and share digital greeting cards for White Day. Built with Next.js App Router, Tailwind CSS, Prisma, Neon Serverless Postgres, and NextAuth (Google OAuth).

## Features
- **Google OAuth Authentication** (NextAuth v5 beta)
- **Real-time Card Generator** with 6 distinct visual templates
- **Serverless PostgreSQL Database** powered by Neon DB
- **Shareable Public Links** with unique slugs for friends and family
- **100% Serverless Deployment** via Vercel

## Tech Stack
- Frontend: Next.js + React Context + Tailwind CSS
- Backend: Next.js API Routes (Serverless Functions)
- Database: Neon Serverless Postgres + Prisma Adapter
- Auth: Auth.js (NextAuth)

---

## Setup Instructions

### 1. Database Setup (Neon)
1. Go to [Neon Console](https://console.neon.tech/) and create a new project.
2. Select PostgreSQL and grab the connection string (looks like `postgresql://[user]:[password]@[host]/[database]?schema=public`).
3. Add this connection URL to your `.env` file as `DATABASE_URL`.

*(Note: The database pooling is highly efficient on serverless environments thanks to `@neondatabase/serverless` and `@prisma/adapter-neon`)*

### 2. Google OAuth Client Configuration
1. Go to [Google Cloud Console](https://console.cloud.google.com/).
2. Create a new project or select an existing one.
3. Open the **API & Services > Credentials** panel.
4. Click **Create Credentials > OAuth client ID**.
5. Choose **Web Application**.
6. Set the **Authorized JavaScript origins**:
   - For dev: `http://localhost:3000`
   - For production: `https://your-vercel-app-url.vercel.app`
7. Set the **Authorized redirect URIs**:
   - For dev: `http://localhost:3000/api/auth/callback/google`
   - For production: `https://your-vercel-app-url.vercel.app/api/auth/callback/google`
8. Grab your **Client ID** and **Client Secret** and add them to your `.env` file.

### 3. Environment Variables
Copy `.env.example` to `.env.local` or `.env` and fill the variables:
```env
# Database
DATABASE_URL="your_neon_db_connection_string"

# NextAuth
# Generate a secret: "npx auth secret" or "openssl rand -base64 32"
AUTH_SECRET="your_secret_here"

# Google OAuth
AUTH_GOOGLE_ID="your_google_client_id"
AUTH_GOOGLE_SECRET="your_google_client_secret"
```

### 4. Running Locally
1. Install everything:
   ```bash
   npm install
   ```
2. Generate Prisma Client and Push Schema (`npx prisma db push` will create your tables):
   ```bash
   npx prisma generate
   npx prisma db push
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```

### 5. Deployment on Vercel
1. Push your code to a GitHub repository.
2. Go to [Vercel](https://vercel.com/) and import your project.
3. Add all environment variables (`DATABASE_URL`, `AUTH_SECRET`, `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`) in the Vercel project settings before deploying.
4. Vercel will automatically run `npm install` and the build script. By default, Next.js build runs `prisma generate` post-install if specified. Otherwise add `"postinstall": "prisma generate"` in your `package.json` scripts.
5. Deploy and share the cards!
