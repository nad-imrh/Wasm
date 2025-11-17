# X Analytics Frontend

Next.js frontend for X (Twitter) analytics platform.

## Structure

The frontend is organized in the `fe` folder:
- `app/` - Next.js 14+ app router pages
  - `page.tsx` - Landing page
  - `load-data/page.tsx` - Data upload page
  - `dashboard/page.tsx` - Analytics dashboard
- `components/` - React components
  - `navbar.tsx` - Navigation component
  - `dashboard.tsx` - Dashboard component
  - `data-upload.tsx` - Upload component
- `public/` - Static assets

## Development

\`\`\`bash
npm install
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) to see the landing page.
